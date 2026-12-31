(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const ih="186",Dx={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ux={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jm=0,Wu=1,jm=2,Fx=3,Ox=0,la=1,Qm=2,ia=3,Yi=0,In=1,$n=2,qi=0,ca=1,Gn=2,Xu=3,qu=4,e0=5,Bx=6,ur=100,t0=101,n0=102,i0=103,s0=104,r0=200,a0=201,o0=202,l0=203,Sf=204,wf=205,c0=206,h0=207,u0=208,f0=209,d0=210,p0=211,m0=212,g0=213,x0=214,ac=0,oc=1,lc=2,ga=3,cc=4,hc=5,uc=6,fc=7,Vo=0,_0=1,v0=2,Ni=0,Tf=1,Ef=2,Af=3,sh=4,Rf=5,Cf=6,If=7,Yu="attached",y0="detached",rh=300,Ki=301,Os=302,po=303,mo=304,Ua=306,Bs=1e3,zn=1001,xa=1002,Qt=1003,ah=1004,zx=1004,pr=1005,kx=1005,Ht=1006,ha=1007,Hx=1007,mi=1008,Vx=1008,Jn=1009,Pf=1010,Lf=1011,_a=1012,oh=1013,vi=1014,kn=1015,Di=1016,lh=1017,ch=1018,va=1020,Nf=35902,Df=35899,Uf=1021,Ff=1022,Hn=1023,Zi=1026,Ds=1027,hh=1028,Go=1029,zs=1030,uh=1031,Gx=1032,fh=1033,go=33776,xo=33777,_o=33778,vo=33779,dc=35840,pc=35841,mc=35842,gc=35843,xc=36196,_c=37492,vc=37496,yc=37488,Mc=37489,Eo=37490,bc=37491,Sc=37808,wc=37809,Tc=37810,Ec=37811,Ac=37812,Rc=37813,Cc=37814,Ic=37815,Pc=37816,Lc=37817,Nc=37818,Dc=37819,Uc=37820,Fc=37821,Oc=36492,Bc=36494,zc=36495,kc=36283,Hc=36284,Ao=36285,Vc=36286,Of=2200,M0=2201,b0=2202,ya=2300,Ma=2301,ec=2302,Ku=2303,mr=2400,gr=2401,Ro=2402,dh=2500,Bf=2501,S0=0,zf=1,Gc=2,w0=3200,Wx=3201,Xx=3202,qx=3203,ms=0,T0=1,os="",an="srgb",ei="srgb-linear",Co="linear",Bt="srgb",Yx="",Kx="rg",Zx="ga",$x=0,tc=7680,Jx=7681,jx=7682,Qx=7683,e_=34055,t_=34056,n_=5386,i_=512,s_=513,r_=514,a_=515,o_=516,l_=517,c_=518,E0=519,A0=512,R0=513,C0=514,ph=515,I0=516,P0=517,mh=518,L0=519,gh=35044,Ii=35048,h_=35040,u_=35045,f_=35049,d_=35041,p_=35046,m_=35050,g_=35042,x_="100",Zu="300 es",ri=2e3,yr=2001,__={COMPUTE:"compute",RENDER:"render"},v_={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},y_={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},M_={TEXTURE_COMPARE:"depthTextureCompare"},b_={NONE:0,SHARED:1,FULL:2};function S_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}const w_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function sa(i,e){return new w_[i](e)}function N0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function D0(){const i=Io("canvas");return i.style.display="block",i}const qd={};let ks=null;function T_(i){ks=i}function E_(){return ks}function Po(...i){const e="THREE."+i.shift();ks?ks("log",e,...i):console.log(e,...i)}function U0(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pe(...i){i=U0(i);const e="THREE."+i.shift();if(ks)ks("warn",e,...i);else{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=U0(i);const e="THREE."+i.shift();if(ks)ks("error",e,...i);else{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function us(...i){const e=i.join(" ");e in qd||(qd[e]=!0,Pe(...i))}function A_(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const R_={[ac]:oc,[lc]:uc,[cc]:fc,[ga]:hc,[oc]:ac,[uc]:lc,[fc]:cc,[hc]:ga};class Oi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yd=1234567;const vr=Math.PI/180,ba=180/Math.PI;function ai(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function kf(i,e){return(i%e+e)%e}function C_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function I_(i,e,t){return i!==e?(t-i)/(e-i):0}function yo(i,e,t){return(1-t)*i+t*e}function P_(i,e,t,n){return yo(i,e,1-Math.exp(-t*n))}function L_(i,e=1){return e-Math.abs(kf(i,e*2)-e)}function N_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function D_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function U_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function F_(i,e){return i+Math.random()*(e-i)}function O_(i){return i*(.5-Math.random())}function B_(i){i!==void 0&&(Yd=i);let e=Yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function z_(i){return i*vr}function k_(i){return i*ba}function H_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function V_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function G_(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function W_(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const F0={DEG2RAD:vr,RAD2DEG:ba,generateUUID:ai,clamp:at,euclideanModulo:kf,mapLinear:C_,inverseLerp:I_,lerp:yo,damp:P_,pingpong:L_,smoothstep:N_,smootherstep:D_,randInt:U_,randFloat:F_,randFloatSpread:O_,seededRandom:B_,degToRad:z_,radToDeg:k_,isPowerOfTwo:H_,ceilPowerOfTwo:V_,floorPowerOfTwo:G_,setQuaternionFromProperEuler:W_,normalize:ft,denormalize:Bn},Pd=class Pd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pd.prototype.isVector2=!0;let ge=Pd;class Wt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*_;m<0&&(u=-u,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){const M=Math.acos(m),T=Math.sin(M);g=Math.sin(g*M)/T,o=Math.sin(o*M)/T,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o;const M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ld=class Ld{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yh.copy(this).projectOnVector(e),this.sub(Yh)}reflect(e){return this.sub(Yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ld.prototype.isVector3=!0;let C=Ld;const Yh=new C,Kd=new Wt,Nd=class Nd{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],M=s[1],T=s[4],v=s[7],w=s[2],b=s[5],E=s[8];return r[0]=a*_+o*M+l*w,r[3]=a*m+o*T+l*b,r[6]=a*g+o*v+l*E,r[1]=c*_+h*M+f*w,r[4]=c*m+h*T+f*b,r[7]=c*g+h*v+f*E,r[2]=u*_+d*M+p*w,r[5]=u*m+d*T+p*b,r[8]=u*g+d*v+p*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(e,t)),this}rotate(e){return us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-e)),this}translate(e,t){return us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nd.prototype.isMatrix3=!0;let ct=Nd;const Kh=new ct,Zd=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X_(){const i={enabled:!0,workingColorSpace:ei,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Bt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Bt&&(s.r=ua(s.r),s.g=ua(s.g),s.b=ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?Co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return us("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return us("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ei]:{primaries:e,whitePoint:n,transfer:Co,toXYZ:Zd,fromXYZ:$d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:Zd,fromXYZ:$d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}const xt=X_();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Nr;class O0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nr===void 0&&(Nr=Io("canvas")),Nr.width=e.width,Nr.height=e.height;const s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Io("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let q_=0;class hs{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zh(s[a].image)):r.push(Zh(s[a]))}else r=Zh(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Zh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?O0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}class Y_ extends hs{constructor(e=null){us('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}}let K_=0;const $h=new C;class Zt extends Oi{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,n=zn,s=zn,r=Ht,a=mi,o=Hn,l=Jn,c=Zt.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K_++}),this.uuid=ai(),this.name="",this.source=new hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize($h).x}get height(){return this.source.getSize($h).y}get depth(){return this.source.getSize($h).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bs:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bs:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=rh;Zt.DEFAULT_ANISOTROPY=1;const Dd=class Dd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,v=(d+1)/2,w=(g+1)/2,b=(h+u)/4,E=(f+_)/4,x=(p+m)/4;return T>v&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=E/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=x/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=E/r,s=x/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(f-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dd.prototype.isVector4=!0;let zt=Dd;class Hf extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new Zt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new hs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends Hf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class xh extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Z_ extends Qn{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new xh(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}}class _h extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class $_ extends Qn{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new _h(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}}const nh=class nh{constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,_,m)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,_,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nh().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),a=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=a*h,d=a*f,p=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,d=l*f,p=c*h,_=c*f;t[0]=u+_*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,d=l*f,p=c*h,_=c*f;t[0]=u-_*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,d=a*f,p=o*h,_=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-_*f}else if(e.order==="XZY"){const u=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(J_,e,j_)}lookAt(e,t,n){const s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ts.crossVectors(n,ti),Ts.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ts.crossVectors(n,ti)),Ts.normalize(),ol.crossVectors(ti,Ts),s[0]=Ts.x,s[4]=ol.x,s[8]=ti.x,s[1]=Ts.y,s[5]=ol.y,s[9]=ti.y,s[2]=Ts.z,s[6]=ol.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],M=n[3],T=n[7],v=n[11],w=n[15],b=s[0],E=s[4],x=s[8],y=s[12],A=s[1],I=s[5],P=s[9],U=s[13],L=s[2],F=s[6],H=s[10],W=s[14],$=s[3],G=s[7],Z=s[11],ne=s[15];return r[0]=a*b+o*A+l*L+c*$,r[4]=a*E+o*I+l*F+c*G,r[8]=a*x+o*P+l*H+c*Z,r[12]=a*y+o*U+l*W+c*ne,r[1]=h*b+f*A+u*L+d*$,r[5]=h*E+f*I+u*F+d*G,r[9]=h*x+f*P+u*H+d*Z,r[13]=h*y+f*U+u*W+d*ne,r[2]=p*b+_*A+m*L+g*$,r[6]=p*E+_*I+m*F+g*G,r[10]=p*x+_*P+m*H+g*Z,r[14]=p*y+_*U+m*W+g*ne,r[3]=M*b+T*A+v*L+w*$,r[7]=M*E+T*I+v*F+w*G,r[11]=M*x+T*P+v*H+w*Z,r[15]=M*y+T*U+v*W+w*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],M=l*d-c*u,T=o*d-c*f,v=o*u-l*f,w=a*d-c*h,b=a*u-l*h,E=a*f-o*h;return t*(_*M-m*T+g*v)-n*(p*M-m*w+g*b)+s*(p*T-_*w+g*E)-r*(p*v-_*b+m*E)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],M=t*o-n*a,T=t*l-s*a,v=t*c-r*a,w=n*l-s*o,b=n*c-r*o,E=s*c-r*l,x=h*_-f*p,y=h*m-u*p,A=h*g-d*p,I=f*m-u*_,P=f*g-d*_,U=u*g-d*m,L=M*U-T*P+v*I+w*A-b*y+E*x;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/L;return e[0]=(o*U-l*P+c*I)*F,e[1]=(s*P-n*U-r*I)*F,e[2]=(_*E-m*b+g*w)*F,e[3]=(u*b-f*E-d*w)*F,e[4]=(l*A-a*U-c*y)*F,e[5]=(t*U-s*A+r*y)*F,e[6]=(m*v-p*E-g*T)*F,e[7]=(h*E-u*v+d*T)*F,e[8]=(a*P-o*A+c*x)*F,e[9]=(n*A-t*P-r*x)*F,e[10]=(p*b-_*v+g*M)*F,e[11]=(f*v-h*b-d*M)*F,e[12]=(o*y-a*I-l*x)*F,e[13]=(t*I-n*y+s*x)*F,e[14]=(_*T-p*w-m*M)*F,e[15]=(h*w-f*T+u*M)*F,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,_=a*h,m=a*f,g=o*f,M=l*c,T=l*h,v=l*f,w=n.x,b=n.y,E=n.z;return s[0]=(1-(_+g))*w,s[1]=(d+v)*w,s[2]=(p-T)*w,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(u+g))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(p+T)*E,s[9]=(m-M)*E,s[10]=(1-(u+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Dr.set(s[0],s[1],s[2]).length();const o=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Si.copy(this);const c=1/a,h=1/o,f=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=f,Si.elements[9]*=f,Si.elements[10]*=f,t.setFromRotationMatrix(Si),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ri,l=!1){const c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s);let p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===ri)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===yr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ri,l=!1){const c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===ri)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===yr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};nh.prototype.isMatrix4=!0;let it=nh;const Dr=new C,Si=new it,J_=new C(0,0,0),j_=new C(1,1,1),Ts=new C,ol=new C,ti=new C,Jd=new it,jd=new Wt;class oi{constructor(e=0,t=0,n=0,s=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jd.setFromEuler(this),this.setFromQuaternion(jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class vh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Q_=0;const Qd=new C,Ur=new Wt,ji=new it,ll=new C,Wa=new C,ev=new C,tv=new Wt,ep=new C(1,0,0),tp=new C(0,1,0),np=new C(0,0,1),ip={type:"added"},nv={type:"removed"},Fr={type:"childadded",child:null},Jh={type:"childremoved",child:null};class At extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new C,t=new oi,n=new Wt,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new ct}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(ep,e)}rotateY(e){return this.rotateOnAxis(tp,e)}rotateZ(e){return this.rotateOnAxis(np,e)}translateOnAxis(e,t){return Qd.copy(e).applyQuaternion(this.quaternion),this.position.add(Qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ep,e)}translateY(e){return this.translateOnAxis(tp,e)}translateZ(e){return this.translateOnAxis(np,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ll.copy(e):ll.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Wa,ll,this.up):ji.lookAt(ll,Wa,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(ji),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ip),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nv),Jh.child=e,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ip),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,e,ev),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,tv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}At.DEFAULT_UP=new C(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Cn extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iv={type:"move"};class nc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const B0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},cl={h:0,s:0,l:0};function jh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ae{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=kf(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=jh(a,r,e+1/3),this.g=jh(a,r,e),this.b=jh(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){const n=B0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return xt.workingToColorSpace(An.copy(this),e),Math.round(at(An.r*255,0,255))*65536+Math.round(at(An.g*255,0,255))*256+Math.round(at(An.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(An.copy(this),t);const n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=an){xt.workingToColorSpace(An.copy(this),e);const t=An.r,n=An.g,s=An.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Es),this.setHSL(Es.h+e,Es.s+t,Es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Es),e.getHSL(cl);const n=yo(Es.h,cl.h,t),s=yo(Es.s,cl.s,t),r=yo(Es.l,cl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new Ae;Ae.NAMES=B0;class yh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new yh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new Wo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Vf extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wi=new C,Qi=new C,Qh=new C,es=new C,Or=new C,Br=new C,sp=new C,eu=new C,tu=new C,nu=new C,iu=new zt,su=new zt,ru=new zt;class jn{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),Qi.subVectors(n,t),Qh.subVectors(e,t);const a=wi.dot(wi),o=wi.dot(Qi),l=wi.dot(Qh),c=Qi.dot(Qi),h=Qi.dot(Qh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(a,es.y),l.addScaledVector(o,es.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return iu.setScalar(0),su.setScalar(0),ru.setScalar(0),iu.fromBufferAttribute(e,t),su.fromBufferAttribute(e,n),ru.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(iu,r.x),a.addScaledVector(su,r.y),a.addScaledVector(ru,r.z),a}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),Qi.subVectors(e,t),wi.cross(Qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),wi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return jn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Or.subVectors(s,n),Br.subVectors(r,n),eu.subVectors(e,n);const l=Or.dot(eu),c=Br.dot(eu);if(l<=0&&c<=0)return t.copy(n);tu.subVectors(e,s);const h=Or.dot(tu),f=Br.dot(tu);if(h>=0&&f<=h)return t.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Or,a);nu.subVectors(e,r);const d=Or.dot(nu),p=Br.dot(nu);if(p>=0&&d<=p)return t.copy(r);const _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Br,o);const m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return sp.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(sp,o);const g=1/(m+_+u);return a=_*g,o=u*g,t.copy(n).addScaledVector(Or,a).addScaledVector(Br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class wn{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hl.copy(n.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xa),ul.subVectors(this.max,Xa),zr.subVectors(e.a,Xa),kr.subVectors(e.b,Xa),Hr.subVectors(e.c,Xa),As.subVectors(kr,zr),Rs.subVectors(Hr,kr),$s.subVectors(zr,Hr);let t=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-$s.z,$s.y,As.z,0,-As.x,Rs.z,0,-Rs.x,$s.z,0,-$s.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-$s.y,$s.x,0];return!au(t,zr,kr,Hr,ul)||(t=[1,0,0,0,1,0,0,0,1],!au(t,zr,kr,Hr,ul))?!1:(fl.crossVectors(As,Rs),t=[fl.x,fl.y,fl.z],au(t,zr,kr,Hr,ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ts=[new C,new C,new C,new C,new C,new C,new C,new C],Ti=new C,hl=new wn,zr=new C,kr=new C,Hr=new C,As=new C,Rs=new C,$s=new C,Xa=new C,ul=new C,fl=new C,Js=new C;function au(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Js.fromArray(i,r);const o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=e.dot(Js),c=t.dot(Js),h=n.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ls=sv();function sv(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function qn(i){Math.abs(i)>65504&&Pe("DataUtils.toHalfFloat(): Value out of range."),i=at(i,-65504,65504),ls.floatView[0]=i;const e=ls.uint32View[0],t=e>>23&511;return ls.baseTable[t]+((e&8388607)>>ls.shiftTable[t])}function lo(i){const e=i>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[e]+(i&1023)]+ls.exponentTable[e],ls.floatView[0]}class rv{static toHalfFloat(e){return qn(e)}static fromHalfFloat(e){return lo(e)}}const hn=new C,dl=new ge;let av=0;class vt extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:av++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dl.fromBufferAttribute(this,t),dl.applyMatrix3(e),this.setXY(t,dl.x,dl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class ov extends vt{constructor(e,t,n){super(new Int8Array(e),t,n)}}class lv extends vt{constructor(e,t,n){super(new Uint8Array(e),t,n)}}class cv extends vt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}}class hv extends vt{constructor(e,t,n){super(new Int16Array(e),t,n)}}class Gf extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class uv extends vt{constructor(e,t,n){super(new Int32Array(e),t,n)}}class Wf extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class fv extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=lo(this.array[e*this.itemSize]);return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=qn(t),this}getY(e){let t=lo(this.array[e*this.itemSize+1]);return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=qn(t),this}getZ(e){let t=lo(this.array[e*this.itemSize+2]);return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=qn(t),this}getW(e){let t=lo(this.array[e*this.itemSize+3]);return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=qn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=qn(t),this.array[e+1]=qn(n),this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=qn(t),this.array[e+1]=qn(n),this.array[e+2]=qn(s),this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=qn(t),this.array[e+1]=qn(n),this.array[e+2]=qn(s),this.array[e+3]=qn(r),this}}class He extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const dv=new wn,qa=new C,ou=new C;class Mn{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):dv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qa.subVectors(e,this.center);const t=qa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qa.copy(e.center).add(ou)),this.expandByPoint(qa.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let pv=0;const fi=new it,lu=new At,Vr=new C,ni=new wn,Ya=new wn,gn=new C;class ot extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(S_(e)?Wf:Gf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return lu.lookAt(e),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new He(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ya.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(ni.min,Ya.min),ni.expandByPoint(gn),gn.addVectors(ni.max,Ya.max),ni.expandByPoint(gn)):(ni.expandByPoint(Ya.min),ni.expandByPoint(Ya.max))}ni.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gn.fromBufferAttribute(o,c),l&&(Vr.fromBufferAttribute(e,c),gn.add(Vr)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new C,l[x]=new C;const c=new C,h=new C,f=new C,u=new ge,d=new ge,p=new ge,_=new C,m=new C;function g(x,y,A){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,A),u.fromBufferAttribute(r,x),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,A),h.sub(c),f.sub(c),d.sub(u),p.sub(u);const I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(I),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),o[x].add(_),o[y].add(_),o[A].add(_),l[x].add(m),l[y].add(m),l[A].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let x=0,y=M.length;x<y;++x){const A=M[x],I=A.start,P=A.count;for(let U=I,L=I+P;U<L;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const T=new C,v=new C,w=new C,b=new C;function E(x){w.fromBufferAttribute(s,x),b.copy(w);const y=o[x];T.copy(y),T.sub(w.multiplyScalar(w.dot(y))).normalize(),v.crossVectors(b,y);const I=v.dot(l[x])<0?-1:1;a.setXYZW(x,T.x,T.y,T.z,I)}for(let x=0,y=M.length;x<y;++x){const A=M[x],I=A.start,P=A.count;for(let U=I,L=I+P;U<L;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,f=new C;if(e)for(let u=0,d=e.count;u<d;u+=3){const p=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new vt(u,h,f)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ot,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xo{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const Un=new C;class Hs{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Hs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const cu=new C,mv=new C,gv=new ct;class rs{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=cu.subVectors(n,t).cross(mv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gv.getNormalMatrix(e),s=this.coplanarPoint(cu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let xv=0;class un extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=ca,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sf,this.blendDst=wf,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=E0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tc,this.stencilZFail=tc,this.stencilZPass=tc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new rs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Tr extends un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Gr;const Ka=new C,Wr=new C,Xr=new C,qr=new ge,Za=new ge,z0=new it,pl=new C,$a=new C,ml=new C,rp=new ge,hu=new ge,ap=new ge;class Fa extends At{constructor(e=new Tr){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xo(t,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new Hs(n,3,0,!1)),Gr.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=Gr,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wr.setFromMatrixScale(this.matrixWorld),z0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wr.multiplyScalar(-Xr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;gl(pl.set(-.5,-.5,0),Xr,a,Wr,s,r),gl($a.set(.5,-.5,0),Xr,a,Wr,s,r),gl(ml.set(.5,.5,0),Xr,a,Wr,s,r),rp.set(0,0),hu.set(1,0),ap.set(1,1);let o=e.ray.intersectTriangle(pl,$a,ml,!1,Ka);if(o===null&&(gl($a.set(-.5,.5,0),Xr,a,Wr,s,r),hu.set(0,1),o=e.ray.intersectTriangle(pl,ml,$a,!1,Ka),o===null))return;const l=e.ray.origin.distanceTo(Ka);l<e.near||l>e.far||t.push({distance:l,point:Ka.clone(),uv:jn.getInterpolation(Ka,pl,$a,ml,rp,hu,ap,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function gl(i,e,t,n,s,r){qr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Za.x=r*qr.x-s*qr.y,Za.y=s*qr.x+r*qr.y):Za.copy(qr),i.copy(e),i.x+=Za.x,i.y+=Za.y,i.applyMatrix4(z0)}const xl=new C,op=new C;class k0 extends At{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,s=t.length;n<s;n++){const r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const s=this.levels;let r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){xl.setFromMatrixPosition(this.matrixWorld);const s=e.ray.origin.distanceTo(xl);this.getObjectForDistance(s).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){xl.setFromMatrixPosition(e.matrixWorld),op.setFromMatrixPosition(this.matrixWorld);const n=xl.distanceTo(op)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)t[s].object.visible=!1}}toJSON(e){const t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];const n=this.levels;for(let s=0,r=n.length;s<r;s++){const a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}}const ns=new C,uu=new C,_l=new C,vl=new C;class Oa{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uu.copy(e).add(t).multiplyScalar(.5),_l.copy(t).sub(e).normalize(),vl.copy(this.origin).sub(uu);const r=e.distanceTo(t)*.5,a=-this.direction.dot(_l),o=vl.dot(this.direction),l=-vl.dot(_l),c=vl.lengthSq(),h=Math.abs(1-a*a);let f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){const _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uu).addScaledVector(_l,u),d}intersectSphere(e,t){if(e.radius<0)return null;ns.subVectors(e.center,this.origin);const n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=n.x-a.x,M=n.y-a.y,T=n.z-a.z,v=Math.abs(l),w=Math.abs(c),b=Math.abs(h);let E,x,y,A,I,P,U,L,F,H,W,$;if(v>=w&&v>=b?(y=l,P=f,F=p,$=g,l>=0?(E=c,x=h,A=u,I=d,U=_,L=m,H=M,W=T):(E=h,x=c,A=d,I=u,U=m,L=_,H=T,W=M)):w>=b?(y=c,P=u,F=_,$=M,c>=0?(E=h,x=l,A=d,I=f,U=m,L=p,H=T,W=g):(E=l,x=h,A=f,I=d,U=p,L=m,H=g,W=T)):(y=h,P=d,F=m,$=T,h>=0?(E=l,x=c,A=f,I=u,U=p,L=_,H=g,W=M):(E=c,x=l,A=u,I=f,U=_,L=p,H=M,W=g)),y===0)return null;const G=E/y,Z=x/y,ne=1/y,Te=A-G*P,Ce=I-Z*P,je=U-G*F,Xe=L-Z*F,tt=H-G*$,se=W-Z*$,ce=tt*Xe-se*je,Re=Te*se-Ce*tt,Ve=je*Ce-Xe*Te;if(s){if(ce<0||Re<0||Ve<0)return null}else if((ce<0||Re<0||Ve<0)&&(ce>0||Re>0||Ve>0))return null;const Ne=ce+Re+Ve;if(Ne===0)return null;const nt=ne*(ce*P+Re*F+Ve*$);return(Ne>0?nt<0:nt>0)?null:this.at(nt/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn extends un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const lp=new it,js=new Oa,yl=new Mn,cp=new C,Ml=new C,bl=new C,Sl=new C,fu=new C,wl=new C,hp=new C,Tl=new C;class bt extends At{constructor(e=new ot,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){wl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(fu.fromBufferAttribute(f,e),a?wl.addScaledVector(fu,h):wl.addScaledVector(fu.sub(t),h))}t.add(wl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(yl.containsPoint(js.origin)===!1&&(js.intersectSphere(yl,cp)===null||js.origin.distanceToSquared(cp)>(e.far-e.near)**2))&&(lp.copy(r).invert(),js.copy(e.ray).applyMatrix4(lp),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,w=T;v<w;v+=3){const b=o.getX(v),E=o.getX(v+1),x=o.getX(v+2);s=El(this,g,e,n,c,h,f,b,E,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const M=o.getX(m),T=o.getX(m+1),v=o.getX(m+2);s=El(this,a,e,n,c,h,f,M,T,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,w=T;v<w;v+=3){const b=v,E=v+1,x=v+2;s=El(this,g,e,n,c,h,f,b,E,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const M=m,T=m+1,v=m+2;s=El(this,a,e,n,c,h,f,M,T,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function _v(i,e,t,n,s,r,a,o){let l;if(e.side===In?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Yi,o),l===null)return null;Tl.copy(o),Tl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Tl);return c<t.near||c>t.far?null:{distance:c,point:Tl.clone(),object:i}}function El(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ml),i.getVertexPosition(l,bl),i.getVertexPosition(c,Sl);const h=_v(i,e,t,n,Ml,bl,Sl,hp);if(h){const f=new C;jn.getBarycoord(hp,Ml,bl,Sl,f),s&&(h.uv=jn.getInterpolatedAttribute(s,o,l,c,f,new ge)),r&&(h.uv1=jn.getInterpolatedAttribute(r,o,l,c,f,new ge)),a&&(h.normal=jn.getInterpolatedAttribute(a,o,l,c,f,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new C,materialIndex:0};jn.getNormal(Ml,bl,Sl,u.normal),h.face=u,h.barycoord=f}return h}const Ja=new zt,up=new zt,fp=new zt,vv=new zt,dp=new it,Al=new C,du=new Mn,pp=new it,pu=new Oa;class Xf extends bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yu,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Al),this.boundingBox.expandByPoint(Al)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Al),this.boundingSphere.expandByPoint(Al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),du.copy(this.boundingSphere),du.applyMatrix4(s),e.ray.intersectsSphere(du)!==!1&&(pp.copy(s).invert(),pu.copy(e.ray).applyMatrix4(pp),!(this.boundingBox!==null&&pu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new zt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===y0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;up.fromBufferAttribute(s.attributes.skinIndex,e),fp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ja.copy(t),t.set(0,0,0,0)):(Ja.set(...t,1),t.set(0,0,0)),Ja.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=fp.getComponent(r);if(a!==0){const o=up.getComponent(r);dp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(vv.copy(Ja).applyMatrix4(dp),a)}}return t.isVector4&&(t.w=Ja.w),t.applyMatrix4(this.bindMatrixInverse)}}class Mh extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}}class xi extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Qt,h=Qt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const mp=new it,yv=new it;class qo{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:yv;mp.multiplyMatrices(o,t[r]),mp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new qo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new xi(t,e,e,Hn,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Pe("Skeleton: No bone found with UUID:",r),a=new Mh),this.bones.push(a),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Ui extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Yr=new it,gp=new it,Rl=[],xp=new wn,Mv=new it,ja=new bt,Qa=new Mn;class Us extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),xp.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(xp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),Qa.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ja.geometry=this.geometry,ja.material=this.material,ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(n),e.ray.intersectsSphere(Qa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yr),gp.multiplyMatrices(n,Yr),ja.matrixWorld=gp,ja.raycast(e,Rl);for(let a=0,o=Rl.length;a<o;a++){const l=Rl[a];l.instanceId=r,l.object=this,t.push(l)}Rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(s*this.count),s,this.count,hh,kn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qs=new Mn,bv=new ge(.5,.5),Cl=new C;class Mr{constructor(e=new rs,t=new rs,n=new rs,s=new rs,r=new rs,a=new rs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],M=r[12],T=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,g-p,w-M).normalize(),s[1].setComponents(c+a,d+h,g+p,w+M).normalize(),s[2].setComponents(c+o,d+f,g+_,w+T).normalize(),s[3].setComponents(c-o,d-f,g-_,w-T).normalize(),n)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,d-u,g-m,w-v).normalize();else if(s[4].setComponents(c-l,d-u,g-m,w-v).normalize(),t===ri)s[5].setComponents(c+l,d+u,g+m,w+v).normalize();else if(t===yr)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){Qs.center.set(0,0,0);const t=bv.distanceTo(e.center);return Qs.radius=.7071067811865476+t,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Cl.x=s.normal.x>0?e.max.x:e.min.x,Cl.y=s.normal.y>0?e.max.y:e.min.y,Cl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const _p=new it;class bh{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];_p.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mr),n[s].setFromProjectionMatrix(_p,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Mr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new bh().copy(this)}}function mu(i,e){return i-e}function Sv(i,e){return i.z-e.z}function wv(i,e){return e.z-i.z}class Tv{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){const r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}}const Xn=new it,Ev=new Ae(1,1,1),Av=new Mr,Rv=new bh,Il=new wn,er=new Mn,eo=new C,vp=new C,Cv=new C,gu=new Tv,Rn=new bt,Pl=[];function Iv(i,e,t=0){const n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){const s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,i.getComponent(r,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function tr(i,e){if(i.constructor!==e.constructor){const t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{const t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}class H0 extends bt{constructor(e,t,n=t*2,s){super(new ot,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),n=new xi(t,e,e,Hn,kn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),n=new xi(t,e,e,Go,vi);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),n=new xi(t,e,e,Hn,kn);n.colorSpace=xt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){const t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in e.attributes){const a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),f=new vt(h,l,c);t.setAttribute(r,f)}if(e.getIndex()!==null){const r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new vt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){const t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){const t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;const r=t[n].geometryIndex;this.getMatrixAt(n,Xn),this.getBoundingBoxAt(r,Il).applyMatrix4(Xn),e.union(Il)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;const r=t[n].geometryIndex;this.getMatrixAt(n,Xn),this.getBoundingSphereAt(r,er).applyMatrix4(Xn),e.union(er)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:e};let s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(mu),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));const r=this._matricesTexture;Xn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;const a=this._colorsTexture;return a&&(Ev.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);const s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(mu),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(s&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(const h in n.attributes){const f=t.getAttribute(h),u=n.getAttribute(h);Iv(f,u,l);const d=f.itemSize;for(let p=f.count,_=c;p<_;p++){const m=l+p;for(let g=0;g<d;g++)u.setComponent(m,g,0)}u.needsUpdate=!0,u.addUpdateRange(l*d,c*d)}if(s){const h=o.indexStart,f=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,d=f;u<d;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0;const n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){const l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){const{indexStart:h,vertexStart:f,reservedIndexCount:u}=c,d=r.index,p=d.array,_=e-f;for(let m=h;m<h+u;m++)p[m]=p[m]+_;d.array.copyWithin(t,h,h+u),d.addUpdateRange(t,u),d.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){const{vertexStart:h,reservedVertexCount:f}=c,u=r.attributes;for(const d in u){const p=u[d],{array:_,itemSize:m}=p;_.copyWithin(e*m,h*m,(h+f)*m),p.addUpdateRange(e*m,f*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){const r=new wn,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(eo.fromBufferAttribute(o,h))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){const r=new Mn;this.getBoundingBoxAt(e,Il),Il.getCenter(r.center);const a=n.index,o=n.attributes.position;let l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let f=c;a&&(f=a.getX(f)),eo.fromBufferAttribute(o,f),l=Math.max(l,r.center.distanceToSquared(eo))}r.radius=Math.sqrt(l),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);const n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);const n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){const t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(mu);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const s=new Int32Array(e),r=new Int32Array(e);tr(this._multiDrawCounts,s),tr(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=e;const a=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;a.dispose(),this._initIndirectTexture(),tr(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),tr(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),tr(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){const n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ot,this._initializeGeometry(r));const a=this.geometry;r.index&&tr(r.index.array,a.index.array);for(const o in r.attributes)tr(r.attributes[o].array,a.attributes[o].array)}raycast(e,t){const n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;Rn.material=this.material,Rn.geometry.index=a.index,Rn.geometry.attributes=a.attributes,Rn.geometry.boundingBox===null&&(Rn.geometry.boundingBox=new wn),Rn.geometry.boundingSphere===null&&(Rn.geometry.boundingSphere=new Mn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;const c=n[o].geometryIndex,h=s[c];Rn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Rn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Rn.geometry.boundingBox),this.getBoundingSphereAt(c,Rn.geometry.boundingSphere),Rn.raycast(e,Pl);for(let f=0,u=Pl.length;f<u;f++){const d=Pl[f];d.object=this,d.batchId=o,t.push(d)}Pl.length=0}Rn.material=null,Rn.geometry.index=null,Rn.geometry.attributes={},Rn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const a=s.getIndex();let o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;r.wireframe&&(l=2,o=s.attributes.position.count>65535?4:2);const c=this._instanceInfo,h=this._multiDrawStarts,f=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,p=this._indirectTexture,_=p.image.data,m=n.isArrayCamera?Rv:Av;d&&(n.isArrayCamera?m.setFromArrayCamera(n):(Xn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),m.setFromProjectionMatrix(Xn,n.coordinateSystem,n.reversedDepth)));let g=0;if(this.sortObjects){Xn.copy(this.matrixWorld).invert(),eo.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Xn),vp.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Xn);for(let v=0,w=c.length;v<w;v++)if(c[v].visible&&c[v].active){const b=c[v].geometryIndex;this.getMatrixAt(v,Xn),this.getBoundingSphereAt(b,er).applyMatrix4(Xn);let E=!1;if(d&&(E=!m.intersectsSphere(er)),!E){const x=u[b],y=Cv.subVectors(er.center,eo).dot(vp);gu.push(x.start,x.count,y,v)}}const M=gu.list,T=this.customSort;T===null?M.sort(r.transparent?wv:Sv):T.call(this,M,n);for(let v=0,w=M.length;v<w;v++){const b=M[v];h[g]=b.start*o*l,f[g]=b.count*l,_[g]=b.index,g++}gu.reset()}else for(let M=0,T=c.length;M<T;M++)if(c[M].visible&&c[M].active){const v=c[M].geometryIndex;let w=!1;if(d&&(this.getMatrixAt(M,Xn),this.getBoundingSphereAt(v,er).applyMatrix4(Xn),w=!m.intersectsSphere(er)),!w){const b=u[v];h[g]=b.start*o*l,f[g]=b.count*l,_[g]=M,g++}}p.needsUpdate=!0,this._multiDrawCount=g,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeShadow(e,t,n,s,r,a){this.onBeforeRender(e,null,s,r,a)}}class Nn extends un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wc=new C,Xc=new C,yp=new it,to=new Oa,Ll=new Mn,xu=new C,Mp=new C;class gs extends At{constructor(e=new ot,t=new Nn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wc.fromBufferAttribute(t,s-1),Xc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wc.distanceTo(Xc);e.setAttribute("lineDistance",new He(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(s),Ll.radius+=r,e.ray.intersectsSphere(Ll)===!1)return;yp.copy(s).invert(),to.copy(e.ray).applyMatrix4(yp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,m=p-1;_<m;_+=c){const g=h.getX(_),M=h.getX(_+1),T=Nl(this,e,to,l,g,M,_);T&&t.push(T)}if(this.isLineLoop){const _=h.getX(p-1),m=h.getX(d),g=Nl(this,e,to,l,_,m,p-1);g&&t.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=d,m=p-1;_<m;_+=c){const g=Nl(this,e,to,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=Nl(this,e,to,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Nl(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Wc.fromBufferAttribute(o,s),Xc.fromBufferAttribute(o,r),t.distanceSqToSegment(Wc,Xc,xu,Mp)>n)return;xu.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(xu);if(!(c<e.near||c>e.far))return{distance:c,point:Mp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const bp=new C,Sp=new C;class Bi extends gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bp.fromBufferAttribute(t,s),Sp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bp.distanceTo(Sp);e.setAttribute("lineDistance",new He(n,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qf extends gs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Sh extends un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wp=new it,$u=new Oa,Dl=new Mn,Ul=new C;class Yo extends At{constructor(e=new ot,t=new Sh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;wp.copy(s).invert(),$u.copy(e.ray).applyMatrix4(wp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,_=d;p<_;p++){const m=c.getX(p);Ul.fromBufferAttribute(f,m),Tp(Ul,m,l,s,e,t,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,_=d;p<_;p++)Ul.fromBufferAttribute(f,p),Tp(Ul,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Tp(i,e,t,n,s,r,a){const o=$u.distanceSqToPoint(i);if(o<t){const l=new C;$u.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class V0 extends Zt{constructor(e,t,n,s,r=Ht,a=Ht,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class Pv extends V0{constructor(e,t,n,s,r,a,o,l){super({},e,t,n,s,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}}class Lv extends Zt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Qt,this.minFilter=Qt,this.generateMipmaps=!1,this.needsUpdate=!0}}class wh extends Zt{constructor(e,t,n,s,r,a,o,l,c,h,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class Nv extends wh{constructor(e,t,n,s,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=zn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dv extends wh{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Ki),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}}class Ko extends Zt{constructor(e=[],t=Ki,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Yf extends Zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Uv extends Zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;const h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){const e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}}class Sa extends Zt{constructor(e,t,n=vi,s,r,a,o=Qt,l=Qt,c,h=Zi,f=1){if(h!==Zi&&h!==Ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class G0 extends Sa{constructor(e,t=vi,n=Ki,s,r,a=Qt,o=Qt,l,c=Zi){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Kf extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ys extends ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2));function p(_,m,g,M,T,v,w,b,E,x,y){const A=v/E,I=w/x,P=v/2,U=w/2,L=b/2,F=E+1,H=x+1;let W=0,$=0;const G=new C;for(let Z=0;Z<H;Z++){const ne=Z*I-U;for(let Te=0;Te<F;Te++){const Ce=Te*A-P;G[_]=Ce*M,G[m]=ne*T,G[g]=L,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[g]=b>0?1:-1,h.push(G.x,G.y,G.z),f.push(Te/E),f.push(1-Z/x),W+=1}}for(let Z=0;Z<x;Z++)for(let ne=0;ne<E;ne++){const Te=u+ne+F*Z,Ce=u+ne+F*(Z+1),je=u+(ne+1)+F*(Z+1),Xe=u+(ne+1)+F*Z;l.push(Te,Ce,Xe),l.push(Ce,je,Xe),$+=6}o.addGroup(d,$,y),d+=$,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ms extends ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,p=n*2+r,_=s+1,m=new C,g=new C;for(let M=0;M<=p;M++){let T=0,v=0,w=0,b=0;if(M<=n){const y=M/n,A=y*Math.PI/2;v=-h-e*Math.cos(A),w=e*Math.sin(A),b=-e*Math.cos(A),T=y*f}else if(M<=n+r){const y=(M-n)/r;v=-h+y*t,w=e,b=0,T=f+y*u}else{const y=(M-n-r)/n,A=y*Math.PI/2;v=h+e*Math.sin(A),w=e*Math.cos(A),b=e*Math.sin(A),T=f+u+y*f}const E=Math.max(0,Math.min(1,T/d));let x=0;M===0?x=.5/s:M===p&&(x=-.5/s);for(let y=0;y<=s;y++){const A=y/s,I=A*Math.PI*2,P=Math.sin(I),U=Math.cos(I);g.x=-w*U,g.y=v,g.z=w*P,o.push(g.x,g.y,g.z),m.set(-w*U,b,w*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+x,E)}if(M>0){const y=(M-1)*_;for(let A=0;A<s;A++){const I=y+A,P=y+A+1,U=M*_+A,L=M*_+A+1;a.push(I,P,U),a.push(P,L,U)}}}this.setIndex(a),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Th extends ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new C,h=new ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(o,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Th(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class $i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let p=0;const _=[],m=n/2;let g=0;M(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(d,2));function M(){const v=new C,w=new C;let b=0;const E=(t-e)/n;for(let x=0;x<=r;x++){const y=[],A=x/r,I=A*(t-e)+e;for(let P=0;P<=s;P++){const U=P/s,L=U*l+o,F=Math.sin(L),H=Math.cos(L);w.x=I*F,w.y=-A*n+m,w.z=I*H,f.push(w.x,w.y,w.z),v.set(F,E,H).normalize(),u.push(v.x,v.y,v.z),d.push(U,1-A),y.push(p++)}_.push(y)}for(let x=0;x<s;x++)for(let y=0;y<r;y++){const A=_[y][x],I=_[y+1][x],P=_[y+1][x+1],U=_[y][x+1];(e>0||y!==0)&&(h.push(A,I,U),b+=3),(t>0||y!==r-1)&&(h.push(I,P,U),b+=3)}c.addGroup(g,b,0),g+=b}function T(v){const w=p,b=new ge,E=new C;let x=0;const y=v===!0?e:t,A=v===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,m*A,0),u.push(0,A,0),d.push(.5,.5),p++;const I=p;for(let P=0;P<=s;P++){const L=P/s*l+o,F=Math.cos(L),H=Math.sin(L);E.x=y*H,E.y=m*A,E.z=y*F,f.push(E.x,E.y,E.z),u.push(0,A,0),b.x=F*.5+.5,b.y=H*.5*A+.5,d.push(b.x,b.y),p++}for(let P=0;P<s;P++){const U=w+P,L=I+P;v===!0?h.push(L,L+1,U):h.push(L+1,L,U),x+=3}c.addGroup(g,x,v===!0?1:2),g+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zo extends $i{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Zo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gs extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const T=new C,v=new C,w=new C;for(let b=0;b<t.length;b+=3)d(t[b+0],T),d(t[b+1],v),d(t[b+2],w),l(T,v,w,M)}function l(M,T,v,w){const b=w+1,E=[];for(let x=0;x<=b;x++){E[x]=[];const y=M.clone().lerp(v,x/b),A=T.clone().lerp(v,x/b),I=b-x;for(let P=0;P<=I;P++)P===0&&x===b?E[x][P]=y:E[x][P]=y.clone().lerp(A,P/I)}for(let x=0;x<b;x++)for(let y=0;y<2*(b-x)-1;y++){const A=Math.floor(y/2);y%2===0?(u(E[x][A+1]),u(E[x+1][A]),u(E[x][A])):(u(E[x][A+1]),u(E[x+1][A+1]),u(E[x+1][A]))}}function c(M){const T=new C;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(M),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){const M=new C;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];const v=m(M)/2/Math.PI+.5,w=g(M)/Math.PI+.5;a.push(v,1-w)}p(),f()}function f(){for(let M=0;M<a.length;M+=6){const T=a[M+0],v=a[M+2],w=a[M+4],b=Math.max(T,v,w),E=Math.min(T,v,w);b>.9&&E<.1&&(T<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,T){const v=M*3;T.x=e[v+0],T.y=e[v+1],T.z=e[v+2]}function p(){const M=new C,T=new C,v=new C,w=new C,b=new ge,E=new ge,x=new ge;for(let y=0,A=0;y<r.length;y+=9,A+=6){M.set(r[y+0],r[y+1],r[y+2]),T.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),b.set(a[A+0],a[A+1]),E.set(a[A+2],a[A+3]),x.set(a[A+4],a[A+5]),w.copy(M).add(T).add(v).divideScalar(3);const I=m(w);_(b,A+0,M,I),_(E,A+2,T,I),_(x,A+4,v,I)}}function _(M,T,v,w){w<0&&M.x===1&&(a[T]=M.x-1),v.x===0&&v.z===0&&(a[T]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.vertices,e.indices,e.radius,e.detail)}}class Eh extends Gs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Eh(e.radius,e.detail)}}const Fl=new C,Ol=new C,_u=new C,Bl=new jn;class W0 extends ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(vr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u={},d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);const{a:_,b:m,c:g}=Bl;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Bl.getNormal(_u),f[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let M=0;M<3;M++){const T=(M+1)%3,v=f[M],w=f[T],b=Bl[h[M]],E=Bl[h[T]],x=`${v}_${w}`,y=`${w}_${v}`;y in u&&u[y]?(_u.dot(u[y].normal)<=r&&(d.push(b.x,b.y,b.z),d.push(E.x,E.y,E.z)),u[y]=null):x in u||(u[x]={index0:c[M],index1:c[T],normal:_u.clone()})}}for(const p in u)if(u[p]){const{index0:_,index1:m}=u[p];Fl.fromBufferAttribute(o,_),Ol.fromBufferAttribute(o,m),d.push(Fl.x,Fl.y,Fl.z),d.push(Ol.x,Ol.y,Ol.z)}this.setAttribute("position",new He(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class zi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ge:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new C,s=[],r=[],a=[],o=new C,l=new it;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(at(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ah extends zi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class X0 extends Ah{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Zf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Ep=new C,Ap=new C,vu=new Zf,yu=new Zf,Mu=new Zf;class q0 extends zi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ap.subVectors(s[0],s[1]).add(s[0]),c=Ap);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ep),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),vu.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,_,m),yu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,_,m),Mu.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),yu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Mu.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(vu.calc(l),yu.calc(l),Mu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Rp(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Fv(i,e){const t=1-i;return t*t*e}function Ov(i,e){return 2*(1-i)*i*e}function Bv(i,e){return i*i*e}function Mo(i,e,t,n){return Fv(i,e)+Ov(i,t)+Bv(i,n)}function zv(i,e){const t=1-i;return t*t*t*e}function kv(i,e){const t=1-i;return 3*t*t*i*e}function Hv(i,e){return 3*(1-i)*i*i*e}function Vv(i,e){return i*i*i*e}function bo(i,e,t,n,s){return zv(i,e)+kv(i,t)+Hv(i,n)+Vv(i,s)}class $f extends zi{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bo(e,s.x,r.x,a.x,o.x),bo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Y0 extends zi{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bo(e,s.x,r.x,a.x,o.x),bo(e,s.y,r.y,a.y,o.y),bo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jf extends zi{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class K0 extends zi{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jf extends zi{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Mo(e,s.x,r.x,a.x),Mo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qf extends zi{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Mo(e,s.x,r.x,a.x),Mo(e,s.y,r.y,a.y),Mo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ed extends zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Rp(o,l.x,c.x,h.x,f.x),Rp(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var qc=Object.freeze({__proto__:null,ArcCurve:X0,CatmullRomCurve3:q0,CubicBezierCurve:$f,CubicBezierCurve3:Y0,EllipseCurve:Ah,LineCurve:Jf,LineCurve3:K0,QuadraticBezierCurve:jf,QuadraticBezierCurve3:Qf,SplineCurve:ed});class Z0 extends zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new qc[s.type]().fromJSON(s))}return this}}class Lo extends Z0{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Jf(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new jf(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new $f(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ed(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Ah(e,t,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class $o extends Lo{constructor(e){super(e),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Lo().fromJSON(s))}return this}}function Gv(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=$0(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Kv(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){const d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return No(r,a,t,o,l,c,0),a}function $0(i,e,t,n,s){let r;if(s===ry(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Cp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Cp(a/n|0,i[a],i[a+1],r);return r&&wa(r,r.next)&&(Uo(r),r=r.next),r}function br(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wa(t,t.next)||jt(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function No(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Qv(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Xv(i,n,s,r):Wv(i)){e.push(l.i,i.i,c.i),Uo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=qv(br(i),e),No(i,e,t,n,s,r,2)):a===2&&Yv(i,e,t,n,s,r):No(br(i),e,t,n,s,r,1);break}}}function Wv(i){const e=i.prev,t=i,n=i.next;if(jt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&co(s,o,r,l,a,c,p.x,p.y)&&jt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xv(i,e,t,n){const s=i.prev,r=i,a=i.next;if(jt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),_=Math.max(o,l,c),m=Math.max(h,f,u),g=Ju(d,p,e,t,n),M=Ju(_,m,e,t,n);let T=i.prevZ,v=i.nextZ;for(;T&&T.z>=g&&v&&v.z<=M;){if(T.x>=d&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&co(o,h,l,f,c,u,T.x,T.y)&&jt(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&co(o,h,l,f,c,u,v.x,v.y)&&jt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&co(o,h,l,f,c,u,T.x,T.y)&&jt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&co(o,h,l,f,c,u,v.x,v.y)&&jt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function qv(i,e){let t=i;do{const n=t.prev,s=t.next.next;!wa(n,s)&&j0(n,t,t.next,s)&&Do(n,s)&&Do(s,n)&&(e.push(n.i,t.i,s.i),Uo(t),Uo(t.next),t=i=s),t=t.next}while(t!==i);return br(t)}function Yv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ny(a,o)){let l=Q0(a,o);a=br(a,a.next),l=br(l,l.next),No(a,e,t,n,s,r,0),No(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Kv(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=$0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ty(c))}s.sort(Zv);for(let r=0;r<s.length;r++)t=$v(s[r],t);return t}function Zv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $v(i,e){const t=Jv(i,e);if(!t)return e;const n=Q0(t,i);return br(n,n.next),br(t,t.next)}function Jv(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(wa(i,t))return t;do{if(wa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&J0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const f=Math.abs(s-t.y)/(n-t.x);Do(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&jv(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function jv(i,e){return jt(i.prev,i,e.prev)<0&&jt(e.next,i,i.next)<0}function Qv(i,e,t,n){let s=i;do s.z===0&&(s.z=Ju(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ey(s)}function ey(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ju(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ty(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function J0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function co(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&J0(i,e,t,n,s,r,a,o)}function ny(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!iy(i,e)&&(Do(i,e)&&Do(e,i)&&sy(i,e)&&(jt(i.prev,i,e.prev)||jt(i,e.prev,e))||wa(i,e)&&jt(i.prev,i,i.next)>0&&jt(e.prev,e,e.next)>0)}function jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wa(i,e){return i.x===e.x&&i.y===e.y}function j0(i,e,t,n){const s=kl(jt(i,e,t)),r=kl(jt(i,e,n)),a=kl(jt(t,n,i)),o=kl(jt(t,n,e));return!!(s!==r&&a!==o||s===0&&zl(i,t,e)||r===0&&zl(i,n,e)||a===0&&zl(t,i,n)||o===0&&zl(t,e,n))}function zl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function kl(i){return i>0?1:i<0?-1:0}function iy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&j0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Do(i,e){return jt(i.prev,i,i.next)<0?jt(i,e,i.next)>=0&&jt(i,i.prev,e)>=0:jt(i,e,i.prev)<0||jt(i,i.next,e)<0}function sy(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Q0(i,e){const t=ju(i.i,i.x,i.y),n=ju(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cp(i,e,t,n){const s=ju(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ju(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ry(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ay{static triangulate(e,t,n=2){return Gv(e,t,n)}}class Pi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Pi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Ip(e),Pp(n,e);let a=e.length;t.forEach(Ip);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Pp(n,t[l]);const o=ay.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Ip(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Rh extends ot{constructor(e=new $o([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:oy;let T,v=!1,w,b,E,x;if(g){T=g.getSpacedPoints(h),v=!0,u=!1;const he=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,he),b=new C,E=new C,x=new C}u||(m=0,d=0,p=0,_=0);const y=o.extractPoints(c);let A=y.shape;const I=y.holes;if(!Pi.isClockWise(A)){A=A.reverse();for(let he=0,_e=I.length;he<_e;he++){const ye=I[he];Pi.isClockWise(ye)&&(I[he]=ye.reverse())}}function U(he){const ye=10000000000000001e-36;let Se=he[0];for(let Ee=1;Ee<=he.length;Ee++){const Qe=Ee%he.length,Je=he[Qe],et=Je.x-Se.x,rt=Je.y-Se.y,k=et*et+rt*rt,St=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(Se.x),Math.abs(Se.y)),pt=ye*St*St;if(k<=pt){he.splice(Qe,1),Ee--;continue}Se=Je}}U(A),I.forEach(U);const L=I.length,F=A;for(let he=0;he<L;he++){const _e=I[he];A=A.concat(_e)}function H(he,_e,ye){return _e||$e("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(_e,ye)}const W=A.length;function $(he,_e,ye){let Se,Ee,Qe;const Je=he.x-_e.x,et=he.y-_e.y,rt=ye.x-he.x,k=ye.y-he.y,St=Je*Je+et*et,pt=Je*k-et*rt;if(Math.abs(pt)>Number.EPSILON){const N=Math.sqrt(St),S=Math.sqrt(rt*rt+k*k),K=_e.x-et/N,te=_e.y+Je/N,ae=ye.x-k/S,O=ye.y+rt/S,Y=((ae-K)*k-(O-te)*rt)/(Je*k-et*rt);Se=K+Je*Y-he.x,Ee=te+et*Y-he.y;const V=Se*Se+Ee*Ee;if(V<=2)return new ge(Se,Ee);Qe=Math.sqrt(V/2)}else{let N=!1;Je>Number.EPSILON?rt>Number.EPSILON&&(N=!0):Je<-Number.EPSILON?rt<-Number.EPSILON&&(N=!0):Math.sign(et)===Math.sign(k)&&(N=!0),N?(Se=-et,Ee=Je,Qe=Math.sqrt(St)):(Se=Je,Ee=et,Qe=Math.sqrt(St/2))}return new ge(Se/Qe,Ee/Qe)}const G=[];for(let he=0,_e=F.length,ye=_e-1,Se=he+1;he<_e;he++,ye++,Se++)ye===_e&&(ye=0),Se===_e&&(Se=0),G[he]=$(F[he],F[ye],F[Se]);const Z=[];let ne,Te=G.concat();for(let he=0,_e=L;he<_e;he++){const ye=I[he];ne=[];for(let Se=0,Ee=ye.length,Qe=Ee-1,Je=Se+1;Se<Ee;Se++,Qe++,Je++)Qe===Ee&&(Qe=0),Je===Ee&&(Je=0),ne[Se]=$(ye[Se],ye[Qe],ye[Je]);Z.push(ne),Te=Te.concat(ne)}let Ce;if(m===0)Ce=Pi.triangulateShape(F,I);else{const he=[],_e=[];for(let ye=0;ye<m;ye++){const Se=ye/m,Ee=d*Math.cos(Se*Math.PI/2),Qe=p*Math.sin(Se*Math.PI/2)+_;for(let Je=0,et=F.length;Je<et;Je++){const rt=H(F[Je],G[Je],Qe);Re(rt.x,rt.y,-Ee),Se===0&&he.push(rt)}for(let Je=0,et=L;Je<et;Je++){const rt=I[Je];ne=Z[Je];const k=[];for(let St=0,pt=rt.length;St<pt;St++){const N=H(rt[St],ne[St],Qe);Re(N.x,N.y,-Ee),Se===0&&k.push(N)}Se===0&&_e.push(k)}}Ce=Pi.triangulateShape(he,_e)}const je=Ce.length,Xe=p+_;for(let he=0;he<W;he++){const _e=u?H(A[he],Te[he],Xe):A[he];v?(E.copy(w.normals[0]).multiplyScalar(_e.x),b.copy(w.binormals[0]).multiplyScalar(_e.y),x.copy(T[0]).add(E).add(b),Re(x.x,x.y,x.z)):Re(_e.x,_e.y,0)}for(let he=1;he<=h;he++)for(let _e=0;_e<W;_e++){const ye=u?H(A[_e],Te[_e],Xe):A[_e];v?(E.copy(w.normals[he]).multiplyScalar(ye.x),b.copy(w.binormals[he]).multiplyScalar(ye.y),x.copy(T[he]).add(E).add(b),Re(x.x,x.y,x.z)):Re(ye.x,ye.y,f/h*he)}for(let he=m-1;he>=0;he--){const _e=he/m,ye=d*Math.cos(_e*Math.PI/2),Se=p*Math.sin(_e*Math.PI/2)+_;for(let Ee=0,Qe=F.length;Ee<Qe;Ee++){const Je=H(F[Ee],G[Ee],Se);Re(Je.x,Je.y,f+ye)}for(let Ee=0,Qe=I.length;Ee<Qe;Ee++){const Je=I[Ee];ne=Z[Ee];for(let et=0,rt=Je.length;et<rt;et++){const k=H(Je[et],ne[et],Se);v?Re(k.x,k.y+T[h-1].y,T[h-1].x+ye):Re(k.x,k.y,f+ye)}}}tt(),se();function tt(){const he=s.length/3;if(u){let _e=0,ye=W*_e;for(let Se=0;Se<je;Se++){const Ee=Ce[Se];Ve(Ee[2]+ye,Ee[1]+ye,Ee[0]+ye)}_e=h+m*2,ye=W*_e;for(let Se=0;Se<je;Se++){const Ee=Ce[Se];Ve(Ee[0]+ye,Ee[1]+ye,Ee[2]+ye)}}else{for(let _e=0;_e<je;_e++){const ye=Ce[_e];Ve(ye[2],ye[1],ye[0])}for(let _e=0;_e<je;_e++){const ye=Ce[_e];Ve(ye[0]+W*h,ye[1]+W*h,ye[2]+W*h)}}n.addGroup(he,s.length/3-he,0)}function se(){const he=s.length/3;let _e=0;ce(F,_e),_e+=F.length;for(let ye=0,Se=I.length;ye<Se;ye++){const Ee=I[ye];ce(Ee,_e),_e+=Ee.length}n.addGroup(he,s.length/3-he,1)}function ce(he,_e){let ye=he.length;for(;--ye>=0;){const Se=ye;let Ee=ye-1;Ee<0&&(Ee=he.length-1);for(let Qe=0,Je=h+m*2;Qe<Je;Qe++){const et=W*Qe,rt=W*(Qe+1),k=_e+Se+et,St=_e+Ee+et,pt=_e+Ee+rt,N=_e+Se+rt;Ne(k,St,pt,N)}}}function Re(he,_e,ye){l.push(he),l.push(_e),l.push(ye)}function Ve(he,_e,ye){nt(he),nt(_e),nt(ye);const Se=s.length/3,Ee=M.generateTopUV(n,s,Se-3,Se-2,Se-1);gt(Ee[0]),gt(Ee[1]),gt(Ee[2])}function Ne(he,_e,ye,Se){nt(he),nt(_e),nt(Se),nt(_e),nt(ye),nt(Se);const Ee=s.length/3,Qe=M.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);gt(Qe[0]),gt(Qe[1]),gt(Qe[3]),gt(Qe[1]),gt(Qe[2]),gt(Qe[3])}function nt(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function gt(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ly(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qc[s.type]().fromJSON(s)),new Rh(n,e.options)}}const oy={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ge(r,a),new ge(o,l),new ge(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ge(a,1-l),new ge(c,1-f),new ge(u,1-p),new ge(_,1-g)]:[new ge(o,1-l),new ge(h,1-f),new ge(d,1-p),new ge(m,1-g)]}};function ly(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Jo extends Gs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Jo(e.radius,e.detail)}}class Ch extends ot{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,f=new C,u=new ge,d=new C,p=new C,_=new C;let m=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let M=0;M<=t;M++){const T=n+M*h*s,v=Math.sin(T),w=Math.cos(T);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*v,f.y=e[b].y,f.z=e[b].x*w,a.push(f.x,f.y,f.z),u.x=M/t,u.y=b/(e.length-1),o.push(u.x,u.y);const E=l[3*b+0]*v,x=l[3*b+1],y=l[3*b+0]*w;c.push(E,x,y)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){const v=T+M*e.length,w=v,b=v+e.length,E=v+e.length+1,x=v+1;r.push(w,b,x),r.push(E,x,b)}this.setIndex(r),this.setAttribute("position",new He(a,3)),this.setAttribute("uv",new He(o,2)),this.setAttribute("normal",new He(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ch(e.points,e.segments,e.phiStart,e.phiLength)}}class Ba extends Gs{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ba(e.radius,e.detail)}}class Ws extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const M=g*u-a;for(let T=0;T<c;T++){const v=T*f-r;p.push(v,-M,0),_.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const T=M+c*g,v=M+c*(g+1),w=M+1+c*(g+1),b=M+1+c*g;d.push(T,v,b),d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(_,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ih extends ot{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let f=e;const u=(t-e)/s,d=new C,p=new ge;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let _=0;_<s;_++){const m=_*(n+1);for(let g=0;g<n;g++){const M=g+m,T=M,v=M+n+1,w=M+n+2,b=M+1;o.push(T,v,b),o.push(v,w,b)}}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ih(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ph extends ot{constructor(e=new $o([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(a,2));function c(h){const f=s.length/3,u=h.extractPoints(t);let d=u.shape;const p=u.holes;Pi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const M=p[m];Pi.isClockWise(M)===!0&&(p[m]=M.reverse())}const _=Pi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const M=p[m];d=d.concat(M)}for(let m=0,g=d.length;m<g;m++){const M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,g=_.length;m<g;m++){const M=_[m],T=M[0]+f,v=M[1]+f,w=M[2]+f;n.push(T,v,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return cy(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new Ph(n,e.curveSegments)}}function cy(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Xs extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new C,u=new C,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){const M=[],T=g/n,v=a+T*o,w=e*Math.cos(v),b=Math.sqrt(e*e-w*w);let E=0;g===0&&a===0?E=.5/t:g===n&&l===Math.PI&&(E=-.5/t);for(let x=0;x<=t;x++){const y=x/t,A=s+y*r;f.x=-b*Math.cos(A),f.y=w,f.z=b*Math.sin(A),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(y+E,1-T),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){const T=h[g][M+1],v=h[g][M],w=h[g+1][M],b=h[g+1][M+1];(g!==0||a>0)&&d.push(T,v,b),(g!==n-1||l<Math.PI)&&d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(_,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Lh extends Gs{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Lh(e.radius,e.detail)}}class jo extends ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],f=[],u=new C,d=new C,p=new C;for(let _=0;_<=n;_++){const m=a+_/n*o;for(let g=0;g<=s;g++){const M=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(M),d.y=(e+t*Math.cos(m))*Math.sin(M),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){const g=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(g,M,v),l.push(M,T,v)}this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Nh extends ot{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);const o=[],l=[],c=[],h=[],f=new C,u=new C,d=new C,p=new C,_=new C,m=new C,g=new C;for(let T=0;T<=n;++T){const v=T/n*r*Math.PI*2;M(v,r,a,e,d),M(v+.01,r,a,e,p),m.subVectors(p,d),g.addVectors(p,d),_.crossVectors(m,g),g.crossVectors(_,m),_.normalize(),g.normalize();for(let w=0;w<=s;++w){const b=w/s*Math.PI*2,E=-t*Math.cos(b),x=t*Math.sin(b);f.x=d.x+(E*g.x+x*_.x),f.y=d.y+(E*g.y+x*_.y),f.z=d.z+(E*g.z+x*_.z),l.push(f.x,f.y,f.z),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(T/n),h.push(w/s)}}for(let T=1;T<=n;T++)for(let v=1;v<=s;v++){const w=(s+1)*(T-1)+(v-1),b=(s+1)*T+(v-1),E=(s+1)*T+v,x=(s+1)*(T-1)+v;o.push(w,b,x),o.push(b,E,x)}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2));function M(T,v,w,b,E){const x=Math.cos(T),y=Math.sin(T),A=w/v*T,I=Math.cos(A);E.x=b*(2+I)*.5*x,E.y=b*(2+I)*y*.5,E.z=b*Math.sin(A)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nh(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Dh extends ot{constructor(e=new Qf(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new C,l=new C,c=new ge;let h=new C;const f=[],u=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(d,2));function _(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),M(),g()}function m(T){h=e.getPointAt(T/t,h);const v=a.normals[T],w=a.binormals[T];for(let b=0;b<=s;b++){const E=b/s*Math.PI*2,x=Math.sin(E),y=-Math.cos(E);l.x=y*v.x+x*w.x,l.y=y*v.y+x*w.y,l.z=y*v.z+x*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=t;T++)for(let v=1;v<=s;v++){const w=(s+1)*(T-1)+(v-1),b=(s+1)*T+(v-1),E=(s+1)*T+v,x=(s+1)*(T-1)+v;p.push(w,b,x),p.push(b,E,x)}}function M(){for(let T=0;T<=t;T++)for(let v=0;v<=s;v++)c.x=T/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Dh(new qc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class eg extends ot{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,s=new C,r=new C;if(e.index!==null){const a=e.attributes.position,o=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){const f=l[c],u=f.start,d=f.count;for(let p=u,_=u+d;p<_;p+=3)for(let m=0;m<3;m++){const g=o.getX(p+m),M=o.getX(p+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,M),Lp(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){const h=3*o+c,f=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),Lp(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new He(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Lp(i,e,t){const n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var Np=Object.freeze({__proto__:null,BoxGeometry:ys,CapsuleGeometry:Ms,CircleGeometry:Th,ConeGeometry:Zo,CylinderGeometry:$i,DodecahedronGeometry:Eh,EdgesGeometry:W0,ExtrudeGeometry:Rh,IcosahedronGeometry:Jo,LatheGeometry:Ch,OctahedronGeometry:Ba,PlaneGeometry:Ws,PolyhedronGeometry:Gs,RingGeometry:Ih,ShapeGeometry:Ph,SphereGeometry:Xs,TetrahedronGeometry:Lh,TorusGeometry:jo,TorusKnotGeometry:Nh,TubeGeometry:Dh,WireframeGeometry:eg});class tg extends un{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ae(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function Ta(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Dp(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Dp(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Fn(i){const e={};for(let t=0;t<i.length;t++){const n=Ta(i[t]);for(const s in n)e[s]=n[s]}return e}function Dp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hy(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ng(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const ig={clone:Ta,merge:Fn};var uy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uy,this.fragmentShader=fy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ta(e.uniforms),this.uniformsGroups=hy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class td extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class li extends un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ms,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yi extends li{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class sg extends un{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ae(16777215),this.specular=new Ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ms,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Vo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rg extends un{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ae(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ms,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class ag extends un{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ms,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class og extends un{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ms,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Vo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nd extends un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class id extends un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class lg extends un{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ae(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ms,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cg extends Nn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function Ri(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function So(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function hg(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Qu(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function ug(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function dy(i,e,t,n,s=30){const r=i.clone();r.name=e;const a=[];for(let l=0;l<r.tracks.length;++l){const c=r.tracks[l],h=c.getValueSize(),f=[],u=[];for(let d=0;d<c.times.length;++d){const p=c.times[d]*s;if(!(p<t||p>=n)){f.push(c.times[d]);for(let _=0;_<h;++_)u.push(c.values[d*h+_])}}f.length!==0&&(c.times=Ri(f,c.times.constructor),c.values=Ri(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function py(i,e=0,t=i,n=30){n<=0&&(n=30);const s=t.tracks.length,r=e/n;for(let a=0;a<s;++a){const o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;const c=i.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0;const f=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let u=0;const d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);const p=o.times.length-1;let _;if(r<=o.times[0]){const g=h,M=f-h;_=o.values.slice(g,M)}else if(r>=o.times[p]){const g=p*f+h,M=g+f-h;_=o.values.slice(g,M)}else{const g=o.createInterpolant(),M=h,T=f-h;g.evaluate(r),_=g.resultBuffer.slice(M,T)}l==="quaternion"&&new Wt().fromArray(_).normalize().conjugate().toArray(_);const m=c.times.length;for(let g=0;g<m;++g){const M=g*d+u;if(l==="quaternion")Wt.multiplyQuaternionsFlat(c.values,M,_,0,c.values,M);else{const T=d-u*2;for(let v=0;v<T;++v)c.values[M+v]-=_[v]}}}return i.blendMode=Bf,i}class my{static convertArray(e,t){return Ri(e,t)}static isTypedArray(e){return N0(e)}static hasTangents(e){return So(e)}static getKeyframeOrder(e){return hg(e)}static sortedArray(e,t,n){return Qu(e,t,n)}static flattenJSON(e,t,n,s){ug(e,t,n,s)}static subclip(e,t,n,s,r=30){return dy(e,t,n,s,r)}static makeClipAdditive(e,t=0,n=e,s=30){return py(e,t,n,s)}}class Er{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class fg extends Er{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mr,endingEnd:mr}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gr:r=e,o=2*t-n;break;case Ro:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gr:a=e,l=2*n-t;break;case Ro:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,T=(-1-d)*m+(1.5+d)*_+.5*p,v=d*m-d*_;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+M*a[c+w]+T*a[l+w]+v*a[f+w];return r}}class sd extends Er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}}class dg extends Er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class pg extends Er{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){const p=(n-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}const u=o*2,d=e-1;for(let p=0;p!==o;++p){const _=a[c+p],m=a[l+p],g=d*u+p*2,M=f[g],T=f[g+1],v=e*u+p*2,w=h[v],b=h[v+1],E=xy(n,t,M,w,s);r[p]=mg(E,_,T,b,m)}return r}}function mg(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function gy(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function xy(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=mg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=gy(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Mi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ri(t,this.TimeBufferType),this.values=Ri(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ri(e.times,Array),values:Ri(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),So(e.settings)&&(n.settings={inTangents:Ri(e.settings.inTangents,Array),outTangents:Ri(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new pg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case Ma:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth;break;case Ku:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return ec;case this.InterpolantFactoryMethodBezier:return Ku}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;So(this.settings)&&(Up(this.settings.inTangents,e),Up(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&N0(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ec,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){const _=t[f+p];if(_!==t[u+p]||_!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,So(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Up(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Ma;class Ar extends Mi{constructor(e,t,n){super(e,t,n)}}Ar.prototype.ValueTypeName="bool";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=ya;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;class rd extends Mi{constructor(e,t,n,s){super(e,t,n,s)}}rd.prototype.ValueTypeName="color";class Ea extends Mi{constructor(e,t,n,s){super(e,t,n,s)}}Ea.prototype.ValueTypeName="number";class gg extends Er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Wt.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Aa extends Mi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new gg(this.times,this.values,this.getValueSize(),e)}}Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;class Rr extends Mi{constructor(e,t,n){super(e,t,n)}}Rr.prototype.ValueTypeName="string";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=ya;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;class Fo extends Mi{constructor(e,t,n,s){super(e,t,n,s)}}Fo.prototype.ValueTypeName="vector";class Ra{constructor(e="",t=-1,n=[],s=dh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(vy(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Mi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=hg(l);l=Qu(l,1,h),c=Qu(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ea(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const f=h[1];let u=s[f];u||(s[f]=u=[]),u.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function _y(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ea;case"vector":case"vector2":case"vector3":case"vector4":return Fo;case"color":return rd;case"quaternion":return Aa;case"bool":case"boolean":return Ar;case"string":return Rr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function vy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=_y(i.type);if(i.times===void 0){const n=[],s=[];ug(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),So(i.settings)&&(t.settings={inTangents:Ri(i.settings.inTangents,Float32Array),outTangents:Ri(i.settings.outTangents,Float32Array)}),t}const Xi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Fp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Fp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Fp(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class ad{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const xg=new ad;class Wn{constructor(e){this.manager=e!==void 0?e:xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Wn.DEFAULT_MATERIAL_NAME="__DEFAULT";const is={};class yy extends Error{constructor(e,t){super(e),this.response=t}}class Fi extends Wn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Xi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(is[e]!==void 0){is[e].push({onLoad:t,onProgress:n,onError:s});return}is[e]=[],is[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=is[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0;let _=0;const m=new ReadableStream({start(g){M();function M(){f.read().then(({done:T,value:v})=>{if(T)g.close();else{_+=v.byteLength;const w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let b=0,E=h.length;b<E;b++){const x=h[b];x.onProgress&&x.onProgress(w)}g.enqueue(v),M()}},T=>{g.error(T)})}}});return new Response(m)}else throw new yy(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Xi.add(`file:${e}`,c);const h=is[e];delete is[e];for(let f=0,u=h.length;f<u;f++){const d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=is[e];if(h===void 0)throw this.manager.itemError(e),c;delete is[e];for(let f=0,u=h.length;f<u;f++){const d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class My extends Wn{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new Fi(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):$e(l),r.manager.itemError(e)}},n,s)}parse(e){const t=[];for(let n=0;n<e.length;n++){const s=Ra.parse(e[n]);t.push(s)}return t}}class by extends Wn{constructor(e){super(e)}load(e,t,n,s){const r=this,a=[],o=new wh,l=new Fi(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(f){l.load(e[f],function(u){const d=r.parse(u,!0);a[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=Ht),o.image=a,o.format=d.format,o.needsUpdate=!0,t&&t(o))},n,s)}if(Array.isArray(e))for(let f=0,u=e.length;f<u;++f)h(f);else l.load(e,function(f){const u=r.parse(f,!0);if(u.isCubemap){const d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let _=0;_<u.mipmapCount;_++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+_]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=Ht),o.format=u.format,o.needsUpdate=!0,t&&t(o)},n,s);return o}}const Kr=new WeakMap;class Oo extends Wn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Xi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Kr.get(a);f===void 0&&(f=[],Kr.set(a,f)),f.push({onLoad:t,onError:s})}return a}const o=Io("img");function l(){h(),t&&t(this);const f=Kr.get(this)||[];for(let u=0;u<f.length;u++){const d=f[u];d.onLoad&&d.onLoad(this)}Kr.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Xi.remove(`image:${e}`);const u=Kr.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onError&&p.onError(f)}Kr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Sy extends Wn{constructor(e){super(e)}load(e,t,n,s){const r=new Ko;r.colorSpace=an;const a=new Oo(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,s)}for(let c=0;c<e.length;++c)l(c);return r}}class wy extends Wn{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new xi,o=new Fi(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):$e(h);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){const t=new xi;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:zn,e.wrapT=t.wrapT!==void 0?t.wrapT:zn,e.magFilter=t.magFilter!==void 0?t.magFilter:Ht,e.minFilter=t.minFilter!==void 0?t.minFilter:Ht,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=mi),t.mipmapCount===1&&(e.minFilter=Ht),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}}class _g extends Wn{constructor(e){super(e)}load(e,t,n,s){const r=new Zt,a=new Oo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class qs extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class od extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const bu=new it,Op=new C,Bp=new C;class Uh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Op.setFromMatrixPosition(e.matrixWorld),t.position.copy(Op),Bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===yr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Hl=new C,Vl=new Wt,Vi=new C;class Fh extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hl,Vl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Vl,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Hl,Vl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Vl,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Cs=new C,zp=new ge,kp=new ge;class dn extends Fh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,zp,kp),t.subVectors(kp,zp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ty extends Uh{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=ba*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class ld extends qs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ty}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Ey extends Uh{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}}class cd extends qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ey}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class za extends Fh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ay extends Uh{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qo extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Ay}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class vg extends qs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class yg extends qs{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}class hd{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new C)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*s),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*s)),t.addScaledVector(a[5],1.092548*(s*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-s*s)),t}getIrradianceAt(e,t){const n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*s),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*s),t.addScaledVector(a[5],2*.429043*s*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-s*s)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(e,t+s*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(e,t+s*3);return e}static getBasisAt(e,t){const n=e.x,s=e.y,r=e.z;t[0]=.282095,t[1]=.488603*s,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*s,t[5]=1.092548*s*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-s*s)}}class Mg extends qs{constructor(e=new hd,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}const Hp={};class Oh extends Wn{constructor(e){super(e),this.textures={}}load(e,t,n,s){const r=this,a=new Fi(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):$e(l),r.manager.itemError(e)}},n,s)}parse(e){const t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return Oh.createMaterialFromType(e)}static createMaterialFromType(e){const n={ShadowMaterial:tg,SpriteMaterial:Tr,RawShaderMaterial:td,ShaderMaterial:Ln,PointsMaterial:Sh,MeshPhysicalMaterial:yi,MeshStandardMaterial:li,MeshPhongMaterial:sg,MeshToonMaterial:rg,MeshNormalMaterial:ag,MeshLambertMaterial:og,MeshDepthMaterial:nd,MeshDistanceMaterial:id,MeshBasicMaterial:nn,MeshMatcapMaterial:lg,LineDashedMaterial:cg,LineBasicMaterial:Nn,Material:un,...Hp}[e];let s;return n===void 0?(us(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),s=new un):s=new n,s}static registerMaterial(e,t){Hp[e]=t}}class Fs{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class bg extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Sg extends Wn{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new Fi(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):$e(l),r.manager.itemError(e)}},n,s)}parse(e){const t={},n={};function s(d,p){if(t[p]!==void 0)return t[p];const m=d.interleavedBuffers[p],g=r(d,m.buffer),M=sa(m.type,g),T=new Xo(M,m.stride);return T.uuid=m.uuid,m.usage!==void 0&&T.setUsage(m.usage),t[p]=T,T}function r(d,p){if(n[p]!==void 0)return n[p];const m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}const a=e.isInstancedBufferGeometry?new bg:new ot,o=e.data.index;if(o!==void 0){const d=sa(o.type,o.array);a.setIndex(new vt(d,1))}const l=e.data.attributes;for(const d in l){const p=l[d];let _;if(p.isInterleavedBufferAttribute){const m=s(e.data,p.data);_=new Hs(m,p.itemSize,p.offset,p.normalized)}else{const m=sa(p.type,p.array),g=p.isInstancedBufferAttribute?Ui:vt;_=new g(m,p.itemSize,p.normalized)}p.name!==void 0&&(_.name=p.name),p.usage!==void 0&&_.setUsage(p.usage),p.gpuType!==void 0&&(_.gpuType=p.gpuType),a.setAttribute(d,_)}const c=e.data.morphAttributes;if(c)for(const d in c){const p=c[d],_=[];for(let m=0,g=p.length;m<g;m++){const M=p[m];let T;if(M.isInterleavedBufferAttribute){const v=s(e.data,M.data);T=new Hs(v,M.itemSize,M.offset,M.normalized)}else{const v=sa(M.type,M.array);T=new vt(v,M.itemSize,M.normalized)}M.name!==void 0&&(T.name=M.name),M.usage!==void 0&&T.setUsage(M.usage),M.gpuType!==void 0&&(T.gpuType=M.gpuType),_.push(T)}a.morphAttributes[d]=_}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);const f=e.data.groups||e.data.drawcalls||e.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){const _=f[d];a.addGroup(_.start,_.count,_.materialIndex)}const u=e.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new Mn().fromJSON(u)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}}const Su={};class Ry extends Wn{constructor(e){super(e)}load(e,t,n,s){const r=this,a=this.path===""?Fs.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;const o=new Fi(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(f){s!==void 0&&s(f),$e("ObjectLoader: Can't parse "+e+".",f.message);return}const h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+e)),$e("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,s)}async loadAsync(e,t){const n=this,s=this.path===""?Fs.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||s;const r=new Fi(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);const a=await r.loadAsync(e,t);let o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}const l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){const n=this.parseAnimations(e.animations),s=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,s),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let f=!1;for(const u in a)if(a[u].data instanceof HTMLImageElement){f=!0;break}f===!1&&t(c)}return c}async parseAsync(e){const t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,s,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){Su[e]=t}parseShapes(e){const t={};if(e!==void 0)for(let n=0,s=e.length;n<s;n++){const r=new $o().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){const n={},s={};if(t.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){const o=new qo().fromJSON(e[r],s);n[o.uuid]=o}return n}parseGeometries(e,t){const n={};if(e!==void 0){const s=new Sg;for(let r=0,a=e.length;r<a;r++){let o;const l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(l);break;default:l.type in Np?o=Np[l.type].fromJSON(l,t):l.type in Su?o=Su[l.type].fromJSON(l,t):Pe(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){const n={},s={};if(e!==void 0){const r=new Oh;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){const l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),s[l.uuid]=n[l.uuid]}}return s}parseAnimations(e){const t={};if(e!==void 0)for(let n=0;n<e.length;n++){const s=e[n],r=Ra.parse(s);t[r.uuid]=r}return t}parseImages(e,t){const n=this,s={};let r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){const c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:sa(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){const l=new ad(t);r=new Oo(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){const f=e[c],u=f.url;if(Array.isArray(u)){const d=[];for(let p=0,_=u.length;p<_;p++){const m=u[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new xi(g.data,g.width,g.height)))}s[f.uuid]=new hs(d)}else{const d=o(f.url);s[f.uuid]=new hs(d)}}}return s}async parseImagesAsync(e){const t=this,n={};let s;async function r(a){if(typeof a=="string"){const o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await s.loadAsync(l)}else return a.data?{data:sa(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){s=new Oo(this.manager),s.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){const l=e[a],c=l.url;if(Array.isArray(c)){const h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new xi(p.data,p.width,p.height)))}n[l.uuid]=new hs(h)}else{const h=await r(l.url);n[l.uuid]=new hs(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(Pe("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}const s={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){const o=e[r];o.image===void 0&&Pe('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&Pe("ObjectLoader: Undefined image",o.image);const l=t[o.image],c=l.data;let h;Array.isArray(c)?(h=new Ko,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new xi:h=new Zt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,Cy)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Vp),h.wrapT=n(o.wrap[1],Vp)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Gp)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Gp)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),s[o.uuid]=h}return s}parseObject(e,t,n,s,r){let a;function o(u){return t[u]===void 0&&Pe("ObjectLoader: Undefined geometry",u),t[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){const d=[];for(let p=0,_=u.length;p<_;p++){const m=u[p];n[m]===void 0&&Pe("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[u]===void 0&&Pe("ObjectLoader: Undefined material",u),n[u]}}function c(u){return s[u]===void 0&&Pe("ObjectLoader: Undefined texture",u),s[u]}let h,f;switch(e.type){case"Scene":a=new Vf,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new Ae(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Wo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new yh(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new dn(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new za(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new vg(e.color,e.intensity);break;case"DirectionalLight":a=new Qo(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new cd(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new yg(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new ld(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"";break;case"HemisphereLight":a=new od(e.color,e.groundColor,e.intensity);break;case"LightProbe":const u=new hd().fromArray(e.sh);a=new Mg(u,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),f=l(e.material),a=new Xf(h,f),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),f=l(e.material),a=new bt(h,f);break;case"InstancedMesh":h=o(e.geometry),f=l(e.material);const d=e.count,p=e.instanceMatrix,_=e.instanceColor;a=new Us(h,f,d),a.instanceMatrix=new Ui(new Float32Array(p.array),16),_!==void 0&&(a.instanceColor=new Ui(new Float32Array(_.array),_.itemSize));break;case"BatchedMesh":h=o(e.geometry),f=l(e.material),a=new H0(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,f),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(m=>{let g=null,M=null;return m.boundingBox!==void 0&&(g=new wn().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(M=new Mn().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:M}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e._availableInstanceIds,a._availableGeometryIds=e._availableGeometryIds,a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Mn().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new wn().fromJSON(e.boundingBox));break;case"LOD":a=new k0;break;case"Line":a=new gs(o(e.geometry),l(e.material));break;case"LineLoop":a=new qf(o(e.geometry),l(e.material));break;case"LineSegments":a=new Bi(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new Yo(o(e.geometry),l(e.material));break;case"Sprite":a=new Fa(l(e.material));break;case"Group":a=new Cn;break;case"Bone":a=new Mh;break;default:a=new At}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.pivot!==void 0&&(a.pivot=new C().fromArray(e.pivot)),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){const u=e.children;for(let d=0;d<u.length;d++)a.add(this.parseObject(u[d],t,n,s,r))}if(e.animations!==void 0){const u=e.animations;for(let d=0;d<u.length;d++){const p=u[d];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);const u=e.levels;for(let d=0;d<u.length;d++){const p=u[d],_=a.getObjectByProperty("uuid",p.object);_!==void 0&&a.addLevel(_,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){const s=t[n.skeleton];s===void 0?Pe("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){const n=t.target,s=e.getObjectByProperty("uuid",n);s!==void 0?t.target=s:t.target=new At}})}}const Cy={UVMapping:rh,CubeReflectionMapping:Ki,CubeRefractionMapping:Os,EquirectangularReflectionMapping:po,EquirectangularRefractionMapping:mo,CubeUVReflectionMapping:Ua},Vp={RepeatWrapping:Bs,ClampToEdgeWrapping:zn,MirroredRepeatWrapping:xa},Gp={NearestFilter:Qt,NearestMipmapNearestFilter:ah,NearestMipmapLinearFilter:pr,LinearFilter:Ht,LinearMipmapNearestFilter:ha,LinearMipmapLinearFilter:mi},wu=new WeakMap;class wg extends Wn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Xi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{wu.has(a)===!0?(s&&s(wu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Xi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),wu.set(l,c),Xi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Xi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}let Gl;class ud{static getContext(){return Gl===void 0&&(Gl=new(window.AudioContext||window.webkitAudioContext)),Gl}static setContext(e){Gl=e}}class Iy extends Wn{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new Fi(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{const c=l.slice(0),h=ud.getContext(),f=e+"#decode";r.manager.itemStart(f),h.decodeAudioData(c,function(u){t(u),r.manager.itemEnd(f)}).catch(function(u){o(u),r.manager.itemEnd(f)})}catch(c){o(c)}},n,s);function o(l){s?s(l):$e(l),r.manager.itemError(e)}}}const Wp=new it,Xp=new it,nr=new it;class Py{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new dn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new dn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){const t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,nr.copy(e.projectionMatrix);const s=t.eyeSep/2,r=s*t.near/t.focus,a=t.near*Math.tan(vr*t.fov*.5)/t.zoom;let o,l;Xp.elements[12]=-s,Wp.elements[12]=s,o=-a*t.aspect+r,l=a*t.aspect+r,nr.elements[0]=2*t.near/(l-o),nr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(nr),o=-a*t.aspect-r,l=a*t.aspect-r,nr.elements[0]=2*t.near/(l-o),nr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(nr)}this.cameraL.matrix.copy(e.matrixWorld).multiply(Xp),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(Wp),this.cameraR.matrixWorldNeedsUpdate=!0}}const Zr=-90,$r=1;class Tg extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(Zr,$r,e,t);s.layers=this.layers,this.add(s);const r=new dn(Zr,$r,e,t);r.layers=this.layers,this.add(r);const a=new dn(Zr,$r,e,t);a.layers=this.layers,this.add(a);const o=new dn(Zr,$r,e,t);o.layers=this.layers,this.add(o);const l=new dn(Zr,$r,e,t);l.layers=this.layers,this.add(l);const c=new dn(Zr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Eg extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Ag{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ly.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Ly(){this._document.hidden===!1&&this.reset()}const ir=new C,Tu=new Wt,Ny=new C,sr=new C,rr=new C;class Dy extends At{constructor(){super(),this.type="AudioListener",this.context=ud.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Ag}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();const t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(ir,Tu,Ny),sr.set(0,0,-1).applyQuaternion(Tu),rr.set(0,1,0).applyQuaternion(Tu),t.positionX){const n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ir.x,n),t.positionY.linearRampToValueAtTime(ir.y,n),t.positionZ.linearRampToValueAtTime(ir.z,n),t.forwardX.linearRampToValueAtTime(sr.x,n),t.forwardY.linearRampToValueAtTime(sr.y,n),t.forwardZ.linearRampToValueAtTime(sr.z,n),t.upX.linearRampToValueAtTime(rr.x,n),t.upY.linearRampToValueAtTime(rr.y,n),t.upZ.linearRampToValueAtTime(rr.z,n)}else t.setPosition(ir.x,ir.y,ir.z),t.setOrientation(sr.x,sr.y,sr.z,rr.x,rr.y,rr.z)}}class Rg extends At{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Pe("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Pe("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Pe("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Pe("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Pe("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Pe("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Pe("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Pe("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}}const ar=new C,qp=new Wt,Uy=new C,or=new C;class Fy extends Rg{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(ar,qp,Uy),or.set(0,0,1).applyQuaternion(qp);const t=this.panner;if(t.positionX){const n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(ar.x,n),t.positionY.linearRampToValueAtTime(ar.y,n),t.positionZ.linearRampToValueAtTime(ar.z,n),t.orientationX.linearRampToValueAtTime(or.x,n),t.orientationY.linearRampToValueAtTime(or.y,n),t.orientationZ.linearRampToValueAtTime(or.z,n)}else t.setPosition(ar.x,ar.y,ar.z),t.setOrientation(or.x,or.y,or.z)}}class Oy{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0;const t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}}class Cg{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Wt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;Wt.multiplyQuaternionsFlat(e,a,e,t,e,n),Wt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const fd="\\[\\]\\.:\\/",By=new RegExp("["+fd+"]","g"),dd="[^"+fd+"]",zy="[^"+fd.replace("\\.","")+"]",ky=/((?:WC+[\/:])*)/.source.replace("WC",dd),Hy=/(WCOD+)?/.source.replace("WCOD",zy),Vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),Gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),Wy=new RegExp("^"+ky+Hy+Vy+Gy+"$"),Xy=["material","materials","bones","map"];class qy{constructor(e,t,n){const s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Rt{constructor(e,t,n){this.path=t,this.parsedPath=n||Rt.parseTrackName(t),this.node=Rt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Rt.Composite(e,t,n):new Rt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(By,"")}static parseTrackName(e){const t=Wy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Xy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Rt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Rt.Composite=qy;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Yy{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ai(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const e={};this._indicesByUUID=e;for(let n=0,s=arguments.length;n!==s;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){const e=this._objects,t=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length;let o,l=e.length,c=this.nCachedObjects_;for(let h=0,f=arguments.length;h!==f;++h){const u=arguments[h],d=u.uuid;let p=t[d];if(p===void 0){p=l++,t[d]=p,e.push(u);for(let _=0,m=a;_!==m;++_)r[_].push(new Rt(u,n[_],s[_]))}else if(p<c){o=e[p];const _=--c,m=e[_];t[m.uuid]=p,e[p]=m,t[d]=_,e[_]=u;for(let g=0,M=a;g!==M;++g){const T=r[g],v=T[_];let w=T[p];T[p]=v,w===void 0&&(w=new Rt(u,n[g],s[g])),T[_]=w}}else e[p]!==o&&$e("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length;let r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){const l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){const f=r++,u=e[f];t[u.uuid]=h,e[h]=u,t[c]=f,e[f]=l;for(let d=0,p=s;d!==p;++d){const _=n[d],m=_[f],g=_[h];_[h]=m,_[f]=g}}}this.nCachedObjects_=r}uncache(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length;let r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){const c=arguments[o],h=c.uuid,f=t[h];if(f!==void 0)if(delete t[h],f<r){const u=--r,d=e[u],p=--a,_=e[p];f!==u&&(t[d.uuid]=f),e[f]=d,u!==p&&(t[_.uuid]=u),e[u]=_,e.pop();for(let m=0,g=s;m!==g;++m){const M=n[m],T=M[u],v=M[p];M[f]=T,M[u]=v,M.pop()}}else{const u=--a,d=e[u];f!==u&&(t[d.uuid]=f),e[f]=d,e.pop();for(let p=0,_=s;p!==_;++p){const m=n[p];m[f]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){const n=this._bindingsIndicesByPath;let s=n[e];const r=this._bindings;if(s!==void 0)return r[s];const a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,f=new Array(c);s=r.length,n[e]=s,a.push(e),o.push(t),r.push(f);for(let u=h,d=l.length;u!==d;++u){const p=l[u];f[u]=new Rt(p,e,t)}return f}unsubscribe_(e){const t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){const s=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=s[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),s[n]=s[o],s.pop()}}}class Ig{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:mr,endingEnd:mr};for(let c=0;c!==a;++c){const h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=M0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Bf:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case dh:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===b0;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Of){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=gr,s.endingEnd=gr):(e?s.endingStart=this.zeroSlopeAtStart?gr:mr:s.endingStart=Ro,t?s.endingEnd=this.zeroSlopeAtEnd?gr:mr:s.endingEnd=Ro)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const Ky=new Float32Array(1);class Yc extends Oi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let f=0;f!==r;++f){const u=s[f],d=u.name;let p=h[d];if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}const _=t&&t._propertyBindings[f].binding.parsedPath;p=new Cg(Rt.create(n,d,_),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const f=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete f[u],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new sd(new Float32Array(2),new Float32Array(2),1,Ky),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?Ra.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=dh),l!==void 0){const f=l.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new Ig(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?Ra.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class Zy extends Hf{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){const a=new _h(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(s)}}class pd{constructor(e){this.value=e}clone(){return new pd(this.value.clone===void 0?this.value:this.value.clone())}}let $y=0;class Jy extends Oi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:$y++}),this.name="",this.usage=gh,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){const t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;const t=e.uniforms;this.uniforms.length=0;for(let n=0,s=t.length;n<s;n++){const r=Array.isArray(t[n])?t[n]:[t[n]];for(let a=0;a<r.length;a++)this.uniforms.push(r[a].clone())}return this}clone(){return new this.constructor().copy(this)}}class jy extends Xo{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class Qy{constructor(e,t,n,s,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}}const Yp=new it;class eM{constructor(e,t,n=0,s=1/0){this.ray=new Oa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yp),this}intersectObject(e,t=!0,n=[]){return ef(e,this,n,t),n.sort(Kp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ef(e[s],this,n,t);return n.sort(Kp),n}}function Kp(i,e){return i.distance-e.distance}function ef(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)ef(r[a],e,t,!0)}}class tM{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Pe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class nM{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class iM{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}}const Ud=class Ud{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ud.prototype.isMatrix2=!0;let tf=Ud;const Zp=new ge;class Pg{constructor(e=new ge(1/0,1/0),t=new ge(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zp.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zp).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const $p=new C,Wl=new C,Jr=new C,jr=new C,Eu=new C,sM=new C,rM=new C;class aM{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){$p.subVectors(e,this.start),Wl.subVectors(this.end,this.start);const n=Wl.dot(Wl);if(n===0)return 0;let r=Wl.dot($p)/n;return t&&(r=at(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=sM,n=rM){const s=10000000000000001e-32;let r,a;const o=this.start,l=e.start,c=this.end,h=e.end;Jr.subVectors(c,o),jr.subVectors(h,l),Eu.subVectors(o,l);const f=Jr.dot(Jr),u=jr.dot(jr),d=jr.dot(Eu);if(f<=s&&u<=s)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(f<=s)r=0,a=d/u,a=at(a,0,1);else{const p=Jr.dot(Eu);if(u<=s)a=0,r=at(-p/f,0,1);else{const _=Jr.dot(jr),m=f*u-_*_;m!==0?r=at((_*d-p*u)/m,0,1):r=0,a=(_*r+d)/u,a<0?(a=0,r=at(-p/f,0,1)):a>1&&(a=1,r=at((_-p)/f,0,1))}}return t.copy(o).addScaledVector(Jr,r),n.copy(l).addScaledVector(jr,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const Jp=new C;class oM extends At{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";const n=new ot,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){const c=a/l*Math.PI*2,h=o/l*Math.PI*2;s.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new He(s,3));const r=new Nn({fog:!1,toneMapped:!1});this.cone=new Bi(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;const e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Jp.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Jp),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const Is=new C,Xl=new it,Au=new it;class lM extends Bi{constructor(e){const t=Lg(e),n=new ot,s=[],r=[];for(let c=0;c<t.length;c++){const h=t[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new He(s,3)),n.setAttribute("color",new He(r,3));const a=new Nn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;const o=new Ae(255),l=new Ae(65280);this.setColors(o,l)}updateMatrixWorld(e){const t=this.bones,n=this.geometry,s=n.getAttribute("position");Au.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){const o=t[r];o.parent&&o.parent.isBone&&(Xl.multiplyMatrices(Au,o.matrixWorld),Is.setFromMatrixPosition(Xl),s.setXYZ(a,Is.x,Is.y,Is.z),Xl.multiplyMatrices(Au,o.parent.matrixWorld),Is.setFromMatrixPosition(Xl),s.setXYZ(a+1,Is.x,Is.y,Is.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){const s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}function Lg(i){const e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(...Lg(i.children[t]));return e}class cM extends bt{constructor(e,t,n){const s=new Xs(t,4,2),r=new nn({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const hM=new C,jp=new Ae,Qp=new Ae;class uM extends At{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const s=new Ba(t);s.rotateY(Math.PI*.5),this.material=new nn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);const r=s.getAttribute("position"),a=new Float32Array(r.count*3);s.setAttribute("color",new vt(a,3)),this.add(new bt(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{const t=e.geometry.getAttribute("color");jp.copy(this.light.color),Qp.copy(this.light.groundColor);for(let n=0,s=t.count;n<s;n++){const r=n<s/2?jp:Qp;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(hM.setFromMatrixPosition(this.light.matrixWorld).negate())}}class fM extends Bi{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ae(n),s=new Ae(s);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=t;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);const _=u===r?n:s;_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3}const h=new ot;h.setAttribute("position",new He(l,3)),h.setAttribute("color",new He(c,3));const f=new Nn({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class dM extends Bi{constructor(e=10,t=16,n=8,s=64,r=4473924,a=8947848){r=new Ae(r),a=new Ae(a);const o=[],l=[];if(t>1)for(let f=0;f<t;f++){const u=f/t*(Math.PI*2),d=Math.sin(u)*e,p=Math.cos(u)*e;o.push(0,0,0),o.push(d,0,p);const _=f&1?r:a;l.push(_.r,_.g,_.b),l.push(_.r,_.g,_.b)}for(let f=0;f<n;f++){const u=f&1?r:a,d=e-e/n*f;for(let p=0;p<s;p++){let _=p/s*(Math.PI*2),m=Math.sin(_)*d,g=Math.cos(_)*d;o.push(m,0,g),l.push(u.r,u.g,u.b),_=(p+1)/s*(Math.PI*2),m=Math.sin(_)*d,g=Math.cos(_)*d,o.push(m,0,g),l.push(u.r,u.g,u.b)}}const c=new ot;c.setAttribute("position",new He(o,3)),c.setAttribute("color",new He(l,3));const h=new Nn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}const em=new C,ql=new C,tm=new C;class pM extends At{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let s=new ot;s.setAttribute("position",new He([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));const r=new Nn({fog:!1,toneMapped:!1});this.lightPlane=new gs(s,r),this.add(this.lightPlane),s=new ot,s.setAttribute("position",new He([0,0,0,0,0,1],3)),this.targetLine=new gs(s,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),em.setFromMatrixPosition(this.light.matrixWorld),ql.setFromMatrixPosition(this.light.target.matrixWorld),tm.subVectors(ql,em),this.lightPlane.lookAt(ql),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(ql),this.targetLine.scale.z=tm.length()}}const Yl=new C,en=new Fh;class mM extends Bi{constructor(e){const t=new ot,n=new Nn({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,_){l(p),l(_)}function l(p){s.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(s.length/3-1)}t.setAttribute("position",new He(s,3)),t.setAttribute("color",new He(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();const c=new Ae(16755200),h=new Ae(16711680),f=new Ae(43775),u=new Ae(16777215),d=new Ae(3355443);this.setColors(c,h,f,u,d)}setColors(e,t,n,s,r){const o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){const e=this.geometry,t=this.pointMap,n=1,s=1;let r,a;if(en.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===ri)r=-1,a=1;else if(this.camera.coordinateSystem===yr)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);rn("c",t,e,en,0,0,r),rn("t",t,e,en,0,0,a),rn("n1",t,e,en,-n,-s,r),rn("n2",t,e,en,n,-s,r),rn("n3",t,e,en,-n,s,r),rn("n4",t,e,en,n,s,r),rn("f1",t,e,en,-n,-s,a),rn("f2",t,e,en,n,-s,a),rn("f3",t,e,en,-n,s,a),rn("f4",t,e,en,n,s,a),rn("u1",t,e,en,n*.7,s*1.1,r),rn("u2",t,e,en,-n*.7,s*1.1,r),rn("u3",t,e,en,0,s*2,r),rn("cf1",t,e,en,-n,0,a),rn("cf2",t,e,en,n,0,a),rn("cf3",t,e,en,0,-s,a),rn("cf4",t,e,en,0,s,a),rn("cn1",t,e,en,-n,0,r),rn("cn2",t,e,en,n,0,r),rn("cn3",t,e,en,0,-s,r),rn("cn4",t,e,en,0,s,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}function rn(i,e,t,n,s,r,a){Yl.set(s,r,a).unproject(n);const o=e[i];if(o!==void 0){const l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Yl.x,Yl.y,Yl.z)}}const Kl=new wn;class gM extends Bi{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new ot;r.setIndex(new vt(n,1)),r.setAttribute("position",new vt(s,3)),super(r,new Nn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Kl.setFromObject(this.object),Kl.isEmpty())return;const e=Kl.min,t=Kl.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class xM extends Bi{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new ot;r.setIndex(new vt(n,1)),r.setAttribute("position",new He(s,3)),super(r,new Nn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class _M extends gs{constructor(e,t=1,n=16776960){const s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new ot;a.setAttribute("position",new He(r,3)),a.computeBoundingSphere(),super(a,new Nn({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;const o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new ot;l.setAttribute("position",new He(o,3)),l.computeBoundingSphere(),this.add(new bt(l,new nn({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const nm=new C;let Zl,Ru;class vM extends At{constructor(e=new C(0,0,1),t=new C(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Zl===void 0&&(Zl=new ot,Zl.setAttribute("position",new He([0,0,0,0,1,0],3)),Ru=new Zo(.5,1,5,1),Ru.translate(0,-.5,0)),this.position.copy(t),this.line=new gs(Zl,new Nn({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new bt(Ru,new nn({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{nm.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle(nm,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class yM extends Bi{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new ot;s.setAttribute("position",new He(t,3)),s.setAttribute("color",new He(n,3));const r=new Nn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,n){const s=new Ae,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class MM{constructor(){this.type="ShapePath",this.color=new Ae,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Lo,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1;const f=c.length;for(let u=0,d=f-1;u<f;d=u++){const p=c[u],_=c[d];p.y>l.y!=_.y>l.y&&l.x<(_.x-p.x)*(l.y-p.y)/(_.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){const h=c.getCenter(new ge);if(e(h,l))return h;const f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){const _=l[p],m=l[(p+1)%d];if(_.y>f!=m.y>f){const g=_.x+(f-_.y)*(m.x-_.x)/(m.y-_.y);u.push(g)}}return u.length>1&&(u.sort((p,_)=>p-_),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Pe('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");const s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(const l of this.subPaths){const c=l.getPoints();if(c.length<3)continue;const h=Pi.area(c);if(h===0)continue;const f=new Pg;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){const c=r[l];let h=0;for(let f=l-1;f>=0;f--){const u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(const l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");const a=[],o=new Map;for(const l of r){if(l.exclude||l.role!=="outer")continue;const c=new $o;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(const l of r){if(l.exclude||l.role!=="hole")continue;const c=o.get(l.container);if(!c)continue;const h=new Lo;h.curves=l.subPath.curves,c.holes.push(h)}return a}}class bM extends Oi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function SM(i,e){const t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function wM(i,e){const t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function TM(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function nf(i,e,t,n){const s=EM(n);switch(t){case Uf:return i*e;case hh:return i*e/s.components*s.byteLength;case Go:return i*e/s.components*s.byteLength;case zs:return i*e*2/s.components*s.byteLength;case uh:return i*e*2/s.components*s.byteLength;case Ff:return i*e*3/s.components*s.byteLength;case Hn:return i*e*4/s.components*s.byteLength;case fh:return i*e*4/s.components*s.byteLength;case go:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _o:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(i,16)*Math.max(e,8)/4;case dc:case mc:return Math.max(i,8)*Math.max(e,8)/2;case xc:case _c:case yc:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vc:case Eo:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oc:case Bc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ao:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function EM(i){switch(i){case Jn:case Pf:return{byteLength:1,components:1};case _a:case Lf:case Di:return{byteLength:2,components:1};case lh:case ch:return{byteLength:2,components:4};case vi:case oh:case kn:return{byteLength:4,components:1};case Nf:case Df:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}class AM{static contain(e,t){return SM(e,t)}static cover(e,t){return wM(e,t)}static fill(e){return TM(e)}static getByteLength(e,t,n,s){return nf(e,t,n,s)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ih}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ih);function Ng(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function RM(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){const p=f[u],_=f[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){const _=f[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var CM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IM=`#ifdef USE_ALPHAHASH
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
#endif`,PM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,LM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,NM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,DM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,UM=`#ifdef USE_AOMAP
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
#endif`,FM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,OM=`#ifdef USE_BATCHING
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
#endif`,BM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,VM=`#ifdef USE_IRIDESCENCE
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
#endif`,GM=`#ifdef USE_BUMPMAP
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
#endif`,WM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,XM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,YM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,KM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ZM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$M=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,JM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jM=`#define PI 3.141592653589793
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
} // validated`,QM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eb=`vec3 transformedNormal = objectNormal;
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
#endif`,tb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ib=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rb="gl_FragColor = linearToOutputTexel( gl_FragColor );",ab=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ob=`#ifdef USE_ENVMAP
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
#endif`,lb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,cb=`#ifdef USE_ENVMAP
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
#endif`,hb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ub=`#ifdef USE_ENVMAP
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
#endif`,fb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,db=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gb=`#ifdef USE_GRADIENTMAP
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
}`,xb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_b=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Ab=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Rb=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,Ib=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pb=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Db=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ob=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zb=`#if defined( USE_POINTS_UV )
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
#endif`,kb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xb=`#ifdef USE_MORPHTARGETS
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
#endif`,qb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jb=`#ifdef USE_NORMALMAP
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
#endif`,Qb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,fS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pS=`float getShadowMask() {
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
}`,mS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gS=`#ifdef USE_SKINNING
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
#endif`,xS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_S=`#ifdef USE_SKINNING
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
#endif`,vS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,MS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,SS=`#ifdef USE_TRANSMISSION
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
#endif`,wS=`#ifdef USE_TRANSMISSION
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const CS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IS=`uniform sampler2D t2D;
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LS=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,US=`#include <common>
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
}`,FS=`#if DEPTH_PACKING == 3200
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
}`,OS=`#define DISTANCE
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
}`,BS=`#define DISTANCE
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
}`,zS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HS=`uniform float scale;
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
}`,VS=`uniform vec3 diffuse;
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
}`,GS=`#include <common>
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
}`,WS=`uniform vec3 diffuse;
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
}`,XS=`#define LAMBERT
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
}`,qS=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,YS=`#define MATCAP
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
}`,KS=`#define MATCAP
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
}`,ZS=`#define NORMAL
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
}`,$S=`#define NORMAL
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
}`,JS=`#define PHONG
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
}`,jS=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,QS=`#define STANDARD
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
}`,e1=`#define STANDARD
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
}`,t1=`#define TOON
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
}`,n1=`#define TOON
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
}`,i1=`uniform float size;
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,a1=`uniform vec3 color;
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
}`,o1=`uniform float rotation;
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
}`,l1=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:CM,alphahash_pars_fragment:IM,alphamap_fragment:PM,alphamap_pars_fragment:LM,alphatest_fragment:NM,alphatest_pars_fragment:DM,aomap_fragment:UM,aomap_pars_fragment:FM,batching_pars_vertex:OM,batching_vertex:BM,begin_vertex:zM,beginnormal_vertex:kM,bsdfs:HM,iridescence_fragment:VM,bumpmap_pars_fragment:GM,clipping_planes_fragment:WM,clipping_planes_pars_fragment:XM,clipping_planes_pars_vertex:qM,clipping_planes_vertex:YM,color_fragment:KM,color_pars_fragment:ZM,color_pars_vertex:$M,color_vertex:JM,common:jM,cube_uv_reflection_fragment:QM,defaultnormal_vertex:eb,displacementmap_pars_vertex:tb,displacementmap_vertex:nb,emissivemap_fragment:ib,emissivemap_pars_fragment:sb,colorspace_fragment:rb,colorspace_pars_fragment:ab,envmap_fragment:ob,envmap_common_pars_fragment:lb,envmap_pars_fragment:cb,envmap_pars_vertex:hb,envmap_physical_pars_fragment:Mb,envmap_vertex:ub,fog_vertex:fb,fog_pars_vertex:db,fog_fragment:pb,fog_pars_fragment:mb,gradientmap_pars_fragment:gb,lightmap_pars_fragment:xb,lights_lambert_fragment:_b,lights_lambert_pars_fragment:vb,lights_pars_begin:yb,lights_toon_fragment:bb,lights_toon_pars_fragment:Sb,lights_phong_fragment:wb,lights_phong_pars_fragment:Tb,lights_physical_fragment:Eb,lights_physical_pars_fragment:Ab,lights_fragment_begin:Rb,lights_fragment_maps:Cb,lights_fragment_end:Ib,lightprobes_pars_fragment:Pb,logdepthbuf_fragment:Lb,logdepthbuf_pars_fragment:Nb,logdepthbuf_pars_vertex:Db,logdepthbuf_vertex:Ub,map_fragment:Fb,map_pars_fragment:Ob,map_particle_fragment:Bb,map_particle_pars_fragment:zb,metalnessmap_fragment:kb,metalnessmap_pars_fragment:Hb,morphinstance_vertex:Vb,morphcolor_vertex:Gb,morphnormal_vertex:Wb,morphtarget_pars_vertex:Xb,morphtarget_vertex:qb,normal_fragment_begin:Yb,normal_fragment_maps:Kb,normal_pars_fragment:Zb,normal_pars_vertex:$b,normal_vertex:Jb,normalmap_pars_fragment:jb,clearcoat_normal_fragment_begin:Qb,clearcoat_normal_fragment_maps:eS,clearcoat_pars_fragment:tS,iridescence_pars_fragment:nS,opaque_fragment:iS,packing:sS,premultiplied_alpha_fragment:rS,project_vertex:aS,dithering_fragment:oS,dithering_pars_fragment:lS,roughnessmap_fragment:cS,roughnessmap_pars_fragment:hS,shadowmap_pars_fragment:uS,shadowmap_pars_vertex:fS,shadowmap_vertex:dS,shadowmask_pars_fragment:pS,skinbase_vertex:mS,skinning_pars_vertex:gS,skinning_vertex:xS,skinnormal_vertex:_S,specularmap_fragment:vS,specularmap_pars_fragment:yS,tonemapping_fragment:MS,tonemapping_pars_fragment:bS,transmission_fragment:SS,transmission_pars_fragment:wS,uv_pars_fragment:TS,uv_pars_vertex:ES,uv_vertex:AS,worldpos_vertex:RS,background_vert:CS,background_frag:IS,backgroundCube_vert:PS,backgroundCube_frag:LS,cube_vert:NS,cube_frag:DS,depth_vert:US,depth_frag:FS,distance_vert:OS,distance_frag:BS,equirect_vert:zS,equirect_frag:kS,linedashed_vert:HS,linedashed_frag:VS,meshbasic_vert:GS,meshbasic_frag:WS,meshlambert_vert:XS,meshlambert_frag:qS,meshmatcap_vert:YS,meshmatcap_frag:KS,meshnormal_vert:ZS,meshnormal_frag:$S,meshphong_vert:JS,meshphong_frag:jS,meshphysical_vert:QS,meshphysical_frag:e1,meshtoon_vert:t1,meshtoon_frag:n1,points_vert:i1,points_frag:s1,shadow_vert:r1,shadow_frag:a1,sprite_vert:o1,sprite_frag:l1},Le={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Ci={basic:{uniforms:Fn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Fn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Fn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Fn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Fn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ae(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Fn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Fn([Le.points,Le.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Fn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Fn([Le.common,Le.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Fn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Fn([Le.sprite,Le.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Fn([Le.common,Le.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Fn([Le.lights,Le.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ci.physical={uniforms:Fn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const $l={r:0,b:0,g:0},c1=new it,Dg=new ct;Dg.set(-1,0,0,0,1,0,0,0,1);function h1(i,e,t,n,s,r){const a=new Ae(0);let o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){const v=M.backgroundBlurriness>0;T=e.get(T,v)}return T}function p(M){let T=!1;const v=d(M);v===null?m(a,o):v&&v.isColor&&(m(v,1),T=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,T){const v=d(T);v&&(v.isCubeTexture||v.mapping===Ua)?(c===void 0&&(c=new bt(new ys(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Ta(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dg),c.material.toneMapped=xt.getTransfer(v.colorSpace)!==Bt,(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new bt(new Ws(2,2),new Ln({name:"BackgroundMaterial",uniforms:Ta(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=xt.getTransfer(v.colorSpace)!==Bt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,T){M.getRGB($l,ng(i)),t.buffers.color.setClear($l.r,$l.g,$l.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:p,addToRenderList:_,dispose:g}}function u1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(I,P,U,L,F){let H=!1;const W=f(I,L,U,P);r!==W&&(r=W,c(r.object)),H=d(I,L,U,F),H&&p(I,L,U,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(I,P,U,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,P,U,L){const F=L.wireframe===!0;let H=n[P.id];H===void 0&&(H={},n[P.id]=H);const W=I.isInstancedMesh===!0?I.id:0;let $=H[W];$===void 0&&($={},H[W]=$);let G=$[U.id];G===void 0&&(G={},$[U.id]=G);let Z=G[F];return Z===void 0&&(Z=u(l()),G[F]=Z),Z}function u(I){const P=[],U=[],L=[];for(let F=0;F<t;F++)P[F]=0,U[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:L,object:I,attributes:{},index:null}}function d(I,P,U,L){const F=r.attributes,H=P.attributes;let W=0;const $=U.getAttributes();for(const G in $)if($[G].location>=0){const ne=F[G];let Te=H[G];if(Te===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(Te=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(Te=I.instanceColor)),ne===void 0||ne.attribute!==Te||Te&&ne.data!==Te.data)return!0;W++}return r.attributesNum!==W||r.index!==L}function p(I,P,U,L){const F={},H=P.attributes;let W=0;const $=U.getAttributes();for(const G in $)if($[G].location>=0){let ne=H[G];ne===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor));const Te={};Te.attribute=ne,ne&&ne.data&&(Te.data=ne.data),F[G]=Te,W++}r.attributes=F,r.attributesNum=W,r.index=L}function _(){const I=r.newAttributes;for(let P=0,U=I.length;P<U;P++)I[P]=0}function m(I){g(I,0)}function g(I,P){const U=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;U[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),F[I]!==P&&(i.vertexAttribDivisor(I,P),F[I]=P)}function M(){const I=r.newAttributes,P=r.enabledAttributes;for(let U=0,L=P.length;U<L;U++)P[U]!==I[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function T(I,P,U,L,F,H,W){W===!0?i.vertexAttribIPointer(I,P,U,F,H):i.vertexAttribPointer(I,P,U,L,F,H)}function v(I,P,U,L){_();const F=L.attributes,H=U.getAttributes(),W=P.defaultAttributeValues;for(const $ in H){const G=H[$];if(G.location>=0){let Z=F[$];if(Z===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){const ne=Z.normalized,Te=Z.itemSize,Ce=e.get(Z);if(Ce===void 0)continue;const je=Ce.buffer,Xe=Ce.type,tt=Ce.bytesPerElement,se=Xe===i.INT||Xe===i.UNSIGNED_INT||Z.gpuType===oh;if(Z.isInterleavedBufferAttribute){const ce=Z.data,Re=ce.stride,Ve=Z.offset;if(ce.isInstancedInterleavedBuffer){for(let Ne=0;Ne<G.locationSize;Ne++)g(G.location+Ne,ce.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ne=0;Ne<G.locationSize;Ne++)m(G.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,je);for(let Ne=0;Ne<G.locationSize;Ne++)T(G.location+Ne,Te/G.locationSize,Xe,ne,Re*tt,(Ve+Te/G.locationSize*Ne)*tt,se)}else{if(Z.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)g(G.location+ce,Z.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ce=0;ce<G.locationSize;ce++)m(G.location+ce);i.bindBuffer(i.ARRAY_BUFFER,je);for(let ce=0;ce<G.locationSize;ce++)T(G.location+ce,Te/G.locationSize,Xe,ne,Te*tt,Te/G.locationSize*ce*tt,se)}}else if(W!==void 0){const ne=W[$];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(G.location,ne);break;case 3:i.vertexAttrib3fv(G.location,ne);break;case 4:i.vertexAttrib4fv(G.location,ne);break;default:i.vertexAttrib1fv(G.location,ne)}}}}M()}function w(){y();for(const I in n){const P=n[I];for(const U in P){const L=P[U];for(const F in L){const H=L[F];for(const W in H)h(H[W].object),delete H[W];delete L[F]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;const P=n[I.id];for(const U in P){const L=P[U];for(const F in L){const H=L[F];for(const W in H)h(H[W].object),delete H[W];delete L[F]}}delete n[I.id]}function E(I){for(const P in n){const U=n[P];for(const L in U){const F=U[L];if(F[I.id]===void 0)continue;const H=F[I.id];for(const W in H)h(H[W].object),delete H[W];delete F[I.id]}}}function x(I){for(const P in n){const U=n[P],L=I.isInstancedMesh===!0?I.id:0,F=U[L];if(F!==void 0){for(const H in F){const W=F[H];for(const $ in W)h(W[$].object),delete W[$];delete F[H]}delete U[L],Object.keys(U).length===0&&delete n[P]}}}function y(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function f1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Hn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const x=E===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Jn&&E!==kn&&!x&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:v,maxSamples:w,samples:b}}function p1(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new rs,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,T=M*4;let v=g.clippingState||null;l.value=v,v=h(p,u,T,d);for(let w=0;w!==T;++w)v[w]=t[w];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=l.value,p!==!0||m===null){const g=d+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,v=d;T!==_;++T,v+=4)a.copy(f[T]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}const ra=4,m1=6,g1=20,x1=256,no=new za,im=new Ae;let Cu=null,Iu=0,Pu=0,Lu=!1;const _1=new C,lr=new C;class sf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=_1}=r;Cu=this._renderer.getRenderTarget(),Iu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Cu,Iu,Pu),this._renderer.xr.enabled=Lu,e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cu=this._renderer.getRenderTarget(),Iu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:Di,format:Hn,colorSpace:ei,depthBuffer:!1},s=sm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sm(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=v1(r)),this._blurMaterial=M1(r,e,t),this._ggxMaterial=y1(r,e,t)}return s}_compileMaterial(e){const t=new bt(new ot,e);this._renderer.compile(t,no)}_sceneToCubeUV(e,t,n,s,r){const l=new dn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(im),f.toneMapping=Ni,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new bt(new ys,new nn({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let g=!1;const M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,g=!0):(m.color.copy(im),g=!0);for(let T=0;T<6;T++){const v=T%3;v===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):v===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));const w=this._cubeSize;Qr(s,v*w,T>2?w:0,w,w),f.setRenderTarget(s),g&&f.render(_,l),f.render(e,l)}f.toneMapping=d,f.autoClear=u,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ki||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=am()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rm());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Qr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,no)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,d=f*u,{_lodMax:p}=this,_=this._sizeLods[n],m=3*_*(n>p-ra?n-p+ra:0),g=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=p-t,Qr(r,m,g,3*_,2*_),s.setRenderTarget(r),s.render(o,no),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,Qr(e,m,g,3*_,2*_),s.setRenderTarget(e),s.render(o,no)}_blur(e,t,n,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;const h=this._sizeLods[s],f=3*h*(s>this._lodMax-ra?s-this._lodMax+ra:0),u=4*(this._cubeSize-h);Qr(t,f,u,3*h,2*h),a.setRenderTarget(t),a.render(l,no)}}function v1(i){const e=[],t=[];let n=i;const s=i-ra+1+m1;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,d=3,p=new Float32Array(d*u*f),_=new Float32Array(d*u*f);for(let g=0;g<f;g++){const M=g%3*2/3-1,T=g>2?0:-1,v=[M,T,0,M+2/3,T,0,M+2/3,T+1,0,M,T,0,M+2/3,T+1,0,M,T+1,0];p.set(v,d*u*g);for(let w=0;w<u;w++){const b=h[w*2]*2-1,E=h[w*2+1]*2-1;g===0?lr.set(1,E,b):g===1?lr.set(-b,1,-E):g===2?lr.set(-b,E,1):g===3?lr.set(-1,E,-b):g===4?lr.set(-b,-1,E):lr.set(b,E,-1),lr.toArray(_,(g*u+w)*d)}}const m=new ot;m.setAttribute("position",new vt(p,d)),m.setAttribute("outputDirection",new vt(_,d)),t.push(new bt(m,null)),n>ra&&n--}return{lodMeshes:t,sizeLods:e}}function sm(i,e,t){const n=new Qn(i,e,t);return n.texture.mapping=Ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function y1(i,e,t){return new Ln({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:x1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Bh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function M1(i,e,t){return new Ln({name:"SphericalGaussianBlur",defines:{SAMPLES:g1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Bh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function rm(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function am(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Bh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class md extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ko(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ys(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Ta(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:qi});r.uniforms.tEquirect.value=t;const a=new bt(s,r),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=Ht),new Tg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function b1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===po||d===mo)if(e.has(u)){const p=e.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const _=new md(p.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const d=u.mapping,p=d===po||d===mo,_=d===Ki||d===Os;if(p||_){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new sf(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const M=u.image;return p&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new sf(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===po?u.mapping=Ki:d===mo&&(u.mapping=Os),u}function l(u){let d=0;const p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){const d=u.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function S1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&us("WebGLRenderer: "+n+" extension not supported."),s}}}function w1(i,e,t,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)e.update(u[d],i.ARRAY_BUFFER)}function c(f){const u=[],d=f.index,p=f.attributes.position;let _=0;if(p===void 0)return;if(d!==null){const M=d.array;_=d.version;for(let T=0,v=M.length;T<v;T+=3){const w=M[T+0],b=M[T+1],E=M[T+2];u.push(w,b,b,E,E,w)}}else{const M=p.array;_=p.version;for(let T=0,v=M.length/3-1;T<v;T+=3){const w=T+0,b=T+1,E=T+2;u.push(w,b,b,E,E,w)}}const m=new(p.count>=65535?Wf:Gf)(u,1);m.version=_;const g=r.get(f);g&&e.remove(g),r.set(f,m)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function T1(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function E1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A1(i,e,t){const n=new WeakMap,s=new zt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let y=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let T=0;d===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let v=o.attributes.position.count*T,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const b=new Float32Array(v*w*4*f),E=new xh(b,v,w,f);E.type=kn,E.needsUpdate=!0;const x=T*4;for(let A=0;A<f;A++){const I=m[A],P=g[A],U=M[A],L=v*w*4*A;for(let F=0;F<I.count;F++){const H=F*x;d===!0&&(s.fromBufferAttribute(I,F),b[L+H+0]=s.x,b[L+H+1]=s.y,b[L+H+2]=s.z,b[L+H+3]=0),p===!0&&(s.fromBufferAttribute(P,F),b[L+H+4]=s.x,b[L+H+5]=s.y,b[L+H+6]=s.z,b[L+H+7]=0),_===!0&&(s.fromBufferAttribute(U,F),b[L+H+8]=s.x,b[L+H+9]=s.y,b[L+H+10]=s.z,b[L+H+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:E,size:new ge(v,w)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function R1(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const C1={[Tf]:"LINEAR_TONE_MAPPING",[Ef]:"REINHARD_TONE_MAPPING",[Af]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[Cf]:"AGX_TONE_MAPPING",[If]:"NEUTRAL_TONE_MAPPING",[Rf]:"CUSTOM_TONE_MAPPING"};function I1(i,e,t,n,s,r){const a=new Qn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new ot;c.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new He([0,2,0,0,2,0],2));const h=new td({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new bt(c,h),u=new za(-1,1,1,-1,0,1);let d=null,p=null,_=!1,m,g=null,M=[],T=!1;this.setSize=function(v,w){a.setSize(v,w),o!==null&&o.setSize(v,w),l!==null&&l.setSize(v,w);for(let b=0;b<M.length;b++){const E=M[b];E.setSize&&E.setSize(v,w)}},this.setEffects=function(v){M=v,T=M.length>0&&M[0].isRenderPass===!0;const w=a.width,b=a.height;M.length>0&&o===null&&(o=new Qn(w,b,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(w,b,{type:Di,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<M.length;E++){const x=M[E];x.setSize&&x.setSize(w,b)}},this.begin=function(v,w){if(_||v.toneMapping===Ni&&M.length===0)return!1;if(g=w,w!==null){const b=w.width,E=w.height;(a.width!==b||a.height!==E)&&this.setSize(b,E)}return T===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Ni,!0},this.hasRenderPass=function(){return T},this.end=function(v,w){v.toneMapping=m,_=!0;let b=a,E=o;for(let x=0;x<M.length;x++){const y=M[x];y.enabled!==!1&&(y.render(v,E,b,w),y.needsSwap!==!1&&(b=E,E=E===o?l:o))}if(d!==v.outputColorSpace||p!==v.toneMapping){d=v.outputColorSpace,p=v.toneMapping,h.defines={},xt.getTransfer(d)===Bt&&(h.defines.SRGB_TRANSFER="");const x=C1[p];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,v.setRenderTarget(g),v.render(f,u),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Ug=new Zt,rf=new Sa(1,1),Fg=new xh,Og=new _h,Bg=new Ko,om=[],lm=[],cm=new Float32Array(16),hm=new Float32Array(9),um=new Float32Array(4);function ka(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=om[s];if(r===void 0&&(r=new Float32Array(s),om[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zh(i,e){let t=lm[e];t===void 0&&(t=new Int32Array(e),lm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function P1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function N1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function D1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function U1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;um.set(n),i.uniformMatrix2fv(this.addr,!1,um),mn(t,n)}}function F1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;hm.set(n),i.uniformMatrix3fv(this.addr,!1,hm),mn(t,n)}}function O1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;cm.set(n),i.uniformMatrix4fv(this.addr,!1,cm),mn(t,n)}}function B1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function k1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function H1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function V1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function G1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function W1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function X1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function q1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rf.compareFunction=t.isReversedDepthBuffer()?mh:ph,r=rf):r=Ug,t.setTexture2D(e||r,s)}function Y1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Og,s)}function K1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Bg,s)}function Z1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fg,s)}function $1(i){switch(i){case 5126:return P1;case 35664:return L1;case 35665:return N1;case 35666:return D1;case 35674:return U1;case 35675:return F1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return z1;case 35668:case 35672:return k1;case 35669:case 35673:return H1;case 5125:return V1;case 36294:return G1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return Z1}}function J1(i,e){i.uniform1fv(this.addr,e)}function j1(i,e){const t=ka(e,this.size,2);i.uniform2fv(this.addr,t)}function Q1(i,e){const t=ka(e,this.size,3);i.uniform3fv(this.addr,t)}function ew(i,e){const t=ka(e,this.size,4);i.uniform4fv(this.addr,t)}function tw(i,e){const t=ka(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nw(i,e){const t=ka(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function iw(i,e){const t=ka(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sw(i,e){i.uniform1iv(this.addr,e)}function rw(i,e){i.uniform2iv(this.addr,e)}function aw(i,e){i.uniform3iv(this.addr,e)}function ow(i,e){i.uniform4iv(this.addr,e)}function lw(i,e){i.uniform1uiv(this.addr,e)}function cw(i,e){i.uniform2uiv(this.addr,e)}function hw(i,e){i.uniform3uiv(this.addr,e)}function uw(i,e){i.uniform4uiv(this.addr,e)}function fw(i,e,t){const n=this.cache,s=e.length,r=zh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rf:a=Ug;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function dw(i,e,t){const n=this.cache,s=e.length,r=zh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Og,r[a])}function pw(i,e,t){const n=this.cache,s=e.length,r=zh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Bg,r[a])}function mw(i,e,t){const n=this.cache,s=e.length,r=zh(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Fg,r[a])}function gw(i){switch(i){case 5126:return J1;case 35664:return j1;case 35665:return Q1;case 35666:return ew;case 35674:return tw;case 35675:return nw;case 35676:return iw;case 5124:case 35670:return sw;case 35667:case 35671:return rw;case 35668:case 35672:return aw;case 35669:case 35673:return ow;case 5125:return lw;case 36294:return cw;case 36295:return hw;case 36296:return uw;case 35678:case 36198:case 36298:case 36306:case 35682:return fw;case 35679:case 36299:case 36307:return dw;case 35680:case 36300:case 36308:case 36293:return pw;case 36289:case 36303:case 36311:case 36292:return mw}}class xw{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$1(t.type)}}class _w{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gw(t.type)}}class vw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Nu=/(\w+)(\])?(\[|\.)?/g;function fm(i,e){i.seq.push(e),i.map[e.id]=e}function yw(i,e,t){const n=i.name,s=n.length;for(Nu.lastIndex=0;;){const r=Nu.exec(n),a=Nu.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fm(t,c===void 0?new xw(o,i,e):new _w(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new vw(o),fm(t,f)),t=f}}}class ic{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);yw(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function dm(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Mw=37297;let bw=0;function Sw(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const pm=new ct;function ww(i){xt._getMatrix(pm,xt.workingColorSpace,i);const e=`mat3( ${pm.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Co:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mm(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Sw(i.getShaderSource(e),o)}else return r}function Tw(i,e){const t=ww(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Ew={[Tf]:"Linear",[Ef]:"Reinhard",[Af]:"Cineon",[sh]:"ACESFilmic",[Cf]:"AgX",[If]:"Neutral",[Rf]:"Custom"};function Aw(i,e){const t=Ew[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jl=new C;function Rw(){xt.getLuminanceCoefficients(Jl);const i=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function Iw(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Pw(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ho(i){return i!==""}function gm(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lw=/^[ \t]*#include +<([\w\d./]+)>/gm;function af(i){return i.replace(Lw,Dw)}const Nw=new Map;function Dw(i,e){let t=dt[e];if(t===void 0){const n=Nw.get(e);if(n!==void 0)t=dt[n],Pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return af(t)}const Uw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _m(i){return i.replace(Uw,Fw)}function Fw(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Ow={[la]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};function Bw(i){return Ow[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const zw={[Ki]:"ENVMAP_TYPE_CUBE",[Os]:"ENVMAP_TYPE_CUBE",[Ua]:"ENVMAP_TYPE_CUBE_UV"};function kw(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":zw[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Hw={[Os]:"ENVMAP_MODE_REFRACTION"};function Vw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Gw={[Vo]:"ENVMAP_BLENDING_MULTIPLY",[_0]:"ENVMAP_BLENDING_MIX",[v0]:"ENVMAP_BLENDING_ADD"};function Ww(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gw[i.combine]||"ENVMAP_BLENDING_NONE"}function Xw(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function qw(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Bw(t),c=kw(t),h=Vw(t),f=Ww(t),u=Xw(t),d=Cw(t),p=Iw(r),_=s.createProgram();let m,g,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ho).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ho).join(`
`),g.length>0&&(g+=`
`)):(m=[vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),g=[vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?dt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?Aw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Tw("linearToOutputTexel",t.outputColorSpace),Rw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),a=af(a),a=gm(a,t),a=xm(a,t),o=af(o),o=gm(o,t),o=xm(o,t),a=_m(a),o=_m(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const T=M+m+a,v=M+g+o,w=dm(s,s.VERTEX_SHADER,T),b=dm(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(I){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(b)||"",F=P.trim(),H=U.trim(),W=L.trim();let $=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,b);else{const Z=mm(s,w,"vertex"),ne=mm(s,b,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+Z+`
`+ne)}else F!==""?Pe("WebGLProgram: Program Info Log:",F):(H===""||W==="")&&(G=!1);G&&(I.diagnostics={runnable:$,programLog:F,vertexShader:{log:H,prefix:m},fragmentShader:{log:W,prefix:g}})}s.deleteShader(w),s.deleteShader(b),x=new ic(s,_),y=Pw(s,_)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,Mw)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bw++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=b,this}let Yw=0;class Kw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Zw(e),t.set(e,n)),n}}class Zw{constructor(e){this.id=Yw++,this.code=e,this.usedTimes=0}}function $w(i){return i===zs||i===Eo||i===Ao}function Jw(i,e,t,n,s,r){const a=new vh,o=new Kw,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer;let u=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,y,A,I,P,U){const L=I.fog,F=P.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=e.get(x.envMap||H,W),G=$&&$.mapping===Ua?$.image.height:null,Z=d[x.type];x.precision!==null&&(u=n.getMaxPrecision(x.precision),u!==x.precision&&Pe("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const ne=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Te=ne!==void 0?ne.length:0;let Ce=0;F.morphAttributes.position!==void 0&&(Ce=1),F.morphAttributes.normal!==void 0&&(Ce=2),F.morphAttributes.color!==void 0&&(Ce=3);let je,Xe,tt,se;if(Z){const Xt=Ci[Z];je=Xt.vertexShader,Xe=Xt.fragmentShader}else{je=x.vertexShader,Xe=x.fragmentShader;const Xt=o.getVertexShaderStage(x),Ft=o.getFragmentShaderStage(x);o.update(x,Xt,Ft),tt=Xt.id,se=Ft.id}const ce=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Ve=P.isInstancedMesh===!0,Ne=P.isBatchedMesh===!0,nt=!!x.map,gt=!!x.matcap,he=!!$,_e=!!x.aoMap,ye=!!x.lightMap,Se=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,Qe=!!x.displacementMap,Je=!!x.emissiveMap,et=!!x.metalnessMap,rt=!!x.roughnessMap,k=x.anisotropy>0,St=x.clearcoat>0,pt=x.dispersion>0,N=x.retroreflectivity>0,S=x.iridescence>0,K=x.sheen>0,te=x.transmission>0,ae=k&&!!x.anisotropyMap,O=St&&!!x.clearcoatMap,Y=St&&!!x.clearcoatNormalMap,V=St&&!!x.clearcoatRoughnessMap,z=S&&!!x.iridescenceMap,J=S&&!!x.iridescenceThicknessMap,ue=K&&!!x.sheenColorMap,re=K&&!!x.sheenRoughnessMap,oe=!!x.specularMap,me=!!x.specularColorMap,ve=!!x.specularIntensityMap,Me=te&&!!x.transmissionMap,B=te&&!!x.thicknessMap,fe=!!x.gradientMap,j=!!x.alphaMap,pe=x.alphaTest>0,be=!!x.alphaHash,le=!!x.extensions;let Ie=Ni;x.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ie=i.toneMapping);const Oe={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:je,fragmentShader:Xe,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:Ne,batchingColor:Ne&&P._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&P.instanceColor!==null,instancingMorph:Ve&&P.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:nt,matcap:gt,envMap:he,envMapMode:he&&$.mapping,envMapCubeUVHeight:G,aoMap:_e,lightMap:ye,bumpMap:Se,normalMap:Ee,displacementMap:Qe,emissiveMap:Je,normalMapObjectSpace:Ee&&x.normalMapType===T0,normalMapTangentSpace:Ee&&x.normalMapType===ms,packedNormalMap:Ee&&x.normalMapType===ms&&$w(x.normalMap.format),metalnessMap:et,roughnessMap:rt,anisotropy:k,anisotropyMap:ae,clearcoat:St,clearcoatMap:O,clearcoatNormalMap:Y,clearcoatRoughnessMap:V,dispersion:pt,retroreflection:N,iridescence:S,iridescenceMap:z,iridescenceThicknessMap:J,sheen:K,sheenColorMap:ue,sheenRoughnessMap:re,specularMap:oe,specularColorMap:me,specularIntensityMap:ve,transmission:te,transmissionMap:Me,thicknessMap:B,gradientMap:fe,opaque:x.transparent===!1&&x.blending===ca&&x.alphaToCoverage===!1,alphaMap:j,alphaTest:pe,alphaHash:be,combine:x.combine,mapUv:nt&&p(x.map.channel),aoMapUv:_e&&p(x.aoMap.channel),lightMapUv:ye&&p(x.lightMap.channel),bumpMapUv:Se&&p(x.bumpMap.channel),normalMapUv:Ee&&p(x.normalMap.channel),displacementMapUv:Qe&&p(x.displacementMap.channel),emissiveMapUv:Je&&p(x.emissiveMap.channel),metalnessMapUv:et&&p(x.metalnessMap.channel),roughnessMapUv:rt&&p(x.roughnessMap.channel),anisotropyMapUv:ae&&p(x.anisotropyMap.channel),clearcoatMapUv:O&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:Y&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:J&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(x.sheenRoughnessMap.channel),specularMapUv:oe&&p(x.specularMap.channel),specularColorMapUv:me&&p(x.specularColorMap.channel),specularIntensityMapUv:ve&&p(x.specularIntensityMap.channel),transmissionMapUv:Me&&p(x.transmissionMap.channel),thicknessMapUv:B&&p(x.thicknessMap.channel),alphaMapUv:j&&p(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ee||k),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(nt||j),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Re,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Ce,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:nt&&x.map.isVideoTexture===!0&&xt.getTransfer(x.map.colorSpace)===Bt,decodeVideoTextureEmissive:Je&&x.emissiveMap.isVideoTexture===!0&&xt.getTransfer(x.emissiveMap.colorSpace)===Bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$n,flipSided:x.side===In,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:le&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&x.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function m(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const A in x.defines)y.push(A),y.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(g(y,x),M(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function M(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function T(x){const y=d[x.type];let A;if(y){const I=Ci[y];A=ig.clone(I.uniforms)}else A=x.uniforms;return A}function v(x,y){let A=h.get(y);return A!==void 0?++A.usedTimes:(A=new qw(i,y,x,s),c.push(A),h.set(y,A)),A}function w(x){if(--x.usedTimes===0){const y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:T,acquireProgram:v,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:E}}function jw(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ym(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mm(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,m,g){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=p,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=g),e++,M}function l(u,d,p,_,m,g,M){M.reversedDepth===!0&&(m=-m);const T=o(u,d,p,_,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(u,d,p,_,m,g){const M=o(u,d,p,_,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,d){t.length>1&&t.sort(u||Qw),n.length>1&&n.sort(d||ym),s.length>1&&s.sort(d||ym)}function f(){for(let u=e,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function eT(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Mm,i.set(n,[a])):s>=r.length?(a=new Mm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tT(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ae};break;case"SpotLight":t={position:new C,direction:new C,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function nT(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let iT=0;function sT(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rT(i){const e=new tT,t=nT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const s=new C,r=new it,a=new it;function o(c){let h=0,f=0,u=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,M=0,T=0,v=0,w=0,b=0,E=0,x=0,y=0,A=0;c.sort(sT);for(let P=0,U=c.length;P<U;P++){const L=c[P],F=L.color,H=L.intensity,W=L.distance;let $=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zs?$=L.shadow.map.texture:$=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*H,f+=F.g*H,u+=F.b*H;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],H);A++}else if(L.isSunLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,ne=t.get(L);ne.shadowIntensity=Z.intensity,ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=ne,n.sunShadowMap[p]=$;const Te=Z.getViewportCount();for(let Ce=0;Ce<Te;Ce++)n.sunShadowMatrix[_+Ce]=Z.getMatrix(Ce),n.sunShadowCascade[_+Ce]=Z._cascadeData[Ce];_+=Te,p++}n.sun[d]=G,d++}else if(L.isDirectionalLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,ne=t.get(L);ne.shadowIntensity=Z.intensity,ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize=Z.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=L.shadow.matrix,w++}n.directional[m]=G,m++}else if(L.isSpotLight){const G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(F).multiplyScalar(H),G.distance=W,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[M]=G;const Z=L.shadow;if(L.map&&(n.spotLightMap[x]=L.map,x++,Z.updateMatrices(L),L.castShadow&&y++),n.spotLightMatrix[M]=Z.matrix,L.castShadow){const ne=t.get(L);ne.shadowIntensity=Z.intensity,ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize=Z.mapSize,n.spotShadow[M]=ne,n.spotShadowMap[M]=$,E++}M++}else if(L.isRectAreaLight){const G=e.get(L);G.color.copy(F).multiplyScalar(H),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=G,T++}else if(L.isPointLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const Z=L.shadow,ne=t.get(L);ne.shadowIntensity=Z.intensity,ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize=Z.mapSize,ne.shadowCameraNear=Z.camera.near,ne.shadowCameraFar=Z.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=G,g++}else if(L.isHemisphereLight){const G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(H),G.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[v]=G,v++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==M||I.rectAreaLength!==T||I.hemiLength!==v||I.numSunShadows!==p||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==E||I.numSpotMaps!==x||I.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+x-y,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=A,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=M,I.rectAreaLength=T,I.hemiLength=v,I.numSunShadows=p,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=E,I.numSpotMaps=x,I.numLightProbes=A,n.version=iT++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,m=0;const g=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){const v=c[M];if(v.isSunLight){const w=n.sun[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),f++}else if(v.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(v.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(v.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function bm(i){const e=new rT(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function aT(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new bm(i),e.set(s,[o])):r>=a.length?(o=new bm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const oT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lT=`uniform sampler2D shadow_pass;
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
}`,cT=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],hT=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Sm=new it,io=new C,Du=new C;function uT(i,e,t){let n=new Mr;const s=new ge,r=new ge,a=new zt,o=new nd,l=new id,c={},h=t.maxTextureSize,f={[Yi]:In,[In]:Yi,[$n]:$n},u=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:oT,fragmentShader:lT}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new ot;p.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new bt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=la;let g=this.type;this.render=function(b,E,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Qm&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=la);const y=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),P=i.state;P.setBlending(qi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=g!==this.type;U&&E.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=b.length;L<F;L++){const H=b[L],W=H.shadow;if(W===void 0){Pe("WebGLShadowMap:",H,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const $=W.getFrameExtents();s.multiply($),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,W.mapSize.y=r.y));const G=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=G,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ia){if(H.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Qn(s.x,s.y,{format:zs,type:Di,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),W.map.texture.name=H.name+".shadowMap",W.map.depthTexture=new Sa(s.x,s.y,kn),W.map.depthTexture.name=H.name+".shadowMapDepth",W.map.depthTexture.format=Zi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Qt,W.map.depthTexture.magFilter=Qt}else H.isPointLight?(W.map=new md(s.x),W.map.depthTexture=new G0(s.x,vi)):(W.map=new Qn(s.x,s.y),W.map.depthTexture=new Sa(s.x,s.y,vi)),W.map.depthTexture.name=H.name+".shadowMap",W.map.depthTexture.format=Zi,this.type===la?(W.map.depthTexture.compareFunction=G?mh:ph,W.map.depthTexture.minFilter=Ht,W.map.depthTexture.magFilter=Ht):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Qt,W.map.depthTexture.magFilter=Qt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const Z=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();H.isPointLight!==!0&&W.updateMatrices(H,x);for(let ne=0;ne<Z;ne++){const Te=W.getCamera(ne);if(H.isPointLight){const Ce=W.camera,je=W.matrix,Xe=H.distance||Ce.far;Xe!==Ce.far&&(Ce.far=Xe,Ce.updateProjectionMatrix()),io.setFromMatrixPosition(H.matrixWorld),Ce.position.copy(io),Du.copy(Ce.position),Du.add(cT[ne]),Ce.up.copy(hT[ne]),Ce.lookAt(Du),Ce.updateMatrixWorld(),je.makeTranslation(-io.x,-io.y,-io.z),Sm.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Sm,Ce.coordinateSystem,Ce.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(W.map),i.clear());const Ce=W.getViewport(ne);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),P.viewport(a)}n=W.getFrustum(ne),v(E,x,Te,H,this.type)}W.isPointLightShadow!==!0&&this.type===ia&&M(W,x),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(y,A,I)};function M(b,E){const x=e.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Qn(s.x,s.y,{format:zs,type:Di}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,x,u,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,x,d,_,null)}function T(b,E,x,y){let A=null;const I=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)A=I;else if(A=x.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const P=A.uuid,U=E.uuid;let L=c[P];L===void 0&&(L={},c[P]=L);let F=L[U];F===void 0&&(F=A.clone(),L[U]=F,E.addEventListener("dispose",w)),A=F}if(A.visible=E.visible,A.wireframe=E.wireframe,y===ia?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:f[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,x.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const P=i.properties.get(A);P.light=x}return A}function v(b,E,x,y,A){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===ia)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);const U=e.update(b),L=b.material;if(Array.isArray(L)){const F=U.groups;for(let H=0,W=F.length;H<W;H++){const $=F[H],G=L[$.materialIndex];if(G&&G.visible){const Z=T(b,G,y,A);b.onBeforeShadow(i,b,E,x,U,Z,$),i.renderBufferDirect(x,null,U,Z,b,$),b.onAfterShadow(i,b,E,x,U,Z,$)}}}else if(L.visible){const F=T(b,L,y,A);b.onBeforeShadow(i,b,E,x,U,F,null),i.renderBufferDirect(x,null,U,F,b,null),b.onAfterShadow(i,b,E,x,U,F,null)}}const P=b.children;for(let U=0,L=P.length;U<L;U++)v(P[U],E,x,y,A)}function w(b){b.target.removeEventListener("dispose",w);for(const x in c){const y=c[x],A=b.target.uuid;A in y&&(y[A].dispose(),delete y[A])}}}function fT(i,e){function t(){let B=!1;const fe=new zt;let j=null;const pe=new zt(0,0,0,0);return{setMask:function(be){j!==be&&!B&&(i.colorMask(be,be,be,be),j=be)},setLocked:function(be){B=be},setClear:function(be,le,Ie,Oe,Xt){Xt===!0&&(be*=Oe,le*=Oe,Ie*=Oe),fe.set(be,le,Ie,Oe),pe.equals(fe)===!1&&(i.clearColor(be,le,Ie,Oe),pe.copy(fe))},reset:function(){B=!1,j=null,pe.set(-1,0,0,0)}}}function n(){let B=!1,fe=!1,j=null,pe=null,be=null;return{setReversed:function(le){if(fe!==le){const Ie=e.get("EXT_clip_control");le?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),fe=le;const Oe=be;be=null,this.setClear(Oe)}},getReversed:function(){return fe},setTest:function(le){le?ce(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(le){j!==le&&!B&&(i.depthMask(le),j=le)},setFunc:function(le){if(fe&&(le=R_[le]),pe!==le){switch(le){case ac:i.depthFunc(i.NEVER);break;case oc:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case ga:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case uc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=le}},setLocked:function(le){B=le},setClear:function(le){be!==le&&(be=le,fe&&(le=1-le),i.clearDepth(le))},reset:function(){B=!1,j=null,pe=null,be=null,fe=!1}}}function s(){let B=!1,fe=null,j=null,pe=null,be=null,le=null,Ie=null,Oe=null,Xt=null;return{setTest:function(Ft){B||(Ft?ce(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Ft){fe!==Ft&&!B&&(i.stencilMask(Ft),fe=Ft)},setFunc:function(Ft,bi,ki){(j!==Ft||pe!==bi||be!==ki)&&(i.stencilFunc(Ft,bi,ki),j=Ft,pe=bi,be=ki)},setOp:function(Ft,bi,ki){(le!==Ft||Ie!==bi||Oe!==ki)&&(i.stencilOp(Ft,bi,ki),le=Ft,Ie=bi,Oe=ki)},setLocked:function(Ft){B=Ft},setClear:function(Ft){Xt!==Ft&&(i.clearStencil(Ft),Xt=Ft)},reset:function(){B=!1,fe=null,j=null,pe=null,be=null,le=null,Ie=null,Oe=null,Xt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u={},d=new WeakMap,p=[],_=null,m=!1,g=null,M=null,T=null,v=null,w=null,b=null,E=null,x=new Ae(0,0,0),y=0,A=!1,I=null,P=null,U=null,L=null,F=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,$=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=$>=2);let Z=null,ne={};const Te=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),je=new zt().fromArray(Te),Xe=new zt().fromArray(Ce);function tt(B,fe,j,pe){const be=new Uint8Array(4),le=i.createTexture();i.bindTexture(B,le),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<j;Ie++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(fe+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return le}const se={};se[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(ga),Se(!1),Ee(Wu),ce(i.CULL_FACE),_e(qi);function ce(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Re(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ve(B,fe){return u[B]!==fe?(i.bindFramebuffer(B,fe),u[B]=fe,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ne(B,fe){let j=p,pe=!1;if(B){j=d.get(fe),j===void 0&&(j=[],d.set(fe,j));const be=B.textures;if(j.length!==be.length||j[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Ie=be.length;le<Ie;le++)j[le]=i.COLOR_ATTACHMENT0+le;j.length=be.length,pe=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,pe=!0);pe&&i.drawBuffers(j)}function nt(B){return _!==B?(i.useProgram(B),_=B,!0):!1}const gt={[ur]:i.FUNC_ADD,[t0]:i.FUNC_SUBTRACT,[n0]:i.FUNC_REVERSE_SUBTRACT};gt[i0]=i.MIN,gt[s0]=i.MAX;const he={[r0]:i.ZERO,[a0]:i.ONE,[o0]:i.SRC_COLOR,[Sf]:i.SRC_ALPHA,[d0]:i.SRC_ALPHA_SATURATE,[u0]:i.DST_COLOR,[c0]:i.DST_ALPHA,[l0]:i.ONE_MINUS_SRC_COLOR,[wf]:i.ONE_MINUS_SRC_ALPHA,[f0]:i.ONE_MINUS_DST_COLOR,[h0]:i.ONE_MINUS_DST_ALPHA,[p0]:i.CONSTANT_COLOR,[m0]:i.ONE_MINUS_CONSTANT_COLOR,[g0]:i.CONSTANT_ALPHA,[x0]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(B,fe,j,pe,be,le,Ie,Oe,Xt,Ft){if(B===qi){m===!0&&(Re(i.BLEND),m=!1);return}if(m===!1&&(ce(i.BLEND),m=!0),B!==e0){if(B!==g||Ft!==A){if((M!==ur||w!==ur)&&(i.blendEquation(i.FUNC_ADD),M=ur,w=ur),Ft)switch(B){case ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",B);break}else switch(B){case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xu:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",B);break}T=null,v=null,b=null,E=null,x.set(0,0,0),y=0,g=B,A=Ft}return}be=be||fe,le=le||j,Ie=Ie||pe,(fe!==M||be!==w)&&(i.blendEquationSeparate(gt[fe],gt[be]),M=fe,w=be),(j!==T||pe!==v||le!==b||Ie!==E)&&(i.blendFuncSeparate(he[j],he[pe],he[le],he[Ie]),T=j,v=pe,b=le,E=Ie),(Oe.equals(x)===!1||Xt!==y)&&(i.blendColor(Oe.r,Oe.g,Oe.b,Xt),x.copy(Oe),y=Xt),g=B,A=!1}function ye(B,fe){B.side===$n?Re(i.CULL_FACE):ce(i.CULL_FACE);let j=B.side===In;fe&&(j=!j),Se(j),B.blending===ca&&B.transparent===!1?_e(qi):_e(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const pe=B.stencilWrite;o.setTest(pe),pe&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Je(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function Ee(B){B!==Jm?(ce(i.CULL_FACE),B!==P&&(B===Wu?i.cullFace(i.BACK):B===jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),P=B}function Qe(B){B!==U&&(W&&i.lineWidth(B),U=B)}function Je(B,fe,j){B?(ce(i.POLYGON_OFFSET_FILL),(L!==fe||F!==j)&&(L=fe,F=j,a.getReversed()&&(fe=-fe),i.polygonOffset(fe,j))):Re(i.POLYGON_OFFSET_FILL)}function et(B){B?ce(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function rt(B){B===void 0&&(B=i.TEXTURE0+H-1),Z!==B&&(i.activeTexture(B),Z=B)}function k(B,fe,j){j===void 0&&(Z===null?j=i.TEXTURE0+H-1:j=Z);let pe=ne[j];pe===void 0&&(pe={type:void 0,texture:void 0},ne[j]=pe),(pe.type!==B||pe.texture!==fe)&&(Z!==j&&(i.activeTexture(j),Z=j),i.bindTexture(B,fe||se[B]),pe.type=B,pe.texture=fe)}function St(){const B=ne[Z];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function S(){try{i.texSubImage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function K(){try{i.texSubImage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function O(){try{i.texStorage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function Y(){try{i.texStorage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function V(){try{i.texImage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function z(){try{i.texImage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function J(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function ue(B,fe){f[B]!==fe&&(i.pixelStorei(B,fe),f[B]=fe)}function re(B){je.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),je.copy(B))}function oe(B){Xe.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Xe.copy(B))}function me(B,fe){let j=c.get(fe);j===void 0&&(j=new WeakMap,c.set(fe,j));let pe=j.get(B);pe===void 0&&(pe=i.getUniformBlockIndex(fe,B.name),j.set(B,pe))}function ve(B,fe){const pe=c.get(fe).get(B);l.get(fe)!==pe&&(i.uniformBlockBinding(fe,pe,B.__bindingPointIndex),l.set(fe,pe))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,ne={},u={},d=new WeakMap,p=[],_=null,m=!1,g=null,M=null,T=null,v=null,w=null,b=null,E=null,x=new Ae(0,0,0),y=0,A=!1,I=null,P=null,U=null,L=null,F=null,je.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Re,bindFramebuffer:Ve,drawBuffers:Ne,useProgram:nt,setBlending:_e,setMaterial:ye,setFlipSided:Se,setCullFace:Ee,setLineWidth:Qe,setPolygonOffset:Je,setScissorTest:et,activeTexture:rt,bindTexture:k,unbindTexture:St,compressedTexImage2D:pt,compressedTexImage3D:N,texImage2D:V,texImage3D:z,pixelStorei:ue,getParameter:J,updateUBOMapping:me,uniformBlockBinding:ve,texStorage2D:O,texStorage3D:Y,texSubImage2D:S,texSubImage3D:K,compressedTexSubImage2D:te,compressedTexSubImage3D:ae,scissor:re,viewport:oe,reset:Me}}function dT(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,f=new Set;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,S){return p?new OffscreenCanvas(N,S):Io("canvas")}function m(N,S,K){let te=1;const ae=pt(N);if((ae.width>K||ae.height>K)&&(te=K/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const O=Math.floor(te*ae.width),Y=Math.floor(te*ae.height);u===void 0&&(u=_(O,Y));const V=S?_(O,Y):u;return V.width=O,V.height=Y,V.getContext("2d").drawImage(N,0,0,O,Y),Pe("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+O+"x"+Y+")."),V}else return"data"in N&&Pe("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),N;return N}function g(N){return N.generateMipmaps}function M(N){i.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(N,S,K,te,ae,O=!1){if(N!==null){if(i[N]!==void 0)return i[N];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Y;te&&(Y=e.get("EXT_texture_norm16"),Y||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=S;if(S===i.RED&&(K===i.FLOAT&&(V=i.R32F),K===i.HALF_FLOAT&&(V=i.R16F),K===i.UNSIGNED_BYTE&&(V=i.R8),K===i.UNSIGNED_SHORT&&Y&&(V=Y.R16_EXT),K===i.SHORT&&Y&&(V=Y.R16_SNORM_EXT)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(V=i.R8UI),K===i.UNSIGNED_SHORT&&(V=i.R16UI),K===i.UNSIGNED_INT&&(V=i.R32UI),K===i.BYTE&&(V=i.R8I),K===i.SHORT&&(V=i.R16I),K===i.INT&&(V=i.R32I)),S===i.RG&&(K===i.FLOAT&&(V=i.RG32F),K===i.HALF_FLOAT&&(V=i.RG16F),K===i.UNSIGNED_BYTE&&(V=i.RG8),K===i.UNSIGNED_SHORT&&Y&&(V=Y.RG16_EXT),K===i.SHORT&&Y&&(V=Y.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(V=i.RG8UI),K===i.UNSIGNED_SHORT&&(V=i.RG16UI),K===i.UNSIGNED_INT&&(V=i.RG32UI),K===i.BYTE&&(V=i.RG8I),K===i.SHORT&&(V=i.RG16I),K===i.INT&&(V=i.RG32I)),S===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(V=i.RGB8UI),K===i.UNSIGNED_SHORT&&(V=i.RGB16UI),K===i.UNSIGNED_INT&&(V=i.RGB32UI),K===i.BYTE&&(V=i.RGB8I),K===i.SHORT&&(V=i.RGB16I),K===i.INT&&(V=i.RGB32I)),S===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),K===i.UNSIGNED_INT&&(V=i.RGBA32UI),K===i.BYTE&&(V=i.RGBA8I),K===i.SHORT&&(V=i.RGBA16I),K===i.INT&&(V=i.RGBA32I)),S===i.RGB&&(K===i.UNSIGNED_SHORT&&Y&&(V=Y.RGB16_EXT),K===i.SHORT&&Y&&(V=Y.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),S===i.RGBA){const z=O?Co:xt.getTransfer(ae);K===i.FLOAT&&(V=i.RGBA32F),K===i.HALF_FLOAT&&(V=i.RGBA16F),K===i.UNSIGNED_BYTE&&(V=z===Bt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Y&&(V=Y.RGBA16_EXT),K===i.SHORT&&Y&&(V=Y.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function w(N,S){let K;return N?S===null||S===vi||S===va?K=i.DEPTH24_STENCIL8:S===kn?K=i.DEPTH32F_STENCIL8:S===_a&&(K=i.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vi||S===va?K=i.DEPTH_COMPONENT24:S===kn?K=i.DEPTH_COMPONENT32F:S===_a&&(K=i.DEPTH_COMPONENT16),K}function b(N,S){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Qt&&N.minFilter!==Ht?Math.log2(Math.max(S.width,S.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?S.mipmaps.length:1}function E(N){const S=N.target;S.removeEventListener("dispose",E),y(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&f.delete(S)}function x(N){const S=N.target;S.removeEventListener("dispose",x),I(S)}function y(N){const S=n.get(N);if(S.__webglInit===void 0)return;const K=N.source,te=d.get(K);if(te){const ae=te[S.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&A(N),Object.keys(te).length===0&&d.delete(K)}n.remove(N)}function A(N){const S=n.get(N);i.deleteTexture(S.__webglTexture);const K=N.source,te=d.get(K);delete te[S.__cacheKey],a.memory.textures--}function I(N){const S=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let ae=0;ae<S.__webglFramebuffer[te].length;ae++)i.deleteFramebuffer(S.__webglFramebuffer[te][ae]);else i.deleteFramebuffer(S.__webglFramebuffer[te]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)i.deleteFramebuffer(S.__webglFramebuffer[te]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let te=0;te<S.__webglColorRenderbuffer.length;te++)S.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[te]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const K=N.textures;for(let te=0,ae=K.length;te<ae;te++){const O=n.get(K[te]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),a.memory.textures--),n.remove(K[te])}n.remove(N)}let P=0;function U(){P=0}function L(){return P}function F(N){P=N}function H(){const N=P;return N>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,N}function W(N){const S=[];return S.push(N.wrapS),S.push(N.wrapT),S.push(N.wrapR||0),S.push(N.magFilter),S.push(N.minFilter),S.push(N.anisotropy),S.push(N.internalFormat),S.push(N.format),S.push(N.type),S.push(N.generateMipmaps),S.push(N.premultiplyAlpha),S.push(N.flipY),S.push(N.unpackAlignment),S.push(N.colorSpace),S.join()}function $(N,S){const K=n.get(N);if(N.isVideoTexture&&k(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){const te=N.image;if(te===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(K,N,S);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function G(N,S){const K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Re(K,N,S);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function Z(N,S){const K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Re(K,N,S);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function ne(N,S){const K=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&K.__version!==N.version){Ve(K,N,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}const Te={[Bs]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},Ce={[Qt]:i.NEAREST,[ah]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[ha]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},je={[A0]:i.NEVER,[L0]:i.ALWAYS,[R0]:i.LESS,[ph]:i.LEQUAL,[C0]:i.EQUAL,[mh]:i.GEQUAL,[I0]:i.GREATER,[P0]:i.NOTEQUAL};function Xe(N,S){if(S.type===kn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Ht||S.magFilter===ha||S.magFilter===pr||S.magFilter===mi||S.minFilter===Ht||S.minFilter===ha||S.minFilter===pr||S.minFilter===mi)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Te[S.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Te[S.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Te[S.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Ce[S.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Ce[S.minFilter]),S.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,je[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qt||S.minFilter!==pr&&S.minFilter!==mi||S.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function tt(N,S){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,S.addEventListener("dispose",E));const te=S.source;let ae=d.get(te);ae===void 0&&(ae={},d.set(te,ae));const O=W(S);if(O!==N.__cacheKey){ae[O]===void 0&&(ae[O]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ae[O].usedTimes++;const Y=ae[N.__cacheKey];Y!==void 0&&(ae[N.__cacheKey].usedTimes--,Y.usedTimes===0&&A(S)),N.__cacheKey=O,N.__webglTexture=ae[O].texture}return K}function se(N,S,K){return Math.floor(Math.floor(N/K)/S)}function ce(N,S,K,te){const O=N.updateRanges;if(O.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,K,te,S.data);else{O.sort((ue,re)=>ue.start-re.start);let Y=0;for(let ue=1;ue<O.length;ue++){const re=O[Y],oe=O[ue],me=re.start+re.count,ve=se(oe.start,S.width,4),Me=se(re.start,S.width,4);oe.start<=me+1&&ve===Me&&se(oe.start+oe.count-1,S.width,4)===ve?re.count=Math.max(re.count,oe.start+oe.count-re.start):(++Y,O[Y]=oe)}O.length=Y+1;const V=t.getParameter(i.UNPACK_ROW_LENGTH),z=t.getParameter(i.UNPACK_SKIP_PIXELS),J=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ue=0,re=O.length;ue<re;ue++){const oe=O[ue],me=Math.floor(oe.start/4),ve=Math.ceil(oe.count/4),Me=me%S.width,B=Math.floor(me/S.width),fe=ve,j=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Me,B,fe,j,K,te,S.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,V),t.pixelStorei(i.UNPACK_SKIP_PIXELS,z),t.pixelStorei(i.UNPACK_SKIP_ROWS,J)}}function Re(N,S,K){let te=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(te=i.TEXTURE_3D);const ae=tt(N,S),O=S.source;t.bindTexture(te,N.__webglTexture,i.TEXTURE0+K);const Y=n.get(O);if(O.version!==Y.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const j=xt.getPrimaries(xt.workingColorSpace),pe=S.colorSpace===os?null:xt.getPrimaries(S.colorSpace),be=S.colorSpace===os||j===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let z=m(S.image,!1,s.maxTextureSize);z=St(S,z);const J=r.convert(S.format,S.colorSpace),ue=r.convert(S.type);let re=v(S.internalFormat,J,ue,S.normalized,S.colorSpace,S.isVideoTexture);Xe(te,S);let oe;const me=S.mipmaps,ve=S.isVideoTexture!==!0,Me=Y.__version===void 0||ae===!0,B=O.dataReady,fe=b(S,z);if(S.isDepthTexture)re=w(S.format===Ds,S.type),Me&&(ve?t.texStorage2D(i.TEXTURE_2D,1,re,z.width,z.height):t.texImage2D(i.TEXTURE_2D,0,re,z.width,z.height,0,J,ue,null));else if(S.isDataTexture)if(me.length>0){ve&&Me&&t.texStorage2D(i.TEXTURE_2D,fe,re,me[0].width,me[0].height);for(let j=0,pe=me.length;j<pe;j++)oe=me[j],ve?B&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,oe.width,oe.height,J,ue,oe.data):t.texImage2D(i.TEXTURE_2D,j,re,oe.width,oe.height,0,J,ue,oe.data);S.generateMipmaps=!1}else ve?(Me&&t.texStorage2D(i.TEXTURE_2D,fe,re,z.width,z.height),B&&ce(S,z,J,ue)):t.texImage2D(i.TEXTURE_2D,0,re,z.width,z.height,0,J,ue,z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ve&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,re,me[0].width,me[0].height,z.depth);for(let j=0,pe=me.length;j<pe;j++)if(oe=me[j],S.format!==Hn)if(J!==null)if(ve){if(B)if(S.layerUpdates.size>0){const be=nf(oe.width,oe.height,S.format,S.type);for(const le of S.layerUpdates){const Ie=oe.data.subarray(le*be/oe.data.BYTES_PER_ELEMENT,(le+1)*be/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,le,oe.width,oe.height,1,J,Ie)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,oe.width,oe.height,z.depth,J,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,re,oe.width,oe.height,z.depth,0,oe.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,oe.width,oe.height,z.depth,J,ue,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,re,oe.width,oe.height,z.depth,0,J,ue,oe.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ve&&Me&&t.texStorage2D(i.TEXTURE_2D,fe,re,me[0].width,me[0].height);for(let j=0,pe=me.length;j<pe;j++)oe=me[j],S.format!==Hn?J!==null?ve?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,oe.width,oe.height,J,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,j,re,oe.width,oe.height,0,oe.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?B&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,oe.width,oe.height,J,ue,oe.data):t.texImage2D(i.TEXTURE_2D,j,re,oe.width,oe.height,0,J,ue,oe.data)}else if(S.isDataArrayTexture)if(ve){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,re,z.width,z.height,z.depth),B)if(S.layerUpdates.size>0){const j=nf(z.width,z.height,S.format,S.type);for(const pe of S.layerUpdates){const be=z.data.subarray(pe*j/z.data.BYTES_PER_ELEMENT,(pe+1)*j/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,z.width,z.height,1,J,ue,be)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,J,ue,z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,z.width,z.height,z.depth,0,J,ue,z.data);else if(S.isData3DTexture)ve?(Me&&t.texStorage3D(i.TEXTURE_3D,fe,re,z.width,z.height,z.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,J,ue,z.data)):t.texImage3D(i.TEXTURE_3D,0,re,z.width,z.height,z.depth,0,J,ue,z.data);else if(S.isFramebufferTexture){if(Me)if(ve)t.texStorage2D(i.TEXTURE_2D,fe,re,z.width,z.height);else{let j=z.width,pe=z.height;for(let be=0;be<fe;be++)t.texImage2D(i.TEXTURE_2D,be,re,j,pe,0,J,ue,null),j>>=1,pe>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const j=i.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),z.parentNode!==j){j.appendChild(z),f.add(S),j.onpaint=pe=>{const be=pe.changedElements;for(const le of f)be.includes(le.image)&&(le.needsUpdate=!0)},j.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,z);else{const be=i.RGBA,le=i.RGBA,Ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,be,le,Ie,z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(ve&&Me){const j=pt(me[0]);t.texStorage2D(i.TEXTURE_2D,fe,re,j.width,j.height)}for(let j=0,pe=me.length;j<pe;j++)oe=me[j],ve?B&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,J,ue,oe):t.texImage2D(i.TEXTURE_2D,j,re,J,ue,oe);S.generateMipmaps=!1}else if(ve){if(Me){const j=pt(z);t.texStorage2D(i.TEXTURE_2D,fe,re,j.width,j.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,J,ue,z)}else t.texImage2D(i.TEXTURE_2D,0,re,J,ue,z);g(S)&&M(te),Y.__version=O.version,S.onUpdate&&S.onUpdate(S)}N.__version=S.version}function Ve(N,S,K){if(S.image.length!==6)return;const te=tt(N,S),ae=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+K);const O=n.get(ae);if(ae.version!==O.__version||te===!0){t.activeTexture(i.TEXTURE0+K);const Y=xt.getPrimaries(xt.workingColorSpace),V=S.colorSpace===os?null:xt.getPrimaries(S.colorSpace),z=S.colorSpace===os||Y===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);const J=S.isCompressedTexture||S.image[0].isCompressedTexture,ue=S.image[0]&&S.image[0].isDataTexture,re=[];for(let le=0;le<6;le++)!J&&!ue?re[le]=m(S.image[le],!0,s.maxCubemapSize):re[le]=ue?S.image[le].image:S.image[le],re[le]=St(S,re[le]);const oe=re[0],me=r.convert(S.format,S.colorSpace),ve=r.convert(S.type),Me=v(S.internalFormat,me,ve,S.normalized,S.colorSpace),B=S.isVideoTexture!==!0,fe=O.__version===void 0||te===!0,j=ae.dataReady;let pe=b(S,oe);Xe(i.TEXTURE_CUBE_MAP,S);let be;if(J){B&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Me,oe.width,oe.height);for(let le=0;le<6;le++){be=re[le].mipmaps;for(let Ie=0;Ie<be.length;Ie++){const Oe=be[Ie];S.format!==Hn?me!==null?B?j&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie,0,0,Oe.width,Oe.height,me,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie,Me,Oe.width,Oe.height,0,Oe.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie,0,0,Oe.width,Oe.height,me,ve,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie,Me,Oe.width,Oe.height,0,me,ve,Oe.data)}}}else{if(be=S.mipmaps,B&&fe){be.length>0&&pe++;const le=pt(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Me,le.width,le.height)}for(let le=0;le<6;le++)if(ue){B?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,re[le].width,re[le].height,me,ve,re[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Me,re[le].width,re[le].height,0,me,ve,re[le].data);for(let Ie=0;Ie<be.length;Ie++){const Xt=be[Ie].image[le].image;B?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie+1,0,0,Xt.width,Xt.height,me,ve,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie+1,Me,Xt.width,Xt.height,0,me,ve,Xt.data)}}else{B?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,me,ve,re[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Me,me,ve,re[le]);for(let Ie=0;Ie<be.length;Ie++){const Oe=be[Ie];B?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie+1,0,0,me,ve,Oe.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie+1,Me,me,ve,Oe.image[le])}}}g(S)&&M(i.TEXTURE_CUBE_MAP),O.__version=ae.version,S.onUpdate&&S.onUpdate(S)}N.__version=S.version}function Ne(N,S,K,te,ae,O){const Y=r.convert(K.format,K.colorSpace),V=r.convert(K.type),z=v(K.internalFormat,Y,V,K.normalized,K.colorSpace),J=n.get(S),ue=n.get(K);if(ue.__renderTarget=S,!J.__hasExternalTextures){const re=Math.max(1,S.width>>O),oe=Math.max(1,S.height>>O);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,O,z,re,oe,S.depth,0,Y,V,null):t.texImage2D(ae,O,z,re,oe,0,Y,V,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),rt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ae,ue.__webglTexture,0,et(S)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ae,ue.__webglTexture,O),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(N,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,N),S.depthBuffer){const te=S.depthTexture,ae=te&&te.isDepthTexture?te.type:null,O=w(S.stencilBuffer,ae),Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(S),O,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(S),O,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,O,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,N)}else{const te=S.textures;for(let ae=0;ae<te.length;ae++){const O=te[ae],Y=r.convert(O.format,O.colorSpace),V=r.convert(O.type),z=v(O.internalFormat,Y,V,O.normalized,O.colorSpace);rt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(S),z,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(S),z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,z,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(N,S,K){const te=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=n.get(S.depthTexture);if(ae.__renderTarget=S,(!ae.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),te){if(ae.__webglInit===void 0&&(ae.__webglInit=!0,S.depthTexture.addEventListener("dispose",E)),ae.__webglTexture===void 0){ae.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,S.depthTexture);const J=r.convert(S.depthTexture.format),ue=r.convert(S.depthTexture.type);let re;S.depthTexture.format===Zi?re=i.DEPTH_COMPONENT24:S.depthTexture.format===Ds&&(re=i.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,re,S.width,S.height,0,J,ue,null)}}else $(S.depthTexture,0);const O=ae.__webglTexture,Y=et(S),V=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,z=S.depthTexture.format===Ds?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Zi)rt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,V,O,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,z,V,O,0);else if(S.depthTexture.format===Ds)rt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,V,O,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,z,V,O,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(N){const S=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==N.depthTexture){const te=N.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),te){const ae=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),S.__depthDisposeCallback=ae}S.__boundDepthTexture=te}if(N.depthTexture&&!S.__autoAllocateDepthBuffer)if(K)for(let te=0;te<6;te++)gt(S.__webglFramebuffer[te],N,te);else{const te=N.texture.mipmaps;te&&te.length>0?gt(S.__webglFramebuffer[0],N,0):gt(S.__webglFramebuffer,N,0)}else if(K){S.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[te]),S.__webglDepthbuffer[te]===void 0)S.__webglDepthbuffer[te]=i.createRenderbuffer(),nt(S.__webglDepthbuffer[te],N,!1);else{const ae=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=S.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,O)}}else{const te=N.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),nt(S.__webglDepthbuffer,N,!1);else{const ae=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,O)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(N,S,K){const te=n.get(N);S!==void 0&&Ne(te.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&he(N)}function ye(N){const S=N.texture,K=n.get(N),te=n.get(S);N.addEventListener("dispose",x);const ae=N.textures,O=N.isWebGLCubeRenderTarget===!0,Y=ae.length>1;if(Y||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=S.version,a.memory.textures++),O){K.__webglFramebuffer=[];for(let V=0;V<6;V++)if(S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer[V]=[];for(let z=0;z<S.mipmaps.length;z++)K.__webglFramebuffer[V][z]=i.createFramebuffer()}else K.__webglFramebuffer[V]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer=[];for(let V=0;V<S.mipmaps.length;V++)K.__webglFramebuffer[V]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Y)for(let V=0,z=ae.length;V<z;V++){const J=n.get(ae[V]);J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&rt(N)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let V=0;V<ae.length;V++){const z=ae[V];K.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[V]);const J=r.convert(z.format,z.colorSpace),ue=r.convert(z.type),re=v(z.internalFormat,J,ue,z.normalized,z.colorSpace,N.isXRRenderTarget===!0),oe=et(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,re,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,K.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(K.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,S);for(let V=0;V<6;V++)if(S.mipmaps&&S.mipmaps.length>0)for(let z=0;z<S.mipmaps.length;z++)Ne(K.__webglFramebuffer[V][z],N,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,z);else Ne(K.__webglFramebuffer[V],N,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);g(S)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Y){for(let V=0,z=ae.length;V<z;V++){const J=ae[V],ue=n.get(J);let re=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(re=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,ue.__webglTexture),Xe(re,J),Ne(K.__webglFramebuffer,N,J,i.COLOR_ATTACHMENT0+V,re,0),g(J)&&M(re)}t.unbindTexture()}else{let V=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(V=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,te.__webglTexture),Xe(V,S),S.mipmaps&&S.mipmaps.length>0)for(let z=0;z<S.mipmaps.length;z++)Ne(K.__webglFramebuffer[z],N,S,i.COLOR_ATTACHMENT0,V,z);else Ne(K.__webglFramebuffer,N,S,i.COLOR_ATTACHMENT0,V,0);g(S)&&M(V),t.unbindTexture()}N.depthBuffer&&he(N)}function Se(N){const S=N.textures;for(let K=0,te=S.length;K<te;K++){const ae=S[K];if(g(ae)){const O=T(N),Y=n.get(ae).__webglTexture;t.bindTexture(O,Y),M(O),t.unbindTexture()}}}const Ee=[],Qe=[];function Je(N){if(N.samples>0){if(rt(N)===!1){const S=N.textures,K=N.width,te=N.height;let ae=i.COLOR_BUFFER_BIT;const O=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(N),V=S.length>1;if(V)for(let J=0;J<S.length;J++)t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer);const z=N.texture.mipmaps;z&&z.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let J=0;J<S.length;J++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[J]);const ue=n.get(S[J]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,K,te,0,0,K,te,ae,i.NEAREST),l===!0&&(Ee.length=0,Qe.length=0,Ee.push(i.COLOR_ATTACHMENT0+J),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(Ee.push(O),Qe.push(O),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Qe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let J=0;J<S.length;J++){t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,Y.__webglColorRenderbuffer[J]);const ue=n.get(S[J]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const S=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function et(N){return Math.min(s.maxSamples,N.samples)}function rt(N){const S=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function k(N){const S=a.render.frame;h.get(N)!==S&&(h.set(N,S),N.update())}function St(N,S){const K=N.colorSpace,te=N.format,ae=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==ei&&K!==os&&(xt.getTransfer(K)===Bt?(te!==Hn||ae!==Jn)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",K)),S}function pt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=U,this.getTextureUnits=L,this.setTextureUnits=F,this.setTexture2D=$,this.setTexture2DArray=G,this.setTexture3D=Z,this.setTextureCube=ne,this.rebindTextures=_e,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=rt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function zg(i,e){function t(n,s=os){let r;const a=xt.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===lh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ch)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Df)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pf)return i.BYTE;if(n===Lf)return i.SHORT;if(n===_a)return i.UNSIGNED_SHORT;if(n===oh)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Di)return i.HALF_FLOAT;if(n===Uf)return i.ALPHA;if(n===Ff)return i.RGB;if(n===Hn)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===hh)return i.RED;if(n===Go)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===uh)return i.RG_INTEGER;if(n===fh)return i.RGBA_INTEGER;if(n===go||n===xo||n===_o||n===vo)if(a===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xc||n===_c||n===vc||n===yc||n===Mc||n===Eo||n===bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xc||n===_c)return a===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yc)return r.COMPRESSED_R11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Nc||n===Dc||n===Uc||n===Fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oc||n===Bc||n===zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oc)return a===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kc||n===Hc||n===Ao||n===Vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===va?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const pT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mT=`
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

}`;class gT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Kf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ln({vertexShader:pT,fragmentShader:mT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xT extends Oi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",m=new gT,g={},M=t.getContextAttributes();let T=null,v=null;const w=[],b=[],E=new ge;let x=null,y=null;const A=new dn;A.viewport=new zt;const I=new dn;I.viewport=new zt;const P=[A,I],U=new Eg;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ce=w[se];return ce===void 0&&(ce=new nc,w[se]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(se){let ce=w[se];return ce===void 0&&(ce=new nc,w[se]=ce),ce.getGripSpace()},this.getHand=function(se){let ce=w[se];return ce===void 0&&(ce=new nc,w[se]=ce),ce.getHandSpace()};function H(se){const ce=b.indexOf(se.inputSource);if(ce===-1)return;const Re=w[ce];Re!==void 0&&(Re.update(se.inputSource,se.frame,c||a),Re.dispatchEvent({type:se.type,data:se.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",$);for(let se=0;se<w.length;se++){const ce=b[se];ce!==null&&(b[se]=null,w[se].disconnect(ce))}L=null,F=null,m.reset();for(const se in g)delete g[se];if(e.setRenderTarget(T),d=null,u=null,f=null,s=null,v=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(E.width,E.height,!1),y!==null){const se=y.camera;se.fov=y.fov,se.zoom=y.zoom,se.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ve=null,Ne=null;M.depth&&(Ne=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=M.stencil?Ds:Zi,Ve=M.stencil?va:vi);const nt={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(nt),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Qn(u.textureWidth,u.textureHeight,{format:Hn,type:Jn,depthTexture:new Sa(u.textureWidth,u.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Re={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Qn(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(se){for(let ce=0;ce<se.removed.length;ce++){const Re=se.removed[ce],Ve=b.indexOf(Re);Ve>=0&&(b[Ve]=null,w[Ve].disconnect(Re))}for(let ce=0;ce<se.added.length;ce++){const Re=se.added[ce];let Ve=b.indexOf(Re);if(Ve===-1){for(let nt=0;nt<w.length;nt++)if(nt>=b.length){b.push(Re),Ve=nt;break}else if(b[nt]===null){b[nt]=Re,Ve=nt;break}if(Ve===-1)break}const Ne=w[Ve];Ne&&Ne.connect(Re)}}const G=new C,Z=new C;function ne(se,ce,Re){G.setFromMatrixPosition(ce.matrixWorld),Z.setFromMatrixPosition(Re.matrixWorld);const Ve=G.distanceTo(Z),Ne=ce.projectionMatrix.elements,nt=Re.projectionMatrix.elements,gt=Ne[14]/(Ne[10]-1),he=Ne[14]/(Ne[10]+1),_e=(Ne[9]+1)/Ne[5],ye=(Ne[9]-1)/Ne[5],Se=(Ne[8]-1)/Ne[0],Ee=(nt[8]+1)/nt[0],Qe=gt*Se,Je=gt*Ee,et=Ve/(-Se+Ee),rt=et*-Se;if(ce.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(rt),se.translateZ(et),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Ne[10]===-1)se.projectionMatrix.copy(ce.projectionMatrix),se.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const k=gt+et,St=he+et,pt=Qe-rt,N=Je+(Ve-rt),S=_e*he/St*k,K=ye*he/St*k;se.projectionMatrix.makePerspective(pt,N,S,K,k,St),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function Te(se,ce){ce===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ce.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let ce=se.near,Re=se.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),U.near=I.near=A.near=ce,U.far=I.far=A.far=Re,(L!==U.near||F!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,F=U.far),U.layers.mask=se.layers.mask|6,A.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;const Ve=se.parent,Ne=U.cameras;Te(U,Ve);for(let nt=0;nt<Ne.length;nt++)Te(Ne[nt],Ve);Ne.length===2?ne(U,A,I):U.projectionMatrix.copy(A.projectionMatrix),y===null&&se.isPerspectiveCamera&&(y={camera:se,fov:se.fov,zoom:se.zoom}),Ce(se,U,Ve)};function Ce(se,ce,Re){Re===null?se.matrix.copy(ce.matrixWorld):(se.matrix.copy(Re.matrixWorld),se.matrix.invert(),se.matrix.multiply(ce.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ce.projectionMatrix),se.projectionMatrixInverse.copy(ce.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=ba*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(se){l=se,u!==null&&(u.fixedFoveation=se),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=se)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(se){return g[se]};let je=null;function Xe(se,ce){if(h=ce.getViewerPose(c||a),p=ce,h!==null){const Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ve=!1;Re.length!==U.cameras.length&&(U.cameras.length=0,Ve=!0);for(let he=0;he<Re.length;he++){const _e=Re[he];let ye=null;if(d!==null)ye=d.getViewport(_e);else{const Ee=f.getViewSubImage(u,_e);ye=Ee.viewport,he===0&&(e.setRenderTargetTextures(v,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(v))}let Se=P[he];Se===void 0&&(Se=new dn,Se.layers.enable(he),Se.viewport=new zt,P[he]=Se),Se.matrix.fromArray(_e.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(_e.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(ye.x,ye.y,ye.width,ye.height),he===0&&(U.matrix.copy(Se.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ve===!0&&U.cameras.push(Se)}const Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const he=f.getDepthInformation(Re[0]);he&&he.isValid&&he.texture&&m.init(he,s.renderState)}if(Ne&&Ne.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let he=0;he<Re.length;he++){const _e=Re[he].camera;if(_e){let ye=g[_e];ye||(ye=new Kf,g[_e]=ye);const Se=f.getCameraImage(_e);ye.sourceTexture=Se}}}}for(let Re=0;Re<w.length;Re++){const Ve=b[Re],Ne=w[Re];Ve!==null&&Ne!==void 0&&Ne.update(Ve,ce,c||a)}je&&je(se,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}const tt=new Ng;tt.setAnimationLoop(Xe),this.setAnimationLoop=function(se){je=se},this.dispose=function(){}}}const _T=new it,kg=new ct;kg.set(-1,0,0,0,1,0,0,0,1);function vT(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ng(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,T,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===In&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===In&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=e.get(g),T=M.envMap,v=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(_T.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===In&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yT(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){const b=w.program;n.uniformBlockBinding(v,b)}function c(v,w){let b=s[v.id];b===void 0&&(m(v),b=h(v),s[v.id]=b,v.addEventListener("dispose",M));const E=w.program;n.updateUBOMapping(v,E);const x=e.render.frame;r[v.id]!==x&&(u(v),r[v.id]=x)}function h(v){const w=f();v.__bindingPointIndex=w;const b=i.createBuffer(),E=v.__size,x=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,E,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const w=s[v.id],b=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let x=0,y=b.length;x<y;x++){const A=b[x];if(Array.isArray(A))for(let I=0,P=A.length;I<P;I++)d(A[I],x,I,E);else d(A,x,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,w,b,E){if(_(v,w,b,E)===!0){const x=v.__offset,y=v.value;if(Array.isArray(y)){let A=0;for(let I=0;I<y.length;I++){const P=y[I],U=g(P);p(P,v.__data,A),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(A+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,v.__data)}}function p(v,w,b){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,b)}function _(v,w,b,E){const x=v.value,y=w+"_"+b;if(E[y]===void 0)return typeof x=="number"||typeof x=="boolean"?E[y]=x:ArrayBuffer.isView(x)?E[y]=x.slice():E[y]=x.clone(),!0;{const A=E[y];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return E[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function m(v){const w=v.uniforms;let b=0;const E=16;for(let y=0,A=w.length;y<A;y++){const I=Array.isArray(w[y])?w[y]:[w[y]];for(let P=0,U=I.length;P<U;P++){const L=I[P],F=Array.isArray(L.value)?L.value:[L.value];for(let H=0,W=F.length;H<W;H++){const $=F[H],G=g($),Z=b%E,ne=Z%G.boundary,Te=Z+ne;b+=ne,Te!==0&&E-Te<G.storage&&(b+=E-Te),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=G.storage}}}const x=b%E;return x>0&&(b+=E-x),v.__size=b,v.__cache={},this}function g(v){const w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",v),w}function M(v){const w=v.target;w.removeEventListener("dispose",M);const b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function T(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:T}}const MT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gi=null;function bT(){return Gi===null&&(Gi=new xi(MT,16,16,zs,Di),Gi.name="DFG_LUT",Gi.minFilter=Ht,Gi.magFilter=Ht,Gi.wrapS=zn,Gi.wrapT=zn,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}class Hg{constructor(e={}){const{canvas:t=D0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Jn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=d,m=new Set([fh,uh,Go]),g=new Set([Jn,vi,_a,va,lh,ch]),M=new Uint32Array(4),T=new Int32Array(4),v=new C;let w=null,b=null;const E=[],x=[];let y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,P=null,U=null,L=null,F=null;this._outputColorSpace=an;let H=0,W=0,$=null,G=-1,Z=null;const ne=new zt,Te=new zt;let Ce=null;const je=new Ae(0);let Xe=0,tt=t.width,se=t.height,ce=1,Re=null,Ve=null;const Ne=new zt(0,0,tt,se),nt=new zt(0,0,tt,se);let gt=!1;const he=new Mr;let _e=!1,ye=!1;const Se=new it,Ee=new C,Qe=new zt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function rt(){return $===null?ce:1}let k=n;function St(R,X){return t.getContext(R,X)}let pt,N,S,K,te,ae,O,Y,V,z,J,ue,re,oe,me,ve,Me,B,fe,j,pe,be,le;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ih}`),t.addEventListener("webglcontextlost",Xt,!1),t.addEventListener("webglcontextrestored",Ft,!1),t.addEventListener("webglcontextcreationerror",bi,!1),k===null){const X="webgl2";if(k=St(X,R),k===null)throw St(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(R){throw t.removeEventListener("webglcontextlost",Xt,!1),t.removeEventListener("webglcontextrestored",Ft,!1),t.removeEventListener("webglcontextcreationerror",bi,!1),$e("WebGLRenderer: "+R.message),R}function Ie(){pt=new S1(k),pt.init(),pe=new zg(k,pt),N=new d1(k,pt,e,pe),S=new fT(k,pt),N.reversedDepthBuffer&&u&&S.buffers.depth.setReversed(!0),U=k.createFramebuffer(),L=k.createFramebuffer(),F=k.createFramebuffer(),K=new E1(k),te=new jw,ae=new dT(k,pt,S,te,N,pe,K),O=new b1(A),Y=new RM(k),be=new u1(k,Y),V=new w1(k,Y,K,be),z=new R1(k,V,Y,be,K),B=new A1(k,N,ae),me=new p1(te),J=new Jw(A,O,pt,N,be,me),ue=new vT(A,te),re=new eT,oe=new aT(pt),Me=new h1(A,O,S,z,p,l),ve=new uT(A,z,N),le=new yT(k,K,N,S),fe=new f1(k,pt,K),j=new T1(k,pt,K),K.programs=J.programs,A.capabilities=N,A.extensions=pt,A.properties=te,A.renderLists=re,A.shadowMap=ve,A.state=S,A.info=K}_!==Jn&&(y=new I1(_,t.width,t.height,o,s,r));const Oe=new xT(A,k);this.xr=Oe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=pt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=pt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(R){R!==void 0&&(ce=R,this.setSize(tt,se,!1))},this.getSize=function(R){return R.set(tt,se)},this.setSize=function(R,X,ie=!0){if(Oe.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=R,se=X,t.width=Math.floor(R*ce),t.height=Math.floor(X*ce),ie===!0&&(t.style.width=R+"px",t.style.height=X+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(tt*ce,se*ce).floor()},this.setDrawingBufferSize=function(R,X,ie){tt=R,se=X,ce=ie,t.width=Math.floor(R*ie),t.height=Math.floor(X*ie),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(_===Jn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ne)},this.getViewport=function(R){return R.copy(Ne)},this.setViewport=function(R,X,ie,Q){R.isVector4?Ne.set(R.x,R.y,R.z,R.w):Ne.set(R,X,ie,Q),S.viewport(ne.copy(Ne).multiplyScalar(ce).round())},this.getScissor=function(R){return R.copy(nt)},this.setScissor=function(R,X,ie,Q){R.isVector4?nt.set(R.x,R.y,R.z,R.w):nt.set(R,X,ie,Q),S.scissor(Te.copy(nt).multiplyScalar(ce).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(R){S.setScissorTest(gt=R)},this.setOpaqueSort=function(R){Re=R},this.setTransparentSort=function(R){Ve=R},this.getClearColor=function(R){return R.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,ie=!0){let Q=0;if(R){let ee=!1;if($!==null){const Ue=$.texture.format;ee=m.has(Ue)}if(ee){const Ue=$.texture.type,ke=g.has(Ue),De=Me.getClearColor(),Ge=Me.getClearAlpha(),Ke=De.r,mt=De.g,yt=De.b;ke?(M[0]=Ke,M[1]=mt,M[2]=yt,M[3]=Ge,k.clearBufferuiv(k.COLOR,0,M)):(T[0]=Ke,T[1]=mt,T[2]=yt,T[3]=Ge,k.clearBufferiv(k.COLOR,0,T))}else Q|=k.COLOR_BUFFER_BIT}X&&(Q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&k.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Xt,!1),t.removeEventListener("webglcontextrestored",Ft,!1),t.removeEventListener("webglcontextcreationerror",bi,!1),Me.dispose(),re.dispose(),oe.dispose(),te.dispose(),O.dispose(),z.dispose(),be.dispose(),le.dispose(),J.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Od),Oe.removeEventListener("sessionend",Bd),Zs.stop()};function Xt(R){R.preventDefault(),Po("WebGLRenderer: Context Lost."),I=!0}function Ft(){Po("WebGLRenderer: Context Restored."),I=!1;const R=K.autoReset,X=ve.enabled,ie=ve.autoUpdate,Q=ve.needsUpdate,ee=ve.type;Ie(),K.autoReset=R,ve.enabled=X,ve.autoUpdate=ie,ve.needsUpdate=Q,ve.type=ee}function bi(R){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ki(R){const X=R.target;X.removeEventListener("dispose",ki),Ax(X)}function Ax(R){Rx(R),te.remove(R)}function Rx(R){const X=te.get(R).programs;X!==void 0&&(X.forEach(function(ie){J.releaseProgram(ie)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,ie,Q,ee,Ue){X===null&&(X=Je);const ke=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,De=Px(R,X,ie,Q,ee);S.setMaterial(Q,ke);let Ge=ie.index,Ke=1;if(Q.wireframe===!0){if(Ge=V.getWireframeAttribute(ie),Ge===void 0)return;Ke=2}const mt=ie.drawRange,yt=ie.attributes.position;let We=mt.start*Ke,Ot=(mt.start+mt.count)*Ke;Ue!==null&&(We=Math.max(We,Ue.start*Ke),Ot=Math.min(Ot,(Ue.start+Ue.count)*Ke)),Ge!==null?(We=Math.max(We,0),Ot=Math.min(Ot,Ge.count)):yt!=null&&(We=Math.max(We,0),Ot=Math.min(Ot,yt.count));const cn=Ot-We;if(cn<0||cn===1/0)return;be.setup(ee,Q,De,ie,Ge);let Kt,Vt=fe;if(Ge!==null&&(Kt=Y.get(Ge),Vt=j,Vt.setIndex(Kt)),ee.isMesh)Q.wireframe===!0?(S.setLineWidth(Q.wireframeLinewidth*rt()),Vt.setMode(k.LINES)):Vt.setMode(k.TRIANGLES);else if(ee.isLine){let Tn=Q.linewidth;Tn===void 0&&(Tn=1),S.setLineWidth(Tn*rt()),ee.isLineSegments?Vt.setMode(k.LINES):ee.isLineLoop?Vt.setMode(k.LINE_LOOP):Vt.setMode(k.LINE_STRIP)}else ee.isPoints?Vt.setMode(k.POINTS):ee.isSprite&&Vt.setMode(k.TRIANGLES);if(ee.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Vt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const Tn=ee._multiDrawStarts,ze=ee._multiDrawCounts,Dn=ee._multiDrawCount,Ct=Ge?Y.get(Ge).bytesPerElement:1,ui=te.get(Q).currentProgram.getUniforms();for(let Hi=0;Hi<Dn;Hi++)ui.setValue(k,"_gl_DrawID",Hi),Vt.render(Tn[Hi]/Ct,ze[Hi])}else if(ee.isInstancedMesh)Vt.renderInstances(We,cn,ee.count);else if(ie.isInstancedBufferGeometry){const Tn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ze=Math.min(ie.instanceCount,Tn);Vt.renderInstances(We,cn,ze)}else Vt.render(We,cn)};function Fd(R,X,ie,Q){P!==null&&R.isNodeMaterial&&P.setObject(Q,R),_e===!0&&me.setState(R,ie,!1),R.transparent===!0&&R.side===$n&&R.forceSinglePass===!1?(R.side=In,R.needsUpdate=!0,al(R,X,Q),R.side=Yi,R.needsUpdate=!0,al(R,X,Q),R.side=$n):al(R,X,Q)}this.compile=function(R,X,ie=null){ie===null&&(ie=R),P!==null&&P.renderStart(R,X,ie),b=oe.get(ie),b.init(X),x.push(b),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),R!==ie&&R.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),ye=this.localClippingEnabled,_e=me.init(this.clippingPlanes,ye),_e===!0&&me.setGlobalState(this.clippingPlanes,X),P!==null&&ve.render(b.state.shadowsArray,ie,X);const Q=new Set;return R.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Ue=ee.material;if(Ue)if(Array.isArray(Ue))for(let ke=0;ke<Ue.length;ke++){const De=Ue[ke];Fd(De,ie,X,ee),Q.add(De)}else Fd(Ue,ie,X,ee),Q.add(Ue)}),b=x.pop(),P!==null&&P.renderEnd(),Q},this.compileAsync=function(R,X,ie=null){const Q=this.compile(R,X,ie);return new Promise(ee=>{function Ue(){if(Q.forEach(function(ke){const Ge=te.get(ke).currentProgram;(Ge===void 0||Ge.isReady())&&Q.delete(ke)}),Q.size===0){ee(R);return}setTimeout(Ue,10)}pt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Xh=null;function Cx(R){Xh&&Xh(R)}function Od(){Zs.stop()}function Bd(){Zs.start()}const Zs=new Ng;Zs.setAnimationLoop(Cx),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(R){Xh=R,Oe.setAnimationLoop(R),R===null?Zs.stop():Zs.start()},Oe.addEventListener("sessionstart",Od),Oe.addEventListener("sessionend",Bd),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(R,X);const ie=Oe.enabled===!0&&Oe.isPresenting===!0,Q=y!==null&&($===null||ie)&&y.begin(A,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(X),X=Oe.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,X,$),b=oe.get(R,x.length),b.init(X),b.state.textureUnits=ae.getTextureUnits(),x.push(b),Se.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),he.setFromProjectionMatrix(Se,ri,X.reversedDepth),ye=this.localClippingEnabled,_e=me.init(this.clippingPlanes,ye),w=re.get(R,E.length),w.init(),E.push(w),Oe.enabled===!0&&Oe.isPresenting===!0){const ke=A.xr.getDepthSensingMesh();ke!==null&&qh(ke,X,-1/0,A.sortObjects)}qh(R,X,0,A.sortObjects),w.finish(),P!==null&&P.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(Re,Ve),et=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,et&&Me.addToRenderList(w,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),_e===!0&&me.beginShadows();const ee=b.state.shadowsArray;if(ve.render(ee,R,X),_e===!0&&me.endShadows(),(Q&&y.hasRenderPass())===!1){const ke=w.opaque,De=w.transmissive;if(b.setupLights(),X.isArrayCamera){const Ge=X.cameras;if(De.length>0)for(let Ke=0,mt=Ge.length;Ke<mt;Ke++){const yt=Ge[Ke];kd(ke,De,R,yt)}et&&Me.render(R);for(let Ke=0,mt=Ge.length;Ke<mt;Ke++){const yt=Ge[Ke];zd(w,R,yt,yt.viewport)}}else De.length>0&&kd(ke,De,R,X),et&&Me.render(R),zd(w,R,X)}$!==null&&W===0&&(ae.updateMultisampleRenderTarget($),ae.updateRenderTargetMipmap($)),Q&&y.end(A),R.isScene===!0&&R.onAfterRender(A,R,X),be.resetDefaultState(),G=-1,Z=null,x.pop(),x.length>0?(b=x[x.length-1],ae.setTextureUnits(b.state.textureUnits),_e===!0&&me.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,E.pop(),E.length>0?w=E[E.length-1]:w=null,P!==null&&P.renderEnd()};function qh(R,X,ie,Q){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLightProbeGrid)b.pushLightProbeGrid(R);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(he)){Q&&Qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Se);const ke=z.update(R),De=R.material;De.visible&&w.push(R,ke,De,ie,Qe.z,null,X)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(he))){const ke=z.update(R),De=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qe.copy(R.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Qe.copy(ke.boundingSphere.center)),Qe.applyMatrix4(R.matrixWorld).applyMatrix4(Se)),Array.isArray(De)){const Ge=ke.groups;for(let Ke=0,mt=Ge.length;Ke<mt;Ke++){const yt=Ge[Ke],We=De[yt.materialIndex];We&&We.visible&&w.push(R,ke,We,ie,Qe.z,yt,X)}}else De.visible&&w.push(R,ke,De,ie,Qe.z,null,X)}}const Ue=R.children;for(let ke=0,De=Ue.length;ke<De;ke++)qh(Ue[ke],X,ie,Q)}function zd(R,X,ie,Q){const{opaque:ee,transmissive:Ue,transparent:ke}=R;b.setupLightsView(ie),_e===!0&&me.setGlobalState(A.clippingPlanes,ie),Q&&S.viewport(ne.copy(Q)),ee.length>0&&rl(ee,X,ie),Ue.length>0&&rl(Ue,X,ie),ke.length>0&&rl(ke,X,ie),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function kd(R,X,ie,Q){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){const We=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new Qn(1,1,{generateMipmaps:!0,type:We?Di:Jn,minFilter:mi,samples:Math.max(4,N.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}const Ue=b.state.transmissionRenderTarget[Q.id],ke=Q.viewport||ne;Ue.setSize(ke.z*A.transmissionResolutionScale,ke.w*A.transmissionResolutionScale);const De=A.getRenderTarget(),Ge=A.getActiveCubeFace(),Ke=A.getActiveMipmapLevel();A.setRenderTarget(Ue),A.getClearColor(je),Xe=A.getClearAlpha(),Xe<1&&A.setClearColor(16777215,.5),A.clear(),et&&Me.render(ie);const mt=A.toneMapping;A.toneMapping=Ni;const yt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),_e===!0&&me.setGlobalState(A.clippingPlanes,Q),rl(R,ie,Q),ae.updateMultisampleRenderTarget(Ue),ae.updateRenderTargetMipmap(Ue),pt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Ot=0,cn=X.length;Ot<cn;Ot++){const Kt=X[Ot],{object:Vt,geometry:Tn,material:ze,group:Dn}=Kt;if(ze.side===$n&&Vt.layers.test(Q.layers)){const Ct=ze.side;ze.side=In,ze.needsUpdate=!0,Hd(Vt,ie,Q,Tn,ze,Dn),ze.side=Ct,ze.needsUpdate=!0,We=!0}}We===!0&&(ae.updateMultisampleRenderTarget(Ue),ae.updateRenderTargetMipmap(Ue))}A.setRenderTarget(De,Ge,Ke),A.setClearColor(je,Xe),yt!==void 0&&(Q.viewport=yt),A.toneMapping=mt}function rl(R,X,ie){const Q=X.isScene===!0?X.overrideMaterial:null;for(let ee=0,Ue=R.length;ee<Ue;ee++){const ke=R[ee],{object:De,geometry:Ge,group:Ke}=ke;let mt=ke.material;mt.allowOverride===!0&&Q!==null&&(mt=Q),De.layers.test(ie.layers)&&Hd(De,X,ie,Ge,mt,Ke)}}function Hd(R,X,ie,Q,ee,Ue){P!==null&&ee.isNodeMaterial&&P.setObject(R,ee),R.onBeforeRender(A,X,ie,Q,ee,Ue),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ee.onBeforeRender(A,X,ie,Q,R,Ue),ee.transparent===!0&&ee.side===$n&&ee.forceSinglePass===!1?(ee.side=In,ee.needsUpdate=!0,A.renderBufferDirect(ie,X,Q,ee,R,Ue),ee.side=Yi,ee.needsUpdate=!0,A.renderBufferDirect(ie,X,Q,ee,R,Ue),ee.side=$n):A.renderBufferDirect(ie,X,Q,ee,R,Ue),R.onAfterRender(A,X,ie,Q,ee,Ue)}function al(R,X,ie){X.isScene!==!0&&(X=Je);const Q=te.get(R),ee=b.state.lights,Ue=b.state.shadowsArray,ke=ee.state.version,De=J.getParameters(R,ee.state,Ue,X,ie,b.state.lightProbeGridArray),Ge=J.getProgramCacheKey(De);let Ke=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;const mt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=O.get(R.envMap||Q.environment,mt),Q.envMapRotation=Q.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,Ke===void 0&&(R.addEventListener("dispose",ki),Ke=new Map,Q.programs=Ke);let yt=Ke.get(Ge);if(yt!==void 0){if(Q.currentProgram===yt&&Q.lightsStateVersion===ke)return Gd(R,De),yt}else De.uniforms=J.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,ie,De),R.onBeforeCompile(De,A),yt=J.acquireProgram(De,Ge),Ke.set(Ge,yt),Q.uniforms=De.uniforms;const We=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=me.uniform),Gd(R,De),Q.needsLights=Nx(R),Q.lightsStateVersion=ke,Q.needsLights&&(We.ambientLightColor.value=ee.state.ambient,We.lightProbe.value=ee.state.probe,We.sunLights.value=ee.state.sun,We.sunLightShadows.value=ee.state.sunShadow,We.directionalLights.value=ee.state.directional,We.directionalLightShadows.value=ee.state.directionalShadow,We.spotLights.value=ee.state.spot,We.spotLightShadows.value=ee.state.spotShadow,We.rectAreaLights.value=ee.state.rectArea,We.ltc_1.value=ee.state.rectAreaLTC1,We.ltc_2.value=ee.state.rectAreaLTC2,We.pointLights.value=ee.state.point,We.pointLightShadows.value=ee.state.pointShadow,We.hemisphereLights.value=ee.state.hemi,We.sunShadowMatrix.value=ee.state.sunShadowMatrix,We.sunShadowCascade.value=ee.state.sunShadowCascade,We.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,We.spotLightMatrix.value=ee.state.spotLightMatrix,We.spotLightMap.value=ee.state.spotLightMap,We.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.lightProbeGrid=b.state.lightProbeGridArray.length>0,Q.currentProgram=yt,Q.uniformsList=null,yt}function Vd(R){if(R.uniformsList===null){const X=R.currentProgram.getUniforms();R.uniformsList=ic.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Gd(R,X){const ie=te.get(R);ie.outputColorSpace=X.outputColorSpace,ie.batching=X.batching,ie.batchingColor=X.batchingColor,ie.instancing=X.instancing,ie.instancingColor=X.instancingColor,ie.instancingMorph=X.instancingMorph,ie.skinning=X.skinning,ie.morphTargets=X.morphTargets,ie.morphNormals=X.morphNormals,ie.morphColors=X.morphColors,ie.morphTargetsCount=X.morphTargetsCount,ie.numClippingPlanes=X.numClippingPlanes,ie.numIntersection=X.numClipIntersection,ie.vertexAlphas=X.vertexAlphas,ie.vertexTangents=X.vertexTangents,ie.toneMapping=X.toneMapping}function Ix(R,X){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;v.setFromMatrixPosition(X.matrixWorld);for(let ie=0,Q=R.length;ie<Q;ie++){const ee=R[ie];if(ee.texture!==null&&ee.boundingBox.containsPoint(v))return ee}return null}function Px(R,X,ie,Q,ee){X.isScene!==!0&&(X=Je),ae.resetTextureUnits();const Ue=X.fog,ke=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,De=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:xt.workingColorSpace,Ge=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ke=O.get(Q.envMap||ke,Ge),mt=Q.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,yt=!!ie.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),We=!!ie.morphAttributes.position,Ot=!!ie.morphAttributes.normal,cn=!!ie.morphAttributes.color;let Kt=Ni;Q.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Kt=A.toneMapping);const Vt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Tn=Vt!==void 0?Vt.length:0,ze=te.get(Q),Dn=b.state.lights;if(_e===!0&&(ye===!0||R!==Z)){const qt=R===Z&&Q.id===G;me.setState(Q,R,qt)}let Ct=!1;Q.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Dn.state.version||ze.outputColorSpace!==De||ee.isBatchedMesh&&ze.batching===!1||!ee.isBatchedMesh&&ze.batching===!0||ee.isBatchedMesh&&ze.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&ze.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&ze.instancing===!1||!ee.isInstancedMesh&&ze.instancing===!0||ee.isSkinnedMesh&&ze.skinning===!1||!ee.isSkinnedMesh&&ze.skinning===!0||ee.isInstancedMesh&&ze.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&ze.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&ze.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&ze.instancingMorph===!1&&ee.morphTexture!==null||ze.envMap!==Ke||Q.fog===!0&&ze.fog!==Ue||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==me.numPlanes||ze.numIntersection!==me.numIntersection)||ze.vertexAlphas!==mt||ze.vertexTangents!==yt||ze.morphTargets!==We||ze.morphNormals!==Ot||ze.morphColors!==cn||ze.toneMapping!==Kt||ze.morphTargetsCount!==Tn||!!ze.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Ct=!0):(Ct=!0,ze.__version=Q.version);let ui=ze.currentProgram;Ct===!0&&(ui=al(Q,X,ee),P&&Q.isNodeMaterial&&P.onUpdateProgram(Q,ui,ze));let Hi=!1,bs=!1,Pr=!1;const kt=ui.getUniforms(),sn=ze.uniforms;if(S.useProgram(ui.program)&&(Hi=!0,bs=!0,Pr=!0),Q.id!==G&&(G=Q.id,bs=!0),ze.needsLights){const qt=Ix(b.state.lightProbeGridArray,ee);ze.lightProbeGrid!==qt&&(ze.lightProbeGrid=qt,bs=!0)}if(Hi||Z!==R){S.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),kt.setValue(k,"projectionMatrix",R.projectionMatrix),kt.setValue(k,"viewMatrix",R.matrixWorldInverse);const ws=kt.map.cameraPosition;ws!==void 0&&ws.setValue(k,Ee.setFromMatrixPosition(R.matrixWorld)),N.logarithmicDepthBuffer&&kt.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&kt.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,bs=!0,Pr=!0)}if(ze.needsLights&&(Dn.state.sunShadowMap.length>0&&kt.setValue(k,"sunShadowMap",Dn.state.sunShadowMap,ae),Dn.state.directionalShadowMap.length>0&&kt.setValue(k,"directionalShadowMap",Dn.state.directionalShadowMap,ae),Dn.state.spotShadowMap.length>0&&kt.setValue(k,"spotShadowMap",Dn.state.spotShadowMap,ae),Dn.state.pointShadowMap.length>0&&kt.setValue(k,"pointShadowMap",Dn.state.pointShadowMap,ae)),ee.isSkinnedMesh){kt.setOptional(k,ee,"bindMatrix"),kt.setOptional(k,ee,"bindMatrixInverse");const qt=ee.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),kt.setValue(k,"boneTexture",qt.boneTexture,ae))}ee.isBatchedMesh&&(kt.setOptional(k,ee,"batchingTexture"),kt.setValue(k,"batchingTexture",ee._matricesTexture,ae),kt.setOptional(k,ee,"batchingIdTexture"),kt.setValue(k,"batchingIdTexture",ee._indirectTexture,ae),kt.setOptional(k,ee,"batchingColorTexture"),ee._colorsTexture!==null&&kt.setValue(k,"batchingColorTexture",ee._colorsTexture,ae));const Ss=ie.morphAttributes;if((Ss.position!==void 0||Ss.normal!==void 0||Ss.color!==void 0)&&B.update(ee,ie,ui),(bs||ze.receiveShadow!==ee.receiveShadow)&&(ze.receiveShadow=ee.receiveShadow,kt.setValue(k,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(sn.envMapIntensity.value=X.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=bT()),bs){if(kt.setValue(k,"toneMappingExposure",A.toneMappingExposure),ze.needsLights&&Lx(sn,Pr),Ue&&Q.fog===!0&&ue.refreshFogUniforms(sn,Ue),ue.refreshMaterialUniforms(sn,Q,ce,se,b.state.transmissionRenderTarget[R.id]),ze.needsLights&&ze.lightProbeGrid){const qt=ze.lightProbeGrid;sn.probesSH.value=qt.texture,sn.probesMin.value.copy(qt.boundingBox.min),sn.probesMax.value.copy(qt.boundingBox.max),sn.probesResolution.value.copy(qt.resolution)}ic.upload(k,Vd(ze),sn,ae)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ic.upload(k,Vd(ze),sn,ae),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&kt.setValue(k,"center",ee.center),kt.setValue(k,"modelViewMatrix",ee.modelViewMatrix),kt.setValue(k,"normalMatrix",ee.normalMatrix),kt.setValue(k,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){const qt=Q.uniformsGroups;for(let ws=0,Lr=qt.length;ws<Lr;ws++){const Xd=qt[ws];le.update(Xd,ui),le.bind(Xd,ui)}}return ui}function Lx(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Nx(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,X,ie){const Q=te.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),te.get(R.texture).__webglTexture=X,te.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ie,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){const ie=te.get(R);ie.__webglFramebuffer=X,ie.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,ie=0){$=R,H=X,W=ie;let Q=null,ee=!1,Ue=!1;if(R){const De=te.get(R);if(De.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(k.FRAMEBUFFER,De.__webglFramebuffer),ne.copy(R.viewport),Te.copy(R.scissor),Ce=R.scissorTest,S.viewport(ne),S.scissor(Te),S.setScissorTest(Ce),G=-1;return}else if(De.__webglFramebuffer===void 0)ae.setupRenderTarget(R);else if(De.__hasExternalTextures)ae.rebindTextures(R,te.get(R.texture).__webglTexture,te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const mt=R.depthTexture;if(De.__boundDepthTexture!==mt){if(mt!==null&&te.has(mt)&&(R.width!==mt.image.width||R.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(R)}}const Ge=R.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ue=!0);const Ke=te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[X])?Q=Ke[X][ie]:Q=Ke[X],ee=!0):R.samples>0&&ae.useMultisampledRTT(R)===!1?Q=te.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?Q=Ke[ie]:Q=Ke,ne.copy(R.viewport),Te.copy(R.scissor),Ce=R.scissorTest}else ne.copy(Ne).multiplyScalar(ce).floor(),Te.copy(nt).multiplyScalar(ce).floor(),Ce=gt;if(ie!==0&&(Q=U),S.bindFramebuffer(k.FRAMEBUFFER,Q)&&S.drawBuffers(R,Q),S.viewport(ne),S.scissor(Te),S.setScissorTest(Ce),ee){const De=te.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,De.__webglTexture,ie)}else if(Ue){const De=X;for(let Ge=0;Ge<R.textures.length;Ge++){const Ke=te.get(R.textures[Ge]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ge,Ke.__webglTexture,ie,De)}}else if(R!==null&&ie!==0){const De=te.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,De.__webglTexture,ie)}G=-1};function Wd(R){const X=te.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=N.textureFormatReadable(R.format),X.__typeReadable=N.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,ie,Q,ee,Ue,ke,De=0){if(!(R&&R.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Ge=Ge[ke]),Ge){S.bindFramebuffer(k.FRAMEBUFFER,Ge);try{const Ke=R.textures[De],mt=Ke.format,yt=Ke.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+De);const We=Wd(Ke);if(We.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-Q&&ie>=0&&ie<=R.height-ee&&k.readPixels(X,ie,Q,ee,pe.convert(mt),pe.convert(yt),Ue)}finally{const Ke=$!==null?te.get($).__webglFramebuffer:null;S.bindFramebuffer(k.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(R,X,ie,Q,ee,Ue,ke,De=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Ge=Ge[ke]),Ge)if(X>=0&&X<=R.width-Q&&ie>=0&&ie<=R.height-ee){S.bindFramebuffer(k.FRAMEBUFFER,Ge);const Ke=R.textures[De],mt=Ke.format,yt=Ke.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+De);const We=Wd(Ke);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ot=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ot),k.bufferData(k.PIXEL_PACK_BUFFER,Ue.byteLength,k.STREAM_READ),k.readPixels(X,ie,Q,ee,pe.convert(mt),pe.convert(yt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const cn=$!==null?te.get($).__webglFramebuffer:null;S.bindFramebuffer(k.FRAMEBUFFER,cn);const Kt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await A_(k,Kt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ot),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ue),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ot),k.deleteSync(Kt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,ie=0){const Q=Math.pow(2,-ie),ee=Math.floor(R.image.width*Q),Ue=Math.floor(R.image.height*Q),ke=X!==null?X.x:0,De=X!==null?X.y:0;ae.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,ie,0,0,ke,De,ee,Ue),S.unbindTexture()},this.copyTextureToTexture=function(R,X,ie=null,Q=null,ee=0,Ue=0){let ke,De,Ge,Ke,mt,yt,We,Ot,cn;const Kt=R.isCompressedTexture?R.mipmaps[Ue]:R.image;if(ie!==null)ke=ie.max.x-ie.min.x,De=ie.max.y-ie.min.y,Ge=ie.isBox3?ie.max.z-ie.min.z:1,Ke=ie.min.x,mt=ie.min.y,yt=ie.isBox3?ie.min.z:0;else{const sn=Math.pow(2,-ee);ke=Math.floor(Kt.width*sn),De=Math.floor(Kt.height*sn),R.isDataArrayTexture?Ge=Kt.depth:R.isData3DTexture?Ge=Math.floor(Kt.depth*sn):Ge=1,Ke=0,mt=0,yt=0}Q!==null?(We=Q.x,Ot=Q.y,cn=Q.z):(We=0,Ot=0,cn=0);const Vt=pe.convert(X.format),Tn=pe.convert(X.type);let ze;X.isData3DTexture?(ae.setTexture3D(X,0),ze=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ae.setTexture2DArray(X,0),ze=k.TEXTURE_2D_ARRAY):(ae.setTexture2D(X,0),ze=k.TEXTURE_2D),S.activeTexture(k.TEXTURE0),S.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),S.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),S.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);const Dn=S.getParameter(k.UNPACK_ROW_LENGTH),Ct=S.getParameter(k.UNPACK_IMAGE_HEIGHT),ui=S.getParameter(k.UNPACK_SKIP_PIXELS),Hi=S.getParameter(k.UNPACK_SKIP_ROWS),bs=S.getParameter(k.UNPACK_SKIP_IMAGES);S.pixelStorei(k.UNPACK_ROW_LENGTH,Kt.width),S.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Kt.height),S.pixelStorei(k.UNPACK_SKIP_PIXELS,Ke),S.pixelStorei(k.UNPACK_SKIP_ROWS,mt),S.pixelStorei(k.UNPACK_SKIP_IMAGES,yt);const Pr=R.isDataArrayTexture||R.isData3DTexture,kt=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){const sn=te.get(R),Ss=te.get(X),qt=te.get(sn.__renderTarget),ws=te.get(Ss.__renderTarget);S.bindFramebuffer(k.READ_FRAMEBUFFER,qt.__webglFramebuffer),S.bindFramebuffer(k.DRAW_FRAMEBUFFER,ws.__webglFramebuffer);for(let Lr=0;Lr<Ge;Lr++)Pr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,te.get(R).__webglTexture,ee,yt+Lr),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,te.get(X).__webglTexture,Ue,cn+Lr)),k.blitFramebuffer(Ke,mt,ke,De,We,Ot,ke,De,k.DEPTH_BUFFER_BIT,k.NEAREST);S.bindFramebuffer(k.READ_FRAMEBUFFER,null),S.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ee!==0||R.isRenderTargetTexture||te.has(R)){const sn=te.get(R),Ss=te.get(X);S.bindFramebuffer(k.READ_FRAMEBUFFER,L),S.bindFramebuffer(k.DRAW_FRAMEBUFFER,F);for(let qt=0;qt<Ge;qt++)Pr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,sn.__webglTexture,ee,yt+qt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,sn.__webglTexture,ee),kt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ss.__webglTexture,Ue,cn+qt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ss.__webglTexture,Ue),ee!==0?k.blitFramebuffer(Ke,mt,ke,De,We,Ot,ke,De,k.COLOR_BUFFER_BIT,k.NEAREST):kt?k.copyTexSubImage3D(ze,Ue,We,Ot,cn+qt,Ke,mt,ke,De):k.copyTexSubImage2D(ze,Ue,We,Ot,Ke,mt,ke,De);S.bindFramebuffer(k.READ_FRAMEBUFFER,null),S.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else kt?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(ze,Ue,We,Ot,cn,ke,De,Ge,Vt,Tn,Kt.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(ze,Ue,We,Ot,cn,ke,De,Ge,Vt,Kt.data):k.texSubImage3D(ze,Ue,We,Ot,cn,ke,De,Ge,Vt,Tn,Kt):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ue,We,Ot,ke,De,Vt,Tn,Kt.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ue,We,Ot,Kt.width,Kt.height,Vt,Kt.data):k.texSubImage2D(k.TEXTURE_2D,Ue,We,Ot,ke,De,Vt,Tn,Kt);S.pixelStorei(k.UNPACK_ROW_LENGTH,Dn),S.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ct),S.pixelStorei(k.UNPACK_SKIP_PIXELS,ui),S.pixelStorei(k.UNPACK_SKIP_ROWS,Hi),S.pixelStorei(k.UNPACK_SKIP_IMAGES,bs),Ue===0&&X.generateMipmaps&&k.generateMipmap(ze),S.unbindTexture()},this.initRenderTarget=function(R){te.get(R).__webglFramebuffer===void 0&&ae.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ae.setTextureCube(R,0):R.isData3DTexture?ae.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ae.setTexture2DArray(R,0):ae.setTexture2D(R,0),S.unbindTexture()},this.resetState=function(){H=0,W=0,$=null,S.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}const ST=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:sh,AddEquation:ur,AddOperation:v0,AdditiveAnimationBlendMode:Bf,AdditiveBlending:Gn,AgXToneMapping:Cf,AlphaFormat:Uf,AlwaysCompare:L0,AlwaysDepth:oc,AlwaysStencilFunc:E0,AmbientLight:vg,AnimationAction:Ig,AnimationClip:Ra,AnimationLoader:My,AnimationMixer:Yc,AnimationObjectGroup:Yy,AnimationUtils:my,ArcCurve:X0,ArrayCamera:Eg,ArrowHelper:vM,AttachedBindMode:Yu,Audio:Rg,AudioAnalyser:Oy,AudioContext:ud,AudioListener:Dy,AudioLoader:Iy,AxesHelper:yM,BackSide:In,BasicDepthPacking:w0,BasicShadowMap:Ox,BatchedMesh:H0,BezierInterpolant:pg,Bone:Mh,BooleanKeyframeTrack:Ar,Box2:Pg,Box3:wn,Box3Helper:xM,BoxGeometry:ys,BoxHelper:gM,BufferAttribute:vt,BufferGeometry:ot,BufferGeometryLoader:Sg,ByteType:Pf,Cache:Xi,Camera:Fh,CameraHelper:mM,CanvasTexture:Yf,CapsuleGeometry:Ms,CatmullRomCurve3:q0,CineonToneMapping:Af,CircleGeometry:Th,ClampToEdgeWrapping:zn,Clock:tM,Color:Ae,ColorKeyframeTrack:rd,ColorManagement:xt,Compatibility:M_,CompressedArrayTexture:Nv,CompressedCubeTexture:Dv,CompressedTexture:wh,CompressedTextureLoader:by,ConeGeometry:Zo,ConstantAlphaFactor:g0,ConstantColorFactor:p0,Controls:bM,CubeCamera:Tg,CubeDepthTexture:G0,CubeReflectionMapping:Ki,CubeRefractionMapping:Os,CubeTexture:Ko,CubeTextureLoader:Sy,CubeUVReflectionMapping:Ua,CubicBezierCurve:$f,CubicBezierCurve3:Y0,CubicInterpolant:fg,CullFaceBack:Wu,CullFaceFront:jm,CullFaceFrontBack:Fx,CullFaceNone:Jm,Curve:zi,CurvePath:Z0,CustomBlending:e0,CustomToneMapping:Rf,CylinderGeometry:$i,Cylindrical:iM,Data3DTexture:_h,DataArrayTexture:xh,DataTexture:xi,DataTextureLoader:wy,DataUtils:rv,DecrementStencilOp:Qx,DecrementWrapStencilOp:t_,DefaultLoadingManager:xg,DepthFormat:Zi,DepthStencilFormat:Ds,DepthTexture:Sa,DetachedBindMode:y0,DirectionalLight:Qo,DirectionalLightHelper:pM,DiscreteInterpolant:dg,DodecahedronGeometry:Eh,DoubleSide:$n,DstAlphaFactor:c0,DstColorFactor:u0,DynamicCopyUsage:m_,DynamicDrawUsage:Ii,DynamicReadUsage:f_,EdgesGeometry:W0,EllipseCurve:Ah,EqualCompare:C0,EqualDepth:cc,EqualStencilFunc:r_,EquirectangularReflectionMapping:po,EquirectangularRefractionMapping:mo,Euler:oi,EventDispatcher:Oi,ExternalTexture:Kf,ExtrudeGeometry:Rh,FileLoader:Fi,Float16BufferAttribute:fv,Float32BufferAttribute:He,FloatType:kn,Fog:Wo,FogExp2:yh,FramebufferTexture:Lv,FrontSide:Yi,Frustum:Mr,FrustumArray:bh,GLBufferAttribute:Qy,GLSL1:x_,GLSL3:Zu,GreaterCompare:I0,GreaterDepth:uc,GreaterEqualCompare:mh,GreaterEqualDepth:hc,GreaterEqualStencilFunc:c_,GreaterStencilFunc:o_,GridHelper:fM,Group:Cn,HTMLTexture:Uv,HalfFloatType:Di,HemisphereLight:od,HemisphereLightHelper:uM,IcosahedronGeometry:Jo,ImageBitmapLoader:wg,ImageLoader:Oo,ImageUtils:O0,IncrementStencilOp:jx,IncrementWrapStencilOp:e_,InstancedBufferAttribute:Ui,InstancedBufferGeometry:bg,InstancedInterleavedBuffer:jy,InstancedMesh:Us,Int16BufferAttribute:hv,Int32BufferAttribute:uv,Int8BufferAttribute:ov,IntType:oh,InterleavedBuffer:Xo,InterleavedBufferAttribute:Hs,Interpolant:Er,InterpolateBezier:Ku,InterpolateDiscrete:ya,InterpolateLinear:Ma,InterpolateSmooth:ec,InterpolationSamplingMode:y_,InterpolationSamplingType:v_,InvertStencilOp:n_,KeepStencilOp:tc,KeyframeTrack:Mi,LOD:k0,LatheGeometry:Ch,Layers:vh,LessCompare:R0,LessDepth:lc,LessEqualCompare:ph,LessEqualDepth:ga,LessEqualStencilFunc:a_,LessStencilFunc:s_,Light:qs,LightProbe:Mg,LightShadow:Uh,Line:gs,Line3:aM,LineBasicMaterial:Nn,LineCurve:Jf,LineCurve3:K0,LineDashedMaterial:cg,LineLoop:qf,LineSegments:Bi,LinearFilter:Ht,LinearInterpolant:sd,LinearMipMapLinearFilter:Vx,LinearMipMapNearestFilter:Hx,LinearMipmapLinearFilter:mi,LinearMipmapNearestFilter:ha,LinearSRGBColorSpace:ei,LinearToneMapping:Tf,LinearTransfer:Co,Loader:Wn,LoaderUtils:Fs,LoadingManager:ad,LoopOnce:Of,LoopPingPong:b0,LoopRepeat:M0,MOUSE:Dx,Material:un,MaterialBlending:Bx,MaterialLoader:Oh,MathUtils:F0,Matrix2:tf,Matrix3:ct,Matrix4:it,MaxEquation:s0,Mesh:bt,MeshBasicMaterial:nn,MeshDepthMaterial:nd,MeshDistanceMaterial:id,MeshLambertMaterial:og,MeshMatcapMaterial:lg,MeshNormalMaterial:ag,MeshPhongMaterial:sg,MeshPhysicalMaterial:yi,MeshStandardMaterial:li,MeshToonMaterial:rg,MinEquation:i0,MirroredRepeatWrapping:xa,MixOperation:_0,MultiplyBlending:qu,MultiplyOperation:Vo,NearestFilter:Qt,NearestMipMapLinearFilter:kx,NearestMipMapNearestFilter:zx,NearestMipmapLinearFilter:pr,NearestMipmapNearestFilter:ah,NeutralToneMapping:If,NeverCompare:A0,NeverDepth:ac,NeverStencilFunc:i_,NoBlending:qi,NoColorSpace:os,NoNormalPacking:Yx,NoToneMapping:Ni,NormalAnimationBlendMode:dh,NormalBlending:ca,NormalGAPacking:Zx,NormalRGPacking:Kx,NotEqualCompare:P0,NotEqualDepth:fc,NotEqualStencilFunc:l_,NumberKeyframeTrack:Ea,Object3D:At,ObjectLoader:Ry,ObjectSpaceNormalMap:T0,OctahedronGeometry:Ba,OneFactor:a0,OneMinusConstantAlphaFactor:x0,OneMinusConstantColorFactor:m0,OneMinusDstAlphaFactor:h0,OneMinusDstColorFactor:f0,OneMinusSrcAlphaFactor:wf,OneMinusSrcColorFactor:l0,OrthographicCamera:za,PCFShadowMap:la,PCFSoftShadowMap:Qm,PMREMGenerator:sf,Path:Lo,PerspectiveCamera:dn,Plane:rs,PlaneGeometry:Ws,PlaneHelper:_M,PointLight:cd,PointLightHelper:cM,Points:Yo,PointsMaterial:Sh,PolarGridHelper:dM,PolyhedronGeometry:Gs,PositionalAudio:Fy,PropertyBinding:Rt,PropertyMixer:Cg,QuadraticBezierCurve:jf,QuadraticBezierCurve3:Qf,Quaternion:Wt,QuaternionKeyframeTrack:Aa,QuaternionLinearInterpolant:gg,R11_EAC_Format:yc,RED_GREEN_RGTC2_Format:Ao,RED_RGTC1_Format:kc,REVISION:ih,RG11_EAC_Format:Eo,RGBADepthPacking:Wx,RGBAFormat:Hn,RGBAIntegerFormat:fh,RGBA_ASTC_10x10_Format:Dc,RGBA_ASTC_10x5_Format:Pc,RGBA_ASTC_10x6_Format:Lc,RGBA_ASTC_10x8_Format:Nc,RGBA_ASTC_12x10_Format:Uc,RGBA_ASTC_12x12_Format:Fc,RGBA_ASTC_4x4_Format:Sc,RGBA_ASTC_5x4_Format:wc,RGBA_ASTC_5x5_Format:Tc,RGBA_ASTC_6x5_Format:Ec,RGBA_ASTC_6x6_Format:Ac,RGBA_ASTC_8x5_Format:Rc,RGBA_ASTC_8x6_Format:Cc,RGBA_ASTC_8x8_Format:Ic,RGBA_BPTC_Format:Oc,RGBA_ETC2_EAC_Format:vc,RGBA_PVRTC_2BPPV1_Format:gc,RGBA_PVRTC_4BPPV1_Format:mc,RGBA_S3TC_DXT1_Format:xo,RGBA_S3TC_DXT3_Format:_o,RGBA_S3TC_DXT5_Format:vo,RGBDepthPacking:Xx,RGBFormat:Ff,RGBIntegerFormat:Gx,RGB_BPTC_SIGNED_Format:Bc,RGB_BPTC_UNSIGNED_Format:zc,RGB_ETC1_Format:xc,RGB_ETC2_Format:_c,RGB_PVRTC_2BPPV1_Format:pc,RGB_PVRTC_4BPPV1_Format:dc,RGB_S3TC_DXT1_Format:go,RGDepthPacking:qx,RGFormat:zs,RGIntegerFormat:uh,RawShaderMaterial:td,Ray:Oa,Raycaster:eM,RectAreaLight:yg,RedFormat:hh,RedIntegerFormat:Go,ReinhardToneMapping:Ef,RenderObjectRefreshType:b_,RenderTarget:Hf,RenderTarget3D:Zy,RepeatWrapping:Bs,ReplaceStencilOp:Jx,ReverseSubtractEquation:n0,RingGeometry:Ih,SIGNED_R11_EAC_Format:Mc,SIGNED_RED_GREEN_RGTC2_Format:Vc,SIGNED_RED_RGTC1_Format:Hc,SIGNED_RG11_EAC_Format:bc,SRGBColorSpace:an,SRGBTransfer:Bt,Scene:Vf,ShaderChunk:dt,ShaderLib:Ci,ShaderMaterial:Ln,ShadowMaterial:tg,Shape:$o,ShapeGeometry:Ph,ShapePath:MM,ShapeUtils:Pi,ShortType:Lf,Skeleton:qo,SkeletonHelper:lM,SkinnedMesh:Xf,Source:Y_,Sphere:Mn,SphereGeometry:Xs,Spherical:nM,SphericalHarmonics3:hd,SplineCurve:ed,SpotLight:ld,SpotLightHelper:oM,Sprite:Fa,SpriteMaterial:Tr,SrcAlphaFactor:Sf,SrcAlphaSaturateFactor:d0,SrcColorFactor:o0,StaticCopyUsage:p_,StaticDrawUsage:gh,StaticReadUsage:u_,StereoCamera:Py,StreamCopyUsage:g_,StreamDrawUsage:h_,StreamReadUsage:d_,StringKeyframeTrack:Rr,SubtractEquation:t0,SubtractiveBlending:Xu,TOUCH:Ux,TangentSpaceNormalMap:ms,TetrahedronGeometry:Lh,Texture:Zt,TextureLoader:_g,TextureSource:hs,TextureUtils:AM,Timer:Ag,TimestampQuery:__,TorusGeometry:jo,TorusKnotGeometry:Nh,Triangle:jn,TriangleFanDrawMode:Gc,TriangleStripDrawMode:zf,TrianglesDrawMode:S0,TubeGeometry:Dh,UVMapping:rh,Uint16BufferAttribute:Gf,Uint32BufferAttribute:Wf,Uint8BufferAttribute:lv,Uint8ClampedBufferAttribute:cv,Uniform:pd,UniformsGroup:Jy,UniformsLib:Le,UniformsUtils:ig,UnsignedByteType:Jn,UnsignedInt101111Type:Df,UnsignedInt248Type:va,UnsignedInt5999Type:Nf,UnsignedIntType:vi,UnsignedShort4444Type:lh,UnsignedShort5551Type:ch,UnsignedShortType:_a,VSMShadowMap:ia,Vector2:ge,Vector3:C,Vector4:zt,VectorKeyframeTrack:Fo,VideoFrameTexture:Pv,VideoTexture:V0,WebGL3DRenderTarget:$_,WebGLArrayRenderTarget:Z_,WebGLCoordinateSystem:ri,WebGLCubeRenderTarget:md,WebGLRenderTarget:Qn,WebGLRenderer:Hg,WebGLUtils:zg,WebGPUCoordinateSystem:yr,WebXRController:nc,WireframeGeometry:eg,WrapAroundEnding:Ro,ZeroCurvatureEnding:mr,ZeroFactor:r0,ZeroSlopeEnding:gr,ZeroStencilOp:$x,createCanvasElement:D0,error:$e,getConsoleFunction:E_,log:Po,setConsoleFunction:T_,warn:Pe,warnOnce:us},Symbol.toStringTag,{value:"Module"}));function wm(i,e){if(e===S0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Gc||e===zf){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Gc)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function wT(i){const e=new Map,t=new Map,n=i.clone();return Vg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Vg(i.children[n],e.children[n],t)}class Kc extends Wn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new CT(t)}),this.register(function(t){return new IT(t)}),this.register(function(t){return new zT(t)}),this.register(function(t){return new kT(t)}),this.register(function(t){return new HT(t)}),this.register(function(t){return new LT(t)}),this.register(function(t){return new NT(t)}),this.register(function(t){return new DT(t)}),this.register(function(t){return new UT(t)}),this.register(function(t){return new RT(t)}),this.register(function(t){return new FT(t)}),this.register(function(t){return new PT(t)}),this.register(function(t){return new BT(t)}),this.register(function(t){return new OT(t)}),this.register(function(t){return new ET(t)}),this.register(function(t){return new Tm(t,_t.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Tm(t,_t.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new VT(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Fs.extractUrlBase(e);a=Fs.resolveURL(c,this.path)}else a=Fs.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Fi(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Gg){try{a[_t.KHR_BINARY_GLTF]=new GT(e)}catch(f){s&&s(f);return}r=JSON.parse(a[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new nE(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case _t.KHR_MATERIALS_UNLIT:a[f]=new AT;break;case _t.KHR_DRACO_MESH_COMPRESSION:a[f]=new WT(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:a[f]=new XT;break;case _t.KHR_MESH_QUANTIZATION:a[f]=new qT;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function TT(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function ln(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ET{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ae(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ei);const f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Qo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new cd(h),c.distance=f;break;case"spot":c=new ld(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class AT{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(e,t,n){const s=[];e.color=new Ae(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ei),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,an))}return Promise.all(s)}}class RT{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=ln(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class CT{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ln(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){const n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(r,r)}return Promise.all(s)}}class IT{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){const n=ln(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class PT{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ln(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){const n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class LT{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){return ln(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){const n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ei)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,an)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class NT{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){const n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class DT{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){return ln(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){const n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(r[0],r[1],r[2],ei),Promise.all(s)}}class UT{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){const n=ln(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class FT{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){const n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(r[0],r[1],r[2],ei),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,an)),Promise.all(s)}}class OT{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){return ln(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){const n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class BT{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ln(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){const n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class zT{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class kT{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class HT{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Tm{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}}class VT{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==di.TRIANGLES&&c.mode!==di.TRIANGLE_STRIP&&c.mode!==di.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(const p of f){const _=new it,m=new C,g=new Wt,M=new C(1,1,1),T=new Us(p.geometry,p.material,u);for(let w=0;w<u;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&M.fromBufferAttribute(l.SCALE,w),T.setMatrixAt(w,_.compose(m,g,M));let v=null;for(const w in l)if(w==="_COLOR_0"){const b=l[w];T.instanceColor=new Ui(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(v===null){const E=T.geometry;v=new ot,v.name=E.name;for(const x in E.attributes)v.setAttribute(x,E.attributes[x]);for(const x in E.morphAttributes)v.morphAttributes[x]=E.morphAttributes[x];E.index!==null&&v.setIndex(E.index),v.morphTargetsRelative=E.morphTargetsRelative;for(const x of E.groups)v.addGroup(x.start,x.count,x.materialIndex);E.boundingBox!==null&&(v.boundingBox=E.boundingBox.clone()),E.boundingSphere!==null&&(v.boundingSphere=E.boundingSphere.clone()),v.drawRange.start=E.drawRange.start,v.drawRange.count=E.drawRange.count,v.userData=Object.assign({},E.userData),T.geometry=v}const b=l[w];v.setAttribute(w,new Ui(b.array,b.itemSize,b.normalized))}At.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),d.push(T)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Gg="glTF",so=12,Em={JSON:1313821514,BIN:5130562};class GT{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,so),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-so,r=new DataView(e,so);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Em.JSON){const c=new Uint8Array(e,so+a,o);this.content=n.decode(c)}else if(l===Em.BIN){const c=so+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class WT{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const f=of[h]||h.toLowerCase();o[f]=a[h]}for(const h in e.attributes){const f=of[h]||h.toLowerCase();if(a[h]!==void 0){const u=n.accessors[e.attributes[h]],d=fa[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(const p in d.attributes){const _=d.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}f(d)},o,c,ei,u)})})}}class XT{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class qT{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}}class Wg extends Er{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,p=e*c,_=p-c,m=-2*d+3*u,g=d-u,M=1-m,T=g-u+f;for(let v=0;v!==o;v++){const w=a[_+v+o],b=a[_+v+l]*h,E=a[p+v+o],x=a[p+v]*h;r[v]=M*w+T*b+m*E+g*x}return r}}const YT=new Wt;class KT extends Wg{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return YT.fromArray(r).normalize().toArray(r),r}}const di={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},fa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Am={9728:Qt,9729:Ht,9984:ah,9985:ha,9986:pr,9987:mi},Rm={33071:zn,33648:xa,10497:Bs},Uu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},of={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ZT={CUBICSPLINE:void 0,LINEAR:Ma,STEP:ya},Fu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $T(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new li({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yi})),i.DefaultMaterial}function cr(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function JT(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const f=e[c];if(n){const u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(u)}if(s){const u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(u)}if(r){const u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function jT(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function QT(i){let e;const t=i.extensions&&i.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ou(t.attributes):e=i.indices+":"+Ou(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ou(i.targets[n]);return e}function Ou(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function lf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eE(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const tE=new it;class nE{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new TT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new _g(this.options.manager):this.textureLoader=new wg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return cr(r,o,s),Wi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Fs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Uu[s.type],o=fa[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new vt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Uu[s.type],c=fa[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let _,m;if(d&&d!==f){const g=Math.floor(u/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let T=t.cache.get(M);T||(_=new c(o,g*d,s.count*d/h),T=new Xo(_,d/h),t.cache.add(M,T)),m=new Hs(T,l,u%d/h,p)}else o===null?_=new c(s.count*l):_=new c(o,u,s.count*l),m=new vt(_,l,p);if(s.sparse!==void 0){const g=Uu.SCALAR,M=fa[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,w=new M(a[1],T,s.sparse.count*g),b=new c(a[2],v,s.sparse.count*l);o!==null&&(m=new vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,x=w.length;E<x;E++){const y=w[E];if(m.setX(y,b[E*l]),l>=2&&m.setY(y,b[E*l+1]),l>=3&&m.setZ(y,b[E*l+2]),l>=4&&m.setW(y,b[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return h.magFilter=Am[u.magFilter]||Ht,h.minFilter=Am[u.minFilter]||mi,h.wrapS=Rm[u.wrapS]||Bs,h.wrapT=Rm[u.wrapT]||Bs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==Ht,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;const u=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(f){return new Promise(function(u,d){let p=u;t.isImageBitmapLoader===!0&&(p=function(_){const m=new Zt(_);m.needsUpdate=!0,u(m)}),t.load(Fs.resolveURL(f,r.path),p,void 0,d)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),Wi(f,a),f.userData.mimeType=a.mimeType||eE(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Sh,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Nn,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return li}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){const f=s[_t.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{const f=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){const u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],ei),o.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,an)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=$n);const h=r.alphaMode||Fu.OPAQUE;if(h===Fu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Fu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==nn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==nn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==nn){const f=r.emissiveFactor;o.emissive=new Ae().setRGB(f[0],f[1],f[2],ei)}return r.emissiveTexture!==void 0&&a!==nn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,an)),Promise.all(c).then(function(){const f=new a(o);return r.name&&(f.name=r.name),Wi(f,r),t.associations.set(f,{materials:e}),r.extensions&&cr(s,f,r),f})}createUniqueName(e){const t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Cm(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=QT(c),f=s[h];if(f)a.push(f.promise);else{let u;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=Cm(new ot,c,t),c.mode===di.TRIANGLE_STRIP?u=u.then(d=>wm(d,zf)):c.mode===di.TRIANGLE_FAN&&(u=u.then(d=>wm(d,Gc))),s[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?$T(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,p=h.length;d<p;d++){const _=h[d],m=a[d];let g;const M=c[d];if(m.mode===di.TRIANGLES||m.mode===di.TRIANGLE_STRIP||m.mode===di.TRIANGLE_FAN||m.mode===void 0){const T=r.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");T&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&v?new Xf(_,M):new bt(_,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===di.LINES)g=new Bi(_,M);else if(m.mode===di.LINE_STRIP)g=new gs(_,M);else if(m.mode===di.LINE_LOOP)g=new qf(_,M);else if(m.mode===di.POINTS)g=new Yo(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&jT(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Wi(g,r),m.extensions&&cr(s,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&cr(s,f[0],r),f[0];const u=new Cn;r.extensions&&cr(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new dn(F0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new za(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const f=a[c];if(f){o.push(f);const u=new it;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new qo(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){const d=s.channels[f],p=s.samplers[d.sampler],_=d.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),c.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){const u=f[0],d=f[1],p=f[2],_=f[3],m=f[4],g=[];for(let T=0,v=u.length;T<v;T++){const w=u[T],b=d[T],E=p[T],x=_[T],y=m[T];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const A=n._createAnimationTracks(w,b,E,x,y);if(A)for(let I=0;I<A.length;I++)g.push(A[I])}const M=new Ra(r,void 0,g);return Wi(M,s),M})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,tE)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){const d=h.userData.pivot,p=f[0];h.pivot=new C().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Mh:c.length>1?h=new Cn:c.length===1?h=c[0]:h=new At,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=a),Wi(h,r),r.extensions&&cr(n,h,r),r.matrix!==void 0){const f=new it;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Cn;n.name&&(r.name=s.createUniqueName(n.name)),Wi(r,n),n.extensions&&cr(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,f=l.length;h<f;h++){const u=l[h];u.parent!==null?r.add(wT(u)):r.add(u)}const c=h=>{const f=new Map;for(const[u,d]of s.associations)(u instanceof un||u instanceof Zt)&&f.set(u,d);return h.traverse(u=>{const d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ps[r.path]===Ps.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ps[r.path]){case Ps.weights:h=Ea;break;case Ps.rotation:h=Aa;break;case Ps.translation:case Ps.scale:h=Fo;break;default:n.itemSize===1?h=Ea:h=Fo;break}const f=s.interpolation!==void 0?ZT[s.interpolation]:Ma,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const _=new h(l[d]+"."+Ps[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=lf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Aa?KT:Wg;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function iE(i,e,t){const n=e.attributes,s=new wn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){const h=lf(fa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new C,l=new C;for(let c=0,h=r.length;c<h;c++){const f=r[c];if(f.POSITION!==void 0){const u=t.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){const _=lf(fa[u.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Mn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Cm(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=of[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return xt.workingColorSpace!==ei&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),Wi(i,e),iE(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?JT(i,e.targets,t):i})}const sE={...ST,GLTFLoader:Kc};window.THREE=sE;const xs={seed:1,speed_count:{value:8,min:1,max:24,step:1},speed_first:{value:80,min:20,max:300,step:10},speed_gap:{value:200,min:60,max:600,step:10},speed_alt:{value:45,min:10,max:200,step:5},speed_spread:{value:3,min:0,max:12,step:.5},speed_size:{value:3,min:1,max:10,step:.5},speed_bob:{value:1.2,min:0,max:5,step:.1},speed_spin:{value:1.4,min:0,max:6,step:.1},speed_radius:{value:6,min:2,max:20,step:.5},speed_duration:{value:8,min:1,max:30,step:.5},speed_respawn:{value:20,min:2,max:60,step:1},speed_mult:{value:1.5,min:1,max:3,step:.05},speed_ring:{value:10,min:0,max:40,step:1},strength_duration:{value:10,min:1,max:30,step:.5},strength_mult:{value:1.6,min:1,max:3,step:.05},laser_duration:{value:12,min:1,max:30,step:.5},laser_range:{value:180,min:40,max:400,step:10},invis_duration:{value:10,min:1,max:30,step:.5},clones_duration:{value:12,min:1,max:30,step:.5},bomb_duration:{value:12,min:1,max:30,step:.5},shield_duration:{value:12,min:1,max:30,step:.5},hp_heal:{value:40,min:10,max:100,step:5},charge_t1:{value:.35,min:.1,max:2,step:.05},charge_t2:{value:.9,min:.2,max:3,step:.05},charge_t3:{value:1.6,min:.3,max:4,step:.05},charge_show:{value:.12,min:0,max:.35,step:.01},charge_move:{value:.8,min:.2,max:1,step:.05},punch_reach:{value:4,min:1,max:12,step:.5},punch_radius:{value:1.4,min:.3,max:4,step:.1},punch_cooldown:{value:.2,min:0,max:1,step:.02},dash_dist1:{value:8,min:0,max:40,step:1},dash_dist2:{value:20,min:0,max:80,step:1},dash_dist3:{value:40,min:0,max:150,step:1},dash_speed1:{value:60,min:10,max:300,step:5},dash_speed2:{value:110,min:10,max:300,step:5},dash_speed3:{value:180,min:10,max:400,step:5},dash_keep:{value:.5,min:0,max:1,step:.05},dash_lean:{value:25,min:0,max:80,step:1},punch_lean:{value:14,min:0,max:60,step:1},crater_size:{value:2.5,min:.5,max:8,step:.25},crater_pieces:{value:12,min:0,max:40,step:1},crater_speed:{value:12,min:0,max:60,step:1},shock_radius:{value:40,min:5,max:150,step:5},shock_max:{value:10,min:1,max:40,step:1},shock_push:{value:45,min:0,max:200,step:5},bat_speed:{value:130,min:20,max:400,step:10},bat_level_gain:{value:.3,min:0,max:2,step:.05},punch_power0:{value:.3,min:0,max:1,step:.05},punch_power1:{value:.55,min:0,max:1,step:.05},punch_power2:{value:.8,min:0,max:1,step:.05},punch_power3:{value:1,min:0,max:1,step:.05},punch_shake:{value:.9,min:0,max:1,step:.05},punch_fov:{value:9,min:0,max:25,step:1},punch_kick:{value:1.4,min:0,max:5,step:.1},punch_roll:{value:5,min:0,max:15,step:.5},punch_ring:{value:26,min:0,max:80,step:1},punch_flash_level:{value:1,min:0,max:4,step:1},charge_fov:{value:5,min:0,max:15,step:.5},charge_tint:{value:.5,min:0,max:1,step:.05},charge_glow:{value:.7,min:0,max:3,step:.05},charge_hue1:{value:190,min:0,max:360,step:5},charge_hue2:{value:38,min:0,max:360,step:5},charge_hue3:{value:345,min:0,max:360,step:5},punch_anim_rate:{value:1.4,min:.3,max:4,step:.1},charge_anim_rate:{value:1,min:.2,max:4,step:.1},release_anim_rate:{value:1,min:.2,max:4,step:.1},hum_volume:{value:.16,min:0,max:1,step:.02},hum_pitch:{value:90,min:30,max:400,step:5},punch_volume:{value:.8,min:0,max:1.5,step:.05},grab_range:{value:15,min:3,max:60,step:1},grab_aim:{value:6,min:0,max:30,step:.5},grab_time:{value:.15,min:.02,max:1,step:.01},grab_max_size:{value:80,min:5,max:400,step:5},carry_gap:{value:1.5,min:0,max:10,step:.25},carry_speed:{value:.75,min:.2,max:1,step:.05},carry_cam_low:{value:1,min:0,max:1,step:.05},carry_smash_speed:{value:25,min:0,max:200,step:5},throw_min:{value:60,min:10,max:300,step:5},throw_max:{value:220,min:20,max:500,step:10},throw_charge:{value:1,min:.1,max:3,step:.05},throw_tap:{value:.18,min:0,max:.6,step:.02},throw_nograv:{value:.3,min:0,max:2,step:.05},throw_inherit:{value:1,min:0,max:1,step:.05},throw_recoil:{value:6,min:0,max:40,step:1},throw_blast_speed:{value:140,min:20,max:500,step:10},throw_blast_size:{value:16,min:2,max:100,step:1},throw_fx:{value:1,min:0,max:2,step:.05},throw_anim_rate:{value:1.6,min:.3,max:4,step:.1},throw_windup:{value:.4,min:0,max:1,step:.05},trail_width:{value:1,min:0,max:3,step:.1},smash_speed:{value:75,min:30,max:200,step:5},smash_angle:{value:.4,min:0,max:1,step:.05},smash_slow:{value:.04,min:0,max:.9,step:.01},hitstop:{value:0,min:0,max:.3,step:.01},slowmo_time:{value:.2,min:0,max:1.5,step:.05},slowmo_scale:{value:.2,min:.05,max:1,step:.05},impact_frame:{value:.017,min:0,max:.2,step:.001},impact_flash:{value:.6,min:0,max:1,step:.05},cam_kick:{value:.6,min:0,max:5,step:.1},hole_radius:{value:4.5,min:2,max:12,step:.5},hole_cell:{value:5,min:2,max:12,step:.5},collapse_delay:{value:.9,min:0,max:3,step:.1},shard_share:{value:.6,min:0,max:1,step:.05},shard_chance:{value:.35,min:0,max:1,step:.05},shake_smash:{value:.8,min:0,max:1,step:.05},fov_punch:{value:5,min:0,max:20,step:1},floors_per_slab:{value:3,min:1,max:6,step:1},slab_split:{value:2,min:1,max:4,step:1},blast_speed:{value:38,min:0,max:120,step:2},blast_spread:{value:14,min:0,max:60,step:1},chunk_groups:{value:8,min:2,max:30,step:1},topple:{value:.22,min:0,max:1.5,step:.02},gravity:{value:16,min:5,max:40,step:1},restitution:{value:.18,min:0,max:.8,step:.02},ground_friction:{value:5,min:0,max:20,step:.5},chain_smash:{value:1,min:0,max:1,step:1},chain_speed:{value:18,min:5,max:80,step:1},debris_life:{value:10,min:2,max:30,step:1},debris_max:{value:2048,min:256,max:8192,step:256},dust_amount:{value:1,min:0,max:3,step:.1},post_fx:{value:1,min:0,max:1,step:1},blur_cruise:{value:.15,min:0,max:1,step:.05},blur_boost:{value:.6,min:0,max:1.5,step:.05},ca_cruise:{value:.15,min:0,max:1,step:.05},ca_boost:{value:.4,min:0,max:1.5,step:.05},vignette_boost:{value:.35,min:0,max:1,step:.05},ram_ca:{value:.8,min:0,max:2,step:.05},boost_fov_kick:{value:12,min:0,max:30,step:1},boost_pullback:{value:2.5,min:0,max:8,step:.5},fx_settle:{value:2.5,min:.5,max:10,step:.5},ram_roll:{value:2.5,min:0,max:10,step:.5},flash_gap:{value:.33,min:0,max:1,step:.01},lines_boost:{value:.85,min:0,max:1,step:.05},lines_hold:{value:.3,min:0,max:1,step:.05},lines_ram:{value:1,min:0,max:1,step:.05},ghost_count:{value:4,min:0,max:8,step:1},ghost_opacity:{value:.35,min:0,max:1,step:.05},ghost_hold:{value:.25,min:0,max:1,step:.05},ghost_gap:{value:.9,min:.2,max:4,step:.1},streak_count:{value:160,min:0,max:400,step:10},ring_size:{value:8,min:0,max:30,step:1},ring_size2:{value:12,min:0,max:40,step:1},ring_gap:{value:.07,min:0,max:.3,step:.01},ram_ring_size:{value:18,min:0,max:60,step:1},cruise_speed:{value:60,min:20,max:150,step:5},boost_speed:{value:180,min:80,max:400,step:10},boost_kick:{value:22,min:0,max:80,step:2},drag:{value:1.1,min:.2,max:4,step:.1},hover_drag:{value:2.4,min:.5,max:8,step:.1},reverse_factor:{value:.8,min:0,max:1,step:.05},strafe_factor:{value:.55,min:0,max:1,step:.05},turn_speed_keys:{value:110,min:30,max:240,step:10},mouse_sens:{value:.12,min:.02,max:.5,step:.01},invert_y:{value:0,min:0,max:1,step:1},hero_radius:{value:.9,min:.3,max:2,step:.1},bump_slow:{value:.3,min:0,max:.9,step:.05},bump_speed:{value:80,min:20,max:200,step:5},max_altitude:{value:700,min:200,max:2e3,step:50},cam_distance:{value:7,min:3,max:20,step:.5},cam_distance_fast:{value:11,min:3,max:30,step:.5},cam_height:{value:1.6,min:0,max:6,step:.1},cam_follow:{value:9,min:2,max:30,step:.5},cam_lookahead:{value:.12,min:0,max:.5,step:.01},fov_base:{value:70,min:50,max:90,step:1},fov_fast:{value:96,min:60,max:120,step:1},shake_bump:{value:.6,min:0,max:1,step:.05},shake_boost:{value:.12,min:0,max:.5,step:.01},shake_amount:{value:.9,min:0,max:3,step:.1},speedlines_from:{value:70,min:10,max:200,step:5},bank_amount:{value:.5,min:0,max:1.5,step:.05},body_turn:{value:8,min:1,max:30,step:.5},city_blocks:{value:26,min:8,max:40,step:2},tower_max:{value:300,min:60,max:500,step:10},city_lit_share:{value:.2,min:0,max:1,step:.05},city_window_glow:{value:1,min:0,max:3,step:.05},city_interior:{value:1,min:0,max:1,step:.05},city_reflect:{value:1,min:0,max:1,step:.05},city_grime:{value:1,min:0,max:2,step:.05},building_near_fade:{value:2,min:0,max:6,step:.25},debris_near_fade:{value:6,min:0,max:12,step:.5},traffic_spacing:{value:38,min:10,max:120,step:1},traffic_speed:{value:12,min:2,max:40,step:.5},bus_share:{value:.07,min:0,max:.5,step:.01},parked_share:{value:.55,min:0,max:1,step:.05},signal_green:{value:12,min:3,max:60,step:1},dress_range:{value:1,min:.2,max:2,step:.05},dress_lamp_glow:{value:.35,min:0,max:2,step:.05},fling_scale:{value:1,min:0,max:3,step:.05},volume:{value:.5,min:0,max:1,step:.05},wind_volume:{value:.5,min:0,max:1,step:.05}};window.CONFIG=xs;const D=new Proxy({},{get:(i,e)=>xs[e].value});(function(){const{Line3:i,Plane:e,Triangle:t,Vector3:n,BufferGeometry:s,Float32BufferAttribute:r}=THREE,a=0,o=1,l=new n,c=new i,h=new e,f=new n,u=new t;class d{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new g,this.unassigned=new g,this.vertices=[]}setFromPoints(x){if(x.length>=4){this.makeEmpty();for(let y=0,A=x.length;y<A;y++)this.vertices.push(new m(x[y]));this._compute()}return this}setFromObject(x){const y=[];return x.updateMatrixWorld(!0),x.traverse(function(A){const I=A.geometry;if(I!==void 0){const P=I.attributes.position;if(P!==void 0)for(let U=0,L=P.count;U<L;U++){const F=new n;F.fromBufferAttribute(P,U).applyMatrix4(A.matrixWorld),y.push(F)}}}),this.setFromPoints(y)}containsPoint(x){const y=this.faces;for(let A=0,I=y.length;A<I;A++)if(y[A].distanceToPoint(x)>this.tolerance)return!1;return!0}intersectRay(x,y){const A=this.faces;let I=-1/0,P=1/0;for(let U=0,L=A.length;U<L;U++){const F=A[U],H=F.distanceToPoint(x.origin),W=F.normal.dot(x.direction);if(H>0&&W>=0)return null;const $=W!==0?-H/W:0;if(!($<=0)&&(W>0?P=Math.min($,P):I=Math.max($,I),I>P))return null}return I!==-1/0?x.at(I,y):x.at(P,y),y}intersectsRay(x){return this.intersectRay(x,l)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(x,y){return x.face=y,y.outside===null?this.assigned.append(x):this.assigned.insertBefore(y.outside,x),y.outside=x,this}_removeVertexFromFace(x,y){return x===y.outside&&(x.next!==null&&x.next.face===y?y.outside=x.next:y.outside=null),this.assigned.remove(x),this}_removeAllVerticesFromFace(x){if(x.outside!==null){const y=x.outside;let A=x.outside;for(;A.next!==null&&A.next.face===x;)A=A.next;return this.assigned.removeSubList(y,A),y.prev=A.next=null,x.outside=null,y}}_deleteFaceVertices(x,y){const A=this._removeAllVerticesFromFace(x);if(A!==void 0)if(y===void 0)this.unassigned.appendChain(A);else{let I=A;do{const P=I.next;y.distanceToPoint(I.point)>this.tolerance?this._addVertexToFace(I,y):this.unassigned.append(I),I=P}while(I!==null)}return this}_resolveUnassignedPoints(x){if(this.unassigned.isEmpty()===!1){let y=this.unassigned.first();do{const A=y.next;let I=this.tolerance,P=null;for(let U=0;U<x.length;U++){const L=x[U];if(L.mark===a){const F=L.distanceToPoint(y.point);if(F>I&&(I=F,P=L),I>1e3*this.tolerance)break}}P!==null&&this._addVertexToFace(y,P),y=A}while(y!==null)}return this}_computeExtremes(){const x=new n,y=new n,A=[],I=[];for(let P=0;P<3;P++)A[P]=I[P]=this.vertices[0];x.copy(this.vertices[0].point),y.copy(this.vertices[0].point);for(let P=0,U=this.vertices.length;P<U;P++){const L=this.vertices[P],F=L.point;for(let H=0;H<3;H++)F.getComponent(H)<x.getComponent(H)&&(x.setComponent(H,F.getComponent(H)),A[H]=L);for(let H=0;H<3;H++)F.getComponent(H)>y.getComponent(H)&&(y.setComponent(H,F.getComponent(H)),I[H]=L)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(x.x),Math.abs(y.x))+Math.max(Math.abs(x.y),Math.abs(y.y))+Math.max(Math.abs(x.z),Math.abs(y.z))),{min:A,max:I}}_computeInitialHull(){const x=this.vertices,y=this._computeExtremes(),A=y.min,I=y.max;let P=0,U=0;for(let G=0;G<3;G++){const Z=I[G].point.getComponent(G)-A[G].point.getComponent(G);Z>P&&(P=Z,U=G)}const L=A[U],F=I[U];let H,W;P=0,c.set(L.point,F.point);for(let G=0,Z=this.vertices.length;G<Z;G++){const ne=x[G];if(ne!==L&&ne!==F){c.closestPointToPoint(ne.point,!0,f);const Te=f.distanceToSquared(ne.point);Te>P&&(P=Te,H=ne)}}P=-1,h.setFromCoplanarPoints(L.point,F.point,H.point);for(let G=0,Z=this.vertices.length;G<Z;G++){const ne=x[G];if(ne!==L&&ne!==F&&ne!==H){const Te=Math.abs(h.distanceToPoint(ne.point));Te>P&&(P=Te,W=ne)}}const $=[];if(h.distanceToPoint(W.point)<0){$.push(p.create(L,F,H),p.create(W,F,L),p.create(W,H,F),p.create(W,L,H));for(let G=0;G<3;G++){const Z=(G+1)%3;$[G+1].getEdge(2).setTwin($[0].getEdge(Z)),$[G+1].getEdge(1).setTwin($[Z+1].getEdge(0))}}else{$.push(p.create(L,H,F),p.create(W,L,F),p.create(W,F,H),p.create(W,H,L));for(let G=0;G<3;G++){const Z=(G+1)%3;$[G+1].getEdge(2).setTwin($[0].getEdge((3-G)%3)),$[G+1].getEdge(0).setTwin($[Z+1].getEdge(1))}}for(let G=0;G<4;G++)this.faces.push($[G]);for(let G=0,Z=x.length;G<Z;G++){const ne=x[G];if(ne!==L&&ne!==F&&ne!==H&&ne!==W){P=this.tolerance;let Te=null;for(let Ce=0;Ce<4;Ce++){const je=this.faces[Ce].distanceToPoint(ne.point);je>P&&(P=je,Te=this.faces[Ce])}Te!==null&&this._addVertexToFace(ne,Te)}}return this}_reindexFaces(){const x=[];for(let y=0;y<this.faces.length;y++){const A=this.faces[y];A.mark===a&&x.push(A)}return this.faces=x,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let x,y=0;const A=this.assigned.first().face;let I=A.outside;do{const P=A.distanceToPoint(I.point);P>y&&(y=P,x=I),I=I.next}while(I!==null&&I.face===A);return x}}_computeHorizon(x,y,A,I){this._deleteFaceVertices(A),A.mark=o;let P;y===null?P=y=A.getEdge(0):P=y.next;do{const U=P.twin,L=U.face;L.mark===a&&(L.distanceToPoint(x)>this.tolerance?this._computeHorizon(x,U,L,I):I.push(P)),P=P.next}while(P!==y);return this}_addAdjoiningFace(x,y){const A=p.create(x,y.tail(),y.head());return this.faces.push(A),A.getEdge(-1).setTwin(y.twin),A.getEdge(0)}_addNewFaces(x,y){this.newFaces=[];let A=null,I=null;for(let P=0;P<y.length;P++){const U=y[P],L=this._addAdjoiningFace(x,U);A===null?A=L:L.next.setTwin(I),this.newFaces.push(L.face),I=L}return A.next.setTwin(I),this}_addVertexToHull(x){const y=[];return this.unassigned.clear(),this._removeVertexFromFace(x,x.face),this._computeHorizon(x.point,null,x.face,y),this._addNewFaces(x,y),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let x;for(this._computeInitialHull();(x=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(x);return this._reindexFaces(),this._cleanup(),this}}class p{constructor(){this.normal=new n,this.midpoint=new n,this.area=0,this.constant=0,this.outside=null,this.mark=a,this.edge=null}static create(x,y,A){const I=new p,P=new _(x,I),U=new _(y,I),L=new _(A,I);return P.next=L.prev=U,U.next=P.prev=L,L.next=U.prev=P,I.edge=P,I.compute()}getEdge(x){let y=this.edge;for(;x>0;)y=y.next,x--;for(;x<0;)y=y.prev,x++;return y}compute(){const x=this.edge.tail(),y=this.edge.head(),A=this.edge.next.head();return u.set(x.point,y.point,A.point),u.getNormal(this.normal),u.getMidpoint(this.midpoint),this.area=u.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(x){return this.normal.dot(x)-this.constant}}class _{constructor(x,y){this.vertex=x,this.prev=null,this.next=null,this.twin=null,this.face=y}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){const x=this.head(),y=this.tail();return y!==null?y.point.distanceTo(x.point):-1}lengthSquared(){const x=this.head(),y=this.tail();return y!==null?y.point.distanceToSquared(x.point):-1}setTwin(x){return this.twin=x,x.twin=this,this}}class m{constructor(x){this.point=x,this.prev=null,this.next=null,this.face=null}}class g{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(x,y){return y.prev=x.prev,y.next=x,y.prev===null?this.head=y:y.prev.next=y,x.prev=y,this}insertAfter(x,y){return y.prev=x,y.next=x.next,y.next===null?this.tail=y:y.next.prev=y,x.next=y,this}append(x){return this.head===null?this.head=x:this.tail.next=x,x.prev=this.tail,x.next=null,this.tail=x,this}appendChain(x){for(this.head===null?this.head=x:this.tail.next=x,x.prev=this.tail;x.next!==null;)x=x.next;return this.tail=x,this}remove(x){return x.prev===null?this.head=x.next:x.prev.next=x.next,x.next===null?this.tail=x.prev:x.next.prev=x.prev,this}removeSubList(x,y){return x.prev===null?this.head=y.next:x.prev.next=y.next,y.next===null?this.tail=x.prev:y.next.prev=x.prev,this}isEmpty(){return this.head===null}}class M extends s{constructor(x=[]){super();const y=[],A=[],P=new d().setFromPoints(x).faces;for(let U=0;U<P.length;U++){const L=P[U];let F=L.edge;do{const H=F.head().point;y.push(H.x,H.y,H.z),A.push(L.normal.x,L.normal.y,L.normal.z),F=F.next}while(F!==L.edge)}this.setAttribute("position",new r(y,3)),this.setAttribute("normal",new r(A,3))}}function T(E){return function(){E|=0,E=E+1831565813|0;let x=Math.imul(E^E>>>15,1|E);return x=x+Math.imul(x^x>>>7,61|x)^x,((x^x>>>14)>>>0)/4294967296}}const v=[];for(let E=0;E<8;E++)v.push([E&1?1:-1,E&2?1:-1,E&4?1:-1]);function w(E){const x=[],y=1+Math.floor(E()*2),A=Math.floor(E()*8),I=y>1?A^1+Math.floor(E()*7):-1,P=(E()-.5)*.6,U=(E()-.5)*.6,L=.2;for(let G=0;G<8;G++){const[Z,ne,Te]=v[G],Ce=Z*(.5-E()*L),je=ne*(.5-E()*L),Xe=Te*(.5-E()*L);if(G===A||G===I){const tt=.2+E()*.45,se=.2+E()*.45,ce=.2+E()*.45;x.push(new n(Ce-Z*tt,je,Xe),new n(Ce,je-ne*se,Xe),new n(Ce,je,Xe-Te*ce))}else x.push(new n(Ce,je,Xe))}for(const G of x)G.x+=G.y*P,G.z+=G.y*U;const F=new M(x);F.computeBoundingBox();const H=F.boundingBox,W=new n,$=new n;return H.getCenter(W),H.getSize($),Math.min($.x,$.y,$.z)<.2||F.attributes.position.count<12?(F.dispose(),null):(F.translate(-W.x,-W.y,-W.z),F.scale(1/$.x,1/$.y,1/$.z),F.computeVertexNormals(),F.computeBoundingBox(),F.computeBoundingSphere(),F)}function b(E=8,x=1){E=Math.max(1,Math.min(32,E|0));const y=T(x>>>0||1),A=[];for(let I=0;A.length<E&&I<E*20;I++){const P=w(y);P&&(P.name="shard"+A.length,A.push(P))}return A}window.makeShardTemplates=b})();(function(){const i=new THREE.Matrix3().set(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777),e=new THREE.Matrix3().set(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602),t=i.clone().invert(),n=e.clone().invert(),s=new THREE.Vector3;function r(u){u=Math.min(Math.max(u,0),.99);const d=1-.983729*u,p=.0245786-.432951*u,_=-(90537e-9+.238081*u);return(-p+Math.sqrt(p*p-4*d*_))/(2*d)}function a(u,d){return s.set(u.r,u.g,u.b).applyMatrix3(n),s.set(r(s.x),r(s.y),r(s.z)).applyMatrix3(t).multiplyScalar(.6/d),u.setRGB(Math.max(s.x,0),Math.max(s.y,0),Math.max(s.z,0),THREE.LinearSRGBColorSpace)}function o(u,d={}){const p=u.getDrawingBufferSize(new THREE.Vector2),_=new THREE.WebGLRenderTarget(p.x,p.y,{type:d.type??THREE.HalfFloatType,samples:d.msaa??4,depthBuffer:!0}),m=new THREE.BufferGeometry;m.setAttribute("position",new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),m.setAttribute("uv",new THREE.Float32BufferAttribute([0,0,2,0,0,2],2));const g=new THREE.ShaderMaterial({name:"AnimeFxPass",defines:{SAMPLES:d.samples??12},uniforms:{tDiffuse:{value:_.texture},uRes:{value:p.clone()},uCenter:{value:new THREE.Vector2(.5,.5)},uBlur:{value:0},uCA:{value:0},uVignette:{value:0},uImpact:{value:0},uInkCut:{value:.22},uFlash:{value:0},uShock:{value:new THREE.Vector4(.5,.5,0,0)},uShockWidth:{value:.05}},vertexShader:`
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform vec2 uRes, uCenter;
        uniform float uBlur, uCA, uVignette, uImpact, uInkCut, uFlash, uShockWidth;
        uniform vec4 uShock;            // xy centre uv, z radius (screen heights), w amplitude
        varying vec2 vUv;
        float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
        void main() {
          vec2 asp = vec2(uRes.x / uRes.y, 1.0);
          vec2 uv = vUv;
          float rim = 0.0;
          // shockwave ring: radial UV push with an odd profile + faint bright rim
          if (uShock.w > 0.0) {
            vec2 d = (uv - uShock.xy) * asp;
            float r = length(d);
            float x = (r - uShock.z) / uShockWidth;
            uv -= d / max(r, 1e-4) / asp * (x * exp(-x * x * 2.0)) * uShock.w;
            rim = exp(-x * x * 3.0) * uShock.w * 4.0;
          }
          // zoom blur toward uCenter; centre sharp, edges blurred; CA = spectral weights on the taps
          vec2 toC = uv - uCenter;
          float edge = smoothstep(0.12, 0.75, length(toC * asp));
          float span = (uBlur * 0.22 + uCA * 0.03) * edge;
          vec4 src;
          if (span < 0.0004) {
            src = texture2D(tDiffuse, uv);
          } else {
            float spec = clamp(uCA * 1.5, 0.0, 1.0);
            float j = ign(gl_FragCoord.xy);            // jitter: noise instead of banding
            vec4 acc = vec4(0.0), ws = vec4(0.0);
            for (int i = 0; i < SAMPLES; i++) {
              float t = (float(i) + j) / float(SAMPLES);
              vec4 w = vec4(mix(vec3(1.0), vec3(1.0 - t, 1.0 - abs(2.0 * t - 1.0), t) + 0.05, spec), 1.0);
              acc += texture2D(tDiffuse, uv - toC * span * t) * w;
              ws += w;
            }
            src = acc / ws;
          }
          vec3 col = src.rgb;
          col += rim;
          float vig = 1.0 - uVignette * 0.8 * smoothstep(0.3, 1.0, length((vUv - 0.5) * asp));
          col *= vig;
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          // impact frame + flash after tone mapping, so white is exactly white
          if (uImpact > 0.0) {
            float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
            vec3 ink = vec3(1.0 - smoothstep(uInkCut - 0.015, uInkCut + 0.015, l)); // bright->black
            gl_FragColor.rgb = mix(gl_FragColor.rgb, ink, uImpact);
          }
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0), uFlash);
          #include <colorspace_fragment>
        }`,depthTest:!1,depthWrite:!1}),M=new THREE.Mesh(m,g);M.frustumCulled=!1;const T=new THREE.OrthographicCamera(-1,1,1,-1,0,1),v=g.uniforms,w=new THREE.Vector2,b=new THREE.Color,E=new THREE.Color,x={uniforms:v,target:_,material:g,get blur(){return v.uBlur.value},set blur(y){v.uBlur.value=y},get ca(){return v.uCA.value},set ca(y){v.uCA.value=y},get vignette(){return v.uVignette.value},set vignette(y){v.uVignette.value=y},get impact(){return v.uImpact.value},set impact(y){v.uImpact.value=y},get flash(){return v.uFlash.value},set flash(y){v.uFlash.value=y},center(y,A){v.uCenter.value.set(y,A)},shock(y,A,I,P=1){if(!(I>=0&&I<1&&P>0)){v.uShock.value.w=0;return}const U=1-Math.pow(1-I,3);v.uShock.value.set(y,A,.02+.65*U,.035*P*(1-I)),v.uShockWidth.value=.03+.06*I},samples(y){g.defines.SAMPLES=y|0,g.needsUpdate=!0},resize(){u.getDrawingBufferSize(w),(w.x!==_.width||w.y!==_.height)&&_.setSize(w.x,w.y),v.uRes.value.copy(w)},matchDirect:!0,render(y,A){u.getDrawingBufferSize(w),(w.x!==_.width||w.y!==_.height)&&x.resize();const I=u.getRenderTarget(),P=x.matchDirect&&u.toneMapping===THREE.ACESFilmicToneMapping,U=P&&y.background&&y.background.isColor?y.background:null,L=P&&y.fog?y.fog:null,F=u.toneMappingExposure;U&&(b.copy(U),a(U,F)),L&&(E.copy(L.color),a(L.color,F)),u.setRenderTarget(_),u.render(y,A),U&&U.copy(b),L&&L.color.copy(E),u.setRenderTarget(I),u.render(M,T)},dispose(){_.dispose(),m.dispose(),g.dispose()}};return x}function l(u,d=4,p,_={}){const m=_.color??3791103,g=_.maxOpacity??.35,M=_.offsetY??0,T=new THREE.Group;T.name="hero-ghosts";const v=new Array(d).fill(null);let w=0;const b={group:T,ghosts:v,ready:!1,update:E,dispose:x};for(let y=0;y<d;y++)new THREE.GLTFLoader().parse(u,"",A=>{const I=new THREE.MeshBasicMaterial({color:m,transparent:!0,opacity:0,blending:THREE.AdditiveBlending,depthWrite:!1,fog:!1}),P=A.scene;P.position.y=M,P.traverse(H=>{if(!H.isMesh)return;const W=Array.isArray(H.material)?H.material:[H.material];for(const $ of W){for(const G in $)$[G]&&$[G].isTexture&&$[G].dispose();$.dispose()}H.material=I,H.frustumCulled=!1,H.castShadow=!1,H.receiveShadow=!1,H.renderOrder=5});const U=new THREE.Group;U.add(P),U.visible=!1,T.add(U);const L=new THREE.AnimationMixer(P),F={};for(const H of A.animations)F[H.name]=L.clipAction(H);v[y]={holder:U,mixer:L,actions:F,mat:I,clip:""},++w===d&&(b.ready=!0,p&&p(b))},A=>console.warn("makeGhosts: parse failed",A));function E(y,A,I,P){for(let U=0;U<d;U++){const L=v[U];if(!L)continue;const F=I&&I[U+1];if(!F||P<=.002){L.holder.visible=!1;continue}if(L.holder.visible=!0,L.holder.position.copy(F.position),L.holder.quaternion.copy(F.quaternion),L.mat.opacity=g*P*(1-U/d),A&&L.clip!==A&&L.actions[A]){const H=L.actions[L.clip],W=L.actions[A];W.reset().setEffectiveWeight(1).play(),H&&H.crossFadeTo(W,.2,!1),L.clip=A}L.mixer.update(y)}}function x(){for(const y of v)y&&(y.mat.dispose(),y.holder.traverse(A=>A.geometry&&A.geometry.dispose()));T.removeFromParent()}return b}function c(u,d=160,p={}){const _=p.radius??35,m=p.trailSec??.035,g=p.maxLen??9,M=2.5,T=new THREE.Color(p.color??15267071),v=new Float32Array(d*6),w=new Float32Array(d*6),b=new Float32Array(d*3),E=new THREE.BufferGeometry;E.setAttribute("position",new THREE.BufferAttribute(v,3).setUsage(THREE.DynamicDrawUsage)),E.setAttribute("color",new THREE.BufferAttribute(w,3).setUsage(THREE.DynamicDrawUsage));const x=new THREE.LineBasicMaterial({vertexColors:!0,transparent:!0,blending:THREE.AdditiveBlending,depthWrite:!1,fog:!1}),y=new THREE.LineSegments(E,x);y.frustumCulled=!1,y.visible=!1,y.renderOrder=4,u.add(y);const A=new THREE.Vector3(0,0,-1),I=new THREE.Vector3,P=new THREE.Vector3,U=new THREE.Vector3;let L=(p.seed??1337)>>>0;const F=()=>(L=Math.imul(L,1664525)+1013904223>>>0)/4294967296;function H($,G){for(let Z=0;Z<8;Z++){if(U.set(F()*2-1,F()*2-1,F()*2-1).multiplyScalar(_),G){const Te=U.dot(A);U.addScaledVector(A,_*(.6+.4*F())-Te)}if(I.copy(U).addScaledVector(A,-U.dot(A)).length()>M)break}b[$*3]=U.x,b[$*3+1]=U.y,b[$*3+2]=U.z}for(let $=0;$<d;$++)H($,!1);function W($,G,Z,ne){const Te=Z.length();if(y.visible=ne>.02&&Te>1,!y.visible)return;A.copy(Z).divideScalar(Te);const Ce=Math.min(Te*m,g);for(let je=0;je<d;je++){const Xe=je*3;b[Xe]-=Z.x*$,b[Xe+1]-=Z.y*$,b[Xe+2]-=Z.z*$,I.set(b[Xe],b[Xe+1],b[Xe+2]),(I.dot(A)<-_*.5||I.lengthSq()>_*_*3)&&(H(je,!0),I.set(b[Xe],b[Xe+1],b[Xe+2])),I.add(G),P.copy(I).addScaledVector(A,Ce);const tt=je*6;v[tt]=I.x,v[tt+1]=I.y,v[tt+2]=I.z,v[tt+3]=P.x,v[tt+4]=P.y,v[tt+5]=P.z;const se=ne*(.5+.5*(je*.618%1));w[tt]=T.r*se,w[tt+1]=T.g*se,w[tt+2]=T.b*se,w[tt+3]=0,w[tt+4]=0,w[tt+5]=0}E.attributes.position.needsUpdate=!0,E.attributes.color.needsUpdate=!0}return{lines:y,update:W,dispose(){E.dispose(),x.dispose(),y.removeFromParent()}}}function h(u,d={}){const p=d.pool??6,_=d.life??.35,m=d.size??10,g=new THREE.PlaneGeometry(2,2),M=[];for(let w=0;w<p;w++){const b=new THREE.ShaderMaterial({uniforms:{uT:{value:1},uColor:{value:new THREE.Color(d.color??13626111).multiplyScalar(2)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
          uniform float uT; uniform vec3 uColor; varying vec2 vUv;
          void main() {
            float r = length(vUv * 2.0 - 1.0);
            float w = mix(0.045, 0.015, uT);
            float band = exp(-pow((r - 0.86) / w, 2.0));
            float haze = 0.06 * smoothstep(0.86, 0.3, r);          // faint vapour disc inside
            float a = (band + haze * (1.0 - uT)) * pow(1.0 - uT, 1.5);
            if (r > 1.0) a = 0.0;
            gl_FragColor = vec4(uColor, a);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,transparent:!0,blending:THREE.AdditiveBlending,depthWrite:!1,side:THREE.DoubleSide}),E=new THREE.Mesh(g,b);E.visible=!1,E.frustumCulled=!1,E.renderOrder=6,u.add(E),M.push({m:E,t:1,s:m,v:new THREE.Vector3})}let T=0;const v=new THREE.Vector3;return{rings:M,fire(w,b,E=m,x=null){const y=M[T];T=(T+1)%p,y.t=0,y.s=E,y.m.visible=!0,x?y.v.copy(x):y.v.set(0,0,0),y.m.position.copy(w),y.m.lookAt(v.copy(w).add(b))},update(w){for(const b of M){if(!b.m.visible)continue;if(b.t+=w/_,b.t>=1){b.m.visible=!1;continue}b.m.position.addScaledVector(b.v,w);const E=1-Math.pow(1-b.t,3);b.m.scale.setScalar(b.s*(.12+.88*E)*.5),b.m.material.uniforms.uT.value=b.t}}}}function f(u,d,p,_,m,g=d/2,M=p/2,T=12,v="#ffffff"){if(u.clearRect(0,0,d,p),!(m>.001))return;let w=Math.imul(Math.floor(_*T)+1,2654435761)>>>0||1;const b=()=>(w=Math.imul(w,1664525)+1013904223>>>0)/4294967296,E=Math.hypot(Math.max(g,d-g),Math.max(M,p-M))+8,x=Math.min(d,p),y=x*(.48-.16*m),A=Math.round(30+90*m);u.save(),u.fillStyle=v;for(let I=0;I<A;I++){const P=b()*Math.PI*2,U=y+(E-y)*(1-(.25+.75*m)*(.35+.65*b())),L=(1+b()*5)*(.6+.8*m)*(x/1080)*(E/900),F=Math.cos(P),H=Math.sin(P),W=g+F*E,$=M+H*E;u.globalAlpha=Math.min(1,(.35+.6*b())*(.5+.5*m)),u.beginPath(),u.moveTo(W-H*L,$+F*L),u.lineTo(W+H*L,$-F*L),u.lineTo(g+F*U,M+H*U),u.closePath(),u.fill()}u.restore()}window.makeFx=o,window.inverseACES=a,window.makeGhosts=l,window.makeAirStreaks=c,window.makeSonicRing=h,window.drawAnimeSpeedLines=f})();(function(){const i={city_lit_share:.2,city_window_glow:1,city_interior:1,city_reflect:1,city_grime:1,building_near_fade:2,debris_near_fade:6},e=r=>window.CONFIG&&window.CONFIG[r]?window.CONFIG[r].value:i[r],t=r=>({get value(){return e(r)},set value(a){}}),n=`
    varying vec3 vLoc; varying vec3 vNrm; varying vec4 vStyle; varying vec3 vFace; varying vec3 vWPos; varying float vBaseY;
    #ifdef DEBRIS
    varying vec3 vHalf; varying vec3 vDims;
    #endif
    uniform float uLitShare, uGlow, uInterior, uReflect, uGrime, uNearFade;
    uniform vec3 uSun;
    float bh11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
    float bh21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    float bh31(vec3 p3) { p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
    float bnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(bh21(i), bh21(i + vec2(1.0, 0.0)), f.x), mix(bh21(i + vec2(0.0, 1.0)), bh21(i + vec2(1.0, 1.0)), f.x), f.y); }
    // 1 inside [a,b] with a soft edge of width w (w ~ pixel footprint: anti-aliased boxes)
    float band(float x, float a, float b, float w) { return smoothstep(a - w, a + w, x) - smoothstep(b - w, b + w, x); }
    vec3 skyRefl(vec3 r) {   // the sky as the glass sees it (matches the sky dome), a skyline band, the street below
      float h = r.y;
      vec3 hor = vec3(0.30, 0.37, 0.44), zen = vec3(0.07, 0.16, 0.34);
      vec3 c = mix(hor, zen, pow(clamp(h, 0.0, 1.0), 0.6));
      float az = atan(r.x, r.z) * 9.0;
      float sky = bh11(floor(az * 1.7) + 7.0);
      float skyline = step(h, 0.04 + 0.22 * sky * sky);   // reflected towers across the street
      c = mix(c, vec3(0.10, 0.12, 0.15) + 0.06 * bh11(floor(az * 1.7)), skyline * step(-0.05, h));
      c = mix(c, vec3(0.06, 0.06, 0.07), step(h, -0.05));  // the street
      c += vec3(1.0, 0.85, 0.65) * pow(max(dot(r, uSun), 0.0), 60.0) * 0.6;
      return c;
    }`;function s(r,a={}){const o=a.cheap!==void 0?!!a.cheap:typeof CHEAP<"u"&&!!CHEAP,l=(a.sunDir||new THREE.Vector3(-.45,.62,-.64)).clone().normalize(),c=new THREE.MeshStandardMaterial({color:16777215,roughness:.85,metalness:.05});return c.defines={},r&&(c.defines.DEBRIS=""),o&&(c.defines.CITY_CHEAP=""),c.onBeforeCompile=h=>{Object.assign(h.uniforms,{uLitShare:t("city_lit_share"),uGlow:t("city_window_glow"),uInterior:t("city_interior"),uReflect:t("city_reflect"),uGrime:t("city_grime"),uNearFade:t(r?"debris_near_fade":"building_near_fade"),uSun:{value:l}}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 aDims; attribute vec4 aStyle;
      varying vec3 vLoc; varying vec3 vNrm; varying vec4 vStyle; varying vec3 vFace; varying vec3 vWPos; varying float vBaseY;
      #ifdef DEBRIS
      attribute vec3 aOff; attribute vec3 aHalf; varying vec3 vHalf; varying vec3 vDims;
      #endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vNrm = normal; vStyle = aStyle;
      #ifdef DEBRIS
      vLoc = position * aDims + aOff; vHalf = aHalf; vDims = aDims;
      vNrm = normalize(normal / aDims);                 // the local normal under the piece's uneven scale
      vFace = vec3(aHalf.x * 2.0, aHalf.z, aHalf.y * 2.0); // the building segment: w, h0, d
      vBaseY = 0.0;
      #else
      vLoc = position * aDims; vFace = aDims; vBaseY = 0.0;
      #endif
      #ifdef USE_INSTANCING
      vec4 bWorld = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
      #ifndef DEBRIS
      vBaseY = instanceMatrix[3].y;                      // > 0 for a setback tier (no storefront, no street grime)
      #endif
      #else
      vec4 bWorld = modelMatrix * vec4(transformed, 1.0);
      #endif
      vWPos = bWorld.xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
      ${n}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      {   // near-camera dissolve (screen dither; the depth / shadow pass never runs this)
        float camD = distance(vWPos, cameraPosition);
        #ifdef DEBRIS
        float fadeK = smoothstep(uNearFade * 0.42, uNearFade, camD);
        #else
        float fadeK = smoothstep(uNearFade * 0.25, uNearFade, camD);
        #endif
        float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        if (fadeK < 0.999 && fadeK <= ign) discard;
      }`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 wallC = diffuseColor.rgb;
      vec3 bEmit = vec3(0.0);   // interior light, lit rooms, shop glow (added at the emissive stage)
      float winM = 0.0;         // glass coverage of this pixel (0..1), drives reflection and roughness
      float reflK = 1.0;        // how much of the sky the glass shows (blinds cut it, curtain walls raise it)
      vec3 glassTint = vec3(1.0);
      float roughB = 0.85;
      float floorH = max(vStyle.x, 0.5), bayIn = vStyle.y, glassT = vStyle.z, hs = vStyle.w;
      float isTop = step(0.5, vNrm.y), isBot = step(vNrm.y, -0.5), isSide = 1.0 - isTop - isBot;
      float xFace = step(0.5, abs(vNrm.x));
      float facW = mix(vFace.x, vFace.z, xFace);
      float u = mix(vLoc.x, vLoc.z, xFace) + facW * 0.5;        // 0..facW along this wall
      float y = vLoc.y;
      float yG = y + vBaseY;                                     // metres above the street
      float hb1 = bh11(hs * 1.37 + 0.11), hb2 = bh11(hs * 3.71 + 0.53), hb3 = bh11(hs * 9.13 + 0.29), hb4 = bh11(hs * 5.29 + 0.77);
      float faceId = floor(vNrm.x * 3.0 + vNrm.z * 7.0 + 0.5);
      float px = max(max(fwidth(u), fwidth(y)), 1e-4);        // metres per pixel
      float fine = 1.0 - smoothstep(0.035, 0.09, px);            // frames, bricks, louvres: only up close
      float isProp = 1.0 - step(0.5, bayIn);
      float isPark = isProp * (1.0 - step(0.6, vFace.y));
      #ifdef DEBRIS
      isPark = 0.0;
      #endif
      vec3 col = wallC;

      if (isPark > 0.5) {
        // ---- park lawn: mown stripes, two greens, gravel paths and a round plaza
        vec2 q = vLoc.xz;
        float n1 = bnoise(q * 0.35), n2 = bnoise(q * 2.1 + 7.0);
        vec3 grass = mix(vec3(0.16, 0.30, 0.10), vec3(0.30, 0.42, 0.14), n1 * 0.7 + n2 * 0.3 * fine);
        grass *= 0.93 + 0.07 * step(0.5, fract(q.x / 4.0));
        float path = max(1.0 - smoothstep(1.1, 1.1 + px * 1.5, abs(q.x)), 1.0 - smoothstep(1.1, 1.1 + px * 1.5, abs(q.y)));
        float ring = band(length(q), 4.5, 7.5, px);
        float diag = 1.0 - smoothstep(0.8, 0.8 + px * 1.5, abs(abs(q.x) - abs(q.y)));
        path = max(max(path, ring), diag * step(7.0, length(q)));
        vec3 gravel = vec3(0.62, 0.57, 0.47) * (0.92 + 0.08 * n2);
        col = mix(grass, gravel, path);
        col = mix(col, vec3(0.55, 0.54, 0.52), isSide);           // the stone kerb of the lawn
        roughB = 0.95;
      } else if (isProp > 0.5) {
        // ---- roof AC units and tanks: metal, louvres on the sides, a fan on top
        float louv = 0.5 + 0.5 * sin(u * 40.0);
        col = wallC * mix(1.0, 0.82 + 0.18 * louv, isSide * fine);
        col *= mix(1.0, 0.75, isSide * (1.0 - smoothstep(0.0, 0.35, y)));
        vec2 q = vLoc.xz; float r = length(q), fr = 0.32 * min(vFace.x, vFace.z);
        col = mix(col, vec3(0.08), isTop * (1.0 - smoothstep(fr - px, fr + px, r)));
        col = mix(col, wallC * 1.15, isTop * band(r, fr * 0.15, fr * 0.25, px));
        roughB = 0.55;
      } else if (isTop > 0.5) {
        // ---- roof: coping band, gutter, then gravel / tar / white membrane / green, and a helipad on tall towers
        #ifdef DEBRIS
        vec2 hw = vHalf.xy;
        #else
        vec2 hw = vec2(vFace.x, vFace.z) * 0.5;
        #endif
        vec2 q = vLoc.xz;
        float de = min(hw.x - abs(q.x), hw.y - abs(q.y));
        float kind = hb2;
        float n1 = bnoise(q * 0.3 + hs), n2 = bh21(floor(q * 9.0) + hs) * fine;
        vec3 field = kind < 0.4 ? vec3(0.40, 0.39, 0.37) * (0.85 + 0.15 * n2 + 0.12 * n1)   // gravel
                   : kind < 0.65 ? vec3(0.17, 0.17, 0.18) * (0.9 + 0.2 * n1)                // tar
                   : kind < 0.92 ? vec3(0.70, 0.70, 0.68) * (0.92 + 0.08 * n1)              // white membrane, seams
                     * (1.0 - 0.12 * fine * (1.0 - smoothstep(0.0, 0.04, abs(fract(q.x / 1.8) - 0.5) - 0.46)))
                   : mix(vec3(0.20, 0.33, 0.14), vec3(0.32, 0.40, 0.18), n1);               // green roof
        field *= 0.85 + 0.15 * smoothstep(0.0, 3.0, de);                                     // edge dirt
        float hel = step(110.0, vFace.y) * step(hb3, 0.45);
        float rr = length(q), R0 = 0.33 * min(hw.x, hw.y);
        float pad = hel * (1.0 - smoothstep(R0 - px, R0 + px, rr));
        float padRing = hel * band(rr, R0 * 0.86, R0 * 0.92, px);
        vec2 hq = abs(q) / max(R0, 1.0);
        float H = hel * max(step(hq.x, 0.42) * step(0.28, hq.x) * step(hq.y, 0.45), step(hq.x, 0.42) * step(hq.y, 0.07));
        field = mix(field, vec3(0.20, 0.21, 0.23), pad);
        field = mix(field, vec3(0.85, 0.80, 0.55), max(padRing, H));
        float coping = 1.0 - smoothstep(0.45, 0.45 + px * 1.5, de);
        float gutter = band(de, 0.45, 0.65, px);
        col = mix(field, wallC * 1.12 + 0.04, coping);
        col = mix(col, col * 0.55, gutter);
        roughB = 0.9;
      } else if (isSide > 0.5) {
        // ---- facades
        float style = glassT > 0.5 ? 4.0 : floor(hb1 * 4.0);
        float nb = max(1.0, floor(facW / max(bayIn, 0.5) + 0.5));
        float bay = facW / nb;
        float cx = u / bay, bid = floor(cx), gx = fract(cx);
        float L = vBaseY > 0.5 ? 0.0 : (glassT > 0.5 || (hb4 < 0.25 && vFace.y > 40.0) ? 2.0 : 1.0); // lobby rows
        float fy = y / floorH, row = floor(fy), gy = fract(fy);
        float bH = vFace.y;
        float pxu = px / bay, pxv = px / floorH;                  // pixel size in cell units
        float farW = smoothstep(0.22, 0.5, max(pxu, pxv));      // the window grid itself fades out here
        // window rectangle in cell units, per style
        vec4 wr = style < 0.5 ? vec4(0.22, 0.78, 0.26, 0.84)
                : style < 1.5 ? vec4(0.0, 1.0, 0.34, 0.86)
                : style < 2.5 ? vec4(0.15, 0.85, 0.22, 0.90)
                : style < 3.5 ? vec4(0.12, 0.88, 0.28, 0.82)
                :               vec4(0.0, 1.0, 0.0, 1.0);
        float inW = band(gx, wr.x, wr.y, pxu) * band(gy, wr.z, wr.w, pxv);
        if (style > 2.5 && style < 3.5) inW *= 1.0 - band(gx, 0.46, 0.54, pxu);     // paired windows
        float wwM = (wr.y - wr.x) * bay, whM = (wr.w - wr.z) * floorH;            // window size in metres
        float wxM = (gx - wr.x) * bay, wyM = (gy - wr.z) * floorH;               // metres inside the window
        // frames, mullions and transoms (metal or painted wood)
        float fw = style > 3.5 ? 0.06 : 0.075;
        float frame = 1.0 - band(wxM, fw, wwM - fw, px) * band(wyM, fw, whM - fw, px);
        float mull = style < 0.5 ? band(wxM, wwM * 0.5 - fw * 0.5, wwM * 0.5 + fw * 0.5, px)
                   : style < 1.5 ? band(fract(u / 1.5), 0.0, 0.05, px / 1.5) + band(fract(u / 1.5), 0.95, 1.0, px / 1.5)
                   : style < 2.5 ? band(wxM, wwM * 0.5 - fw * 0.5, wwM * 0.5 + fw * 0.5, px)
                   : style < 3.5 ? band(abs(gx - 0.5), 0.2, 0.2 + fw / bay, pxu)
                   : band(wxM, wwM * 0.5 - 0.03, wwM * 0.5 + 0.03, px);
        float trans = style < 3.5 ? band(wyM, whM * 0.72 - fw * 0.5, whM * 0.72 + fw * 0.5, px) : 0.0;
        float metal = clamp(frame + mull + trans, 0.0, 1.0) * fine;
        // wall detail: piers, spandrels, sills, lintels, brick, quoins
        vec3 wall = wallC;
        float pier = 0.0, spandrel = 0.0;
        if (style < 0.5) {
          float sill = band(gy, wr.z - 0.05, wr.z - 0.005, pxv) * band(gx, wr.x - 0.04, wr.y + 0.04, pxu);
          wall = mix(wall, wall * 1.18 + 0.03, sill * fine);
          wall *= 1.0 - 0.22 * band(gy, wr.z - 0.09, wr.z - 0.05, pxv) * band(gx, wr.x - 0.04, wr.y + 0.04, pxu) * fine;
          spandrel = band(gy, 0.0, 0.06, pxv);
          wall = mix(wall, wall * 0.86, spandrel);
        } else if (style < 1.5) {
          spandrel = 1.0 - band(gy, wr.z, wr.w, pxv);
          vec3 sp = hb3 < 0.5 ? wall * 0.72 : mix(wall, vec3(0.86, 0.85, 0.82), 0.55);
          wall = mix(wall, sp, spandrel);
          wall *= 1.0 - 0.18 * band(gy, wr.w, wr.w + 0.03, pxv);               // shadow under the band
        } else if (style < 2.5) {
          pier = 1.0 - band(gx, wr.x, wr.y, pxu);
          spandrel = (1.0 - band(gy, wr.z, wr.w, pxv)) * (1.0 - pier);
          wall = mix(wall, wall * 0.62, spandrel);                               // recessed bay panels
          float pierEdge = band(gx, wr.y, wr.y + 0.035, pxu);                    // shaded pier edge
          wall = mix(wall, wall * 1.15 + 0.02, pier);
          wall *= 1.0 - 0.25 * pierEdge * fine;
        } else if (style < 3.5) {
          float bx = u / 0.24 + 0.5 * step(0.5, fract(y / 0.16)), by = y / 0.08;
          float brick = (bh21(floor(vec2(bx, y / 0.08)) + hs) - 0.5) * 0.12;
          float joint = max(band(fract(y / 0.08), 0.0, 0.14, pxv * floorH / 0.08), band(fract(bx), 0.0, 0.05, px / 0.24));
          wall *= mix(1.0, (1.0 + brick) * (1.0 - 0.22 * joint), fine);
          float lintel = band(gy, wr.w, wr.w + 0.06, pxv) * band(gx, wr.x - 0.03, wr.y + 0.03, pxu);
          wall = mix(wall, vec3(0.80, 0.77, 0.70), lintel);
          float sill = band(gy, wr.z - 0.04, wr.z, pxv) * band(gx, wr.x - 0.03, wr.y + 0.03, pxu);
          wall = mix(wall, vec3(0.78, 0.75, 0.68), sill);
        } else {
          // curtain wall: slab-edge spandrel glass and vertical fins
          spandrel = band(gy, 0.0, 0.16, pxv);
          pier = band(gx, 0.0, 0.03, pxu) + band(gx, 0.97, 1.0, pxu);
        }
        // corner quoins / pilasters at the wall ends (not on glass)
        float corner = (1.0 - step(3.5, style)) * (1.0 - band(u, 0.55, facW - 0.55, px));
        wall = mix(wall, wall * 1.1 + 0.02, corner);
        // weathering: big blotches, rain streaks under the windows
        float blot = bnoise(vec2(u, yG) * 0.12 + hs);
        wall *= 0.92 + 0.12 * blot;
        float streak = pow(bh21(vec2(floor(u * 2.5), hs)), 6.0) * (1.0 - gy) * fine * (1.0 - step(3.5, style));
        wall *= 1.0 - 0.25 * streak * uGrime;
        // which room is behind this window
        float wh = bh31(vec3(bid, row, hs * 13.0 + faceId * 31.0));
        float wh2 = bh31(vec3(bid + 17.0, row * 3.0 + 1.0, hs + faceId));
        float lit = step(1.0 - uLitShare, wh);
        float blindShare = (0.1 + 0.35 * hb4) * (style > 3.5 ? 0.3 : 1.0);
        float blind = step(bh31(vec3(floor(bid / 3.0), row, hs + faceId * 5.0)), blindShare) * (1.0 - lit * 0.5);
        float curtain = step(0.96, wh2) * (1.0 - blind) * (style > 3.5 ? 0.0 : 1.0);
        vec3 roomC = mix(vec3(0.95, 0.86, 0.72), vec3(0.80, 0.86, 0.92), step(0.5, bh11(wh * 91.0)));
        roomC *= 0.7 + 0.3 * bh11(wh * 37.0);
        // interior mapping: march into a room the size of the bay, the floor height and ~5 m deep
        vec3 V = normalize(vWPos - cameraPosition);
        vec3 Nw = vec3(sign(vNrm.x) * xFace, 0.0, sign(vNrm.z) * (1.0 - xFace));
        float roomK = 0.45;
        #if !defined(DEBRIS) && !defined(CITY_CHEAP)
        {
          vec3 U = vec3(1.0 - xFace, 0.0, xFace);
          float du = dot(V, U), dv = V.y, dn = max(-dot(V, Nw), 0.05);
          float pu = gx * bay, pv = gy * floorH, D = 4.5 + 3.0 * bh11(wh * 13.0);
          float tb = D / dn;
          float tu = du > 1e-4 ? (bay - pu) / du : (du < -1e-4 ? -pu / du : 1e5);
          float tv = dv > 1e-4 ? (floorH - pv) / dv : (dv < -1e-4 ? -pv / dv : 1e5);
          float t = min(tb, min(tu, tv));
          float hv = pv + dv * t, hu = pu + du * t;
          float depth = clamp(dn * t / D, 0.0, 1.0);
          if (t == tb) {
            roomK = 0.62 - 0.35 * step(hv, 0.85) * step(0.25, fract(hu / 2.3));              // back wall, desks / sofas
          } else if (t == tu) {
            roomK = 0.48;
          } else {
            roomK = dv < 0.0 ? 0.24 * (0.8 + 0.4 * bh11(wh * 7.0)) : 0.85 + 0.6 * lit * band(fract(hu / 2.0), 0.3, 0.7, 0.05);
          }
          roomK *= 1.0 - 0.45 * depth;
        }
        #endif
        vec3 room = roomC * roomK;
        // glass at this pixel: blinds (lit by the sun: diffuse), curtains, or the room (emissive) + the sky
        float bl = 0.3 + 0.7 * bh11(wh2 * 53.0);                                   // how far down the blind comes
        float wv = clamp(wyM / max(whM, 0.1), 0.0, 1.0);
        float blindHere = blind * step(1.0 - bl, wv);
        float slat = mix(1.0, 0.82 + 0.18 * step(0.5, fract(wyM / 0.07)), fine);
        vec3 blindC = mix(vec3(0.80, 0.77, 0.70), vec3(0.62, 0.66, 0.70), step(0.5, bh11(hs * 3.0))) * slat;
        vec3 curtC = mix(vec3(0.55, 0.25, 0.20), vec3(0.30, 0.40, 0.55), bh11(wh2 * 77.0)) * (0.8 + 0.2 * sin(wxM * 9.0));
        float glassHere = inW * (1.0 - metal);
        vec3 glassDiff = vec3(0.025, 0.03, 0.035);
        glassDiff = mix(glassDiff, blindC * 0.9, blindHere);
        glassDiff = mix(glassDiff, curtC * 0.5, curtain * (1.0 - blindHere));
        vec3 roomEm = room * (0.07 * uInterior + lit * 0.32 * uGlow) * (1.0 - blindHere) * (1.0 - curtain * 0.7);
        roomEm += blindHere * lit * vec3(1.0, 0.8, 0.55) * 0.15 * uGlow;             // a lit room glows through the blind
        float rK = (1.0 - blindHere * 0.6);
        // curtain-wall towers: everything is glass, tinted by the tower colour
        if (style > 3.5) {
          glassTint = mix(vec3(1.0), wallC * 1.6, 0.6);
          vec3 spC = wallC * 0.35;
          glassDiff = mix(glassDiff, spC, spandrel);
          roomEm *= (1.0 - spandrel) * 0.6;
          rK = mix(rK, 1.25, spandrel);
          wall = mix(wallC * 0.55, vec3(0.62, 0.66, 0.70), 0.5);                  // mullion metal
        }
        vec3 metalC = style > 3.5 ? vec3(0.30, 0.33, 0.36) : (hb3 < 0.5 ? vec3(0.16, 0.17, 0.18) : vec3(0.82, 0.81, 0.78));
        vec3 det = mix(wall, metalC, inW * metal);
        det = mix(det, glassDiff, glassHere);
        // the average for far walls: the same mix without the pattern
        float share = style > 3.5 ? 0.9 : (wr.y - wr.x) * (wr.w - wr.z) * (style > 2.5 && style < 3.5 ? 0.88 : 1.0);
        vec3 avgWall = style > 3.5 ? wallC * 0.35 : wallC * (style < 2.5 && style > 1.5 ? 0.85 : 0.95);
        vec3 avgDiff = mix(avgWall, vec3(0.04, 0.045, 0.05) + blindShare * 0.25, share);
        vec3 avgEm = share * (roomC * 0.3 * 0.07 * uInterior + uLitShare * roomC * 0.4 * 0.32 * uGlow);
        col = mix(det, avgDiff, farW);
        bEmit = mix(roomEm * glassHere, avgEm, farW);
        winM = mix(glassHere, share * 0.55, farW);
        reflK = mix(rK, 1.0, farW);
        // ---- ground floor: storefronts (awning colour per building) or a double-height lobby
        if (row < L && L > 0.5) {
          float yy = y;
          float lobbyH = L * floorH;
          float sw = bay * (hb4 < 0.5 ? 2.0 : 1.0);
          float su = fract(u / sw), sid = floor(u / sw);
          float pierS = 1.0 - band(su * sw, 0.22, sw - 0.22, px);
          float glassTop = lobbyH - (L > 1.5 ? 0.9 : 1.05);
          float kick = 0.38;
          float g = band(yy, kick, glassTop, px) * (1.0 - pierS);
          float door = band(su * sw, 0.5, 1.75, px) * band(yy, 0.0, 2.35, px) * step(0.45, bh11(sid + hs));
          g = max(g, door * (1.0 - pierS));
          float mullS = band(fract(su * sw / 1.6), 0.0, 0.04, px / 1.6) * fine;
          float shopLit = step(0.25, bh11(sid * 3.1 + hs));
          vec3 shopC = mix(vec3(1.0, 0.86, 0.66), vec3(0.85, 0.93, 1.0), step(0.6, bh11(sid + hs * 2.0)));
          float shelves = 1.0 - 0.45 * max(band(yy, 0.9, 1.05, px), band(yy, 1.6, 1.72, px)) * fine * (1.0 - door);
          vec3 shopEm = shopC * (0.05 + 0.2 * shopLit) * uGlow * shelves * (L > 1.5 ? 1.2 : 1.0);
          vec3 base = mix(wallC * 0.55, vec3(0.20, 0.20, 0.21), 0.5);              // stone base / kick plate
          vec3 awnC = hb2 < 0.2 ? vec3(0.55, 0.10, 0.08) : hb2 < 0.4 ? vec3(0.08, 0.30, 0.18) : hb2 < 0.6 ? vec3(0.08, 0.14, 0.32)
                    : hb2 < 0.8 ? vec3(0.62, 0.42, 0.10) : vec3(0.12, 0.12, 0.13);
          float stripes = step(0.5, fract(u / 0.5)) * step(hb3, 0.4);
          awnC = mix(awnC, vec3(0.85, 0.83, 0.78), stripes * 0.8 * fine);
          float awn = band(yy, glassTop + 0.05, lobbyH - 0.12, px) * (L > 1.5 ? 0.0 : 1.0);
          float canopy = (L > 1.5 ? 1.0 : 0.0) * band(yy, glassTop + 0.1, glassTop + 0.45, px);
          vec3 sf = mix(wallC, base, step(yy, kick));
          sf = mix(sf, wallC * 1.05, pierS);
          sf = mix(sf, vec3(0.03, 0.035, 0.04), g * (1.0 - mullS));
          sf = mix(sf, vec3(0.10), g * mullS);
          sf = mix(sf, awnC, awn);
          sf *= 1.0 - 0.35 * awn * (1.0 - smoothstep(glassTop + 0.05, glassTop + 0.35, yy));  // awning lip shadow
          sf = mix(sf, vec3(0.12, 0.13, 0.14), canopy);
          // sign letters on dark sign bands (no awning)
          float signB = band(yy, glassTop + 0.25, lobbyH - 0.3, px) * step(0.8, hb2) * (L > 1.5 ? 0.0 : 1.0);
          float glyph = step(0.55, bh21(vec2(floor(u / 0.35), sid))) * band(fract(u / 0.35), 0.15, 0.85, px / 0.35) * band(su * sw, 0.8, sw - 0.8, px);
          vec3 sgnEm = mix(vec3(1.0, 0.55, 0.3), vec3(0.4, 0.9, 1.0), bh11(sid + 5.0)) * glyph * signB * 0.8 * uGlow;
          col = sf;
          bEmit = shopEm * g * (1.0 - mullS) * (1.0 - door * 0.6) + sgnEm;
          winM = g * (1.0 - mullS);
          reflK = 0.6;
          glassTint = vec3(1.0);
        }
        // ---- cornice / parapet at the top of the wall (glass towers: a metal crown)
        float cH = style > 3.5 ? 1.6 : (0.7 + 0.7 * hb3);
        float topD = bH - y;
        float cor = 1.0 - smoothstep(cH - px, cH + px, topD);
        vec3 corC = style > 3.5 ? vec3(0.55, 0.58, 0.62) : mix(wallC * 1.12 + 0.05, vec3(0.80, 0.78, 0.72), 0.35);
        corC *= 1.0 - 0.25 * band(topD, cH * 0.55, cH * 0.62, px) * fine;      // a groove in the cornice
        col = mix(col, corC, cor);
        bEmit *= 1.0 - cor; winM *= 1.0 - cor;
        col *= 1.0 - 0.35 * band(topD, cH, cH + 0.25, px);                     // its shadow line
        // ---- grime and contact darkening toward the street, darker inside corners
        float grime = (1.0 - smoothstep(0.0, 5.0, yG)) * 0.28 + (1.0 - smoothstep(0.0, 0.6, yG)) * 0.25;
        col *= 1.0 - grime * uGrime * step(vBaseY, 0.5);
        col *= 1.0 - 0.12 * (1.0 - smoothstep(0.0, 1.2, min(u, facW - u)));
        roughB = mix(0.85, 0.12, winM);
      }

      #ifdef DEBRIS
      // a cut face (not the tower's outer wall or roof): bare concrete, a darker floor plate at every floor
      float sideF = 1.0 - step(0.5, abs(vNrm.y));
      vec3 tol = 0.08 + 0.3 * vDims;                     // shard faces are not flush with the piece box
      float ext = sideF * (abs(vNrm.x) > 0.5 ? step(vHalf.x - tol.x, abs(vLoc.x)) : step(vHalf.y - tol.z, abs(vLoc.z)));
      float topRoof = step(0.5, vNrm.y) * step(vHalf.z - tol.y, vLoc.y);
      float inside = 1.0 - max(ext, topRoof);
      vec3 q3 = fract(floor(vLoc * 1.3) * vec3(0.1031, 0.1030, 0.0973)); q3 += dot(q3, q3.yzx + 33.33);
      float grit = fract((q3.x + q3.y) * q3.z);
      float plate = 1.0 - step(0.13, fract(vLoc.y / floorH));
      float rebar = step(0.93, bh21(floor(vec2(vLoc.x + vLoc.z, vLoc.y) * 4.0))) * (1.0 - plate);
      vec3 conc = mix(vec3(0.50, 0.48, 0.45), vec3(0.24, 0.23, 0.22), plate) * (0.85 + 0.3 * grit);
      conc = mix(conc, vec3(0.30, 0.20, 0.15), rebar);
      col = mix(col, conc, inside);
      bEmit *= 1.0 - inside; winM *= 1.0 - inside;
      roughB = mix(roughB, 0.95, inside);
      #endif
      diffuseColor.rgb = col;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor = roughB;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      {
        vec3 vv = normalize(vViewPosition);
        vec3 rv = reflect(-vv, normal);
        vec3 rw = normalize((vec4(rv, 0.0) * viewMatrix).xyz);
        float ndv = clamp(dot(vv, normal), 0.0, 1.0);
        float fres = min(0.06 + 0.94 * pow(1.0 - ndv, 4.0), 0.75);
        #ifdef CITY_CHEAP
        vec3 sk = mix(vec3(0.42, 0.50, 0.58), vec3(0.10, 0.22, 0.45), clamp(rw.y, 0.0, 1.0));
        #else
        vec3 sk = skyRefl(rw);
        #endif
        totalEmissiveRadiance += bEmit * (1.0 - fres * 0.6) + winM * reflK * fres * 0.65 * uReflect * sk * glassTint;
      }`)},c}window.makeBuildingMaterial=s})();(function(){const i=window.CITY_GROUND={kerbH:.15,lane:2.3,laneEdge:4.4,park:6.9,walk:3.5,stop:13,pits:[-18,-6,6,18],pitIn:1.6,bikeEvery:4};function e(t,n={}){const s=n.pitch||64,r=n.block||48,a=r/2,o=n.cheap!==void 0?!!n.cheap:typeof CHEAP<"u"&&!!CHEAP,l=m=>m.toFixed(3),c=new THREE.MeshStandardMaterial({color:16777215,roughness:.92,metalness:0});o&&(c.defines={GROUND_CHEAP:""}),c.onBeforeCompile=m=>{m.uniforms.uHalf={value:t},m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW; varying vec3 vGN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
        vGW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        vGN = normalize((modelMatrix * instanceMatrix * vec4(normal, 0.0)).xyz);
        #else
        vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vGN = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
        #endif`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vGW; varying vec3 vGN; uniform float uHalf;
      float gh21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      float gnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(gh21(i), gh21(i + vec2(1.0, 0.0)), f.x), mix(gh21(i + vec2(0.0, 1.0)), gh21(i + vec2(1.0, 1.0)), f.x), f.y); }
      float gb(float x, float a, float b, float w) { return smoothstep(a - w, a + w, x) - smoothstep(b - w, b + w, x); }`).replace("#include <color_fragment>",`#include <color_fragment>
      float gRough = 0.92;
      {
        const float PIT = ${l(s)}, HB = ${l(a)}, KERB = 8.0;
        vec2 p = vGW.xz + uHalf;                                 // street centre lines at multiples of PIT
        float px = max(max(fwidth(p.x), fwidth(p.y)), 1e-4);
        float fine = 1.0 - smoothstep(0.04, 0.12, px);
        float mid = 1.0 - smoothstep(0.25, 0.8, px);
        #ifdef GROUND_CHEAP
        fine = 0.0;
        #endif
        float inside = step(-KERB, p.x) * step(p.x, 2.0 * uHalf + KERB) * step(-KERB, p.y) * step(p.y, 2.0 * uHalf + KERB);
        vec2 li = floor(p / PIT + 0.5);                          // nearest street line index, per axis
        vec2 c = p - li * PIT;                                   // signed offset from that line
        vec2 e = abs(c);
        float n1 = gnoise(p * 0.11), n2 = gnoise(p * 0.9 + 3.1), grain = gh21(floor(p * 18.0)) * fine;
        vec3 col;
        vec3 paint = vec3(0.80, 0.79, 0.74), yellow = vec3(0.80, 0.60, 0.16);
        float wear = 0.72 + 0.28 * smoothstep(0.2, 0.7, gnoise(p * 1.7));
        if (e.x >= KERB && e.y >= KERB) {
          // ---- inside a block: kerb, sidewalk, block paving
          vec2 q = mod(p, PIT) - PIT * 0.5;                      // block-local, |q| < HB
          float ax = step(abs(q.y), abs(q.x));                   // 1: the nearest edge is an x-side
          float de = HB - max(abs(q.x), abs(q.y));               // in from the kerb
          float s = mix(q.x, q.y, ax);                           // along that side
          vec2 bid = floor(p / PIT);
          float bh = gh21(bid * 1.7 + 0.3);
          if (de < 0.3) {
            col = vec3(0.60, 0.60, 0.58) * (0.95 + 0.08 * n2);   // granite kerb top
          } else if (de < ${l(i.walk)}) {
            float tile = gh21(floor(vec2(s, de) / 1.5) + bid * 11.0);
            float joint = max(gb(fract(s / 1.5), 0.0, 0.02, px / 1.5), gb(fract((de - 0.3) / 1.5), 0.0, 0.02, px / 1.5)) * mid;
            col = vec3(0.56, 0.555, 0.54) * (0.93 + 0.1 * tile + 0.06 * n1) * (1.0 - 0.3 * joint);
            col *= 0.96 + 0.06 * grain;
            // tree pits: dark soil in a steel frame
            float pit = 0.0;
            ${i.pits.map(g=>`pit = max(pit, gb(s, ${l(g-.75)}, ${l(g+.75)}, px) * gb(de, ${l(i.pitIn-.75)}, ${l(i.pitIn+.75)}, px));`).join(`
            `)}
            float pitIn = 0.0;
            ${i.pits.map(g=>`pitIn = max(pitIn, gb(s, ${l(g-.65)}, ${l(g+.65)}, px) * gb(de, ${l(i.pitIn-.65)}, ${l(i.pitIn+.65)}, px));`).join(`
            `)}
            col = mix(col, vec3(0.20, 0.20, 0.21), pit);
            col = mix(col, vec3(0.13, 0.10, 0.07) * (0.8 + 0.4 * grain), pitIn);
            // tactile pads where the crosswalks land
            float pad = gb(abs(s), HB - 4.5, HB - 1.0, px) * gb(de, 0.3, 0.9, px);
            col = mix(col, vec3(0.78, 0.62, 0.22) * (0.85 + 0.15 * step(0.5, fract(s * 6.0)) * fine + 0.15 * (1.0 - fine)), pad);
          } else {
            // block interior paving: light stone, red brick, or dark granite
            if (bh < 0.4) {
              float t = gh21(floor(q / 2.0) + bid);
              float j = max(gb(fract(q.x / 2.0), 0.0, 0.015, px / 2.0), gb(fract(q.y / 2.0), 0.0, 0.015, px / 2.0)) * mid;
              col = vec3(0.66, 0.63, 0.57) * (0.94 + 0.08 * t) * (1.0 - 0.25 * j);
            } else if (bh < 0.75) {
              vec2 bq = vec2(q.x / 0.4 + 0.5 * step(0.5, fract(q.y / 0.4)), q.y / 0.2);
              float t = gh21(floor(bq) + bid);
              float j = max(gb(fract(bq.x), 0.0, 0.06, px / 0.4), gb(fract(bq.y), 0.0, 0.1, px / 0.2)) * fine;
              col = mix(vec3(0.46, 0.30, 0.24), vec3(0.50, 0.40, 0.33), 1.0 - fine * 0.0) * (0.9 + 0.15 * t * fine + 0.05 * n1) * (1.0 - 0.3 * j);
            } else {
              float t = gh21(floor(q) + bid);
              float j = max(gb(fract(q.x), 0.0, 0.03, px), gb(fract(q.y), 0.0, 0.03, px)) * mid;
              col = vec3(0.33, 0.33, 0.34) * (0.9 + 0.14 * t) * (1.0 - 0.25 * j);
            }
            col *= 0.94 + 0.08 * n1;
          }
          // the kerb face (the slab's side) and the slab's bottom edge
          float sideF = 1.0 - step(0.5, abs(vGN.y));
          col = mix(col, vec3(0.50, 0.50, 0.49) * (0.7 + 0.3 * smoothstep(0.0, 0.15, vGW.y)), sideF);
          gRough = 0.88;
        } else {
          // ---- road
          float isX = step(e.x, KERB) * step(KERB, e.y);         // an arm running along z (near an x line)
          float isZ = step(e.y, KERB) * step(KERB, e.x);
          float box = step(e.x, KERB) * step(e.y, KERB);         // the intersection
          float across = isX > 0.5 ? c.x : c.y;                  // signed, from the centre line
          float alongS = isX > 0.5 ? c.y : c.x;                  // signed, from the intersection centre
          float along = isX > 0.5 ? p.y : p.x;
          float line = isX > 0.5 ? li.x : li.y;
          float ea = abs(across), eA = abs(alongS);
          float seg = floor(along / PIT);
          float sh = gh21(vec2(line * 3.0 + isX, seg) + 0.5);
          // asphalt: grain, blotches, wheel-path wear, oil down the lane middle, a repair patch
          vec3 asph = vec3(0.085, 0.088, 0.095) * (0.86 + 0.22 * n1 + 0.1 * n2 * mid) * (0.93 + 0.14 * grain);
          float wheel = (1.0 - box) * (gb(ea, ${l(i.lane-1)}, ${l(i.lane-.6)}, px) + gb(ea, ${l(i.lane+.6)}, ${l(i.lane+1)}, px));
          asph *= 1.0 + 0.10 * wheel;
          asph *= 1.0 - 0.18 * (1.0 - box) * gb(ea, ${l(i.lane-.25)}, ${l(i.lane+.25)}, px) * (0.5 + 0.5 * n2);
          float pa = fract(sh * 7.3) * 40.0 + 14.0, plen = 4.0 + 8.0 * fract(sh * 3.1);
          float rpatch = (1.0 - box) * step(0.45, sh) * gb(mod(along, PIT), pa, pa + plen, px) * gb(across * sign(sh - 0.7), 0.3, 4.2, px);
          asph = mix(asph, vec3(0.055, 0.057, 0.062) * (0.9 + 0.2 * n2), rpatch * 0.85);
          col = asph;
          gRough = 0.95;
          // gutter pan by the kerb
          float gut = (1.0 - box) * gb(ea, 7.55, 8.1, px);
          col = mix(col, vec3(0.36, 0.36, 0.35) * (0.9 + 0.1 * n2), gut);
          float pm = 0.0; vec3 pc = paint;
          if (box < 0.5) {
            float app = isX > 0.5 ? step(0.0, across * alongS) : step(across * alongS, 0.0); // the half that drives toward this crossing
            float zebra = gb(eA, 9.0, 12.5, px) * step(ea, 7.5) * step(0.5, fract(ea / 1.1 + 0.25));
            float stopL = gb(eA, ${l(i.stop)}, ${l(i.stop+.45)}, px) * gb(ea, 0.25, ${l(i.laneEdge)}, px) * app;
            float run = step(${l(i.stop+.5)}, eA);
            float cen = gb(ea, 0.07, 0.19, px) * run;
            float edge = gb(ea, ${l(i.laneEdge-.07)}, ${l(i.laneEdge+.07)}, px) * run;
            float bike = step(mod(line, ${l(i.bikeEvery)}), 0.5) * run;
            float bikeFill = bike * gb(ea, ${l(i.laneEdge+.1)}, 6.0, px);
            float bikeLine = bike * gb(ea, 5.95, 6.08, px) * step(0.45, fract(along / 3.0));
            float tick = run * gb(ea, 6.0, 7.5, px) * gb(fract(along / 6.5), 0.0, 0.02, px / 6.5) * (1.0 - bike * 0.0);
            // a straight-ahead arrow in the approach lane
            float t = eA - 15.0, lc = abs(across - sign(across) * ${l(i.lane)});
            float arrow = app * (step(0.0, t) * step(t, 1.4) * step(lc, 0.5 * t / 1.4) + step(1.4, t) * step(t, 4.6) * step(lc, 0.12));
            // manhole: one per segment, in a lane; storm drains by the corners
            float mhA = 18.0 + 28.0 * fract(sh * 13.7), mhC = (fract(sh * 5.1) < 0.5 ? -1.0 : 1.0) * ${l(i.lane)};
            float mr = length(vec2(mod(along, PIT) - mhA, across - mhC));
            float mh = 1.0 - smoothstep(0.38 - px, 0.38 + px, mr);
            float mhRing = gb(mr, 0.30, 0.38, px);
            float drain = gb(ea, 7.45, 7.95, px) * gb(eA, 14.0, 15.0, px) * app;
            col = mix(col, vec3(0.06, 0.25, 0.14), bikeFill * 0.85);
            pm = clamp(zebra + stopL + edge + tick + bikeLine + arrow, 0.0, 1.0);
            col = mix(col, vec3(0.16, 0.15, 0.14) * (0.8 + 0.4 * step(0.5, fract((mod(along, PIT) - mhA) * 5.0)) * fine), mh);
            col = mix(col, vec3(0.24, 0.23, 0.22), mhRing * mid);
            col = mix(col, vec3(0.03) + 0.06 * step(0.5, fract(along * 6.0)) * fine, drain);
            col = mix(col, yellow * wear, cen);
          }
          col = mix(col, paint * wear, pm);
          gRough = mix(gRough, 0.6, pm);
        }
        // ---- outside the city: grass, a beach, then water
        float outD = max(max(-p.x, p.x - 2.0 * uHalf), max(-p.y, p.y - 2.0 * uHalf)) - KERB;
        vec3 grass = mix(vec3(0.15, 0.25, 0.10), vec3(0.27, 0.35, 0.14), gnoise(p * 0.05) * 0.6 + n1 * 0.4);
        grass = mix(grass, vec3(0.30, 0.27, 0.18), smoothstep(0.62, 0.8, gnoise(p * 0.02 + 9.0)) * 0.6);
        vec3 sand = vec3(0.62, 0.56, 0.42);
        vec3 water = mix(vec3(0.07, 0.18, 0.24), vec3(0.10, 0.24, 0.30), n1) * (0.95 + 0.1 * n2 * mid);
        vec3 outside = mix(grass, sand, smoothstep(238.0, 244.0, outD));
        outside = mix(outside, water, smoothstep(256.0, 262.0, outD));
        col = mix(outside, col, inside);
        gRough = mix(mix(0.95, 0.15, smoothstep(256.0, 262.0, outD)), gRough, inside);
        diffuseColor.rgb = col;
      }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor = gRough;`)};const h=new THREE.Group,f=new THREE.Mesh(new THREE.PlaneGeometry(9e3,9e3),c);f.rotation.x=-Math.PI/2,f.receiveShadow=!0,h.add(f);const u=Math.round(2*t/s),d=new THREE.BoxGeometry(r,i.kerbH,r);d.translate(0,i.kerbH/2,0);const p=new THREE.InstancedMesh(d,c,u*u),_=new THREE.Matrix4;for(let m=0;m<u;m++)for(let g=0;g<u;g++)_.makeTranslation(-t+m*s+s/2,0,-t+g*s+s/2),p.setMatrixAt(m*u+g,_);return p.receiveShadow=!0,p.computeBoundingSphere(),h.add(p),h.userData={plane:f,slabs:p,material:c},h}window.makeGround=e})();(function(){const i={traffic_spacing:38,traffic_speed:12,bus_share:.07,parked_share:.55,signal_green:12,dress_range:1,dress_lamp_glow:.35,fling_scale:1,gravity:16},e=u=>window.CONFIG&&window.CONFIG[u]?window.CONFIG[u].value:i[u],t={Lamp:[1,0],SignalRed:[2,0],SignalAmber:[3,0],SignalGreen:[4,0],Tail:[5,0],Poster:[6,0],CarPaint:[0,1],Foliage:[0,2],FoliageDark:[0,2],FoliageLight:[0,2]},n={car:{range:430,cap:900,shadow:!0},hatch:{range:430,cap:650,shadow:!0},van:{range:430,cap:360,shadow:!0},bus:{range:520,cap:140,shadow:!0},streetlight:{range:330,cap:900,shadow:!0,pole:9},traffic_light:{range:380,cap:760,shadow:!0,pole:6.5},tree:{range:470,cap:1700,shadow:!0,pole:6},bench:{range:170,cap:300},hydrant:{range:140,cap:160},trash_bin:{range:150,cap:320},bus_shelter:{range:280,cap:140,shadow:!0},water_tower:{range:900,cap:400,shadow:!0},billboard:{range:800,cap:200,shadow:!0}},s=["#e9e7e2","#c4c7cb","#1d1f23","#4a4e55","#a8281f","#2c4f8c","#1d2d4a","#2f5a3c","#b8a989","#6b2230","#d9d2bf","#7d8792"].map(u=>new THREE.Color(u)),r=new THREE.Color("#e8b21c"),a=["#e8a33d","#2f7d6e","#c94f3d","#2c5c9e"].map(u=>new THREE.Color(u)),o=["#e05a3a","#2fa3c4","#f0c23a","#7b4fc9","#3fb36b","#e24f8f"].map(u=>new THREE.Color(u));function l(u){const d=Math.sin(u*12.9898+78.233)*43758.5453;return d-Math.floor(d)}function c(u){u.updateMatrixWorld(!0);const d=[];u.traverse(I=>{I.isMesh&&d.push(I)});let p=0,_=0;for(const I of d){const P=I.geometry;p+=P.attributes.position.count,_+=P.index?P.index.count:P.attributes.position.count}const m=new Float32Array(p*3),g=new Float32Array(p*3),M=new Float32Array(p*3),T=new Float32Array(p*4),v=new Float32Array(p*2),w=p<65535?new Uint16Array(_):new Uint32Array(_),b=new THREE.Vector3,E=new THREE.Matrix3;let x=0,y=0;for(const I of d){const P=I.geometry,U=I.material,L=P.attributes.position,F=P.attributes.normal,H=P.attributes.uv,[W,$]=t[U.name]||[0,0],G=U.name==="Shadow";E.getNormalMatrix(I.matrixWorld);for(let Z=0;Z<L.count;Z++)b.fromBufferAttribute(L,Z).applyMatrix4(I.matrixWorld),G&&(b.y=Math.max(b.y,.035)),m.set([b.x,b.y,b.z],(x+Z)*3),b.fromBufferAttribute(F,Z).applyMatrix3(E).normalize(),g.set([b.x,b.y,b.z],(x+Z)*3),M.set([U.color.r,U.color.g,U.color.b],(x+Z)*3),T.set([W,$,G?1:U.roughness,U.metalness],(x+Z)*4),H&&v.set([H.getX(Z),H.getY(Z)],(x+Z)*2);if(P.index)for(let Z=0;Z<P.index.count;Z++)w[y++]=P.index.getX(Z)+x;else for(let Z=0;Z<L.count;Z++)w[y++]=Z+x;x+=L.count}const A=new THREE.BufferGeometry;return A.setAttribute("position",new THREE.BufferAttribute(m,3)),A.setAttribute("normal",new THREE.BufferAttribute(g,3)),A.setAttribute("color",new THREE.BufferAttribute(M,3)),A.setAttribute("aInfo",new THREE.BufferAttribute(T,4)),A.setAttribute("aUv",new THREE.BufferAttribute(v,2)),A.setIndex(new THREE.BufferAttribute(w,1)),A.computeBoundingSphere(),A}function h(u){const d=new THREE.MeshStandardMaterial({vertexColors:!0,roughness:1,metalness:0});return d.onBeforeCompile=p=>{Object.assign(p.uniforms,u),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aInfo; attribute vec2 aUv; varying vec4 vInfo; varying vec3 vEm; varying vec2 vPUv; varying vec3 vPHue;
        uniform vec2 uSig; uniform float uLamp;`).replace("#include <color_vertex>",`
        vColor.rgb = vec3(1.0);
        vColor.rgb *= color;
        vec3 ic = vec3(1.0);
        #ifdef USE_INSTANCING_COLOR
        ic = instanceColor.xyz;
        #endif
        vInfo = aInfo; vPUv = aUv; vPHue = ic; vEm = vec3(0.0);
        if (aInfo.y > 0.5 && aInfo.y < 1.5) vColor.rgb = ic;
        if (aInfo.y > 1.5) vColor.rgb *= ic;
        float ch = aInfo.x;
        if (ch > 0.5 && ch < 1.5) vEm = vColor.rgb * uLamp;
        else if (ch > 1.5 && ch < 4.5) {
          float st = ic.r < 0.5 ? uSig.x : uSig.y;                 // the signal state of this pole's axis
          float on = step(abs(st - (ch - 2.0)), 0.5);
          vEm = vColor.rgb * on * 2.4; vColor.rgb *= mix(0.18, 1.0, on);
        } else if (ch > 4.5 && ch < 5.5) vEm = vColor.rgb * 0.5;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
        varying vec4 vInfo; varying vec3 vEm; varying vec2 vPUv; varying vec3 vPHue;
        float ph21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 posterEm = vec3(0.0);
        if (vInfo.x > 5.5) {   // a made-up poster: a colour field, a big round shape, a headline bar, small print
          vec2 q = vPUv; float k = ph21(floor(vPHue.rg * 50.0));
          vec3 a = vPHue, b = mix(vec3(1.0), vPHue.bgr, 0.5);
          vec3 c = mix(a, a * 0.55, q.y);
          float circ = step(length((q - vec2(0.72, 0.55)) * vec2(2.5, 1.0)), 0.36);
          c = mix(c, b, circ);
          float head = step(0.08, q.x) * step(q.x, 0.55) * step(0.62, q.y) * step(q.y, 0.78);
          float print = step(0.08, q.x) * step(q.x, 0.48) * step(0.3, q.y) * step(q.y, 0.5) * step(0.5, fract(q.y * 18.0)) * step(0.3, ph21(floor(q * vec2(16.0, 18.0))));
          c = mix(c, vec3(0.97), head * 0.95); c = mix(c, vec3(0.95), print * 0.7);
          diffuseColor.rgb = c * 0.25; posterEm = c * 0.75;
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = max(vInfo.z, 0.12);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor = vInfo.w * 0.4;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          vec3 vv = normalize(vViewPosition);
          vec3 rw = normalize((vec4(reflect(-vv, normal), 0.0) * viewMatrix).xyz);
          float fres = 0.04 + 0.96 * pow(1.0 - clamp(dot(vv, normal), 0.0, 1.0), 5.0);
          vec3 sky = mix(vec3(0.30, 0.37, 0.44), vec3(0.07, 0.16, 0.34), clamp(rw.y, 0.0, 1.0)) * step(-0.02, rw.y);
          totalEmissiveRadiance += vEm + posterEm + sky * fres * (1.0 - smoothstep(0.15, 0.5, vInfo.z)) * 0.8;
        }`)},d}function f(u,d,p,_={}){const m=_.pitch||64,g=_.block||48,M=g/2,T=_.cheap!==void 0?!!_.cheap:typeof CHEAP<"u"&&!!CHEAP,v=_.camera,w=Object.assign({kerbH:.15,lane:2.3,laneEdge:4.4,park:6.9,walk:3.5,stop:13,pits:[-18,-6,6,18],pitIn:1.6,bikeEvery:4},window.CITY_GROUND||{}),b=d.N,E=d.half,x=new THREE.Group;x.name="cityDress",u.add(x);const y={uSig:{value:new THREE.Vector2(2,0)},uLamp:{get value(){return e("dress_lamp_glow")},set value(O){}}},A=h(y),I=32,P=Math.ceil((2*E+2*m)/I),U=-E-m,L=(O,Y)=>Math.max(0,Math.min(P-1,Math.floor((O-U)/I)))*P+Math.max(0,Math.min(P-1,Math.floor((Y-U)/I))),F={};for(const[O,Y]of Object.entries(n))F[O]=Object.assign({name:O,items:[],grid:new Map,mesh:null,nStatic:0,dirty:!0},Y,{cap:Math.round(Y.cap*(T?.5:1)),range:Y.range*(T?.6:1)});const H=[],W={built:0,flung:0,lastX:1e9,lastZ:1e9,t:0};function $(O,Y,V,z,J,ue=1,re=null,oe=null){const me=F[O],ve={K:me,x:Y,y:V,z,yaw:J,s:ue,col:re,state:0,dyn:null,idx:me.items.length};oe&&Object.assign(ve,oe),me.items.push(ve);const Me=L(Y,z);let B=me.grid.get(Me);return B||me.grid.set(Me,B=[]),B.push(ve),ve}const G=(O,Y)=>Math.atan2(O,Y),Z=[[1,0],[-1,0],[0,1],[0,-1]],ne=[];for(let O=0;O<b;O++)for(let Y=0;Y<b;Y++){const V=-E+O*m+m/2,z=-E+Y*m+m/2;for(let J=0;J<4;J++){const[ue,re]=Z[J],oe=-re,me=ue,ve=(j,pe)=>[V+ue*(M-j)+oe*pe,z+re*(M-j)+me*pe],B=(ue!==0?O+(ue>0?1:0):Y+(re>0?1:0))%w.bikeEvery===0;for(const j of[-12,12]){const[pe,be]=ve(.55,j);$("streetlight",pe,w.kerbH,be,Math.atan2(-re,ue))}for(const j of w.pits)if(p()<.78){const[pe,be]=ve(w.pitIn,j),le=.85+.35*p(),Ie=.85+.3*p();$("tree",pe,w.kerbH,be,p()*6.283,le,new THREE.Color(Ie*(.9+.2*p()),Ie,Ie*(.85+.2*p())))}const fe=B&&p()<.55;if(fe){const[j,pe]=ve(2.6,0);$("bus_shelter",j,w.kerbH,pe,G(ue,re),1,o[Math.floor(p()*o.length)])}else if(p()<.55){const[j,pe]=ve(2.9,p()<.5?0:1.2);$("bench",j,w.kerbH,pe,G(ue,re))}if(p()<.6){const[j,pe]=ve(.5,-15+p());$("trash_bin",j,w.kerbH,pe,p()*6.283)}if(J===Math.floor(p()*4)){const[j,pe]=ve(.45,15);$("hydrant",j,w.kerbH,pe,p()*6.283)}for(let j=0;j<5;j++){const pe=-13+j*6.5;if(!(fe&&Math.abs(pe)<8)&&p()<e("parked_share")){const[be,le]=ve(-(m/2-M)+(m/2-w.park)-0,pe);p()<.5,ne.push([be,le,ue,re,oe,me])}}}}for(const[O,Y,V,z,J,ue]of ne){m/2-M+0-(m/2-w.park);const re=O,oe=Y,me=-z,ve=V,Me=p()<.55?"car":p()<.7?"hatch":"van",B=Me==="hatch"&&p()<.3?r:s[Math.floor(p()*s.length)];$(Me,re,0,oe,G(me,ve)+(p()-.5)*.04,1,B,{veh:!0})}for(let O=0;O<=b;O++)for(let Y=0;Y<=b;Y++){const V=-E+O*m,z=-E+Y*m;for(const[J,ue]of[[0,1],[0,-1],[1,0],[-1,0]]){const re=-ue,oe=J,me=V+re*(m/2-M+.6)+J*(m/2-M+.6),ve=z+oe*(m/2-M+.6)+ue*(m/2-M+.6);$("traffic_light",me,w.kerbH,ve,Math.atan2(-J,-ue),1,new THREE.Color(J===0?0:1,1,1))}}const Te=new Map;for(const O of d.inst)if(O.bld&&O.box){let Y=Te.get(O.bld);Y||Te.set(O.bld,Y=[]),Y.push(O)}for(const[O,Y]of Te){if(!O.props||!O.props.length)continue;const V=Y.reduce((ue,re)=>re.y+re.h>ue.y+ue.h?re:ue,Y[0]),z=V.y+V.h,J=p();if(z>18&&z<110&&!V.glass&&J<.32&&V.w>9&&V.d>9){const ue=(p()<.5?-1:1)*(V.w/2-3.2),re=(p()<.5?-1:1)*(V.d/2-3.2);$("water_tower",V.x+ue,z,V.z+re,p()*6.283,.8+.3*p(),null,{bld:O})}else if(z>8&&z<45&&J>.86&&V.w>12){const ue=Math.round((V.x+E-m/2)/m)*m-E+m/2,re=Math.round((V.z+E-m/2)/m)*m-E+m/2,oe=V.x-ue,me=V.z-re,[ve,Me]=Math.abs(oe)>Math.abs(me)?[Math.sign(oe)||1,0]:[0,Math.sign(me)||1],B=G(ve,Me)+Math.PI;$("billboard",V.x+ve*(V.w/2-2.5)*Math.abs(ve),z,V.z+Me*(V.d/2-2.5)*Math.abs(Me),B+Math.PI,.9,o[Math.floor(p()*o.length)],{bld:O})}}const Ce=[...F.water_tower.items,...F.billboard.items],je=[],Xe=2*E+80,tt=-E-40,se=[];for(const O of["z","x"])for(let Y=0;Y<=b;Y++)for(const V of[1,-1]){const z=-E+Y*m,J=O==="z"?z-V*w.lane:z+V*w.lane,ue={axis:O,dir:V,c:J,cars:[],obst:[]};je.push(ue);const re=e("traffic_spacing")*(T?1.6:1);for(let oe=tt+p()*re;oe<tt+Xe-8;oe+=re*(.5+p())){const me=p()<e("bus_share"),ve=me?"bus":p()<.5?"car":p()<.7?"hatch":"van",Me=me?a[Math.floor(p()*a.length)]:ve==="hatch"&&p()<.35?r:s[Math.floor(p()*s.length)],B=me?12.2:ve==="van"?5:ve==="hatch"?4:4.6,fe={kind:ve,K:F[ve],lane:ue,s:oe,v:0,v0:(.85+.3*p())*(me?.8:1),len:B,col:Me,alive:!0};ue.cars.push(fe),se.push(fe),me&&(oe+=8)}ue.cars.sort((oe,me)=>(me.s-oe.s)*V)}const ce=3,Re=2;function Ve(O,Y){const V=e("signal_green"),z=2*(V+ce+Re);let J=Y%z;return O&&(J=(J+V+ce+Re)%z),J<V?2:J<V+ce?1:0}function Ne(O){const Y=Ve(!1,W.t),V=Ve(!0,W.t),z=e("traffic_speed"),J=5,ue=2.2;for(const re of je){const oe=re.cars,me=oe.length;if(!me)continue;const ve=re.axis==="z"?Y:V,Me=re.dir;for(let fe=0;fe<me;fe++){const j=oe[fe],pe=j.s+Me*j.len/2;let be=z*j.v0;if(me>1){const le=fe>0?oe[fe-1]:oe[me-1],Oe=((fe>0?le.s:le.s+Me*Xe)-j.s)*Me-(le.len+j.len)/2-2.5;be=Math.min(be,Math.sqrt(2*J*Math.max(0,Oe)),Math.max(0,Oe)*1.2+le.v),Oe<=0&&(be=0)}if(ve!==2){const le=Me>0?Math.ceil((pe-1+w.stop+E)/m):Math.floor((pe+1-w.stop+E)/m);if(le>=0&&le<=b){const Ie=(-E+le*m-Me*w.stop-pe)*Me,Oe=j.v*j.v/(2*J);Ie>-.5&&(ve===0||Ie>Oe*.9)&&(be=Math.min(be,Math.sqrt(2*J*Math.max(0,Ie-.3))))}}for(const le of re.obst){const Ie=(le.s-pe)*Me-le.r;Ie>-le.r&&Ie<120&&(be=Math.min(be,Math.sqrt(2*J*Math.max(0,Ie-1))))}j.v=Math.min(j.v+ue*O,be),j.s+=Me*j.v*O}const B=oe[0];((B.s-tt)*Me>(Me>0?Xe:0)||Me<0&&B.s<tt)&&(B.s-=Me*Xe,oe.push(oe.shift())),re.obst.length&&(re.obst=re.obst.filter(fe=>(fe.t-=O)>0))}}function nt(O,Y,V){for(const z of je){const J=z.axis==="z"?O:Y,ue=z.axis==="z"?Y:O;Math.abs(J-z.c)<V+1.2&&z.obst.push({s:ue,r:V+1,t:120})}}const gt=new THREE.Quaternion;new THREE.Quaternion,new THREE.Vector3,new THREE.Vector3;const he=new THREE.Vector3(0,1,0);function _e(O,Y,V,z,J,ue){if(O.state!==0)return!1;const re=O.K,oe=z?Math.hypot(z.x,z.z):0;let me=O.x-Y,ve=O.z-V,Me=Math.hypot(me,ve)||1;if(me/=Me,ve/=Me,oe>1){me=me*.4+z.x/oe*.6,ve=ve*.4+z.z/oe*.6;const fe=Math.hypot(me,ve)||1;me/=fe,ve/=fe}O.state=1,re.dirty=!0;const B=O.dyn={p:new THREE.Vector3(O.x,O.y,O.z),v:new THREE.Vector3,q:new THREE.Quaternion().setFromAxisAngle(he,O.yaw),w:new THREE.Vector3,rest:!1,pole:!!re.pole,a:0,aw:0,ax:new THREE.Vector3,t:0};if(re.pole)B.ax.set(ve,0,-me),B.aw=(.6+oe*.012)*J,B.v.set(me,0,ve).multiplyScalar(Math.min(4,oe*.03)*J),B.q0=B.q.clone();else{const fe=Math.min(oe,120);B.v.set(me*(5+fe*.35),3+fe*.12+3*l(ue),ve*(5+fe*.35)).multiplyScalar(J),z&&(B.v.y+=Math.max(0,z.y)*.3*J),B.w.set((l(ue+1)-.5)*8,(l(ue+2)-.5)*6,(l(ue+3)-.5)*8).multiplyScalar(Math.min(1.5,.3+fe/60))}if(H.push(O),W.flung++,H.length>(T?300:700)){const fe=H.shift();fe.state=3}return!0}function ye(O){const Y=e("gravity");for(const V of H){const z=V.dyn;if(z.rest)continue;if(z.t+=O,z.pole){z.aw+=3.5*Math.sin(Math.max(z.a,.05))*O*9.8/V.K.pole*2,z.a+=z.aw*O,z.p.addScaledVector(z.v,O),z.v.multiplyScalar(Math.exp(-3*O)),z.a>1.5&&(z.a=1.5,z.aw=-z.aw*.2,Math.abs(z.aw)<.3&&(z.rest=!0)),z.q.setFromAxisAngle(z.ax,z.a).multiply(z.q0);continue}z.v.y-=Y*O,z.p.addScaledVector(z.v,O);const J=z.w;J.lengthSq()>1e-6&&(gt.set(J.x*O*.5,J.y*O*.5,J.z*O*.5,0).multiply(z.q),z.q.set(z.q.x+gt.x,z.q.y+gt.y,z.q.z+gt.z,z.q.w+gt.w).normalize()),z.p.y<0&&(z.p.y=0,z.v.y<0&&(z.v.y=-z.v.y*.25),z.v.x*=Math.exp(-6*O),z.v.z*=Math.exp(-6*O),J.multiplyScalar(Math.exp(-5*O)),z.v.lengthSq()<.5&&J.lengthSq()<.3&&(z.rest=!0,(V.veh||V.mv)&&nt(z.p.x,z.p.z,3))),z.t>12&&(z.rest=!0)}}function Se(O,Y,V){if(O.y>Y+12)return 0;const z=e("fling_scale");let J=0;const ue=Y+1;for(const re in F){const oe=F[re],me=Math.floor((O.x-ue-U)/I),ve=Math.floor((O.x+ue-U)/I),Me=Math.floor((O.z-ue-U)/I),B=Math.floor((O.z+ue-U)/I);for(let fe=Math.max(0,me);fe<=Math.min(P-1,ve);fe++)for(let j=Math.max(0,Me);j<=Math.min(P-1,B);j++){const pe=oe.grid.get(fe*P+j);if(pe)for(const be of pe){if(be.state!==0)continue;const le=be.y+(oe.pole||3)*be.s;if(O.y-Y>le)continue;const Ie=be.x-O.x,Oe=be.z-O.z;Ie*Ie+Oe*Oe<ue*ue&&_e(be,O.x,O.z,V,z,be.idx*7.1+J)&&J++}}}for(const re of je){const oe=re.axis==="z"?O.x:O.z,me=re.axis==="z"?O.z:O.x;if(!(Math.abs(oe-re.c)>ue+1.5||O.y-Y>4))for(let ve=re.cars.length-1;ve>=0;ve--){const Me=re.cars[ve];if(Math.abs(Me.s-me)>ue+Me.len/2)continue;re.cars.splice(ve,1),Me.alive=!1;const B=re.axis==="z"?re.c:Me.s,fe=re.axis==="z"?Me.s:re.c,j=re.axis==="z"?re.dir>0?0:Math.PI:re.dir>0?Math.PI/2:-Math.PI/2,pe=$(Me.kind,B,0,fe,j,1,Me.col,{mv:!0});_e(pe,O.x,O.z,V,z,ve*3.3+J),J++}}return Y>2.5&&nt(O.x,O.z,Math.min(Y,8)),J}const Ee=new THREE.Matrix4,Qe=new THREE.Vector3,Je=new THREE.Color(1,1,1);function et(O,Y,V,z,J,ue,re){const oe=Math.cos(ue)*re,me=Math.sin(ue)*re;O[Y]=oe,O[Y+1]=0,O[Y+2]=-me,O[Y+3]=0,O[Y+4]=0,O[Y+5]=re,O[Y+6]=0,O[Y+7]=0,O[Y+8]=me,O[Y+9]=0,O[Y+10]=oe,O[Y+11]=0,O[Y+12]=V,O[Y+13]=z,O[Y+14]=J,O[Y+15]=1}function rt(O,Y,V){const z=O.mesh.instanceColor.array,J=V||Je;z[Y*3]=J.r,z[Y*3+1]=J.g,z[Y*3+2]=J.b}function k(O,Y,V){const z=O.range*e("dress_range"),J=O.mesh.instanceMatrix.array,ue=Math.max(0,Math.floor((Y-z-U)/I)),re=Math.min(P-1,Math.floor((Y+z-U)/I)),oe=Math.max(0,Math.floor((V-z-U)/I)),me=Math.min(P-1,Math.floor((V+z-U)/I)),ve=O.cap-(O.name in St?O.movingCap:0)-60;let Me=0;const B=(z+I)*(z+I);for(let fe=ue;fe<=re&&Me<ve;fe++){const j=U+(fe+.5)*I-Y;for(let pe=oe;pe<=me&&Me<ve;pe++){const be=U+(pe+.5)*I-V;if(j*j+be*be>B)continue;const le=O.grid.get(fe*P+pe);if(le){for(const Ie of le)if(Ie.state===0){if(Me>=ve)break;et(J,Me*16,Ie.x,Ie.y,Ie.z,Ie.yaw,Ie.s),rt(O,Me,Ie.col),Me++}}}}O.nStatic=Me,O.dirty=!1}const St={car:1,hatch:1,van:1,bus:1};for(const O in St)F[O].movingCap=Math.round(F[O].cap*.45);function pt(){if(!W.built||!v)return;const O=v.position.x,Y=v.position.z,V=Math.hypot(O-W.lastX,Y-W.lastZ)>24;V&&(W.lastX=O,W.lastZ=Y);for(const z in F){const J=F[z];if(!J.mesh)continue;(V||J.dirty)&&(k(J,O,Y),J.mesh.instanceColor.needsUpdate=!0);let ue=J.nStatic;const re=J.mesh.instanceMatrix.array;if(z in St){const oe=J.range*e("dress_range"),me=oe*oe,ve=Math.min(J.cap-40,J.nStatic+J.movingCap);for(const Me of se){if(Me.K!==J||!Me.alive||ue>=ve)continue;const B=Me.lane,fe=B.axis==="z"?B.c:Me.s,j=B.axis==="z"?Me.s:B.c;if(Math.abs(Me.s)>E+6||(fe-O)*(fe-O)+(j-Y)*(j-Y)>me)continue;const pe=B.axis==="z"?B.dir>0?0:Math.PI:B.dir>0?Math.PI/2:-Math.PI/2;et(re,ue*16,fe,0,j,pe,1),rt(J,ue,Me.col),ue++}J.mesh.instanceColor.needsUpdate=!0}for(const oe of H){if(oe.K!==J||oe.state!==1||ue>=J.cap)continue;const me=oe.dyn;Ee.compose(me.p,me.q,Qe.set(oe.s,oe.s,oe.s)),Ee.toArray(re,ue*16),rt(J,ue,oe.col),ue++,J.mesh.instanceColor.needsUpdate=!0}J.mesh.count=ue,J.mesh.instanceMatrix.needsUpdate=!0}y.uSig.value.set(Ve(!1,W.t),Ve(!0,W.t))}const N=window.CITY_KIT_B64||{};let S=0;for(const O in F){if(!N[O]||!THREE.GLTFLoader)continue;S++;const Y=Uint8Array.from(atob(N[O]),V=>V.charCodeAt(0));new THREE.GLTFLoader().parse(Y.buffer,"",V=>{const z=F[O],J=new THREE.InstancedMesh(c(V.scene),A,z.cap);J.instanceMatrix.setUsage(THREE.DynamicDrawUsage),J.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(z.cap*3).fill(1),3),J.instanceColor.setUsage(THREE.DynamicDrawUsage),J.count=0,J.frustumCulled=!1,J.name="dress_"+O,J.castShadow=!!z.shadow&&!T,J.receiveShadow=!T,z.mesh=J,z.dirty=!0,x.add(J),--S===0&&(W.built=1,W.lastX=1e9,pt())},V=>{console.warn("city kit model failed:",O,V),--S===0&&(W.built=1)})}S||console.warn("city_dress: no city kit (city_kit_glb.js missing?): no street dressing");let K=0;function te(O){if(W.t+=O,Ne(O),H.length&&ye(O),++K>=6){K=0;for(const Y of Ce){if(Y.state!==0)continue;const V=Y.bld.props[0];V&&V.hidden&&(_e(Y,Y.x+1,Y.z+1,null,.4,Y.idx),Y.dyn.v.set(0,1,0),Y.dyn.w.multiplyScalar(.5))}}pt()}function ae(){const O={draws:0,shadowDraws:0,instances:0,flung:H.length,vehicles:se.filter(Y=>Y.alive).length,items:0,per:{}};for(const Y in F){const V=F[Y];O.items+=V.items.length,V.mesh&&(O.draws++,V.mesh.castShadow&&O.shadowDraws++,O.instances+=V.mesh.count,O.per[Y]=V.mesh.count+"/"+V.cap)}return O}return{group:x,update:te,hit:Se,stats:ae,kinds:F,lanes:je}}window.makeCityDress=f})();const Pn=new URLSearchParams(location.search),wo=1/60;let ht=1280;const Tt=720,cf='"Segoe UI", system-ui, sans-serif',rE="SKYBREAKER",aE=["Mouse: steer (arrows also turn)","W / S: fly forward / back   A / D: strafe","Space / C: up / down","Shift: boost (smash buildings at boost)","LMB / F: punch (hold to charge, 3 levels)","RMB / E: grab a falling chunk · Q: drop","G / V: laser eyes (when active) · B: detonate bomb","8 Power-up cores: Speed, Strength, Laser, Invis, Clones, Bomb, Shield, HP","R: respawn   P: pause   M: mute"],Ha=window.GAME_CLOCK||{now:()=>performance.now()/1e3},Ys=Pn.get("render")==="cheap";let fr;function Fe(){fr=fr+1831565813|0;let i=Math.imul(fr^fr>>>15,fr|1);return i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}const Ut=[],bn=Math.PI/180,Be=(i,e,t)=>Math.max(e,Math.min(t,i)),Sn=(i,e,t)=>i+(e-i)*t,Zn=i=>1-Math.exp(-i*wo),oE=i=>{const e=Math.sin(i*12.9898)*43758.5453;return e-Math.floor(e)},gd=document.getElementById("gl"),ds=document.getElementById("game"),Ze=ds.getContext("2d"),xd=!Ys&&Pn.get("fx")!=="0"&&xs.post_fx.value>0,Ks=new Hg({canvas:gd,antialias:!Ys&&!xd});Ks.setPixelRatio(Ys?.5:Math.min(devicePixelRatio||1,xd?1.5:2));Ks.shadowMap.enabled=!Ys;Ks.shadowMap.type=la;Ks.toneMapping=sh;Ks.toneMappingExposure=1.05;const Dt=new dn(70,16/9,.3,2600),ii=xd?makeFx(Ks,{samples:12,msaa:4}):null;function Xg(){const i=devicePixelRatio||1;ht=Math.round(Tt*innerWidth/innerHeight),ds.width=Math.round(innerWidth*i),ds.height=Math.round(innerHeight*i);const e=ds.height/Tt;Ze.setTransform(e,0,0,e,0,0),Ks.setSize(innerWidth,innerHeight,!1),ii&&ii.resize(),Dt.aspect=innerWidth/innerHeight,Dt.updateProjectionMatrix()}addEventListener("resize",Xg);Xg();function It(i,e,t,n,s,r="center",a=600){Ze.fillStyle=s,Ze.font=`${a} ${n}px ${cf}`,Ze.textAlign=r,Ze.textBaseline="middle",Ze.fillText(i,e,t)}function Yn(i,e,t,n,s=.45){Ze.fillStyle=`rgba(12,16,24,${s})`,Ze.beginPath(),Ze.roundRect(i,e,t,n,10),Ze.fill()}const Vs=new Set,Ca=new Set,Kn=i=>Ca.has(i),xn=i=>Vs.has(i);addEventListener("keydown",i=>{qg(),i.repeat||(Vs.add(i.code),Ca.add(i.code)),(i.code==="Space"||i.code.startsWith("Arrow"))&&i.preventDefault()});addEventListener("keyup",i=>Vs.delete(i.code));addEventListener("blur",()=>Vs.clear());let Zc=0,$c=0,Im=!1;const Ia=()=>document.pointerLockElement===ds;addEventListener("mousemove",i=>{Ia()&&(Zc+=i.movementX,$c+=i.movementY)});ds.addEventListener("mousedown",i=>{qg(),vn==="title"?nx():vn==="pause"?vn="play":vn==="play"&&Ia()&&(Vs.add("Mouse"+i.button),Ca.add("Mouse"+i.button)),vn==="play"&&!Ia()&&ds.requestPointerLock&&ds.requestPointerLock()});addEventListener("mouseup",i=>Vs.delete("Mouse"+i.button));ds.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("pointerlockchange",()=>{Ia()?Im=!0:Im&&vn==="play"&&(vn="pause")});let Et=null,_i=!1;function qg(){if(!Et){const i=window.GAME_AUDIO||new(window.AudioContext||window.webkitAudioContext),e=i.createGain();e.gain.value=_i?0:D.volume,e.connect(i.destination),Et={ac:i,out:e},Et.noise=Kg(3),lE()}Et.ac.state==="suspended"&&Et.ac.resume()}function Yg(i){_i=i,Et&&(Et.out.gain.value=i?0:D.volume)}addEventListener("tune",()=>Yg(_i));function Kg(i){const e=Et.ac,t=Math.floor(e.sampleRate*i),n=e.createBuffer(1,t,e.sampleRate),s=n.getChannelData(0);let r=12345;for(let a=0;a<t;a++)r=Math.imul(r,1103515245)+12345|0,s[a]=(r>>>8&65535)/32768-1;return n}function lE(){const i=Et.ac,e=i.createBufferSource();e.buffer=Kg(2),e.loop=!0;const t=i.createBiquadFilter();t.type="bandpass",t.Q.value=.8,t.frequency.value=300;const n=i.createBiquadFilter();n.type="lowpass",n.frequency.value=160;const s=i.createGain(),r=i.createGain();s.gain.value=0,r.gain.value=0,e.connect(t).connect(s).connect(Et.out),e.connect(n).connect(r).connect(Et.out),e.start(),Et.wind={bp:t,g1:s,g2:r}}function sc(i){if(!Et||!Et.wind)return;const e=Et.ac.currentTime,t=Be(i/D.boost_speed,0,1.3),n=vn==="play"?1:.25;Et.wind.bp.frequency.setTargetAtTime(220+1400*t*t,e,.08),Et.wind.g1.gain.setTargetAtTime(n*D.wind_volume*(.04+.55*Math.pow(t,1.4)),e,.08),Et.wind.g2.gain.setTargetAtTime(n*D.wind_volume*(.08+.9*t),e,.1)}function $t(i,e,t,n,s="bandpass"){if(!Et||_i)return;const r=Et.ac,a=r.currentTime,o=r.createBufferSource(),l=r.createBiquadFilter(),c=r.createGain();o.buffer=Et.noise,l.type=s,l.Q.value=1.2,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(t,a+i),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(n,a+Math.min(.04,i*.3)),c.gain.exponentialRampToValueAtTime(1e-4,a+i),o.connect(l).connect(c).connect(Et.out),o.start(a),o.stop(a+i+.05)}function hi(i,e,t){if(!Et||_i)return;const n=Et.ac.currentTime,s=Et.ac.createOscillator(),r=Et.ac.createGain();s.type="sine",s.frequency.setValueAtTime(i,n),s.frequency.exponentialRampToValueAtTime(i*.4,n+e),r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(r).connect(Et.out),s.start(n),s.stop(n+e)}const Nt=new Vf,_d=new Ae("#a9bccd");Nt.fog=new Wo(_d,320,1500);Nt.background=_d;const da=new C(-.45,.62,-.64).normalize(),Zg=new Qo("#9bc4ff",.7);Zg.position.set(da.x*-200,120,da.z*-200);Nt.add(Zg);const vd=new bt(new Xs(2e3,32,16),new Ln({side:In,depthWrite:!1,fog:!1,uniforms:{uSun:{value:da}},vertexShader:`varying vec3 vDir; void main(){ vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec3 vDir; uniform vec3 uSun;
    void main(){ float h = clamp(vDir.y, -0.2, 1.0);
      vec3 horizon = vec3(0.66,0.74,0.80), zen = vec3(0.24,0.45,0.72), warm = vec3(1.0,0.78,0.55);
      vec3 c = mix(horizon, zen, pow(max(h,0.0), 0.55));
      float s = max(dot(normalize(vDir), uSun), 0.0);
      c += warm * (pow(s, 8.0) * 0.35 + pow(s, 600.0) * 4.0);
      gl_FragColor = vec4(c, 1.0); }`}));vd.renderOrder=-1;Nt.add(vd);Nt.add(new od("#cfe3ff","#5b5246",1.5));const _s=new Qo("#ffe2bf",2.8);_s.castShadow=!Ys;_s.shadow.mapSize.set(2048,2048);Object.assign(_s.shadow.camera,{left:-140,right:140,top:140,bottom:-140,near:10,far:900});_s.shadow.bias=-5e-4;_s.shadow.normalBias=.6;Nt.add(_s,_s.target);const si=64,Ns=48,Pm=si-Ns,Jt={N:0,half:0,boxes:[],cells:[],parks:0},Lm=["#b9b4aa","#d8d3c8","#c9a27e","#9c5b47","#8d96a0","#a7aeb3","#cdbfa6"].map(i=>new Ae(i)),Nm=["#5f8fa8","#4d7184","#7d9db0","#3f5f6e"].map(i=>new Ae(i));function cE(){fr=Number(Pn.get("seed"))||xs.seed;const i=D.city_blocks,e=i*si/2;Object.assign(Jt,{N:i,half:e,boxes:[],cells:Array.from({length:i*i},()=>[]),parks:0,buildings:0});const t=[],n=[],s=b=>(b.inst=t.length,b.hseed=b.inst*7.31%97,b.hidden=!1,t.push(b),b),r=(b,E)=>(s(b),b.bld=E,E.segs.push(b),b.h0=b.h,b.box={minX:b.x-b.w/2,maxX:b.x+b.w/2,minY:b.y,maxY:b.y+b.h,minZ:b.z-b.d/2,maxZ:b.z+b.d/2,seg:b,dead:!1},Jt.boxes.push(b.box),Jt.cells[b.cell].push(b.box),b);for(let b=0;b<i;b++)for(let E=0;E<i;E++){const x=-e+b*si+Pm/2,y=-e+E*si+Pm/2,A=x+Ns/2,I=y+Ns/2,P=b*i+E,U=Be(Math.hypot(A,I)/e,0,1);if(U>.22&&Fe()<.07){Jt.parks++,s({x:A,y:0,z:I,w:Ns-6,h:.35,d:Ns-6,floorH:3,bay:0,glass:0,col:new Ae("#4f8a4b"),cell:P});for(let W=0;W<10;W++)n.push([x+6+Fe()*(Ns-12),y+6+Fe()*(Ns-12),.8+Fe()*.6]);continue}const L=D.tower_max*Math.pow(1-U,1.7),F=U<.3?Fe()<.55?1:2:U<.65&&Fe()<.5?2:4,H=F===1?[[0,0,1,1]]:F===2?Fe()<.5?[[0,0,.5,1],[.5,0,.5,1]]:[[0,0,1,.5],[0,.5,1,.5]]:[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]];for(const[W,$,G,Z]of H){const ne=Ns-6,Te=x+3+W*ne,Ce=y+3+$*ne,je=G*ne,Xe=Z*ne,tt=1.2+Fe()*2.5,se=(je-2*tt)*(.75+.25*Fe()),ce=(Xe-2*tt)*(.75+.25*Fe()),Re=3.2+Fe()*.8,Ve=Math.max(3,Math.round((12+Fe()*26+L*(.3+.7*Fe()))/Re))*Re,Ne=Ve>80&&Fe()<.6?1:0,nt=Ne?Nm[Math.floor(Fe()*Nm.length)]:Lm[Math.floor(Fe()*Lm.length)],gt=Te+je/2,he=Ce+Xe/2,_e=Ne?2.2:3.2,ye={segs:[],props:[]};Jt.buildings++,r({x:gt,y:0,z:he,w:se,h:Ve,d:ce,floorH:Re,bay:_e,glass:Ne,col:nt,cell:P},ye);let Se=Ve,Ee=se,Qe=ce;if(Ve>36&&Fe()<.55){Ee=se*(.55+.25*Fe()),Qe=ce*(.55+.25*Fe());const et=Math.round(Ve*(.15+.25*Fe())/Re)*Re+Re;r({x:gt,y:Ve,z:he,w:Ee,h:et,d:Qe,floorH:Re,bay:_e,glass:Ne,col:nt,cell:P},ye),Se=Ve+et}const Je=Fe()<.7?1+Math.floor(Fe()*3):0;for(let et=0;et<Je;et++){const rt=2+Fe()*4,k=2+Fe()*4,St=1.5+Fe()*3;ye.props.push(s({x:gt+(Fe()-.5)*(Ee-rt-1),y:Se,z:he+(Fe()-.5)*(Qe-k-1),w:rt,h:St,d:k,floorH:3,bay:0,glass:0,col:new Ae("#8e9194"),cell:P,bld:ye}))}}}const a=18,o=e*1.4,l=32,c=new Ae("#5a6069"),h=new Ae("#7a7f86"),f=(b,E)=>Be(Math.floor((b+e)/si),0,i-1)*i+Be(Math.floor((E+e)/si),0,i-1);for(let b=-o/2+l/2;b<=o/2-l/2;b+=l)r({x:b,y:a,z:-192,w:l-.3,h:2,d:14,floorH:2,bay:0,glass:0,col:c,cell:f(b,-192)},{segs:[],props:[]}),r({x:192,y:a+8,z:b,w:14,h:2,d:l-.3,floorH:2,bay:0,glass:0,col:c,cell:f(192,b)},{segs:[],props:[]}),Math.abs(b)%64<l&&(r({x:b,y:0,z:-192,w:3.2,h:a,d:3.2,floorH:3,bay:0,glass:0,col:h,cell:f(b,-192)},{segs:[],props:[]}),r({x:192,y:0,z:b,w:3.2,h:a+8,d:3.2,floorH:3,bay:0,glass:0,col:h,cell:f(192,b)},{segs:[],props:[]}));const u=new ys(1,1,1);u.translate(0,.5,0);const d=new Us(u,makeBuildingMaterial(!1),t.length),p=new Ui(new Float32Array(t.length*3),3),_=new Ui(new Float32Array(t.length*4),4);u.setAttribute("aDims",p),u.setAttribute("aStyle",_),Object.assign(Jt,{mesh:d,dims:p,inst:t}),t.forEach(b=>{Bo(b,!1),d.setColorAt(b.inst,b.col),_.setXYZW(b.inst,b.floorH,b.bay,b.glass,b.hseed)}),d.castShadow=d.receiveShadow=!0,d.computeBoundingSphere(),Nt.add(d);const m=new it,g=new Wt,M=new C,T=new C,v=new Us(new $i(.25,.35,3,6).translate(0,1.5,0),new li({color:"#6b4f3a",roughness:.9}),Math.max(1,n.length)),w=new Us(new Jo(2.4,0).translate(0,4.6,0),new li({color:"#3f7a43",roughness:.8,flatShading:!0}),Math.max(1,n.length));n.forEach(([b,E,x],y)=>{m.compose(M.set(b,.35,E),g,T.set(x,x,x)),v.setMatrixAt(y,m),w.setMatrixAt(y,m)}),v.count=w.count=n.length;for(const b of[v,w])b.castShadow=!0,b.computeBoundingSphere(),Nt.add(b);Nt.add(makeGround(e)),Jt.instances=t.length}const Ji=new it,$g=new Wt,hE=new C,hf=new C;function Bo(i,e=!0){Ji.compose(hE.set(i.x,i.y,i.z),$g,i.hidden?hf.set(0,0,0):hf.set(i.w,i.h,i.d)),Jt.mesh.setMatrixAt(i.inst,Ji),Jt.dims.setXYZ(i.inst,i.w,i.h,i.d),e&&(Jt.mesh.instanceMatrix.needsUpdate=!0,Jt.dims.needsUpdate=!0)}function Va(i,e,t,n,s){const r=Jt.N,a=Jt.half,o=Be(Math.floor((i+a)/si),0,r-1),l=Be(Math.floor((e+a)/si),0,r-1),c=Be(Math.floor((t+a)/si),0,r-1),h=Be(Math.floor((n+a)/si),0,r-1);for(let f=o;f<=l;f++)for(let u=c;u<=h;u++)for(const d of Jt.cells[f*r+u])d.dead||s(d)}const ea=new C,uE=new C;let rc=0;function Jg(i,e,t,n){let s=0;return rc=0,Va(i.x-t,i.x+t,i.z-t,i.z+t,r=>{if(r.dead||i.y-t>r.maxY)return;const a=Be(i.x,r.minX,r.maxX),o=Be(i.y,r.minY,r.maxY),l=Be(i.z,r.minZ,r.maxZ),c=i.x-a,h=i.y-o,f=i.z-l,u=c*c+h*h+f*f;if(u>=t*t)return;const d=Math.sqrt(u);let p;if(d<1e-6){const m=[[i.x-r.minX,-1,0,0],[r.maxX-i.x,1,0,0],[r.maxY-i.y,0,1,0],[i.z-r.minZ,0,0,-1],[r.maxZ-i.z,0,0,1]];m.sort((g,M)=>g[0]-M[0]),ea.set(m[0][1],m[0][2],m[0][3]),p=m[0][0]+t}else ea.set(c/d,h/d,f/d),p=t-d;const _=e.dot(ea);n&&_<0&&n(r,-_,uE.set(a,o,l))||(i.addScaledVector(ea,p),rc=Math.max(rc,ea.y),_<0&&(e.addScaledVector(ea,-_),s=Math.max(s,-_)))}),s}function yd(i,e,t,n){let s=null;return Va(i.x-e,i.x+e,i.z-n,i.z+n,r=>{!s&&i.x+e>r.minX&&i.x-e<r.maxX&&i.y+t>r.minY&&i.y-t<r.maxY&&i.z+n>r.minZ&&i.z-n<r.maxZ&&(s=r)}),s}function Md(i,e){let t=1;const n=e.x-i.x,s=e.y-i.y,r=e.z-i.z;return Va(Math.min(i.x,e.x),Math.max(i.x,e.x),Math.min(i.z,e.z),Math.max(i.z,e.z),a=>{let o=0,l=t;for(const[c,h,f,u]of[[i.x,n,a.minX,a.maxX],[i.y,s,a.minY,a.maxY],[i.z,r,a.minZ,a.maxZ]]){if(Math.abs(h)<1e-9){if(c<f||c>u)return;continue}let d=(f-c)/h,p=(u-c)/h;if(d>p&&([d,p]=[p,d]),o=Math.max(o,d),l=Math.min(l,p),o>l)return}t=Math.min(t,o)}),t}const qe={used:0,cap:0,ptr:0,pieces:[],mesh:null,dims:null,style:null,off:null,half:null,live:0,slow:0},Pa=[];function fE(){const i=qe.cap=D.debris_max,e=(s,r=0)=>{const a=new Ui(new Float32Array(i*s).fill(r),s);return a.setUsage(Ii),a};qe.dims=e(3,1),qe.style=e(4),qe.off=e(3),qe.half=e(3,1),qe.color=e(3,.7);const t=[new ys(1,1,1)].concat(window.makeShardTemplates?makeShardTemplates(8,(Number(Pn.get("seed"))||xs.seed)*7919):[]),n=makeBuildingMaterial(!0);Ji.makeScale(0,0,0),qe.meshes=t.map(s=>{s.setAttribute("aDims",qe.dims),s.setAttribute("aStyle",qe.style),s.setAttribute("aOff",qe.off),s.setAttribute("aHalf",qe.half);const r=new Us(s,n,i);r.instanceMatrix.setUsage(Ii);for(let a=0;a<i;a++)r.setMatrixAt(a,Ji);return r.instanceColor=qe.color,r.frustumCulled=!1,r.castShadow=r.receiveShadow=!0,r.count=0,Nt.add(r),r}),qe.mesh=qe.meshes[0];for(let s=0;s<i;s++)qe.pieces.push({k:s,on:!1,chunk:!1,sleep:!1,hold:!1,carry:!1,thrown:!1,dirty:!1,t:0,still:0,box:null,tpl:0,pos:new C,vel:new C,ang:new C,quat:new Wt,e:new C,off:new C,src:null})}function ps(i,e,t,n,s,r,a,o,l=!1,c=null,h=!1){let f=null;for(let d=0;d<64&&!f;d++){const p=qe.pieces[qe.ptr];qe.ptr=(qe.ptr+1)%qe.cap,p.on&&(p.chunk||p.hold)||(f=p)}if(!f)return null;f.box&&(f.box.dead=!0,f.box=null),qe.used=Math.max(qe.used,f.k+1);for(const d of qe.meshes)d.count=qe.used;const u=h&&qe.meshes.length>1?1+Math.floor(Fe()*(qe.meshes.length-1)):0;return f.tpl!==u&&(Ji.makeScale(0,0,0),qe.meshes[f.tpl].setMatrixAt(f.k,Ji),qe.meshes[f.tpl].instanceMatrix.needsUpdate=!0,f.tpl=u),Object.assign(f,{on:!0,chunk:l,sleep:!1,hold:!1,carry:!1,thrown:!1,dirty:!0,t:0,still:0,src:s}),f.pos.copy(i),f.vel.copy(r),f.ang.copy(a),o?f.quat.copy(o):f.quat.identity(),f.e.set(e/2,t/2,n/2),c?f.off.copy(c):f.off.set(i.x-s.x,i.y-s.y,i.z-s.z),qe.dims.setXYZ(f.k,e,t,n),qe.style.setXYZW(f.k,s.floorH,s.bay,s.glass,s.hseed),qe.off.setXYZ(f.k,f.off.x,f.off.y,f.off.z),qe.half.setXYZ(f.k,s.w/2,s.d/2,s.h0||s.h),qe.color.setXYZ(f.k,s.col.r,s.col.g,s.col.b),qe.dims.needsUpdate=qe.style.needsUpdate=qe.off.needsUpdate=qe.half.needsUpdate=qe.color.needsUpdate=!0,f}function jg(i){i.on=!1,i.hold=!1,i.carry=!1,i.thrown=!1,i.box&&(i.box.dead=!0,i.box=null),Ji.makeScale(0,0,0),qe.meshes[i.tpl].setMatrixAt(i.k,Ji),qe.meshes[i.tpl].instanceMatrix.needsUpdate=!0}function Ga(i){const{x:e,y:t,z:n,w:s}=i.quat,r=i.e,a=Math.abs(1-2*(t*t+n*n))*r.x+Math.abs(2*(e*t-s*n))*r.y+Math.abs(2*(e*n+s*t))*r.z,o=Math.abs(2*(e*t+s*n))*r.x+Math.abs(1-2*(e*e+n*n))*r.y+Math.abs(2*(t*n-s*e))*r.z,l=Math.abs(2*(e*n-s*t))*r.x+Math.abs(2*(t*n+s*e))*r.y+Math.abs(1-2*(e*e+t*t))*r.z;return[a,o,l]}function Qg(i,e){const t=Jt.N,n=Jt.half;return Be(Math.floor((i+n)/si),0,t-1)*t+Be(Math.floor((e+n)/si),0,t-1)}function Dm(i,e){const t={minX:i.pos.x-i.e.x,maxX:i.pos.x+i.e.x,minY:i.pos.y-i.e.y,maxY:i.pos.y+i.e.y,minZ:i.pos.z-i.e.z,maxZ:i.pos.z+i.e.z,seg:null,hold:e,dead:!1},n=Qg(i.pos.x,i.pos.z);return Jt.cells[n].push(t),i.box=t,i.hold=!0,t}const Gt=new C,Vn=new C,xr=new C,dr=new C,La=new C,Um=new C,hr=new C,aa=new C,ut=i=>(Fe()*2-1)*i;function uf(i,e,t,n,s){const r=i.bld,a=[];e<t-.1&&a.push([i,e,t]);for(const o of r.segs)o!==i&&!o.hidden&&o.y>=i.y+t-.01&&a.push([o,0,o.h]);dr.set(0,1,0).cross(n),dr.lengthSq()<1e-4&&dr.set(1,0,0),dr.normalize();for(const[o,l,c]of a){const h=c-l,f=Math.max(1,Math.round(h/(o.floorH*D.floors_per_slab))),u=Be(Math.ceil(f/D.chunk_groups),1,4),d=h/u;for(let p=0;p<u;p++)Gt.set(o.x,o.y+l+d*(p+.5),o.z),Vn.set(n.x,0,n.z).multiplyScalar(2+p*1.5*s),ps(Gt,o.w,d,o.d,o,Vn,La.copy(dr).multiplyScalar(D.topple*(1+.4*p)*(.6+.4*s)),null,!0);o!==i&&(o.hidden=!0,o.box.dead=!0,Bo(o))}for(const o of r.props)o.hidden||(o.hidden=!0,Bo(o),Gt.set(o.x,o.y+o.h/2,o.z),ps(Gt,o.w,o.h,o.d,o,Vn.copy(n).multiplyScalar(4).setY(2),La.set(ut(2),ut(2),ut(2)),null))}function ex(i){if(i.hidden)return;const e=5+Math.floor(Fe()*5);for(let t=0;t<e;t++){const n=i.w*(.12+.25*Fe()),s=i.d*(.12+.25*Fe()),r=.8+Fe()*3.5;Gt.set(i.x+ut(i.w/2-n/2),i.y+i.h+r/2-.3,i.z+ut(i.d/2-s/2));const a=ps(Gt,n,r,s,i,aa,aa,$g.setFromAxisAngle(dr.set(ut(1),0,ut(1)).normalize(),ut(.25)),!1,null,!0);a&&(a.sleep=!0)}}function el(i,e,t,n){if(i.hidden)return;const s=i.floorH*D.floors_per_slab,r=Be(e.y-i.y,0,i.h),a=Math.floor(r/s);let o=Math.max(0,a-1)*s,l=Math.min(i.h,(a+2)*s);i.h-l<s*.9&&(l=i.h),o<s*.9&&(o=0),t.lengthSq()>1?xr.copy(t).normalize():xr.set(0,0,-1);const c=D.slab_split,h=i.w/c,f=i.d/c,u=Math.max(1,Math.round((l-o)/s)),d=(l-o)/u,p=Be(t.length()/D.smash_speed,.4,2.5);for(let m=0;m<u;m++)for(let g=0;g<c;g++)for(let M=0;M<c;M++)Gt.set(i.x-i.w/2+h*(g+.5),i.y+o+d*(m+.5),i.z-i.d/2+f*(M+.5)),Vn.subVectors(Gt,e).normalize().multiplyScalar(D.blast_spread*(.4+Fe())),Vn.addScaledVector(xr,D.blast_speed*p*(.45+.7*Fe())),Vn.y+=3+Fe()*7,ps(Gt,h*.94,d*.94,f*.94,i,Vn,La.set(ut(3),ut(3),ut(3)),null,!1,null,Fe()<D.shard_share);uf(i,l,i.h,xr,p),o>0?(i.h=o,i.box.maxY=i.y+o):(i.hidden=!0,i.box.dead=!0),Bo(i),ex(i),yn(e,70*D.dust_amount,14,7,0),yn(e,40,22,.8,1);const _=Ir(e);hi(52,1,1*_),$t(2.4,1300,110,.8*_,"lowpass"),$t(.6,4200,7e3,.3*_,"highpass"),de.smashed++,n&&de.mode==="save"&&!de.saved&&!de.eliminated&&(de.collateral++,de.collateral>=de.damageLimit&&(de.eliminated=!0,Ut.push({t:"eliminated",collateral:de.collateral}))),Ut.push({t:"smash",kind:"blast",hero:!!n,height:Math.round(e.y)})}function kh(i,e,t){if(i.hidden)return;const n=Math.hypot(t.x,t.z);if(n<1||Math.abs(t.y)>n*2.5){el(i,e,t,!0);return}const s=t.x/n,r=t.z/n;xr.copy(t).normalize();const a=i.floorH,o=Be(e.y-i.y,0,i.h),l=Math.floor(o/a);let c=Math.max(0,l-1)*a,h=Math.min(i.h,(l+2)*a);i.h-h<a*1.5&&(h=i.h),c<a*1.5&&(c=0);const f=Be(t.length()/D.smash_speed,.6,2.5),u=Math.max(2,Math.round(i.w/D.hole_cell)),d=Math.max(2,Math.round(i.d/D.hole_cell)),p=i.w/u,_=i.d/d,m=D.hole_radius+Math.max(p,_)*.35,g={t:D.collapse_delay,seg:i,pieces:[],top:null,hb:c,ht:h,dir:xr.clone(),power:f,trickle:0,groaned:!1,at:e.clone()},M=h-c,T=Math.max(1,Math.round(M/a)),v=M/T;let w=0;for(let A=0;A<u;A++)for(let I=0;I<d;I++){const P=i.x-i.w/2+p*(A+.5),U=i.z-i.d/2+_*(I+.5),L=P-e.x,F=U-e.z,H=Math.abs(L*r-F*s);if(H<m){w++;const W=H<m*.55?2:1,$=p/W,G=_/W;for(let Z=0;Z<T;Z++)for(let ne=0;ne<W;ne++)for(let Te=0;Te<W;Te++){Gt.set(P-p/2+$*(ne+.5),i.y+c+v*(Z+.5),U-_/2+G*(Te+.5));const Ce=Math.sign(L*r-F*s)||1;Vn.set(-r*Ce,0,s*Ce).multiplyScalar(D.blast_spread*Fe()),Vn.addScaledVector(xr,D.blast_speed*f*(.5+.7*Fe())),Vn.y+=2+Fe()*6;const je=v*(W>1&&Fe()<.5?.5:.92);ps(Gt,$*(.6+.3*Fe()),je,G*(.6+.3*Fe()),i,Vn,La.set(ut(5),ut(5),ut(5)),null,!1,null,Fe()<D.shard_share)}}else{Gt.set(P,i.y+c+M/2,U);const W=ps(Gt,p,M,_,i,aa,aa,null,!0);W&&(Dm(W,g),g.pieces.push(W))}}if(h<i.h){Gt.set(i.x,i.y+h+(i.h-h)/2,i.z);const A=ps(Gt,i.w,i.h-h,i.d,i,aa,aa,null,!0);A&&(Dm(A,g),g.top=A)}g.top0=i.h,c>0?(i.h=c,i.box.maxY=i.y+c):(i.hidden=!0,i.box.dead=!0),Bo(i),w/(u*d)>.5&&(g.t=Math.min(g.t,.3)),Pa.push(g);const b=s>0?(i.x+i.w/2-e.x)/s:s<0?(i.x-i.w/2-e.x)/s:1e9,E=r>0?(i.z+i.d/2-e.z)/r:r<0?(i.z-i.d/2-e.z)/r:1e9,x=Gt.set(e.x+s*Math.min(b,E),e.y,e.z+r*Math.min(b,E));yn(e,30*D.dust_amount,10,5,0),yn(e,30,18,.8,1),yn(x,70*D.dust_amount,26,7,0),yn(x,60,30,.8,1);const y=Ir(e);hi(48,.9,1*y),$t(.25,5e3,2500,.5*y,"highpass"),$t(1.4,1800,160,.7*y,"lowpass"),de.smashed++,de.mode==="save"&&!de.saved&&!de.eliminated&&(de.collateral++,de.collateral>=de.damageLimit&&(de.eliminated=!0,Ut.push({t:"eliminated",collateral:de.collateral}))),Ut.push({t:"smash",kind:"hole",hero:!0,height:Math.round(e.y),floors:T})}function Cr(i){const e=Pa.indexOf(i);if(e<0)return;Pa.splice(e,1);for(const s of i.pieces)s.on&&s.hold&&(s.hold=!1,s.box&&(s.box.dead=!0,s.box=null),s.vel.set(ut(1.5),-1,ut(1.5)).addScaledVector(i.dir,2),s.ang.set(ut(.6),ut(.2),ut(.6)));if(i.top&&i.top.on&&i.top.hold){const s=i.top;jg(s),uf(i.seg,i.ht,i.top0,i.dir,i.power)}else uf(i.seg,i.top0,i.top0,i.dir,i.power);ex(i.seg);const t=Qg(i.at.x,i.at.z);Jt.cells[t]=Jt.cells[t].filter(s=>!s.dead);const n=Ir(i.at);hi(38,1.6,.9*n),$t(3,700,80,.7*n,"lowpass"),we.trauma=Math.min(1,we.trauma+.4*n),Ut.push({t:"collapse"})}function dE(i){for(const e of Pa.slice()){if(e.t-=i,e.trickle-=i,!e.groaned){e.groaned=!0;const t=Ir(e.at);hi(30,1.2,.5*t),$t(1,300,120,.25*t,"lowpass")}if(e.trickle<=0&&e.pieces.length){e.trickle=.12;const t=e.pieces[Math.floor(Fe()*e.pieces.length)];t.on&&yn(Gt.set(t.pos.x,t.pos.y-t.e.y,t.pos.z),3,2,2.5,0)}e.t<=0&&Cr(e)}}function tx(i){const e=i.src,t=e.floorH*D.floors_per_slab,n=i.e.x*2,s=i.e.y*2,r=i.e.z*2,a=Math.max(1,Math.round(s/t)),o=s/a,l=a*D.slab_split*D.slab_split>400?1:D.slab_split,c=n/l,h=r/l;wr.hit(i.pos,Math.max(i.e.x,i.e.z)*1.1+2,i.vel),jg(i);const f=i.pos.clone(),u=i.quat.clone(),d=i.vel.clone(),p=i.off.clone();for(let m=0;m<a;m++)for(let g=0;g<l;g++)for(let M=0;M<l;M++){hr.set(-n/2+c*(g+.5),-s/2+o*(m+.5),-r/2+h*(M+.5));const T=Fe()<D.shard_chance?2:1;for(let v=0;v<T;v++){const w=T>1?(v-.5)*o/2:0,b=o/T;Gt.set(hr.x,hr.y+w,hr.z).applyQuaternion(u),Vn.copy(d).multiplyScalar(.35).addScaledVector(Gt,.25+.2*Fe()),Vn.y=Math.abs(Vn.y)*.3+Fe()*5,Gt.add(f),ps(Gt,c*.95,b*.95,h*.95,e,Vn,La.set(ut(1.5),ut(1.5),ut(1.5)),u,!1,dr.set(p.x+hr.x,p.y+hr.y+w,p.z+hr.z),T>1||Fe()<D.shard_share*.6)}}const _=Ir(f)*Be(s/40,.4,1);Gt.set(f.x,Math.max(1,f.y-s/2),f.z),yn(Gt,(30+Math.min(90,s))*D.dust_amount,10,8+Math.min(10,n/3),0),de.t-Fm>.08&&(Fm=de.t,hi(70,.6,.8*_),$t(1.4,900,90,.6*_,"lowpass")),we.trauma=Math.min(1,we.trauma+.3*_)}let Fm=-1;function pE(i){let e=0;for(const t of qe.pieces){if(!t.on||t.sleep||t.hold||t.carry||t.thrown)continue;e++,t.t+=i,t.dirty=!0,t.vel.y-=D.gravity*i,t.pos.addScaledVector(t.vel,i);const n=t.ang,s=t.quat;if(n.lengthSq()>1e-8){const c=n.x*i*.5,h=n.y*i*.5,f=n.z*i*.5,u=s.x,d=s.y,p=s.z,_=s.w;s.set(u+c*_+h*p-f*d,d+h*_+f*u-c*p,p+f*_+c*d-h*u,_-c*u-h*d-f*p).normalize()}const[r,a,o]=Ga(t);let l=!1;if(t.chunk){const c=yd(t.pos,r*.9,a,o*.9);if(c||t.pos.y-a<0){c&&c.hold&&c.hold.seg.bld!==t.src.bld?Cr(c.hold):c&&c.seg&&D.chain_smash&&c.seg.bld!==t.src.bld&&t.vel.length()>D.chain_speed&&(Um.set(Be(t.pos.x,c.minX,c.maxX),Be(t.pos.y,c.minY,c.maxY),Be(t.pos.z,c.minZ,c.maxZ)),el(c.seg,Um,t.vel,!1)),tx(t);continue}}else{if(t.pos.y-a<0&&(t.pos.y=a,t.vel.y<-14&&Fe()<.3&&yn(t.pos,3,4,3,0),t.vel.y<-6&&wr.hit(t.pos,Math.max(t.e.x,t.e.z)+.8,t.vel),t.vel.y<0&&(t.vel.y=-t.vel.y*D.restitution),l=!0),t.pos.y-a<450&&(Jg(t.pos,t.vel,Be(Math.min(t.e.x,t.e.y,t.e.z),.3,4)),rc>.5&&(l=!0)),l){const c=Math.exp(-D.ground_friction*i);t.vel.x*=c,t.vel.z*=c,t.ang.multiplyScalar(Math.exp(-4*i)),t.vel.lengthSq()<.6&&t.ang.lengthSq()<.6?(t.still+=i,t.still>.5&&(t.sleep=!0)):t.still=0}t.t>D.debris_life&&(t.sleep=!0)}}qe.live=e}function mE(){for(const i of qe.pieces){if(!i.dirty||!i.on)continue;Ji.compose(i.pos,i.quat,hf.set(i.e.x*2,i.e.y*2,i.e.z*2));const e=qe.meshes[i.tpl];e.setMatrixAt(i.k,Ji),e.instanceMatrix.needsUpdate=!0,i.dirty=!1}}function Ir(i){return Be(1-q.pos.distanceTo(i)/700,.1,1)}const st={cap:4e3,ptr:0};function gE(){const i=st.cap;Object.assign(st,{pos:new Float32Array(i*3),vel:new Float32Array(i*3),life:new Float32Array(i),max:new Float32Array(i).fill(1),size:new Float32Array(i),alpha:new Float32Array(i),tint:new Float32Array(i)});const e=new ot;e.setAttribute("position",new vt(st.pos,3).setUsage(Ii)),e.setAttribute("aSize",new vt(st.size,1).setUsage(Ii)),e.setAttribute("aAlpha",new vt(st.alpha,1).setUsage(Ii)),e.setAttribute("aTint",new vt(st.tint,1).setUsage(Ii)),st.mat=new Ln({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:400},uFogNear:{value:320},uFogFar:{value:1500},uFog:{value:_d}},vertexShader:`attribute float aSize, aAlpha, aTint; uniform float uScale; varying float vA, vT, vD;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        vD = -mv.z; vA = aAlpha; vT = aTint;
        gl_PointSize = aAlpha < 0.003 ? 0.0 : min(aSize * uScale / max(vD, 0.5), 320.0); // dead points cost nothing
        if (aAlpha < 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`uniform float uFogNear, uFogFar; uniform vec3 uFog; varying float vA, vT, vD;
      void main(){ vec2 c = gl_PointCoord - 0.5; float r = length(c); if (r > 0.5 || vA < 0.003) discard;
        float a = mix(smoothstep(0.5, 0.1, r), step(r, 0.3), vT) * vA;
        vec3 col = mix(vec3(0.70, 0.66, 0.60), vec3(0.85, 0.96, 1.0), vT);
        float fog = smoothstep(uFogNear, uFogFar, vD);
        gl_FragColor = vec4(mix(col, uFog, fog), a * (1.0 - 0.6 * fog)); }`}),st.points=new Yo(e,st.mat),st.points.frustumCulled=!1,st.geo=e,Nt.add(st.points)}function yn(i,e,t,n,s){for(let r=0;r<e;r++){const a=st.ptr;st.ptr=(st.ptr+1)%st.cap,st.pos[a*3]=i.x+ut(n*.6),st.pos[a*3+1]=i.y+ut(n*.4),st.pos[a*3+2]=i.z+ut(n*.6),Gt.set(ut(1),ut(1)*.6+(s?.3:.2),ut(1)).normalize().multiplyScalar(t*(.3+.7*Fe())),st.vel[a*3]=Gt.x,st.vel[a*3+1]=Gt.y,st.vel[a*3+2]=Gt.z,st.max[a]=st.life[a]=s?1+Fe():2+Fe()*2.5,st.size[a]=s?.25+Fe()*.35:n*(.5+.6*Fe()),st.tint[a]=s}}function xE(i){const e=Math.exp(-1.6*i);for(let t=0;t<st.cap;t++){if(st.life[t]<=0){st.alpha[t]=0;continue}st.life[t]-=i;const n=st.tint[t]>.5;st.vel[t*3]*=e,st.vel[t*3+2]*=e,st.vel[t*3+1]=n?st.vel[t*3+1]-14*i:st.vel[t*3+1]*e+.8*i,st.pos[t*3]+=st.vel[t*3]*i,st.pos[t*3+1]+=st.vel[t*3+1]*i,st.pos[t*3+2]+=st.vel[t*3+2]*i,st.pos[t*3+1]<.2&&(st.pos[t*3+1]=.2,st.vel[t*3+1]=0);const s=st.life[t]/st.max[t];n||(st.size[t]+=st.size[t]*.35*i),st.alpha[t]=n?s:Math.min(1,(1-s)*6)*s*.6}}function _E(){st.mat.uniforms.uScale.value=gd.height/(2*Math.tan(Dt.fov*bn/2));for(const i of["position","aSize","aAlpha","aTint"])st.geo.attributes[i].needsUpdate=!0}const q={root:new Cn,model:null,mixer:null,actions:{},clip:"",pos:new C,prev:new C,vel:new C,quat:new Wt,prevQuat:new Wt,lastYaw:0,roll:0};Nt.add(q.root);let ff=null;async function vE(){try{const i=await fetch("./assets/hero_v2.glb");if(!i.ok)throw new Error("hero_v2.glb "+i.status);const e=await i.arrayBuffer();ff=e,new Kc().parse(e,"",t=>{const n=t.scene;n.position.y=-.95,n.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.frustumCulled=!1,s.material&&(s.material.envMapIntensity=1.15))}),q.root.add(n),q.model=n,!Ys&&D.ghost_count>0&&(To=makeGhosts(e.slice(0),D.ghost_count,null,{offsetY:-.95,maxOpacity:1,color:3791103}),Nt.add(To.group)),Qc.forEach(s=>{new Kc().parse(e.slice(0),"",r=>{const a=r.scene;for(a.position.y=-.95,a.traverse(c=>{c.isMesh&&c.material&&(c.material=c.material.clone(),c.material.emissive=new Ae(5584896),c.material.emissiveIntensity=.45,c.material.transparent=!0,c.material.opacity=.78)});s.children.length;)s.remove(s.children[0]);s.add(a);const o=new Yc(a),l={};for(const c of r.animations)l[c.name]=o.clipAction(c);s.userData.mixer=o,s.userData.actions=l,s.userData.clip=""})}),q.mixer=new Yc(n);for(const s of t.animations)q.actions[s.name]=q.mixer.clipAction(s);bd("Hover",0),Ut.push({t:"hero_loaded",clips:Object.keys(q.actions)})},t=>{console.warn("hero model failed, using the stand-in",t),Om()})}catch(i){console.warn("hero fetch failed",i),Om()}}function Om(){const i=new bt(new Ms(.35,1.1,6,12),new li({color:"#2a2e37"}));i.castShadow=!0,q.root.add(i),q.model=i}function bd(i,e=.25){if(!q.mixer||q.clip===i)return;const t=q.actions[i]||q.actions.Hover;if(!t)return;const n=q.actions[q.clip];t.reset().setEffectiveWeight(1).play(),n&&n!==t&&n.crossFadeTo(t,e,!1),q.clip=i}const we={yaw:0,pitch:-.08,pos:new C,prev:new C,lag:new C,dist:7,fov:70,trauma:0},Lt=new C,Hh=new C,Li=new C(0,1,0);function Na(){const i=Math.cos(we.pitch);Lt.set(-Math.sin(we.yaw)*i,Math.sin(we.pitch),-Math.cos(we.yaw)*i),Hh.set(Math.cos(we.yaw),0,-Math.sin(we.yaw))}let vn,de;const yE=new C(0,45,40);function Sd(){fr=Number(Pn.get("seed"))||xs.seed;const i=document.getElementById("mp-mode"),e=document.getElementById("mp-dmglimit"),t=Pn.get("mode")||(i?i.value:"save"),n=Math.max(1,Number(Pn.get("dmg")||(e?e.value:15))||15);de={t:0,score:0,gained:"",speed:0,alt:0,top:0,distance:0,bumps:0,boosting:!1,smashed:0,hitstop:0,speedPickups:0,hp:100,maxHp:100,deaths:0,pickups:0,mode:t,damageLimit:n,collateral:0,saved:!1,eliminated:!1,inGas:!1},typeof zo<"u"&&(zo.visible=t==="save"),typeof ko<"u"&&(ko.visible=t==="save"),tl()}function tl(i=!1){if(i){const e=Fe()*Math.PI*2,t=60+Fe()*180;q.pos.set(Math.cos(e)*t,55,Math.sin(e)*t)}else q.pos.copy(yE);q.prev.copy(q.pos),q.vel.set(0,0,0),q.quat.identity(),q.prevQuat.identity(),q.roll=0,de.hp=de.maxHp,we.yaw=0,we.pitch=-.08,we.trauma=0,we.dist=D.cam_distance,we.fov=D.fov_base,we.lag.copy(q.pos),Na(),we.pos.copy(q.pos).addScaledVector(Lt,-we.dist).addScaledVector(Li,D.cam_height),we.prev.copy(we.pos),Zc=$c=0,qE()}function nx(){Sd(),vn="play",Ut.push({t:"start"})}const gi=new C,ME=new C,ss=new C,ro=new Wt,Bm=new Wt,bE=new oi,SE=new C(1,0,0);let df=!1,_r=null;const xe={impact:0,flash:0,shockT:-1,shockP:new C,shockK:0,kick:0,boomT:-1,boostE:0,ramE:0,rise:1,lastFlash:-9,blur:0,ca:0,vig:0,lines:0,ghost:0,roll:0,ramDir:new C,kickDir:new C},Jc={speed:{label:"SPEED BOOST",color:5240063,css:"#4ff4ff",dur:()=>D.speed_duration},strength:{label:"STRENGTH",color:16747578,css:"#ff8c3a",dur:()=>D.strength_duration},laser:{label:"LASER EYES (G)",color:16722541,css:"#ff2a6d",dur:()=>D.laser_duration},invis:{label:"INVISIBILITY",color:11832063,css:"#b48aff",dur:()=>D.invis_duration},clones:{label:"CLONES",color:16767306,css:"#ffd94a",dur:()=>D.clones_duration},bomb:{label:"BOMB ARMED (B)",color:16726831,css:"#ff3b2f",dur:()=>D.bomb_duration},shield:{label:"SHIELD",color:3847423,css:"#3ab4ff",dur:()=>D.shield_duration},hp:{label:"HP +40",color:4122763,css:"#3ee88b",dur:()=>0}},pf=["speed","strength","laser","invis","clones","bomb","shield","hp"],Mt={timers:{speed:0,strength:0,laser:0,invis:0,clones:0,bomb:0,shield:0},count:0,laserCool:0},zm={get t(){return Mt.timers.speed},set t(i){Mt.timers.speed=i}},Vh=[],wE=new Ba(1,0),TE=new jo(1.35,.08,6,24),km=Object.fromEntries(pf.map(i=>[i,{core:new nn({color:Jc[i].color,transparent:!0,opacity:.88,blending:Gn,depthWrite:!1}),ring:new nn({color:Jc[i].color,transparent:!0,opacity:.55,blending:Gn,depthWrite:!1})}])),ix=new Ln({transparent:!0,depthWrite:!1,blending:Gn,side:Yi,uniforms:{uT:{value:0},uCol:{value:new Ae(3847423)}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec3 vN; varying vec3 vV; uniform float uT; uniform vec3 uCol;
    void main(){ float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.2);
      float pulse = 0.75 + 0.25 * sin(uT * 5.0 + vN.y * 8.0);
      gl_FragColor = vec4(uCol * (0.4 + 1.4 * f), (0.12 + 0.65 * f) * pulse); }`}),pa=new bt(new Xs(1.75,24,18),ix);pa.visible=!1;Nt.add(pa);const jc=[0,1].map(()=>{const i=new Cn,e=new $i(.13,.13,1,8);e.rotateX(Math.PI/2),e.translate(0,0,-.5);const t=new $i(.045,.045,1,6);return t.rotateX(Math.PI/2),t.translate(0,0,-.5),i.add(new bt(e,new nn({color:16722541,transparent:!0,opacity:.78,blending:Gn,depthWrite:!1}))),i.add(new bt(t,new nn({color:16777215,transparent:!0,opacity:.96,blending:Gn,depthWrite:!1}))),i.visible=!1,Nt.add(i),i}),sx=(function(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,60,120,0.85)"),t.addColorStop(1,"rgba(255,40,100,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const n=new Yf(i);return n.colorSpace=an,n})(),uo=[0,1].map(()=>{const i=new Fa(new Tr({map:sx,blending:Gn,depthWrite:!1,transparent:!0}));return i.scale.set(.55,.55,1),i.visible=!1,Nt.add(i),i}),cs=new Fa(new Tr({map:sx,blending:Gn,depthWrite:!1,transparent:!0}));cs.scale.set(4.5,4.5,1);cs.visible=!1;Nt.add(cs);const wd=new C(256,.25,-320),zo=new Cn;zo.position.copy(wd);const EE=new bt(new $i(5.5,6.2,.4,24),new nn({color:4122763,transparent:!0,opacity:.65,blending:Gn})),rx=new bt(new $i(1.4,2.2,260,16,1,!0),new nn({color:4122763,transparent:!0,opacity:.22,blending:Gn,side:$n,depthWrite:!1}));rx.position.y=130;const ax=new Cn,ox=new bt(new Ms(.28,.85,6,10),new li({color:16765286,roughness:.5}));ox.position.y=.85;const lx=new bt(new Xs(.22,10,10),new li({color:16041116,roughness:.6}));lx.position.y=1.6;const nl=new bt(new Ms(.08,.45,4,6),new li({color:16765286}));nl.position.set(-.38,1.35,0);nl.rotation.z=2.5;const Gh=nl.clone();Gh.position.x=.38;Gh.rotation.z=-2.5;ax.add(ox,lx,nl,Gh);zo.add(EE,rx,ax);Nt.add(zo);const Td=130,ko=new bt(new Ws(3600,3600),new nn({color:9168955,transparent:!0,opacity:.16,side:$n,depthWrite:!1}));ko.rotation.x=Math.PI/2;ko.position.y=Td+2;Nt.add(ko);const ta={heroSlot:1,swapT:0},Qc=[0,1].map(()=>{const i=new Cn,e=new bt(new Ms(.35,1.1,6,10),new li({color:16767306,emissive:5583616,transparent:!0,opacity:.72}));return i.add(e),i.visible=!1,Nt.add(i),i});function AE(){const i=Math.max(16,D.speed_count*3);for(let e=0;e<i;e++){const t=pf[e%pf.length],n=new Cn,s=new bt(wE,km[t].core);s.scale.setScalar(D.speed_size);const r=new bt(TE,km[t].ring);if(r.scale.setScalar(D.speed_size),r.rotation.x=Math.PI/2,n.add(s,r),e<8)n.position.set((oE(e+17)-.5)*D.speed_spread,D.speed_alt,-D.speed_first-e*(D.speed_gap*.55));else{const a=(e-8)/(i-8)*Math.PI*2,o=120+e%3*95;n.position.set(Math.cos(a)*o,36+e%3*18,Math.sin(a)*o)}Nt.add(n),Vh.push({g:n,core:s,ring:r,k:e,type:t,cooldown:0,base:n.position.y})}}function RE(){for(const i of Object.keys(Mt.timers))Mt.timers[i]=0;Mt.count=0,Mt.laserCool=0,pa.visible=!1,jc.forEach(i=>i.visible=!1),Qc.forEach(i=>i.visible=!1),mf(1);for(const i of Vh)i.cooldown=0,i.g.visible=!0}function mf(i){q.model&&q.model.traverse(e=>{if(!e.isMesh||!e.material)return;const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t)n.transparent=i<1,n.opacity=i})}function cx(i,e=q.pos,t=-1){Mt.count++,de.pickups=Mt.count,i==="speed"&&de.speedPickups++,i==="hp"?(de.hp=Math.min(de.maxHp,de.hp+D.hp_heal),Ut.push({t:"hp_pickup",hp:de.hp,k:t})):(Mt.timers[i]=Jc[i].dur(),Ut.push({t:`${i}_pickup`,type:i,k:t,duration:Mt.timers[i]})),Wh(520,1200,.18,.22*on(),"triangle"),$t(.22,1200,4200,.16*on(),"highpass"),ci.fire(e,Lt,D.speed_ring,null)}function hx(i=q.pos){if(Mt.timers.bomb<=0)return;Mt.timers.bomb=0,Ut.push({t:"bomb_blast",x:i.x,y:i.y,z:i.z});const e=D.shock_radius;xs.shock_radius.value=e*1.65,_x(i,Lt),xs.shock_radius.value=e,we.trauma=1,we.fov+=12,xe.impact=D.impact_frame*1.5,xe.flash=.85,ci.fire(i,Lt,42,null),hi(48,.65,1.1),$t(.55,600,60,.85,"lowpass"),sl(i,45,45,Lt)}function CE(i){if(!(Mt.timers.laser>0&&(xn("KeyG")||xn("KeyV")))){jc.forEach(l=>l.visible=!1),uo.forEach(l=>l.visible=!1),cs.visible=!1;return}q.root.updateMatrixWorld(!0);const t=Ye.bones?.head||(q.model?q.model.getObjectByName("head"):null),n=D.laser_range,s=gi.copy(q.pos).addScaledVector(Lt,n),r=Md(q.pos,s),a=r*n,o=new C(q.pos.x+Lt.x*a,q.pos.y+.55+Lt.y*a,q.pos.z+Lt.z*a);for(let l=0;l<2;l++){const c=l===0?-1:1,h=new C;t?(h.set(c*.065,.14,.11),t.localToWorld(h)):h.copy(q.pos).addScaledVector(Li,.68).addScaledVector(Lt,.18).addScaledVector(Hh,c*.07);const f=jc[l];f.visible=!0,f.position.copy(h),f.lookAt(o),f.scale.set(1,1,Math.max(1,h.distanceTo(o))),uo[l].visible=!0,uo[l].position.copy(h);const u=.45+.15*Math.sin(de.t*42+l);uo[l].scale.set(u,u,1)}if(we.trauma=Math.max(we.trauma,.08),Mt.laserCool-=i,r<1){cs.visible=!0,cs.position.copy(o);const l=3.5+1.5*Math.sin(de.t*50);cs.scale.set(l,l,1)}else cs.visible=!1;if(r<1&&Mt.laserCool<=0){Mt.laserCool=.14;const l=q.pos.clone().addScaledVector(Lt,a);let c=null;Va(l.x-2,l.x+2,l.z-2,l.z+2,h=>{!c&&l.x>=h.minX-1&&l.x<=h.maxX+1&&l.y>=h.minY-1&&l.y<=h.maxY+1&&l.z>=h.minZ-1&&l.z<=h.maxZ+1&&(c=h)}),c&&(c.hold?Cr(c.hold):kh(c.seg,l,Lt.clone().multiplyScalar(D.smash_speed*1.4)),wr.hit(l,10,Lt.clone().multiplyScalar(40)),yn(l,10,6,2,0),Ut.push({t:"laser_hit"}),Wh(880,320,.09,.14*on(),"sawtooth")),sl(l,12,18,Lt)}}function ux(){return Mt.timers.speed>0?D.speed_mult:1}function Ed(){return Mt.timers.strength>0?D.strength_mult:1}function IE(i){for(const e of Object.keys(Mt.timers))Mt.timers[e]>0&&(Mt.timers[e]=Math.max(0,Mt.timers[e]-i),Mt.timers[e]===0&&(Ut.push({t:`${e}_end`}),e==="invis"&&mf(1),e==="shield"&&(pa.visible=!1),e==="clones"&&Qc.forEach(t=>t.visible=!1),e==="laser"&&(jc.forEach(t=>t.visible=!1),uo.forEach(t=>t.visible=!1),cs.visible=!1)));if(Mt.timers.invis>0&&mf(.28),Mt.timers.shield>0&&(pa.visible=!0,pa.position.copy(q.pos),ix.uniforms.uT.value=de.t),Mt.timers.clones>0){ta.swapT-=i,ta.swapT<=0&&(ta.swapT=2.2,ta.heroSlot=Math.floor(Fe()*3));const e=[0,1,2].filter(t=>t!==ta.heroSlot);for(let t=0;t<2;t++){const n=Qc[t];n.visible=!0;const r=(e[t]-ta.heroSlot)*4.5,a=Math.sin(de.t*(2.3+t*.9)+t*2.1)*2.4,o=Math.cos(de.t*(1.8+t*.7)+t*1.3)*1.4,l=Math.sin(de.t*(1.5+t*.8))*2-.8;n.position.copy(q.pos).addScaledVector(Hh,r+a).addScaledVector(Li,o).addScaledVector(Lt,l),n.quaternion.copy(q.quat);const c=n.userData.mixer,h=n.userData.actions;if(c&&h){const f=Math.sin(de.t*3+t*2)>.85&&h.Punch?"Punch":q.clip;if(n.userData.clip!==f){const u=h[f]||h.Hover;if(u){const d=h[n.userData.clip];u.reset().setEffectiveWeight(1).play(),d&&d!==u&&d.crossFadeTo(u,.2,!1),n.userData.clip=f}}c.update(i)}}}Mt.timers.bomb>0&&Kn("KeyB")&&hx(q.pos),CE(i),de.mode==="save"&&!de.saved&&!de.eliminated?(nl.rotation.z=2.2+Math.sin(de.t*6)*.45,Gh.rotation.z=-2.2-Math.sin(de.t*6)*.45,de.inGas=de.alt>Td,de.inGas&&Mt.timers.shield<=0&&(de.hp=Math.max(0,de.hp-20*i),de.hp===0&&(de.deaths++,Ut.push({t:"death",cause:"toxic_gas"}),tl(!0))),q.pos.distanceTo(wd)<11&&(de.saved=!0,Ut.push({t:"civilian_saved",collateral:de.collateral}),Wh(523,1046,.35,.3*on(),"triangle"))):de.inGas=!1;for(const e of Vh){if(e.cooldown>0){e.cooldown=Math.max(0,e.cooldown-i),e.cooldown===0&&(e.g.visible=!0);continue}e.g.position.y=e.base+Math.sin(de.t*2+e.k)*D.speed_bob,e.g.rotation.y+=i*D.speed_spin,e.ring.rotation.z+=i*D.speed_spin*1.5,q.pos.distanceTo(e.g.position)<D.speed_radius+D.hero_radius&&(e.cooldown=D.speed_respawn,e.g.visible=!1,cx(e.type,e.g.position,e.k))}}function PE(i,e,t){if(Mt.timers.bomb>0)return hx(t),!0;const n=q.vel.length(),s=D.smash_speed/Ed();return n<s||e<D.smash_angle*n?!1:_r?_r.box===i||_r.hold===i.hold&&!!i.hold:(_r=i.hold?{box:i,hold:i.hold,p:t.clone()}:{box:i,seg:i.seg,p:t.clone(),v:q.vel.clone()},!0)}function LE(i){q.vel.multiplyScalar(1-D.smash_slow),de.hitstop=D.hitstop,df=!0,we.trauma=Math.min(1,we.trauma+D.shake_smash),we.fov+=D.fov_punch,xe.kick=D.cam_kick,q.vel.lengthSq()>1&&xe.kickDir.copy(q.vel).normalize(),de.t-xe.lastFlash>=D.flash_gap&&(xe.impact=D.impact_frame,xe.flash=D.impact_flash,xe.lastFlash=de.t),xe.shockT=0,xe.shockP.copy(i),xe.shockK=1,xe.ramE=1,xe.roll=(Fe()<.5?-1:1)*D.ram_roll*bn,q.vel.lengthSq()>1&&(xe.ramDir.copy(q.vel).normalize(),ci.fire(i,xe.ramDir,D.ram_ring_size,null)),qe.slow=D.slowmo_time}function NE(i){const e=D.invert_y?-1:1;we.yaw-=Zc*D.mouse_sens*bn,we.pitch-=$c*D.mouse_sens*bn*e,Zc=$c=0;const t=D.turn_speed_keys*bn*i;xn("ArrowLeft")&&(we.yaw+=t),xn("ArrowRight")&&(we.yaw-=t),xn("ArrowUp")&&(we.pitch+=t*.7),xn("ArrowDown")&&(we.pitch-=t*.7),we.pitch=Be(we.pitch,-85*bn,85*bn),Na();const n=xn("KeyW"),s=xn("KeyS"),r=xn("ShiftLeft")||xn("ShiftRight");r&&!de.boosting&&(q.vel.addScaledVector(Lt,D.boost_kick),$t(.7,400,2400,.5),Ut.push({t:"boost"}),xe.boostE=1,xe.rise=0,xe.boomT=0,ci.fire(fx.copy(q.pos).addScaledVector(Lt,2),Lt,D.ring_size,dx.copy(q.vel).multiplyScalar(.85))),de.boosting=r;const a=(r?D.boost_speed:D.cruise_speed)*mA()*ux(),o=D.strafe_factor;ss.set(0,0,0),(n||r)&&ss.add(Lt),s&&ss.addScaledVector(Lt,-D.reverse_factor),ss.addScaledVector(Hh,((xn("KeyD")?1:0)-(xn("KeyA")?1:0))*o),ss.addScaledVector(Li,((xn("Space")?1:0)-(xn("KeyC")?1:0))*o);const l=ss.lengthSq()>0;ss.lengthSq()>1&&ss.normalize(),q.vel.addScaledVector(ss,a*D.drag*i);const c=l?D.drag:D.hover_drag;q.vel.multiplyScalar(Math.exp(-c*i)),q.prev.copy(q.pos),q.prevQuat.copy(q.quat);const h=D.hero_radius,f=q.vel.length()*i,u=Math.max(1,Math.ceil(f/(h*.8)));let d=0;for(let A=0;A<u;A++)q.pos.addScaledVector(q.vel,i/u),d=Math.max(d,Jg(q.pos,q.vel,h,PE)),q.pos.y<h&&(q.pos.y=h,q.vel.y<0&&(d=Math.max(d,-q.vel.y),q.vel.y=0)),q.pos.y>D.max_altitude&&(q.pos.y=D.max_altitude,q.vel.y=Math.min(0,q.vel.y));if(q.pos.y<14&&wr.hit(q.pos,D.hero_radius+1.2,q.vel),_r){const A=_r;_r=null,A.hold?Cr(A.hold):kh(A.seg,A.p,A.v),LE(A.p)}const p=Jt.half+900;if(q.pos.x=Be(q.pos.x,-p,p),q.pos.z=Be(q.pos.z,-p,p),df)df=!1;else if(d>D.bump_speed){if(q.vel.multiplyScalar(1-D.bump_slow),we.trauma=Math.min(1,we.trauma+D.shake_bump),hi(90,.45,.9),$t(.35,900,120,.6,"lowpass"),de.bumps++,Ut.push({t:"bump",speed:Math.round(d)}),Mt.timers.shield<=0){const A=Math.min(35,Math.max(4,Math.round((d-D.bump_speed)*.45)));de.hp=Math.max(0,de.hp-A),de.hp===0&&(de.deaths++,Ut.push({t:"death"}),tl(!0))}}else d>12&&(we.trauma=Math.min(1,we.trauma+.15),$t(.18,1800,600,.18));const _=q.vel.length();de.speed=_,de.alt=q.pos.y-h,de.top=Math.max(de.top,_),de.distance+=q.pos.distanceTo(q.prev);const m=Be((_-6)/20,0,1),M=Math.hypot(q.vel.x,q.vel.z)>3?Math.atan2(q.vel.x,q.vel.z):we.yaw+Math.PI,T=_>1?Math.asin(Be(q.vel.y/_,-1,1)):0;let v=M-q.lastYaw;v=Math.atan2(Math.sin(v),Math.cos(v)),q.lastYaw=M,q.roll=Sn(q.roll,Be(-v/i*D.bank_amount*.35,-1.1,1.1)*m,Zn(6));const w=m*(84*bn-T);ro.setFromEuler(bE.set(0,M,0,"YXZ")),ro.multiply(Bm.setFromAxisAngle(SE,w)),ro.multiply(Bm.setFromAxisAngle(Li,q.roll)),xA(ro),q.quat.slerp(ro,Zn(D.body_turn)),bd(gA()||(_<8?"Hover":r&&_>D.cruise_speed*1.05?"Boost":"Fly")),q.mixer&&q.mixer.update(i);const b=Be((_-D.cruise_speed*.5)/(D.boost_speed-D.cruise_speed*.5),0,1);we.dist=Sn(we.dist,Sn(D.cam_distance,D.cam_distance_fast,b),Zn(3)),we.lag.lerp(q.pos,Zn(D.cam_follow*3)),gi.subVectors(q.pos,we.lag),gi.length()>3&&we.lag.copy(q.pos).addScaledVector(gi.normalize(),-3),we.prev.copy(we.pos);const E=gi.copy(we.lag).addScaledVector(Li,.6),x=ME.copy(E).addScaledVector(Lt,-(we.dist+D.boost_pullback*xe.boostE*xe.rise+Ye.camPad)).addScaledVector(Li,D.cam_height+Ye.camLift),y=Md(E,x);y<1&&x.lerpVectors(E,x,Math.max(.05,y-.04)),x.y=Math.max(x.y,.6),we.pos.lerp(x,Zn(D.cam_follow*2.5)),we.fov=Sn(we.fov,Sn(D.fov_base,D.fov_fast,Be(_/D.boost_speed,0,1.1)),Zn(4)),r&&_>D.cruise_speed&&(we.trauma=Math.max(we.trauma,D.shake_boost)),we.trauma=Math.max(0,we.trauma-1.5*i),sc(_)}let Hm=0;const Ad={figures:{update(i){de.t+=i,q.mixer&&(bd("Hover",0),q.mixer.update(i))},draw(){q.root.position.set(0,1.9,60),q.root.quaternion.set(0,0,0,1),Dt.position.set(2.4,2.4,64.6),Dt.lookAt(0,1.6,60),Dt.fov=40,Dt.updateProjectionMatrix(),Bu(),It("The hero (model v1, original design)",ht/2,Tt-60,26,"#fff")}},title:{update(i){Hm+=i,wr.update(i),sc(20),(Kn("Enter")||Kn("Space"))&&nx()},draw(){const i=Hm*.05;Dt.position.set(Math.sin(i)*420,160,Math.cos(i)*420),Dt.lookAt(0,60,0),Dt.fov=60,Dt.updateProjectionMatrix(),q.root.position.set(0,-50,0),Bu(),Yn(ht/2-320,60,640,580,.55),It(rE,ht/2,118,64,"#ffffff","center",800),It("slice 6: speed-boost pickups on the brawl city",ht/2,166,22,"#9ff4ff"),aE.forEach((e,t)=>It(e,ht/2,218+t*38,21,"#e6ecf2","center",500)),It("Click to fly (Enter also works)",ht/2,560,26,"#ffb39d","center",700),It("Esc frees the mouse and pauses",ht/2,598,18,"#c7d0d9","center",500)}},play:{update(i){if(Kn("KeyP")){vn="pause",Ia()&&document.exitPointerLock();return}if(Kn("KeyR")&&(de.eliminated||de.saved?Sd():tl()),de.hitstop>0){de.hitstop-=i,xf+=i;return}de.t+=i,xf+=i,!de.eliminated&&!de.saved?($E(i),NE(i),IE(i),fA(i)):sc(0);const e=qe.slow>0?Sn(D.slowmo_scale,1,1-qe.slow/D.slowmo_time):1;qe.slow=Math.max(0,qe.slow-i),pE(i*e),dA(i*e),xE(i*e),dE(i*e),wr.update(i*e),DE(i)},draw(){FE(Cd),_A(),Bu(),BE(),vA()}},pause:{update(){sc(0),vs(),(Kn("KeyP")||Kn("Escape")||Kn("Enter"))&&(vn="play")},draw(){Ad.play.draw(),Yn(ht/2-260,Tt/2-70,520,140,.6),It("Paused",ht/2,Tt/2-22,48,"#fff","center",800),It("Click, P or Enter to fly on",ht/2,Tt/2+34,22,"#ccd6e0","center",500)}}};function DE(i){xe.impact>0?xe.impact=Math.max(0,xe.impact-i):xe.flash=Math.max(0,xe.flash-i/.08*D.impact_flash),xe.kick*=Math.exp(-9*i),xe.roll*=Math.exp(-9*i),xe.shockT>=0&&(xe.shockT+=i,xe.shockT>.35&&(xe.shockT=-1)),xe.rise=Math.min(1,xe.rise+i/.08),xe.boostE*=Math.exp(-D.fx_settle*i),xe.ramE*=Math.exp(-5*i),xe.boomT>=0&&(xe.boomT+=i,xe.boomT>=D.ring_gap&&(xe.boomT=-1,ci.fire(fx.copy(q.pos).addScaledVector(Lt,3),Lt,D.ring_size2,dx.copy(q.vel).multiplyScalar(.9))));const e=Be((de.speed-40)/140,0,1),t=de.boosting&&de.speed>D.cruise_speed*1.05,n=xe.boostE*xe.rise,s=e*(t?D.blur_boost:D.blur_cruise)+.3*n+.3*xe.ramE,r=e*(t?D.ca_boost:D.ca_cruise)+.3*n+D.ram_ca*xe.ramE,a=e*(t?D.vignette_boost:.15)+.2*xe.ramE;xe.blur=Sn(xe.blur,s,Zn(8)),xe.ca=Sn(xe.ca,r,Zn(10)),xe.vig=Sn(xe.vig,a,Zn(5)),xe.lines=Math.max(t?D.lines_hold*e:0,n*D.lines_boost,xe.ramE>.4?D.lines_ram:0),xe.ghost=Math.max(t?D.ghost_hold:0,Math.max(n,xe.ramE))*D.ghost_opacity,ci.update(i),UE.update(i,we.pos,q.vel,e)}const fx=new C,dx=new C,ao=new C,ci=makeSonicRing(Nt,{pool:12,life:.35}),UE=makeAirStreaks(Nt,Ys?60:D.streak_count,{radius:35,trailSec:.035,seed:xs.seed});let To=null;const jl=Array.from({length:9},()=>({position:new C,quaternion:new Wt}));function gf(i,e){return ao.copy(i).project(Dt),ao.z>1||ao.z<-1?null:(e.x=ao.x*.5+.5,e.y=ao.y*.5+.5,e)}const as={x:.5,y:.5},Ls={x:.5,y:.5};function FE(i){q.root.position.lerpVectors(q.prev,q.pos,i),q.root.quaternion.slerpQuaternions(q.prevQuat,q.quat,i),Dt.position.lerpVectors(we.prev,we.pos,i),xe.kick>.01&&Dt.position.addScaledVector(xe.kickDir,-xe.kick);const e=we.trauma*we.trauma*D.shake_amount*bn,t=xf*25,n=e*(Math.sin(t*1.1)+Math.sin(t*2.3+1.3))*.5,s=e*(Math.sin(t*1.7+.5)+Math.sin(t*3.1))*.5;if(Dt.rotation.set(we.pitch+s,we.yaw+n,xe.roll,"YXZ"),Dt.fov=we.fov+D.boost_fov_kick*xe.boostE*xe.rise+Ye.fovAdd,Dt.updateProjectionMatrix(),window.VIEW){const r=window.VIEW;Dt.position.set(...r.p),Dt.lookAt(...r.t),Dt.fov=r.fov||60,Dt.updateProjectionMatrix()}}let xf=0;function Bu(){mE(),_E(),vd.position.copy(Dt.position);const i=q.root.position;_s.target.position.set(i.x,0,i.z),_s.position.set(i.x+da.x*400,da.y*400,i.z+da.z*400),Ls.x=.5,Ls.y=.5,de.speed>5&&gf(gi.copy(i).addScaledVector(q.vel,100/Math.max(de.speed,1)),as)&&(Ls.x=Be(as.x,.25,.75),Ls.y=Be(as.y,.25,.75)),OE(),ii&&D.post_fx>0?(ii.blur=xe.blur,ii.ca=xe.ca,ii.vignette=xe.vig,ii.impact=xe.impact>0?1:0,ii.flash=xe.impact>0?0:xe.flash,ii.center(Ls.x,Ls.y),xe.shockT>=0&&gf(xe.shockP,as)?ii.shock(as.x,as.y,xe.shockT/.35,xe.shockK):ii.shock(0,0,-1),ii.render(Nt,Dt)):Ks.render(Nt,Dt),drawAnimeSpeedLines(Ze,ht,Tt,de.t,xe.lines,Ls.x*ht,(1-Ls.y)*Tt,12,xe.impact>0?"#000000":"#ffffff"),!ii&&xe.flash>.01&&(Ze.fillStyle=`rgba(255,255,255,${xe.flash})`,Ze.fillRect(0,0,ht,Tt))}let Vm=0;function OE(){if(!To||!To.ready)return;const i=Ha.now(),e=Math.min(.05,Math.max(0,i-Vm));Vm=i;const t=q.vel.length();t>1?gi.copy(q.vel).divideScalar(t):gi.set(0,0,0);for(let n=1;n<jl.length;n++)jl[n].position.copy(q.root.position).addScaledVector(gi,-D.ghost_gap*n),jl[n].quaternion.copy(q.root.quaternion);To.update(e,q.clip,jl,t>20?xe.ghost:0)}function BE(){const i=de.speed;Ze.strokeStyle="rgba(255,255,255,0.8)",Ze.lineWidth=2,Ze.beginPath(),Ze.arc(ht/2,Tt/2,6,0,Math.PI*2),Ze.stroke(),Yn(22,Tt-144,300,122);const e=Be(de.hp/de.maxHp,0,1);It(`HP ${Math.round(de.hp)}/${de.maxHp}`,40,Tt-122,14,e<.3?"#ff6a48":"#7ef5b3","left",700),Ze.fillStyle="rgba(255,255,255,0.15)",Ze.fillRect(130,Tt-128,170,8),Ze.fillStyle=e<.3?"#ff3b2f":"#3ee88b",Ze.fillRect(130,Tt-128,170*e,8),It(`${Math.round(i*3.6)} km/h`,40,Tt-88,32,de.boosting?"#ffb39d":"#ffffff","left",800),It(`altitude ${Math.round(de.alt)} m   ${de.boosting?"BOOST":i<8?"hover":"flying"}`,40,Tt-48,19,"#c9d4de","left",500);const t=260,n=Be(i/D.boost_speed,0,1);Ze.fillStyle="rgba(255,255,255,0.15)",Ze.fillRect(40,Tt-32,t,5),Ze.fillStyle=de.boosting?"#ff6a48":"#19b3a3",Ze.fillRect(40,Tt-32,t*n,5);const s=40+t*Be(D.smash_speed/D.boost_speed,0,1);Ze.fillStyle=i>=D.smash_speed?"#ffffff":"#ffb39d",Ze.fillRect(s-1.5,Tt-37,3,15),Yn(22,20,340,162,.35),It("Mouse steer · W fly · Shift boost + smash",36,42,15,"#e6ecf2","left",500),It("S back · A/D strafe · Space/C up/down",36,64,15,"#e6ecf2","left",500),It("LMB / F punch · hold to charge (3 levels)",36,86,15,"#e6ecf2","left",500),It("RMB / E grab · hold again to throw · Q drop",36,108,15,"#e6ecf2","left",500),It("G / V laser eyes · B detonate bomb",36,130,15,"#ffb3c7","left",500),It("Fly through glowing cores: 8 power-ups",36,152,15,"#8affff","left",500),Ia()||(Yn(ht/2-280,Tt-62,560,40,.6),It("Click to steer with the mouse (arrow keys also steer)",ht/2,Tt-42,20,"#ffe0a3","center",600)),Yn(ht-222,20,200,70,.45),It(`smashed ${de.smashed}`,ht-40,44,24,"#ffffff","right",800),It(`${qe.live} pieces falling`,ht-40,72,15,"#c9d4de","right",500),_i&&It("muted (M)",ht-30,110,18,"#c9d4de","right",500);let r=20;for(const a of Object.keys(Mt.timers)){const o=Mt.timers[a];if(o<=0)continue;const l=Jc[a];Yn(ht/2-130,r,260,46,.58),It(l.label,ht/2-110,r+18,15,l.css,"left",800),It(`${o.toFixed(1)}s`,ht/2+110,r+18,13,"#c9d4de","right",600);const c=Be(o/l.dur(),0,1);Ze.fillStyle="rgba(255,255,255,0.16)",Ze.fillRect(ht/2-110,r+32,220,5),Ze.fillStyle=l.css,Ze.fillRect(ht/2-110,r+32,220*c,5),r+=52}if(Pt.room&&(Yn(ht-222,98,200,34,.45),It(`P2P ${Pt.room} · ${Pt.peers.size+1} online`,ht-40,115,13,"#9ff4ff","right",600)),de.mode==="save"){const a=Math.round(q.pos.distanceTo(wd)),o=de.collateral/de.damageLimit;Yn(ht-262,Pt.room?140:98,240,62,.52),It(`RESCUE CIVILIAN · ${a} m`,ht-40,(Pt.room?140:98)+20,14,"#7ef5b3","right",800),It(`Damage ${de.collateral} / ${de.damageLimit}  (gas >${Td}m)`,ht-40,(Pt.room?140:98)+44,13,o>.75?"#ff6a48":"#e6ecf2","right",600),de.inGas&&(Yn(ht/2-200,Tt-115,400,42,.72),It("TOXIC GAS! -20 HP/s · FLY LOWER!",ht/2,Tt-94,19,"#a6ff4d","center",800)),de.saved?(Yn(ht/2-250,Tt/2-60,500,120,.75),It("CIVILIAN SAVED!",ht/2,Tt/2-16,40,"#3ee88b","center",800),It(`Collateral damage: ${de.collateral} / ${de.damageLimit} · Press R to replay`,ht/2,Tt/2+28,17,"#e6ecf2","center",600)):de.eliminated&&(Yn(ht/2-270,Tt/2-60,540,120,.78),It("ELIMINATED!",ht/2,Tt/2-16,40,"#ff3b2f","center",800),It(`Reached damage limit (${de.collateral}/${de.damageLimit}) · Press R to retry`,ht/2,Tt/2+28,17,"#ffe0a3","center",600))}}const zE=["Punch","ChargePunch","Lift","Throw","Hit","Death"],lt={state:"idle",t:0,level:0,cool:0,shown:!1,dash:null},Ai=new C;let wt=null;const Ye={target:null,anim:{name:"",t:0},camPad:0,camLift:0,fovAdd:0,glowK:0,glowHue:190,glowLv:0,hum:null,clipsSet:!1,decalTick:0,punches:0,throws:0,bones:null,bonesOf:null},na=new C,fn=new C,pi=new C,zu=new C,Ei=new C,oo=new C,On=new C,ma=new Wt,kE=new oi,ku=new C,Yt=new C,_f=new C,Hu=new C,Vu=new C,Gm=new C,Wm=new C,Gu=new Ae,Da=new it,HE=new C,VE=()=>xn("Mouse0")||xn("KeyF"),GE=()=>Kn("Mouse0")||Kn("KeyF"),Xm=()=>xn("Mouse2")||xn("KeyE"),qm=()=>Kn("Mouse2")||Kn("KeyE"),WE=i=>i>=D.charge_t3?3:i>=D.charge_t2?2:i>=D.charge_t1?1:0,px=i=>[D.punch_power0,D.punch_power1,D.punch_power2,D.punch_power3][i],mx=i=>i>=3?D.charge_hue3:i===2?D.charge_hue2:D.charge_hue1,tn={glow:[],swirl:null,pos:null,a:null,N:20},_n={mesh:null,list:[],ptr:0,N:40},oa=22,Ho=[];function vf(i,e){const t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);const n=new Yf(t);return n.colorSpace=an,n}function XE(){const i=vf(64,(l,c)=>{const h=l.createRadialGradient(c/2,c/2,0,c/2,c/2,c/2);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.25,"rgba(255,255,255,0.55)"),h.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=h,l.fillRect(0,0,c,c)});for(let l=0;l<2;l++){const c=new Fa(new Tr({map:i,blending:Gn,depthWrite:!1,depthTest:!1,transparent:!0,fog:!1}));c.visible=!1,c.renderOrder=8,Nt.add(c),tn.glow.push(c)}const e=tn.N*2;tn.pos=new Float32Array(e*3),tn.a=new Float32Array(e);const t=new ot;t.setAttribute("position",new vt(tn.pos,3).setUsage(Ii)),t.setAttribute("aA",new vt(tn.a,1).setUsage(Ii));const n=new Ln({transparent:!0,depthWrite:!1,depthTest:!1,blending:Gn,uniforms:{uScale:{value:400},uSize:{value:.12},uColor:{value:new Ae(1,1,1)}},vertexShader:`attribute float aA; uniform float uScale, uSize; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; vA = aA;
        gl_PointSize = aA < 0.003 ? 0.0 : min(uSize * uScale / max(-mv.z, 0.3), 64.0); }`,fragmentShader:`uniform vec3 uColor; varying float vA;
      void main(){ float r = length(gl_PointCoord - 0.5); if (r > 0.5 || vA < 0.003) discard;
        gl_FragColor = vec4(uColor, smoothstep(0.5, 0.05, r) * vA);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});tn.swirl=new Yo(t,n),tn.swirl.frustumCulled=!1,tn.swirl.visible=!1,tn.swirl.renderOrder=9,Nt.add(tn.swirl);let s=977;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=vf(128,(l,c)=>{const h=c/2,f=l.createRadialGradient(h,h,0,h,h,h*.55);f.addColorStop(0,"rgba(40,36,32,0.95)"),f.addColorStop(.6,"rgba(70,64,58,0.8)"),f.addColorStop(1,"rgba(90,84,78,0)"),l.fillStyle=f,l.beginPath();for(let u=0;u<=14;u++){const d=u/14*Math.PI*2,p=h*(.32+.2*r());l.lineTo(h+Math.cos(d)*p,h+Math.sin(d)*p)}l.fill(),l.strokeStyle="rgba(25,22,20,0.9)",l.lineCap="round";for(let u=0;u<9;u++){let d=r()*Math.PI*2,p=h+Math.cos(d)*h*.25,_=h+Math.sin(d)*h*.25;l.lineWidth=2.5,l.beginPath(),l.moveTo(p,_);for(let m=0;m<4;m++)d+=(r()-.5)*.9,p+=Math.cos(d)*h*.17,_+=Math.sin(d)*h*.17,l.lineTo(p,_),l.lineWidth=2.5-m*.5;l.stroke()}});_n.mesh=new Us(new Ws(1,1),new nn({map:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),_n.N),Da.makeScale(0,0,0);for(let l=0;l<_n.N;l++)_n.mesh.setMatrixAt(l,Da),_n.list.push({on:!1,seg:null,y:0});_n.mesh.frustumCulled=!1,_n.mesh.renderOrder=1,Nt.add(_n.mesh);const o=new nn({vertexColors:!0,transparent:!0,blending:Gn,depthWrite:!1,side:$n,fog:!1});for(let l=0;l<4;l++){const c=new ot,h=[];for(let u=0;u<oa-1;u++){const d=2*u;h.push(d,d+1,d+2,d+1,d+3,d+2)}c.setIndex(h),c.setAttribute("position",new vt(new Float32Array(oa*6),3).setUsage(Ii)),c.setAttribute("color",new vt(new Float32Array(oa*6),3).setUsage(Ii));const f=new bt(c,o);f.frustumCulled=!1,f.visible=!1,f.renderOrder=7,Nt.add(f),Ho.push({m:f,g:c,pts:Array.from({length:oa},()=>new C),n:0,p:null,w:1,fade:0})}}function qE(){wt&&Mf(),vs(),RE(),Object.assign(lt,{state:"idle",t:0,level:0,cool:0,shown:!1,dash:null}),Ye.anim.t=0,Ye.target=null,Ye.glowK=0,Ye.fovAdd=0,Ye.camPad=0,Ye.camLift=0}function Wh(i,e,t,n,s="sine"){if(!Et||_i)return;const r=Et.ac,a=r.currentTime,o=r.createOscillator(),l=r.createGain();o.type=s,o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(e,a+t),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(n,a+.01),l.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l).connect(Et.out),o.start(a),o.stop(a+t+.05)}function Rd(){if(!Et||_i||Ye.hum)return;const i=Et.ac,e=i.currentTime,t=i.createOscillator(),n=i.createOscillator(),s=i.createOscillator(),r=i.createGain(),a=i.createBiquadFilter(),o=i.createGain();t.type="sawtooth",n.type="sine",s.type="sine",t.frequency.value=D.hum_pitch,n.frequency.value=D.hum_pitch/2,s.frequency.value=7,r.gain.value=4,a.type="lowpass",a.frequency.value=500,a.Q.value=4,o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(D.hum_volume*.5,e+.12),s.connect(r).connect(t.frequency),t.connect(a),n.connect(a),a.connect(o).connect(Et.out),t.start(e),n.start(e),s.start(e),Ye.hum={o1:t,o2:n,lfo:s,lp:a,g:o,lg:r}}function YE(i,e){const t=Ye.hum;if(!t)return;const n=Et.ac.currentTime,s=D.hum_pitch*Math.pow(2,i*1.6);t.o1.frequency.setTargetAtTime(s,n,.04),t.o2.frequency.setTargetAtTime(s/2,n,.04),t.lp.frequency.setTargetAtTime(400+900*e+1800*i,n,.05),t.lfo.frequency.setTargetAtTime(6+5*e,n,.05),t.lg.gain.setTargetAtTime(3+6*e,n,.05),t.g.gain.setTargetAtTime(D.hum_volume*(.45+.55*i),n,.05)}function vs(){const i=Ye.hum;if(!i)return;Ye.hum=null;const e=Et.ac.currentTime;i.g.gain.cancelScheduledValues(e),i.g.gain.setTargetAtTime(1e-4,e,.03);for(const t of[i.o1,i.o2,i.lfo])t.stop(e+.25)}const on=()=>D.punch_volume;function gx(i){$t(.16+.08*i,500,2600+900*i,(.3+.15*i)*on(),"bandpass")}function KE(i){$t(.12,7e3,3200,(.35+.12*i)*on(),"highpass"),hi(70-8*i,.3+.1*i,.6*on()),gx(i)}function ZE(i,e){const t=Ir(e)*on();hi(110-18*i,.22+.22*i,(.75+.1*i)*t),$t(.09,2600,900,.55*t,"bandpass"),$t(.05,6500,4e3,.3*t,"highpass"),i>0&&$t(.4+.5*i,1100,120,.35*i*t,"lowpass")}function $E(i){if(q.mixer&&!Ye.clipsSet){Ye.clipsSet=!0;for(const e of zE){const t=q.actions[e];t&&(t.setLoop(Of,1),t.clampWhenFinished=!0)}}lt.cool=Math.max(0,lt.cool-i),Ye.anim.t=Math.max(0,Ye.anim.t-i),Na(),aA(i),wt?lt.state==="charge"&&jE():JE(i),tA(i),Ye.target=wt?null:vx(),++Ye.decalTick%15===0&&sA()}function JE(i){if(lt.state==="idle"&&GE()&&lt.cool<=0&&!lt.dash&&Object.assign(lt,{state:"charge",t:0,level:0,shown:!1}),lt.state!=="charge")return;lt.t+=i,!lt.shown&&lt.t>=D.charge_show&&(lt.shown=!0,Sr("ChargeLoop",D.charge_anim_rate),Rd());const e=WE(lt.t);e>lt.level&&(lt.level=e,QE(e)),VE()||eA()}function jE(){lt.state="idle",lt.shown=!1,lt.level=0,vs()}function QE(i){const e=q.actions.ChargeLoop;e&&q.clip==="ChargeLoop"&&e.setEffectiveTimeScale(D.charge_anim_rate*(1+.6*i)),Wh(330*Math.pow(1.5,i-1),330*Math.pow(1.5,i-1)*1.02,.3,.22*on(),"triangle"),$t(.14,3e3,7e3,.12*on(),"highpass"),ci.fire(pi.copy(q.pos).addScaledVector(Lt,1.2),Lt,2+1.6*i,q.vel),we.trauma=Math.min(1,we.trauma+.06*i),Ut.push({t:"charge",level:i})}function eA(){vs();const i=lt.level;if(lt.state="idle",lt.shown=!1,Ye.punches++,Ut.push({t:"punch",level:i}),na.copy(Lt),i===0){const r=Sr("Punch",D.punch_anim_rate);Ye.anim.name="Punch",Ye.anim.t=Math.max(.2,r*.85),lt.cool=D.punch_cooldown,gx(0);const a=xx(q.pos,na,D.punch_reach,D.punch_radius);a?yf(a,0,na):sl(pi.copy(q.pos).addScaledVector(na,D.punch_reach*.6),7,Math.round(15*Ed()),na);return}const e=D["dash_speed"+i],t=D["dash_dist"+i];Ai.copy(na),lt.dash={t:t/Math.max(e,1),speed:e,level:i};const n=Sr("ChargePunch",D.release_anim_rate*(1+.25*(i-1)));Ye.anim.name="ChargePunch",Ye.anim.t=Math.max(t/e+.2,Math.min(n,.6)),lt.cool=D.punch_cooldown*2;const s=px(i);xe.boostE=Math.max(xe.boostE,.5+.5*s),xe.rise=0,xe.ramE=Math.max(xe.ramE,.6*s),ci.fire(pi.copy(q.pos).addScaledVector(Ai,2),Ai,6+6*i,fn.copy(Ai).multiplyScalar(e*.85)),KE(i)}function tA(i){const e=lt.dash;if(!e)return;q.vel.copy(Ai).multiplyScalar(e.speed);const t=xx(q.pos,Ai,D.punch_reach+e.speed*i,D.punch_radius*(1+.3*e.level));if(t){yf(t,e.level,Ai),Ym();return}e.t-=i,e.t<=0&&(e.level===3?yf({kind:"air",point:pi.copy(q.pos).addScaledVector(Ai,D.punch_reach)},3,Ai):(sl(pi.copy(q.pos).addScaledVector(Ai,D.punch_reach),8+4*e.level,Math.round((15+10*e.level)*Ed()),Ai),Ut.push({t:"punch_hit",level:e.level,kind:"miss"})),Ym())}function Ym(){lt.dash=null,q.vel.multiplyScalar(D.dash_keep)}function Km(i,e,t,n,s,r,a,o,l){let c=0,h=l;const f=[t,s,a],u=[n,r,o],d=[i.x,i.y,i.z],p=[e.x,e.y,e.z];for(let _=0;_<3;_++){if(Math.abs(p[_])<1e-9){if(d[_]<f[_]||d[_]>u[_])return-1;continue}let m=(f[_]-d[_])/p[_],g=(u[_]-d[_])/p[_];if(m>g){const M=m;m=g,g=M}if(m>c&&(c=m),h=Math.min(h,g),c>h)return-1}return c}function xx(i,e,t,n){let s=null,r=t;const a=e.x*t,o=e.z*t;Va(Math.min(i.x,i.x+a)-n,Math.max(i.x,i.x+a)+n,Math.min(i.z,i.z+o)-n,Math.max(i.z,i.z+o)+n,l=>{const c=Km(i,e,l.minX-n,l.maxX+n,l.minY-n,l.maxY+n,l.minZ-n,l.maxZ+n,r);c>=0&&c<r&&(r=c,s={kind:"box",box:l,t:c})});for(const l of qe.pieces){if(!l.on||!l.chunk||l.carry||l.hold)continue;const[c,h,f]=Ga(l),u=Km(i,e,l.pos.x-c-n,l.pos.x+c+n,l.pos.y-h-n,l.pos.y+h+n,l.pos.z-f-n,l.pos.z+f+n,r);u>=0&&u<r&&(r=u,s={kind:"chunk",p:l,t:u})}if(e.y<-.001){const l=(.2-i.y)/e.y;l>=0&&l<r&&(r=l,s={kind:"ground",t:l})}if(!s)return null;if(s.point=new C().copy(i).addScaledVector(e,s.t),s.kind==="box"){const l=s.box,c=s.point,h=Yt.copy(c);c.set(Be(c.x,l.minX,l.maxX),Be(c.y,l.minY,l.maxY),Be(c.z,l.minZ,l.maxZ)),h.sub(c),h.lengthSq()<1e-6&&h.copy(e).negate();const f=Math.abs(h.x),u=Math.abs(h.y),d=Math.abs(h.z);s.n=f>=u&&f>=d?new C(Math.sign(h.x),0,0):u>=d?new C(0,Math.sign(h.y),0):new C(0,0,Math.sign(h.z))}return s}function yf(i,e,t){const n=i.point;let s=i.kind;if(i.kind==="chunk"&&hA(i.p,t,e),e===3){const r=_x(n,t);s=i.kind==="chunk"?"chunk+shock":"shock",Ut.push({t:"shock",segs:r})}else if(i.kind==="box"){const r=i.box;r.hold?(Cr(r.hold),s="collapse"):r.seg&&!r.seg.hidden&&(e===0?(nA(r.seg,n,i.n,t),s="crater"):e===1?(kh(r.seg,n,fn.copy(t).multiplyScalar(D.smash_speed*1.3)),s="hole"):(el(r.seg,n,fn.copy(t).multiplyScalar(D.smash_speed*1.6),!0),s="blast"))}else i.kind==="ground"&&yn(n,20+30*e,10+6*e,3+e,0);rA(n,e,t),ZE(e,n),Ut.push({t:"punch_hit",level:e,kind:s})}function nA(i,e,t,n){const s=D.crater_size,r=Math.abs(t.y)>.5?Yt.set(1,0,0):Yt.set(-t.z,0,t.x),a=_f.crossVectors(t,r);for(let o=0;o<D.crater_pieces;o++){const l=Fe()*Math.PI*2,c=s*.5*Math.sqrt(Fe());pi.copy(e).addScaledVector(r,Math.cos(l)*c).addScaledVector(a,Math.sin(l)*c).addScaledVector(t,.25);const h=s*(.1+.22*Fe());fn.copy(t).multiplyScalar(D.crater_speed*(.4+Fe())).addScaledVector(n,D.crater_speed*.5*Fe()),fn.x+=ut(3),fn.z+=ut(3),fn.y+=2+Fe()*4,ps(pi,h,h*(.6+.6*Fe()),h*(.7+.5*Fe()),i,fn,La.set(ut(8),ut(8),ut(8)),null,!1,null,!0)}pi.copy(e).addScaledVector(t,1),yn(pi,16*D.dust_amount,7,2.5,0),yn(pi,14,12,.8,1),iA(i,e,t,s*(1.6+.4*Fe()))}function iA(i,e,t,n){const s=_n.ptr;_n.ptr=(_n.ptr+1)%_n.N,Object.assign(_n.list[s],{on:!0,seg:i,y:e.y}),ma.setFromUnitVectors(Yt.set(0,0,1),t),ma.multiply(new Wt().setFromAxisAngle(Yt.set(0,0,1),Fe()*Math.PI*2)),Da.compose(pi.copy(e).addScaledVector(t,.03),ma,HE.set(n,n,1)),_n.mesh.setMatrixAt(s,Da),_n.mesh.instanceMatrix.needsUpdate=!0}function sA(){Da.makeScale(0,0,0),_n.list.forEach((i,e)=>{i.on&&(i.seg.hidden||i.y>i.seg.y+i.seg.h+.2)&&(i.on=!1,_n.mesh.setMatrixAt(e,Da),_n.mesh.instanceMatrix.needsUpdate=!0)})}function _x(i,e){const t=D.shock_radius,n=[];Va(i.x-t,i.x+t,i.z-t,i.z+t,a=>{const o=Math.hypot(i.x-Be(i.x,a.minX,a.maxX),i.y-Be(i.y,a.minY,a.maxY),i.z-Be(i.z,a.minZ,a.maxZ));o<t&&n.push([o,a])}),n.sort((a,o)=>a[0]-o[0]);let s=0;const r=_i;for(const[,a]of n){if(s>=D.shock_max)break;if(a.dead)continue;if(a.hold){Pa.includes(a.hold)&&(Cr(a.hold),s++);continue}const o=a.seg;if(!o||o.hidden)continue;const l=new C(Be(i.x,a.minX,a.maxX),Be(i.y,a.minY,a.maxY),Be(i.z,a.minZ,a.maxZ));fn.subVectors(l,i),fn.y*=.3,fn.lengthSq()<1&&fn.copy(e),fn.normalize().multiplyScalar(D.smash_speed*1.5),_i=r||s>0,el(o,l,fn,!0),_i=r,s++}for(const a of qe.pieces){if(!a.on||a.hold||a.carry)continue;fn.subVectors(a.pos,i);const o=fn.length();if(o>t||o<.001)continue;const l=D.shock_push*(1-o/t);a.vel.addScaledVector(fn,l/o),a.vel.y+=l*.35,a.ang.x+=ut(2),a.ang.z+=ut(2),a.sleep=!1,a.still=0,a.t>D.debris_life-2&&(a.t=D.debris_life-2)}return yn(i,90*D.dust_amount,34,7,0),yn(i,50,40,1,1),hi(34,1.8,1*on()),$t(2.6,900,70,.8*on(),"lowpass"),s}function rA(i,e,t){sl(i,10+10*e,15+10*e,t);const n=px(e);we.trauma=Math.min(1,we.trauma+D.punch_shake*n),we.fov+=D.punch_fov*n,xe.kick=D.punch_kick*n,xe.kickDir.copy(t),xe.roll=(Fe()<.5?-1:1)*D.punch_roll*n*bn,e>=D.punch_flash_level&&de.t-xe.lastFlash>=D.flash_gap&&(e>=2&&(xe.impact=D.impact_frame*(e>=3?2:1)),xe.flash=D.impact_flash*n,xe.lastFlash=de.t),xe.shockT=0,xe.shockP.copy(i),xe.shockK=n,xe.ramE=Math.max(xe.ramE,n),ci.fire(i,t,D.punch_ring*(e===3?2.2:n),null),e===3&&ci.fire(i,Li,D.shock_radius*1.6,null),qe.slow=Math.max(qe.slow,D.slowmo_time*n)}function vx(){let i=null,e=1/0;for(const t of qe.pieces){if(!t.on||!t.chunk||t.carry||t.thrown)continue;const n=t.e;if(2*Math.max(n.x,n.y,n.z)>D.grab_max_size)continue;const s=Math.hypot(n.x,n.y,n.z);Yt.subVectors(t.pos,q.pos);const r=Yt.length()-s*.6;if(r>D.grab_range)continue;const a=Yt.dot(Lt);if(a<-s*.5)continue;const o=Math.sqrt(Math.max(0,Yt.lengthSq()-a*a))-s*.7;if(o>D.grab_aim)continue;const l=Math.max(0,r)+2*Math.max(0,o);l<e&&(e=l,i=t)}return i}function yx(i){if(!i.hold)return;const e=i.box&&i.box.hold;if(i.box&&(i.box.dead=!0,i.box=null),i.hold=!1,e){const t=e.pieces.indexOf(i);t>=0&&e.pieces.splice(t,1),e.top===i&&(e.top=null)}}function aA(i){if(!wt){if(qm()){const t=Ye.target||vx();t?oA(t):($t(.12,900,400,.12*on(),"bandpass"),Ut.push({t:"grab_miss"}))}return}const e=wt;if(Kn("KeyQ")){Mf();return}if(Xm()||(e.held=!1),e.charge<0&&e.phase==="carry"&&(qm()?Zm(!0):e.held&&Zm(!1)),e.charge>=0)if(Xm()){e.charge+=i;const t=q.actions.Throw;t&&q.clip==="Throw"&&(t.time=Be(e.charge/D.throw_charge,0,1)*D.throw_windup*t.getClip().duration)}else if(e.charge<D.throw_tap)if(e.fresh)Mf();else{e.charge=-1,vs(),Sr("Lift",1);const t=q.actions.Lift;t&&(t.time=t.getClip().duration)}else cA()}function oA(i){yx(i),i.carry=!0,i.sleep=!1,i.vel.set(0,0,0),i.ang.set(0,0,0),wt={p:i,phase:"lift",t:0,from:i.pos.clone(),q0:i.quat.clone(),held:!0,charge:-1,fresh:!1},Sr("Lift",1.4),we.trauma=Math.min(1,we.trauma+.25),hi(65,.35,.7*on()),$t(.5,700,200,.35*on(),"lowpass"),$t(.2,2400,900,.2*on(),"bandpass"),yn(i.pos,20*D.dust_amount,8,4,0),Ut.push({t:"grab",k:i.k,size:Math.round(2*Math.max(i.e.x,i.e.y,i.e.z))})}function Zm(i){wt.charge=0,wt.fresh=i,Sr("Throw",0);const e=q.actions.Throw;e&&(e.time=0),Rd()}function lA(i,e){return e.copy(q.pos).addScaledVector(Li,1+i.e.y+D.carry_gap)}function Mf(){const i=wt;if(!i)return;wt=null,vs();const e=i.p;e.on&&e.carry&&(e.carry=!1,e.vel.copy(q.vel),e.ang.set(ut(.3),ut(.1),ut(.3)),e.t=0),Ut.push({t:"drop"})}function cA(){const i=wt,e=i.p;wt=null,vs();const t=Be(i.charge/D.throw_charge,0,1),n=Sn(D.throw_min,D.throw_max,t);Na(),oo.copy(we.pos).addScaledVector(Lt,1500);const s=Md(we.pos,oo);oo.lerpVectors(we.pos,oo,s),On.subVectors(oo,e.pos),(On.length()<12||On.dot(Lt)<0)&&On.copy(Lt),On.normalize(),e.carry=!1,e.vel.copy(On).multiplyScalar(n).addScaledVector(q.vel,D.throw_inherit),e.ang.set(ut(.5),ut(.5),ut(.5)),Mx(e),q.vel.addScaledVector(On,-D.throw_recoil);const r=q.actions.Throw;r&&q.clip==="Throw"?(r.setEffectiveTimeScale(D.throw_anim_rate),Ye.anim.t=Math.max(.25,(r.getClip().duration-r.time)/D.throw_anim_rate)):(Sr("Throw",D.throw_anim_rate),Ye.anim.t=.4),Ye.anim.name="Throw";const a=Math.hypot(e.e.x,e.e.y,e.e.z);ci.fire(pi.copy(e.pos).addScaledVector(On,a*.6),On,a*2+10+20*t,fn.copy(e.vel).multiplyScalar(.5)),xe.kick=D.punch_kick*(.4+.6*t),xe.kickDir.copy(On).negate(),xe.boostE=Math.max(xe.boostE,.3+.5*t),xe.rise=0,xe.ramE=Math.max(xe.ramE,.3+.4*t),we.trauma=Math.min(1,we.trauma+.2+.3*t),$t(.5+.3*t,300,2200+2e3*t,(.5+.3*t)*on(),"bandpass"),$t(.12,6500,3e3,(.3+.3*t)*on(),"highpass"),hi(55,.4,.7*on()),Ye.throws++,Ut.push({t:"throw",speed:Math.round(n),charge:Math.round(t*100)/100})}function Mx(i){i.thrown=!0,i.sleep=!1,i.t=0,i.still=0,i.dirty=!0;let e=Ho.find(t=>!t.p&&t.fade<=0)||Ho.reduce((t,n)=>t.fade<n.fade?t:n);Object.assign(e,{p:i,n:0,fade:1,w:Be(Math.min(i.e.x,i.e.z)*1.2,.8,10)*D.trail_width})}function hA(i,e,t){yx(i);const n=D.bat_speed*(1+D.bat_level_gain*t);i.vel.copy(e).multiplyScalar(n),i.ang.set(ut(1.2),ut(1.2),ut(1.2)),Mx(i),ci.fire(i.pos,e,10+2*Math.hypot(i.e.x,i.e.y,i.e.z),fn.copy(i.vel).multiplyScalar(.5)),Ut.push({t:"bat",level:t,speed:Math.round(n)})}function uA(i){const e=wt;if(!e)return;const t=e.p;if(!t.on||!t.carry){wt=null,vs();return}if(lA(t,zu),ma.setFromAxisAngle(Li,we.yaw),e.phase==="lift"){e.t+=i;const s=Math.min(1,e.t/D.grab_time),r=1-Math.pow(1-s,3);t.pos.lerpVectors(e.from,zu,r),t.quat.slerpQuaternions(e.q0,ma,r),s>=1&&(e.phase="carry")}else t.pos.copy(zu),t.quat.slerp(ma,Zn(4));t.vel.copy(q.vel),t.dirty=!0;const n=q.vel.length();if(e.phase==="carry"&&n>D.carry_smash_speed){const[s,r,a]=Ga(t),o=yd(t.pos,s*.85,r*.85,a*.85);o&&(wt=null,vs(),t.carry=!1,t.thrown=!0,bf(t,o,n))}}function fA(i){uA(i);let e=0,t=0,n=Ye.glowHue;lt.state==="charge"&&lt.shown?(e=Be(lt.t/D.charge_t3,0,1),t=lt.level,n=mx(Math.max(1,t))):wt&&wt.charge>=0&&(e=Be(wt.charge/D.throw_charge,0,1),t=e>=1?3:e>=.5?2:1,n=25);const s=e>0;s&&!Ye.hum&&Rd(),s&&YE(e,t),Ye.glowK=Sn(Ye.glowK,s?.25+.75*e:0,Zn(s?14:10)),Ye.glowLv=t,Ye.glowHue=n,Ye.fovAdd=Sn(Ye.fovAdd,s?-D.charge_fov*e:0,Zn(8)),s&&t>=3&&(we.trauma=Math.max(we.trauma,.12));let r=0,a=0;if(wt){const o=wt.p.e;r=Math.max(0,Math.max(o.x,o.z)+3-D.cam_distance),a=-(D.cam_height+.3)*D.carry_cam_low}Ye.camPad=Sn(Ye.camPad,r,Zn(4)),Ye.camLift=Sn(Ye.camLift,a,Zn(4))}function dA(i){for(const e of qe.pieces){if(!e.on||!e.thrown)continue;e.t+=i,e.dirty=!0,e.t>D.throw_nograv&&(e.vel.y-=D.gravity*i);const t=e.ang,n=e.quat;if(t.lengthSq()>1e-8){const h=t.x*i*.5,f=t.y*i*.5,u=t.z*i*.5,d=n.x,p=n.y,_=n.z,m=n.w;n.set(d+h*m+f*_-u*p,p+f*m+u*d-h*_,_+u*m+h*p-f*d,m-h*d-f*p-u*_).normalize()}const[s,r,a]=Ga(e),o=e.vel.length(),l=Be(Math.ceil(o*i/Math.max(1,Math.min(s,r,a))),1,12),c=i/l;for(let h=0;h<l;h++){e.pos.addScaledVector(e.vel,c);const f=yd(e.pos,s*.9,r*.9,a*.9);if(f){bf(e,f,o);break}if(e.pos.y-r<0){bf(e,null,o);break}}e.on&&e.thrown&&(e.t>8||Math.abs(e.pos.x)>Jt.half+1500||Math.abs(e.pos.z)>Jt.half+1500)&&(e.thrown=!1)}for(const e of Ho)if(e.p)if(!e.p.on||!e.p.thrown)e.p=null;else{for(let t=oa-1;t>0;t--)e.pts[t].copy(e.pts[t-1]);e.pts[0].copy(e.p.pos),e.n=Math.min(e.n+1,oa)}else e.fade>0&&(e.fade=Math.max(0,e.fade-i/.3))}function bf(i,e,t){const[n,s,r]=Ga(i),a=2*Math.max(n,s,r),o=8*n*s*r;Ei.copy(i.pos),On.copy(i.vel),On.lengthSq()>1?On.normalize():On.set(0,-1,0);let l="ground";e?(Ei.set(Be(i.pos.x,e.minX,e.maxX),Be(i.pos.y,e.minY,e.maxY),Be(i.pos.z,e.minZ,e.maxZ)),e.hold?(Pa.includes(e.hold)&&Cr(e.hold),l="collapse"):e.seg&&!e.seg.hidden&&(t>=D.throw_blast_speed||a>=D.throw_blast_size?(el(e.seg,Ei,i.vel,!1),l="blast"):(kh(e.seg,Ei,i.vel),l="hole"))):Ei.y=.5,i.thrown=!1;const c=Be(t/D.throw_max*(.55+.45*Be(Math.cbrt(o)/20,0,1)),.15,1)*D.throw_fx;tx(i),yn(Ei,50*c*D.dust_amount,24,4+4*c,0),yn(Ei,40*c,30,1,1);const h=Ir(Ei);we.trauma=Math.min(1,we.trauma+D.shake_smash*Math.min(1,c)*Math.max(.35,h)),ci.fire(Ei,On,(D.punch_ring*.6+a)*(.6+.6*Math.min(1,c)),null),qe.slow=Math.max(qe.slow,D.slowmo_time*Math.min(1,c)),pA(Ei)&&(xe.shockT=0,xe.shockP.copy(Ei),xe.shockK=Math.min(1,c),we.fov+=D.punch_fov*.6*Math.min(1,c),xe.ramE=Math.max(xe.ramE,.35*Math.min(1,c)),c>.5&&de.t-xe.lastFlash>=D.flash_gap&&(xe.flash=D.impact_flash*.6*Math.min(1,c),xe.lastFlash=de.t)),hi(42,1.3,Math.min(1,c)*Math.max(.4,h)*on()),$t(.1,5e3,2500,.4*Math.max(.3,h)*on(),"highpass"),Ut.push({t:"thrown_hit",kind:l,speed:Math.round(t),power:Math.round(c*100)/100})}function pA(i){ku.subVectors(i,we.pos);const e=ku.length();return e<1?!0:ku.dot(Lt)/e>Math.cos(we.fov*.5*bn*1.4)}function mA(){return wt?D.carry_speed:lt.state==="charge"&&lt.shown?D.charge_move:1}function gA(){return Ye.anim.t>0?Ye.anim.name:lt.dash?"ChargePunch":wt?wt.charge>=0?"Throw":"Lift":lt.state==="charge"&&lt.shown?q.vel.length()>16?"Fly":"ChargeLoop":null}function Sr(i,e=1,t=.06){if(!q.mixer)return 0;const n=q.actions[i];if(!n)return 0;const s=q.actions[q.clip];return n.reset().setEffectiveWeight(1).setEffectiveTimeScale(e).play(),s&&s!==n&&s.crossFadeTo(n,t,!1),q.clip=i,n.getClip().duration/Math.max(e,.001)}function xA(i){if(!(lt.dash||Ye.anim.t>0||wt||lt.state==="charge"&&lt.shown))return!1;const t=Be((q.vel.length()-6)/55,0,1);let n=Sn(D.punch_lean,76,t)*bn-we.pitch*.65;return lt.dash&&(n=Math.max(n,58*bn)),wt&&(n=Sn(8,55,t)*bn),i.setFromEuler(kE.set(Be(n,-60*bn,86*bn),we.yaw+Math.PI,0,"YXZ")),!0}function $m(i,e,t){Ye.bonesOf!==q.model&&(Ye.bonesOf=q.model,Ye.bones=q.model?{R:q.model.getObjectByName("hand_R"),L:q.model.getObjectByName("hand_L"),head:q.model.getObjectByName("head")}:{});const n=Ye.bones&&Ye.bones[i];return n?n.getWorldPosition(t):q.root.localToWorld(t.set(.35*e,.35,.45))}function _A(){const i=Ye.glowK,e=i>.03;tn.swirl.visible=e;for(const t of tn.glow)t.visible=e;if(e){q.root.updateMatrixWorld(!0),Dt.updateMatrixWorld(),$m("R",-1,Hu),$m("L",1,Vu);const t=Ye.glowLv,n=Ha.now();Gu.setHSL(Ye.glowHue/360,.95,.6).multiplyScalar(1.4+.7*t);const s=1+(.08+.06*t)*Math.sin(n*(10+8*t)),r=D.charge_glow*(.5+.9*i+.45*t)*s;tn.glow.forEach((f,u)=>{f.position.copy(u?Vu:Hu),f.scale.setScalar(r*(u?.8:1)),f.material.color.copy(Gu),f.material.opacity=Math.min(1,.45+.6*i)}),Gm.setFromMatrixColumn(Dt.matrixWorld,0),Wm.setFromMatrixColumn(Dt.matrixWorld,1);const a=tn.N,o=.9+.8*t,l=4+3*t,c=.35+.6*i+.25*t;for(let f=0;f<2;f++){const u=f?Vu:Hu;for(let d=0;d<a;d++){const p=f*a+d,_=((d/a+n*o)%1+1)%1,m=c*(1-_),g=d*2.39996+n*l+f;Yt.copy(u).addScaledVector(Gm,Math.cos(g)*m).addScaledVector(Wm,Math.sin(g)*m*.8),tn.pos[p*3]=Yt.x,tn.pos[p*3+1]=Yt.y,tn.pos[p*3+2]=Yt.z,tn.a[p]=Math.min(1,4*_*(1-_))*i*(f?.7:1)}}const h=tn.swirl.material.uniforms;h.uColor.value.copy(Gu),h.uSize.value=.07+.04*t,h.uScale.value=gd.height/(2*Math.tan(Dt.fov*bn/2)),tn.swirl.geometry.attributes.position.needsUpdate=!0,tn.swirl.geometry.attributes.aA.needsUpdate=!0}for(const t of Ho){const n=t.n;if(t.m.visible=t.fade>0&&n>=2,!t.m.visible)continue;const s=t.g.attributes.position.array,r=t.g.attributes.color.array;for(let a=0;a<n;a++){const o=t.pts[a];Yt.subVectors(t.pts[Math.max(0,a-1)],t.pts[Math.min(n-1,a+1)]),_f.subVectors(Dt.position,o),Yt.cross(_f);const l=Yt.length();l>1e-6?Yt.multiplyScalar(t.w*(1-a/n)/l):Yt.set(0,t.w,0),s[a*6]=o.x+Yt.x,s[a*6+1]=o.y+Yt.y,s[a*6+2]=o.z+Yt.z,s[a*6+3]=o.x-Yt.x,s[a*6+4]=o.y-Yt.y,s[a*6+5]=o.z-Yt.z;const c=Math.pow(1-a/n,1.5)*t.fade*1.6;r[a*6]=r[a*6+3]=.75*c,r[a*6+1]=r[a*6+4]=.9*c,r[a*6+2]=r[a*6+5]=1*c}t.g.setDrawRange(0,(n-1)*6),t.g.attributes.position.needsUpdate=!0,t.g.attributes.color.needsUpdate=!0}}function vA(){const i=ht/2,e=Tt/2,t=Ye.glowK,n=(o,l=60)=>`hsla(${Ye.glowHue},95%,${l}%,${o})`;if(t>.03){const o=Ze.createRadialGradient(i,e,Tt*.32,i,e,Math.hypot(i,e));o.addColorStop(0,n(0)),o.addColorStop(1,n(D.charge_tint*t*(.55+.15*Ye.glowLv))),Ze.fillStyle=o,Ze.fillRect(0,0,ht,Tt)}const s=(o,l,c,h)=>{Ze.lineWidth=4,Ze.strokeStyle="rgba(255,255,255,0.18)",Ze.beginPath(),Ze.arc(i,e,22,0,Math.PI*2),Ze.stroke(),Ze.strokeStyle=l,Ze.lineCap="round",Ze.beginPath(),Ze.arc(i,e,22,-Math.PI/2,-Math.PI/2+o*Math.PI*2),Ze.stroke(),Ze.lineCap="butt",Ze.fillStyle="rgba(255,255,255,0.85)";for(const u of c){const d=-Math.PI/2+u*Math.PI*2;Ze.fillRect(i+Math.cos(d)*22-2,e+Math.sin(d)*22-2,4,4)}h&&(Ze.font=`800 16px ${cf}`,Yn(i+30,e-13,Ze.measureText(h).width+20,26,.45),It(h,i+40,e,16,l,"left",800))};if(lt.state==="charge"&&lt.shown){const o=lt.level,l=`hsl(${mx(Math.max(1,o))},95%,${o>=3?70:62}%)`;s(Be(lt.t/D.charge_t3,0,1),l,[D.charge_t1/D.charge_t3,D.charge_t2/D.charge_t3],o?`x${o}`:"")}if(wt&&wt.charge>=0){const o=Be(wt.charge/D.throw_charge,0,1),l=Sn(D.throw_min,D.throw_max,o);s(o,"#ffa24a",[],`${Math.round(l*3.6)} km/h`)}const r=(o,l="#e6ecf2")=>{Ze.font=`600 16px ${cf}`;const c=Ze.measureText(o).width+24;Yn(i-c/2,e+40,c,28,.5),It(o,i,e+54,16,l)},a=Ye.target;if(a){let o=1/0,l=1/0,c=-1/0,h=-1/0,f=0;const[u,d,p]=Ga(a);for(let _=0;_<8;_++){if(Yt.set(a.pos.x+(_&1?u:-u),a.pos.y+(_&2?d:-d),a.pos.z+(_&4?p:-p)),!gf(Yt,as))continue;f++;const m=as.x*ht,g=(1-as.y)*Tt;o=Math.min(o,m),c=Math.max(c,m),l=Math.min(l,g),h=Math.max(h,g)}if(f){o=Be(o,8,ht-8),c=Be(c,8,ht-8),l=Be(l,8,Tt-8),h=Be(h,8,Tt-8);const _=Be(Math.min(c-o,h-l)*.25,8,28),m=.65+.35*Math.sin(Ha.now()*8);Ze.strokeStyle=`rgba(120,235,255,${m})`,Ze.lineWidth=3,Ze.beginPath();for(const[g,M,T,v]of[[o,l,1,1],[c,l,-1,1],[o,h,1,-1],[c,h,-1,-1]])Ze.moveTo(g+T*_,M),Ze.lineTo(g,M),Ze.lineTo(g,M+v*_);Ze.stroke()}r("E / right-click: grab","#9ff4ff")}else wt&&r(wt.charge>=0?"release to throw":"hold E / right-click: throw   Q: drop","#ffd6a8")}function bx(){Kn("KeyM")&&(Yg(!_i),Ca.delete("KeyM")),Ad[vn].update(wo),Ca.clear()}let eh,Ql=0,Cd=1;function Sx(){const i=Ha.now();for(Ql+=Math.min(i-eh,.25),eh=i;Ql>=wo;)bx(),Ql-=wo;Cd=Ql/wo,il()}function il(){Ad[vn].draw()}function wx(){Sx(),requestAnimationFrame(wx)}function yA(){document.visibilityState==="visible"&&Ha.now()-eh>.1&&Sx()}window.game={get scene(){return vn},get state(){return de},press(i){Ca.add(i)},hold(i,e){e?Vs.add(i):Vs.delete(i)},get events(){return Ut},step(i=1,e=!0,t=1){for(let n=0;n<i;n++)bx();e&&(Cd=t,il())},three:{world:Nt,camera:Dt,hero:q,city:Jt,get dress(){return wr},debris:qe},get powerups(){return{active:zm.t>0,time:zm.t,mult:ux(),collected:Mt.count,timers:{...Mt.timers},give:i=>cx(i),list:Vh.map(i=>({k:i.k,type:i.type,x:i.g.position.x,y:i.g.position.y,z:i.g.position.z,ready:i.cooldown===0}))}},get mp(){return{room:Pt.room,peers:Pt.peers.size}},get brawl(){return{punch:lt.state,level:lt.level,charge:lt.t,dash:!!lt.dash,carrying:wt?wt.phase:"",throwCharge:wt?wt.charge:-1,target:Ye.target?Ye.target.k:-1,held:wt?wt.p.k:-1}},aimAt(i,e,t){const n=gi.set(i-q.pos.x,e-q.pos.y,t-q.pos.z).normalize();we.pitch=Math.asin(Be(n.y,-1,1)),we.yaw=Math.atan2(-n.x,-n.z),Na()},teleport(i,e,t){q.pos.set(i,e,t),q.prev.copy(q.pos),q.vel.set(0,0,0),Na(),we.lag.copy(q.pos),we.pos.copy(q.pos).addScaledVector(Lt,-we.dist).addScaledVector(Li,D.cam_height),we.prev.copy(we.pos)},chunks(){return qe.pieces.filter(i=>i.on&&i.chunk).map(i=>({k:i.k,x:i.pos.x,y:i.pos.y,z:i.pos.z,size:2*Math.max(i.e.x,i.e.y,i.e.z),hold:i.hold,carry:i.carry,thrown:i.thrown,vy:i.vel.y}))}};const Pt={room:"",peers:new Map,connected:new Set,send:null,sendHit:null,lastTx:0};function sl(i,e,t,n){!Pt.sendHit||!Pt.peers.size&&!Pt.connected.size||Pt.sendHit({x:i.x,y:i.y,z:i.z,r:e,dmg:t,dx:n.x,dy:n.y,dz:n.z})}const Tx=document.getElementById("mp-ui"),th=document.getElementById("mp-room"),Ex=document.getElementById("mp-name"),fo=document.getElementById("mp-status");Pn.get("room")&&(th.value=Pn.get("room"));function MA(i){const e=vf(256,(n,s)=>{n.fillStyle="rgba(10,16,24,0.75)",n.fillRect(8,92,s-16,72),n.fillStyle="#9ff4ff",n.font='bold 34px "Segoe UI", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(i.slice(0,14),s/2,128)}),t=new Fa(new Tr({map:e,transparent:!0,depthTest:!1}));return t.scale.set(4.5,4.5,1),t.position.set(0,2.2,0),t}function bA(i){const e=new Cn,t=new bt(new Ms(.38,1.1,6,10),new li({color:"#ff6a48",roughness:.45})),n=MA(i||"Hero");e.add(t,n),Nt.add(e);const s={g:e,mesh:t,lbl:n,mixer:null,actions:null,clip:""};return ff&&new Kc().parse(ff.slice(0),"",r=>{const a=r.scene;a.position.y=-.95,a.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.material&&(c.material=c.material.clone()))}),e.remove(t),e.add(a),s.mesh=a;const o=new Yc(a),l={};for(const c of r.animations)l[c.name]=o.clipAction(c);s.mixer=o,s.actions=l}),s}async function Id(i){try{const n=(await import(new URL("vendor/trystero.bundle.mjs",document.baseURI).href)).joinRoom({appId:"skybreaker-ksaiakhil-v1"},i);Pt.room=i;const s=n.makeAction("pose"),r=n.makeAction("pvp");Pt.send=o=>s.send(o),Pt.sendHit=o=>r.send(o);const a=()=>{Pt.send({n:Ex.value||"Hero",x:q.pos.x,y:q.pos.y,z:q.pos.z,qx:q.quat.x,qy:q.quat.y,qz:q.quat.z,qw:q.quat.w,inv:Mt.timers.invis>0,clip:q.clip||"Hover"})};n.onPeerJoin(o=>{const l=typeof o=="string"?o:o?.peerId;l&&Pt.connected.add(l),fo.textContent=`${Math.max(Pt.peers.size,Pt.connected.size)+1} in ${i}`,a()}),n.onPeerLeave(o=>{const l=typeof o=="string"?o:o?.peerId;l&&Pt.connected.delete(l);const c=Pt.peers.get(l);c&&(Nt.remove(c.g),Pt.peers.delete(l)),fo.textContent=`${Math.max(Pt.peers.size,Pt.connected.size)+1} in ${i}`}),s.onMessage((o,l)=>{const c=typeof l=="string"?l:l?.peerId||"peer";Pt.connected.add(c);let h=Pt.peers.get(c);if(h||(h=bA(o.n),Pt.peers.set(c,h)),h.g.position.set(o.x,o.y,o.z),h.g.quaternion.set(o.qx,o.qy,o.qz,o.qw),h.mixer&&h.actions&&o.clip&&h.clip!==o.clip){const f=h.actions[o.clip]||h.actions.Hover;if(f){const u=h.actions[h.clip];f.reset().setEffectiveWeight(1).play(),u&&u!==f&&u.crossFadeTo(f,.2,!1),h.clip=o.clip}}h.mesh.traverse(f=>{if(f.isMesh&&f.material){const u=Array.isArray(f.material)?f.material:[f.material];for(const d of u)d.transparent=!!o.inv,d.opacity=o.inv?.28:1}})}),r.onMessage(o=>{if(de.eliminated||de.saved||Mt.timers.shield>0)return;q.pos.distanceTo(gi.set(o.x,o.y,o.z))<o.r+D.hero_radius&&(q.vel.addScaledVector(gi.set(o.dx,o.dy,o.dz).normalize(),65),we.trauma=Math.min(1,we.trauma+.65),de.hp=Math.max(0,de.hp-o.dmg),Ut.push({t:"pvp_damaged",dmg:o.dmg,hp:de.hp}),de.hp===0&&(de.deaths++,Ut.push({t:"death",cause:"pvp"}),tl(!0)))}),document.getElementById("mp-copy").hidden=!1,fo.textContent=`Connected: ${i}`}catch(e){console.warn("P2P init error:",e),fo.textContent="P2P unavailable offline"}}document.getElementById("mp-host").onclick=()=>{const i=(th.value||Math.random().toString(36).slice(2,7)).toUpperCase();th.value=i,Id(i)};document.getElementById("mp-join").onclick=()=>{const i=th.value.trim().toUpperCase();i&&Id(i)};document.getElementById("mp-copy").onclick=()=>{const i=new URL(location.href);i.searchParams.set("room",Pt.room),navigator.clipboard?.writeText(i.toString()),fo.textContent="Link copied!"};Pn.get("room")&&Pn.get("manual")!=="1"&&Id(Pn.get("room").toUpperCase());const SA=["car","hatch","van","bus","streetlight","traffic_light","tree","bench","hydrant","trash_bin","bus_shelter","water_tower","billboard"];async function wA(){const i={};await Promise.all(SA.map(async e=>{const n=await(await fetch(`./assets/city/v2/${e}.glb`)).arrayBuffer(),s=new Uint8Array(n);let r="";for(let a=0;a<s.length;a+=32768)r+=String.fromCharCode(...s.subarray(a,a+32768));i[e]=btoa(r)})),window.CITY_KIT_B64=i}await wA();cE();const wr=makeCityDress(Nt,Jt,Fe,{camera:Dt,cheap:Ys,pitch:si});fE();gE();XE();AE();Sd();vE();vn=Pn.get("scene")||"title";Tx.hidden=vn==="play"||Pn.get("manual")==="1";const TA=il;il=function(){Tx.hidden=vn==="play"||Pn.get("manual")==="1",Pt.send&&vn==="play"&&de.t-Pt.lastTx>.05&&(Pt.lastTx=de.t,Pt.send({n:Ex.value||"Hero",x:q.pos.x,y:q.pos.y,z:q.pos.z,qx:q.quat.x,qy:q.quat.y,qz:q.quat.z,qw:q.quat.w,inv:Mt.timers.invis>0,clip:q.clip||"Hover"}));for(const i of Pt.peers.values())i.mixer&&i.mixer.update(.016);TA()};eh=Ha.now();Pn.get("manual")==="1"?il():(requestAnimationFrame(wx),setInterval(yA,50));
