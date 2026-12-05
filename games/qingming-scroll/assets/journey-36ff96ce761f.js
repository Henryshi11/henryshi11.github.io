
(function(){const q=document.createElement("link").relList;if(q&&q.supports&&q.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))A(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&A(s)}).observe(document,{childList:!0,subtree:!0});function e(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function A(n){if(n.ep)return;n.ep=!0;const i=e(n);fetch(n.href,i)}})();const sa="180",Cf=0,Da=1,Sf=2,xh=1,dh=2,jA=3,wA=0,zt=1,me=2,IA=0,hn=1,ba=2,Ha=3,Ua=4,Of=5,on=100,Pf=101,Bf=102,Df=103,bf=104,Hf=200,Uf=201,Nf=202,Ff=203,eo=204,to=205,yf=206,Qf=207,kf=208,Tf=209,Kf=210,Jf=211,Wf=212,Lf=213,Zf=214,Ao=0,no=1,io=2,Ln=3,so=4,ro=5,oo=6,ao=7,Eh=0,Xf=1,Vf=2,KA=0,_f=1,$f=2,qM=3,mh=4,eM=5,tM=6,AM=7,ra=300,Zn=301,Xn=302,co=303,ho=304,qr=306,Fs=1e3,QA=1001,fo=1002,Bt=1003,nM=1004,$i=1005,Vt=1006,or=1007,kA=1008,cA=1009,jh=1010,gh=1011,Ni=1012,oa=1013,fn=1014,rA=1015,ti=1016,aa=1017,ca=1018,Fi=1020,zh=35902,ph=35899,Gh=1021,Ih=1022,_t=1023,yi=1026,Qi=1027,ha=1028,fa=1029,Yh=1030,Ma=1031,la=1033,Rs=33776,Cs=33777,Ss=33778,Os=33779,Mo=35840,lo=35841,uo=35842,xo=35843,Eo=36196,mo=37492,jo=37496,go=37808,zo=37809,po=37810,Go=37811,Io=37812,Yo=37813,vo=37814,wo=37815,Ro=37816,Co=37817,So=37818,Oo=37819,Po=37820,Bo=37821,Do=36492,bo=36494,Ho=36495,Uo=36283,No=36284,Fo=36285,yo=36286,iM=3200,ys=3201,vh=0,sM=1,zA="",We="srgb",Vn="srgb-linear",Qs="linear",Se="srgb",gn=7680,Na=519,rM=512,oM=513,aM=514,wh=515,cM=516,hM=517,fM=518,MM=519,Fa=35044,lM=35048,ya="300 es",oA=2e3,ks=2001;class Ai{addEventListener(q,e){this._listeners===void 0&&(this._listeners={});const A=this._listeners;A[q]===void 0&&(A[q]=[]),A[q].indexOf(e)===-1&&A[q].push(e)}hasEventListener(q,e){const A=this._listeners;return A===void 0?!1:A[q]!==void 0&&A[q].indexOf(e)!==-1}removeEventListener(q,e){const A=this._listeners;if(A===void 0)return;const n=A[q];if(n!==void 0){const i=n.indexOf(e);i!==-1&&n.splice(i,1)}}dispatchEvent(q){const e=this._listeners;if(e===void 0)return;const A=e[q.type];if(A!==void 0){q.target=this;const n=A.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,q);q.target=null}}}const ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qa=1234567;const Ci=Math.PI/180,ki=180/Math.PI;function ni(){const t=Math.random()*4294967295|0,q=Math.random()*4294967295|0,e=Math.random()*4294967295|0,A=Math.random()*4294967295|0;return(ft[t&255]+ft[t>>8&255]+ft[t>>16&255]+ft[t>>24&255]+"-"+ft[q&255]+ft[q>>8&255]+"-"+ft[q>>16&15|64]+ft[q>>24&255]+"-"+ft[e&63|128]+ft[e>>8&255]+"-"+ft[e>>16&255]+ft[e>>24&255]+ft[A&255]+ft[A>>8&255]+ft[A>>16&255]+ft[A>>24&255]).toLowerCase()}function de(t,q,e){return Math.max(q,Math.min(e,t))}function ua(t,q){return(t%q+q)%q}function uM(t,q,e,A,n){return A+(t-q)*(n-A)/(e-q)}function xM(t,q,e){return t!==q?(e-t)/(q-t):0}function Si(t,q,e){return(1-e)*t+e*q}function dM(t,q,e,A){return Si(t,q,1-Math.exp(-e*A))}function EM(t,q=1){return q-Math.abs(ua(t,q*2)-q)}function mM(t,q,e){return t<=q?0:t>=e?1:(t=(t-q)/(e-q),t*t*(3-2*t))}function jM(t,q,e){return t<=q?0:t>=e?1:(t=(t-q)/(e-q),t*t*t*(t*(t*6-15)+10))}function gM(t,q){return t+Math.floor(Math.random()*(q-t+1))}function zM(t,q){return t+Math.random()*(q-t)}function pM(t){return t*(.5-Math.random())}function GM(t){t!==void 0&&(Qa=t);let q=Qa+=1831565813;return q=Math.imul(q^q>>>15,q|1),q^=q+Math.imul(q^q>>>7,q|61),((q^q>>>14)>>>0)/4294967296}function IM(t){return t*Ci}function YM(t){return t*ki}function vM(t){return(t&t-1)===0&&t!==0}function wM(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function RM(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function CM(t,q,e,A,n){const i=Math.cos,s=Math.sin,r=i(e/2),o=s(e/2),a=i((q+A)/2),c=s((q+A)/2),h=i((q-A)/2),M=s((q-A)/2),f=i((A-q)/2),u=s((A-q)/2);switch(n){case"XYX":t.set(r*c,o*h,o*M,r*a);break;case"YZY":t.set(o*M,r*c,o*h,r*a);break;case"ZXZ":t.set(o*h,o*M,r*c,r*a);break;case"XZX":t.set(r*c,o*u,o*f,r*a);break;case"YXY":t.set(o*f,r*c,o*u,r*a);break;case"ZYZ":t.set(o*u,o*f,r*c,r*a);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function yn(t,q){switch(q.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function mt(t,q){switch(q.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const ve={DEG2RAD:Ci,RAD2DEG:ki,generateUUID:ni,clamp:de,euclideanModulo:ua,mapLinear:uM,inverseLerp:xM,lerp:Si,damp:dM,pingpong:EM,smoothstep:mM,smootherstep:jM,randInt:gM,randFloat:zM,randFloatSpread:pM,seededRandom:GM,degToRad:IM,radToDeg:YM,isPowerOfTwo:vM,ceilPowerOfTwo:wM,floorPowerOfTwo:RM,setQuaternionFromProperEuler:CM,normalize:mt,denormalize:yn};class ee{constructor(q=0,e=0){ee.prototype.isVector2=!0,this.x=q,this.y=e}get width(){return this.x}set width(q){this.x=q}get height(){return this.y}set height(q){this.y=q}set(q,e){return this.x=q,this.y=e,this}setScalar(q){return this.x=q,this.y=q,this}setX(q){return this.x=q,this}setY(q){return this.y=q,this}setComponent(q,e){switch(q){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+q)}return this}getComponent(q){switch(q){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+q)}}clone(){return new this.constructor(this.x,this.y)}copy(q){return this.x=q.x,this.y=q.y,this}add(q){return this.x+=q.x,this.y+=q.y,this}addScalar(q){return this.x+=q,this.y+=q,this}addVectors(q,e){return this.x=q.x+e.x,this.y=q.y+e.y,this}addScaledVector(q,e){return this.x+=q.x*e,this.y+=q.y*e,this}sub(q){return this.x-=q.x,this.y-=q.y,this}subScalar(q){return this.x-=q,this.y-=q,this}subVectors(q,e){return this.x=q.x-e.x,this.y=q.y-e.y,this}multiply(q){return this.x*=q.x,this.y*=q.y,this}multiplyScalar(q){return this.x*=q,this.y*=q,this}divide(q){return this.x/=q.x,this.y/=q.y,this}divideScalar(q){return this.multiplyScalar(1/q)}applyMatrix3(q){const e=this.x,A=this.y,n=q.elements;return this.x=n[0]*e+n[3]*A+n[6],this.y=n[1]*e+n[4]*A+n[7],this}min(q){return this.x=Math.min(this.x,q.x),this.y=Math.min(this.y,q.y),this}max(q){return this.x=Math.max(this.x,q.x),this.y=Math.max(this.y,q.y),this}clamp(q,e){return this.x=de(this.x,q.x,e.x),this.y=de(this.y,q.y,e.y),this}clampScalar(q,e){return this.x=de(this.x,q,e),this.y=de(this.y,q,e),this}clampLength(q,e){const A=this.length();return this.divideScalar(A||1).multiplyScalar(de(A,q,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(q){return this.x*q.x+this.y*q.y}cross(q){return this.x*q.y-this.y*q.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(q){const e=Math.sqrt(this.lengthSq()*q.lengthSq());if(e===0)return Math.PI/2;const A=this.dot(q)/e;return Math.acos(de(A,-1,1))}distanceTo(q){return Math.sqrt(this.distanceToSquared(q))}distanceToSquared(q){const e=this.x-q.x,A=this.y-q.y;return e*e+A*A}manhattanDistanceTo(q){return Math.abs(this.x-q.x)+Math.abs(this.y-q.y)}setLength(q){return this.normalize().multiplyScalar(q)}lerp(q,e){return this.x+=(q.x-this.x)*e,this.y+=(q.y-this.y)*e,this}lerpVectors(q,e,A){return this.x=q.x+(e.x-q.x)*A,this.y=q.y+(e.y-q.y)*A,this}equals(q){return q.x===this.x&&q.y===this.y}fromArray(q,e=0){return this.x=q[e],this.y=q[e+1],this}toArray(q=[],e=0){return q[e]=this.x,q[e+1]=this.y,q}fromBufferAttribute(q,e){return this.x=q.getX(e),this.y=q.getY(e),this}rotateAround(q,e){const A=Math.cos(e),n=Math.sin(e),i=this.x-q.x,s=this.y-q.y;return this.x=i*A-s*n+q.x,this.y=i*n+s*A+q.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class eA{constructor(q=0,e=0,A=0,n=1){this.isQuaternion=!0,this._x=q,this._y=e,this._z=A,this._w=n}static slerpFlat(q,e,A,n,i,s,r){let o=A[n+0],a=A[n+1],c=A[n+2],h=A[n+3];const M=i[s+0],f=i[s+1],u=i[s+2],E=i[s+3];if(r===0){q[e+0]=o,q[e+1]=a,q[e+2]=c,q[e+3]=h;return}if(r===1){q[e+0]=M,q[e+1]=f,q[e+2]=u,q[e+3]=E;return}if(h!==E||o!==M||a!==f||c!==u){let x=1-r;const l=o*M+a*f+c*u+h*E,p=l>=0?1:-1,z=1-l*l;if(z>Number.EPSILON){const R=Math.sqrt(z),v=Math.atan2(R,l*p);x=Math.sin(x*v)/R,r=Math.sin(r*v)/R}const j=r*p;if(o=o*x+M*j,a=a*x+f*j,c=c*x+u*j,h=h*x+E*j,x===1-r){const R=1/Math.sqrt(o*o+a*a+c*c+h*h);o*=R,a*=R,c*=R,h*=R}}q[e]=o,q[e+1]=a,q[e+2]=c,q[e+3]=h}static multiplyQuaternionsFlat(q,e,A,n,i,s){const r=A[n],o=A[n+1],a=A[n+2],c=A[n+3],h=i[s],M=i[s+1],f=i[s+2],u=i[s+3];return q[e]=r*u+c*h+o*f-a*M,q[e+1]=o*u+c*M+a*h-r*f,q[e+2]=a*u+c*f+r*M-o*h,q[e+3]=c*u-r*h-o*M-a*f,q}get x(){return this._x}set x(q){this._x=q,this._onChangeCallback()}get y(){return this._y}set y(q){this._y=q,this._onChangeCallback()}get z(){return this._z}set z(q){this._z=q,this._onChangeCallback()}get w(){return this._w}set w(q){this._w=q,this._onChangeCallback()}set(q,e,A,n){return this._x=q,this._y=e,this._z=A,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(q){return this._x=q.x,this._y=q.y,this._z=q.z,this._w=q.w,this._onChangeCallback(),this}setFromEuler(q,e=!0){const A=q._x,n=q._y,i=q._z,s=q._order,r=Math.cos,o=Math.sin,a=r(A/2),c=r(n/2),h=r(i/2),M=o(A/2),f=o(n/2),u=o(i/2);switch(s){case"XYZ":this._x=M*c*h+a*f*u,this._y=a*f*h-M*c*u,this._z=a*c*u+M*f*h,this._w=a*c*h-M*f*u;break;case"YXZ":this._x=M*c*h+a*f*u,this._y=a*f*h-M*c*u,this._z=a*c*u-M*f*h,this._w=a*c*h+M*f*u;break;case"ZXY":this._x=M*c*h-a*f*u,this._y=a*f*h+M*c*u,this._z=a*c*u+M*f*h,this._w=a*c*h-M*f*u;break;case"ZYX":this._x=M*c*h-a*f*u,this._y=a*f*h+M*c*u,this._z=a*c*u-M*f*h,this._w=a*c*h+M*f*u;break;case"YZX":this._x=M*c*h+a*f*u,this._y=a*f*h+M*c*u,this._z=a*c*u-M*f*h,this._w=a*c*h-M*f*u;break;case"XZY":this._x=M*c*h-a*f*u,this._y=a*f*h-M*c*u,this._z=a*c*u+M*f*h,this._w=a*c*h+M*f*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(q,e){const A=e/2,n=Math.sin(A);return this._x=q.x*n,this._y=q.y*n,this._z=q.z*n,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(q){const e=q.elements,A=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],a=e[2],c=e[6],h=e[10],M=A+r+h;if(M>0){const f=.5/Math.sqrt(M+1);this._w=.25/f,this._x=(c-o)*f,this._y=(i-a)*f,this._z=(s-n)*f}else if(A>r&&A>h){const f=2*Math.sqrt(1+A-r-h);this._w=(c-o)/f,this._x=.25*f,this._y=(n+s)/f,this._z=(i+a)/f}else if(r>h){const f=2*Math.sqrt(1+r-A-h);this._w=(i-a)/f,this._x=(n+s)/f,this._y=.25*f,this._z=(o+c)/f}else{const f=2*Math.sqrt(1+h-A-r);this._w=(s-n)/f,this._x=(i+a)/f,this._y=(o+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(q,e){let A=q.dot(e)+1;return A<1e-8?(A=0,Math.abs(q.x)>Math.abs(q.z)?(this._x=-q.y,this._y=q.x,this._z=0,this._w=A):(this._x=0,this._y=-q.z,this._z=q.y,this._w=A)):(this._x=q.y*e.z-q.z*e.y,this._y=q.z*e.x-q.x*e.z,this._z=q.x*e.y-q.y*e.x,this._w=A),this.normalize()}angleTo(q){return 2*Math.acos(Math.abs(de(this.dot(q),-1,1)))}rotateTowards(q,e){const A=this.angleTo(q);if(A===0)return this;const n=Math.min(1,e/A);return this.slerp(q,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(q){return this._x*q._x+this._y*q._y+this._z*q._z+this._w*q._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let q=this.length();return q===0?(this._x=0,this._y=0,this._z=0,this._w=1):(q=1/q,this._x=this._x*q,this._y=this._y*q,this._z=this._z*q,this._w=this._w*q),this._onChangeCallback(),this}multiply(q){return this.multiplyQuaternions(this,q)}premultiply(q){return this.multiplyQuaternions(q,this)}multiplyQuaternions(q,e){const A=q._x,n=q._y,i=q._z,s=q._w,r=e._x,o=e._y,a=e._z,c=e._w;return this._x=A*c+s*r+n*a-i*o,this._y=n*c+s*o+i*r-A*a,this._z=i*c+s*a+A*o-n*r,this._w=s*c-A*r-n*o-i*a,this._onChangeCallback(),this}slerp(q,e){if(e===0)return this;if(e===1)return this.copy(q);const A=this._x,n=this._y,i=this._z,s=this._w;let r=s*q._w+A*q._x+n*q._y+i*q._z;if(r<0?(this._w=-q._w,this._x=-q._x,this._y=-q._y,this._z=-q._z,r=-r):this.copy(q),r>=1)return this._w=s,this._x=A,this._y=n,this._z=i,this;const o=1-r*r;if(o<=Number.EPSILON){const f=1-e;return this._w=f*s+e*this._w,this._x=f*A+e*this._x,this._y=f*n+e*this._y,this._z=f*i+e*this._z,this.normalize(),this}const a=Math.sqrt(o),c=Math.atan2(a,r),h=Math.sin((1-e)*c)/a,M=Math.sin(e*c)/a;return this._w=s*h+this._w*M,this._x=A*h+this._x*M,this._y=n*h+this._y*M,this._z=i*h+this._z*M,this._onChangeCallback(),this}slerpQuaternions(q,e,A){return this.copy(q).slerp(e,A)}random(){const q=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),A=Math.random(),n=Math.sqrt(1-A),i=Math.sqrt(A);return this.set(n*Math.sin(q),n*Math.cos(q),i*Math.sin(e),i*Math.cos(e))}equals(q){return q._x===this._x&&q._y===this._y&&q._z===this._z&&q._w===this._w}fromArray(q,e=0){return this._x=q[e],this._y=q[e+1],this._z=q[e+2],this._w=q[e+3],this._onChangeCallback(),this}toArray(q=[],e=0){return q[e]=this._x,q[e+1]=this._y,q[e+2]=this._z,q[e+3]=this._w,q}fromBufferAttribute(q,e){return this._x=q.getX(e),this._y=q.getY(e),this._z=q.getZ(e),this._w=q.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(q){return this._onChangeCallback=q,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(q=0,e=0,A=0){P.prototype.isVector3=!0,this.x=q,this.y=e,this.z=A}set(q,e,A){return A===void 0&&(A=this.z),this.x=q,this.y=e,this.z=A,this}setScalar(q){return this.x=q,this.y=q,this.z=q,this}setX(q){return this.x=q,this}setY(q){return this.y=q,this}setZ(q){return this.z=q,this}setComponent(q,e){switch(q){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+q)}return this}getComponent(q){switch(q){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+q)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(q){return this.x=q.x,this.y=q.y,this.z=q.z,this}add(q){return this.x+=q.x,this.y+=q.y,this.z+=q.z,this}addScalar(q){return this.x+=q,this.y+=q,this.z+=q,this}addVectors(q,e){return this.x=q.x+e.x,this.y=q.y+e.y,this.z=q.z+e.z,this}addScaledVector(q,e){return this.x+=q.x*e,this.y+=q.y*e,this.z+=q.z*e,this}sub(q){return this.x-=q.x,this.y-=q.y,this.z-=q.z,this}subScalar(q){return this.x-=q,this.y-=q,this.z-=q,this}subVectors(q,e){return this.x=q.x-e.x,this.y=q.y-e.y,this.z=q.z-e.z,this}multiply(q){return this.x*=q.x,this.y*=q.y,this.z*=q.z,this}multiplyScalar(q){return this.x*=q,this.y*=q,this.z*=q,this}multiplyVectors(q,e){return this.x=q.x*e.x,this.y=q.y*e.y,this.z=q.z*e.z,this}applyEuler(q){return this.applyQuaternion(ka.setFromEuler(q))}applyAxisAngle(q,e){return this.applyQuaternion(ka.setFromAxisAngle(q,e))}applyMatrix3(q){const e=this.x,A=this.y,n=this.z,i=q.elements;return this.x=i[0]*e+i[3]*A+i[6]*n,this.y=i[1]*e+i[4]*A+i[7]*n,this.z=i[2]*e+i[5]*A+i[8]*n,this}applyNormalMatrix(q){return this.applyMatrix3(q).normalize()}applyMatrix4(q){const e=this.x,A=this.y,n=this.z,i=q.elements,s=1/(i[3]*e+i[7]*A+i[11]*n+i[15]);return this.x=(i[0]*e+i[4]*A+i[8]*n+i[12])*s,this.y=(i[1]*e+i[5]*A+i[9]*n+i[13])*s,this.z=(i[2]*e+i[6]*A+i[10]*n+i[14])*s,this}applyQuaternion(q){const e=this.x,A=this.y,n=this.z,i=q.x,s=q.y,r=q.z,o=q.w,a=2*(s*n-r*A),c=2*(r*e-i*n),h=2*(i*A-s*e);return this.x=e+o*a+s*h-r*c,this.y=A+o*c+r*a-i*h,this.z=n+o*h+i*c-s*a,this}project(q){return this.applyMatrix4(q.matrixWorldInverse).applyMatrix4(q.projectionMatrix)}unproject(q){return this.applyMatrix4(q.projectionMatrixInverse).applyMatrix4(q.matrixWorld)}transformDirection(q){const e=this.x,A=this.y,n=this.z,i=q.elements;return this.x=i[0]*e+i[4]*A+i[8]*n,this.y=i[1]*e+i[5]*A+i[9]*n,this.z=i[2]*e+i[6]*A+i[10]*n,this.normalize()}divide(q){return this.x/=q.x,this.y/=q.y,this.z/=q.z,this}divideScalar(q){return this.multiplyScalar(1/q)}min(q){return this.x=Math.min(this.x,q.x),this.y=Math.min(this.y,q.y),this.z=Math.min(this.z,q.z),this}max(q){return this.x=Math.max(this.x,q.x),this.y=Math.max(this.y,q.y),this.z=Math.max(this.z,q.z),this}clamp(q,e){return this.x=de(this.x,q.x,e.x),this.y=de(this.y,q.y,e.y),this.z=de(this.z,q.z,e.z),this}clampScalar(q,e){return this.x=de(this.x,q,e),this.y=de(this.y,q,e),this.z=de(this.z,q,e),this}clampLength(q,e){const A=this.length();return this.divideScalar(A||1).multiplyScalar(de(A,q,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(q){return this.x*q.x+this.y*q.y+this.z*q.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(q){return this.normalize().multiplyScalar(q)}lerp(q,e){return this.x+=(q.x-this.x)*e,this.y+=(q.y-this.y)*e,this.z+=(q.z-this.z)*e,this}lerpVectors(q,e,A){return this.x=q.x+(e.x-q.x)*A,this.y=q.y+(e.y-q.y)*A,this.z=q.z+(e.z-q.z)*A,this}cross(q){return this.crossVectors(this,q)}crossVectors(q,e){const A=q.x,n=q.y,i=q.z,s=e.x,r=e.y,o=e.z;return this.x=n*o-i*r,this.y=i*s-A*o,this.z=A*r-n*s,this}projectOnVector(q){const e=q.lengthSq();if(e===0)return this.set(0,0,0);const A=q.dot(this)/e;return this.copy(q).multiplyScalar(A)}projectOnPlane(q){return ar.copy(this).projectOnVector(q),this.sub(ar)}reflect(q){return this.sub(ar.copy(q).multiplyScalar(2*this.dot(q)))}angleTo(q){const e=Math.sqrt(this.lengthSq()*q.lengthSq());if(e===0)return Math.PI/2;const A=this.dot(q)/e;return Math.acos(de(A,-1,1))}distanceTo(q){return Math.sqrt(this.distanceToSquared(q))}distanceToSquared(q){const e=this.x-q.x,A=this.y-q.y,n=this.z-q.z;return e*e+A*A+n*n}manhattanDistanceTo(q){return Math.abs(this.x-q.x)+Math.abs(this.y-q.y)+Math.abs(this.z-q.z)}setFromSpherical(q){return this.setFromSphericalCoords(q.radius,q.phi,q.theta)}setFromSphericalCoords(q,e,A){const n=Math.sin(e)*q;return this.x=n*Math.sin(A),this.y=Math.cos(e)*q,this.z=n*Math.cos(A),this}setFromCylindrical(q){return this.setFromCylindricalCoords(q.radius,q.theta,q.y)}setFromCylindricalCoords(q,e,A){return this.x=q*Math.sin(e),this.y=A,this.z=q*Math.cos(e),this}setFromMatrixPosition(q){const e=q.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(q){const e=this.setFromMatrixColumn(q,0).length(),A=this.setFromMatrixColumn(q,1).length(),n=this.setFromMatrixColumn(q,2).length();return this.x=e,this.y=A,this.z=n,this}setFromMatrixColumn(q,e){return this.fromArray(q.elements,e*4)}setFromMatrix3Column(q,e){return this.fromArray(q.elements,e*3)}setFromEuler(q){return this.x=q._x,this.y=q._y,this.z=q._z,this}setFromColor(q){return this.x=q.r,this.y=q.g,this.z=q.b,this}equals(q){return q.x===this.x&&q.y===this.y&&q.z===this.z}fromArray(q,e=0){return this.x=q[e],this.y=q[e+1],this.z=q[e+2],this}toArray(q=[],e=0){return q[e]=this.x,q[e+1]=this.y,q[e+2]=this.z,q}fromBufferAttribute(q,e){return this.x=q.getX(e),this.y=q.getY(e),this.z=q.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const q=Math.random()*Math.PI*2,e=Math.random()*2-1,A=Math.sqrt(1-e*e);return this.x=A*Math.cos(q),this.y=e,this.z=A*Math.sin(q),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ar=new P,ka=new eA;class Me{constructor(q,e,A,n,i,s,r,o,a){Me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],q!==void 0&&this.set(q,e,A,n,i,s,r,o,a)}set(q,e,A,n,i,s,r,o,a){const c=this.elements;return c[0]=q,c[1]=n,c[2]=r,c[3]=e,c[4]=i,c[5]=o,c[6]=A,c[7]=s,c[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(q){const e=this.elements,A=q.elements;return e[0]=A[0],e[1]=A[1],e[2]=A[2],e[3]=A[3],e[4]=A[4],e[5]=A[5],e[6]=A[6],e[7]=A[7],e[8]=A[8],this}extractBasis(q,e,A){return q.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(q){const e=q.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(q){return this.multiplyMatrices(this,q)}premultiply(q){return this.multiplyMatrices(q,this)}multiplyMatrices(q,e){const A=q.elements,n=e.elements,i=this.elements,s=A[0],r=A[3],o=A[6],a=A[1],c=A[4],h=A[7],M=A[2],f=A[5],u=A[8],E=n[0],x=n[3],l=n[6],p=n[1],z=n[4],j=n[7],R=n[2],v=n[5],B=n[8];return i[0]=s*E+r*p+o*R,i[3]=s*x+r*z+o*v,i[6]=s*l+r*j+o*B,i[1]=a*E+c*p+h*R,i[4]=a*x+c*z+h*v,i[7]=a*l+c*j+h*B,i[2]=M*E+f*p+u*R,i[5]=M*x+f*z+u*v,i[8]=M*l+f*j+u*B,this}multiplyScalar(q){const e=this.elements;return e[0]*=q,e[3]*=q,e[6]*=q,e[1]*=q,e[4]*=q,e[7]*=q,e[2]*=q,e[5]*=q,e[8]*=q,this}determinant(){const q=this.elements,e=q[0],A=q[1],n=q[2],i=q[3],s=q[4],r=q[5],o=q[6],a=q[7],c=q[8];return e*s*c-e*r*a-A*i*c+A*r*o+n*i*a-n*s*o}invert(){const q=this.elements,e=q[0],A=q[1],n=q[2],i=q[3],s=q[4],r=q[5],o=q[6],a=q[7],c=q[8],h=c*s-r*a,M=r*o-c*i,f=a*i-s*o,u=e*h+A*M+n*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/u;return q[0]=h*E,q[1]=(n*a-c*A)*E,q[2]=(r*A-n*s)*E,q[3]=M*E,q[4]=(c*e-n*o)*E,q[5]=(n*i-r*e)*E,q[6]=f*E,q[7]=(A*o-a*e)*E,q[8]=(s*e-A*i)*E,this}transpose(){let q;const e=this.elements;return q=e[1],e[1]=e[3],e[3]=q,q=e[2],e[2]=e[6],e[6]=q,q=e[5],e[5]=e[7],e[7]=q,this}getNormalMatrix(q){return this.setFromMatrix4(q).invert().transpose()}transposeIntoArray(q){const e=this.elements;return q[0]=e[0],q[1]=e[3],q[2]=e[6],q[3]=e[1],q[4]=e[4],q[5]=e[7],q[6]=e[2],q[7]=e[5],q[8]=e[8],this}setUvTransform(q,e,A,n,i,s,r){const o=Math.cos(i),a=Math.sin(i);return this.set(A*o,A*a,-A*(o*s+a*r)+s+q,-n*a,n*o,-n*(-a*s+o*r)+r+e,0,0,1),this}scale(q,e){return this.premultiply(cr.makeScale(q,e)),this}rotate(q){return this.premultiply(cr.makeRotation(-q)),this}translate(q,e){return this.premultiply(cr.makeTranslation(q,e)),this}makeTranslation(q,e){return q.isVector2?this.set(1,0,q.x,0,1,q.y,0,0,1):this.set(1,0,q,0,1,e,0,0,1),this}makeRotation(q){const e=Math.cos(q),A=Math.sin(q);return this.set(e,-A,0,A,e,0,0,0,1),this}makeScale(q,e){return this.set(q,0,0,0,e,0,0,0,1),this}equals(q){const e=this.elements,A=q.elements;for(let n=0;n<9;n++)if(e[n]!==A[n])return!1;return!0}fromArray(q,e=0){for(let A=0;A<9;A++)this.elements[A]=q[A+e];return this}toArray(q=[],e=0){const A=this.elements;return q[e]=A[0],q[e+1]=A[1],q[e+2]=A[2],q[e+3]=A[3],q[e+4]=A[4],q[e+5]=A[5],q[e+6]=A[6],q[e+7]=A[7],q[e+8]=A[8],q}clone(){return new this.constructor().fromArray(this.elements)}}const cr=new Me;function Rh(t){for(let q=t.length-1;q>=0;--q)if(t[q]>=65535)return!0;return!1}function Ts(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function SM(){const t=Ts("canvas");return t.style.display="block",t}const Ta={};function Ti(t){t in Ta||(Ta[t]=!0,console.warn(t))}function OM(t,q,e){return new Promise(function(A,n){function i(){switch(t.clientWaitSync(q,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:n();break;case t.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:A()}}setTimeout(i,e)})}const Ka=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ja=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function PM(){const t={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(n,i,s){return this.enabled===!1||i===s||!i||!s||(this.spaces[i].transfer===Se&&(n.r=YA(n.r),n.g=YA(n.g),n.b=YA(n.b)),this.spaces[i].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[i].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Se&&(n.r=Kn(n.r),n.g=Kn(n.g),n.b=Kn(n.b))),n},workingToColorSpace:function(n,i){return this.convert(n,this.workingColorSpace,i)},colorSpaceToWorking:function(n,i){return this.convert(n,i,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===zA?Qs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,i=this.workingColorSpace){return n.fromArray(this.spaces[i].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,i,s){return n.copy(this.spaces[i].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,i){return Ti("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(n,i)},toWorkingColorSpace:function(n,i){return Ti("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(n,i)}},q=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],A=[.3127,.329];return t.define({[Vn]:{primaries:q,whitePoint:A,transfer:Qs,toXYZ:Ka,fromXYZ:Ja,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:q,whitePoint:A,transfer:Se,toXYZ:Ka,fromXYZ:Ja,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),t}const Ie=PM();function YA(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Kn(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let zn;class BM{static getDataURL(q,e="image/png"){if(/^data:/i.test(q.src)||typeof HTMLCanvasElement>"u")return q.src;let A;if(q instanceof HTMLCanvasElement)A=q;else{zn===void 0&&(zn=Ts("canvas")),zn.width=q.width,zn.height=q.height;const n=zn.getContext("2d");q instanceof ImageData?n.putImageData(q,0,0):n.drawImage(q,0,0,q.width,q.height),A=zn}return A.toDataURL(e)}static sRGBToLinear(q){if(typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&q instanceof ImageBitmap){const e=Ts("canvas");e.width=q.width,e.height=q.height;const A=e.getContext("2d");A.drawImage(q,0,0,q.width,q.height);const n=A.getImageData(0,0,q.width,q.height),i=n.data;for(let s=0;s<i.length;s++)i[s]=YA(i[s]/255)*255;return A.putImageData(n,0,0),e}else if(q.data){const e=q.data.slice(0);for(let A=0;A<e.length;A++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[A]=Math.floor(YA(e[A]/255)*255):e[A]=YA(e[A]);return{data:e,width:q.width,height:q.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),q}}let DM=0;class er{constructor(q=null){this.isSource=!0,Object.defineProperty(this,"id",{value:DM++}),this.uuid=ni(),this.data=q,this.dataReady=!0,this.version=0}getSize(q){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?q.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?q.set(e.displayHeight,e.displayWidth,0):e!==null?q.set(e.width,e.height,e.depth||0):q.set(0,0,0),q}set needsUpdate(q){q===!0&&this.version++}toJSON(q){const e=q===void 0||typeof q=="string";if(!e&&q.images[this.uuid]!==void 0)return q.images[this.uuid];const A={uuid:this.uuid,url:""},n=this.data;if(n!==null){let i;if(Array.isArray(n)){i=[];for(let s=0,r=n.length;s<r;s++)n[s].isDataTexture?i.push(hr(n[s].image)):i.push(hr(n[s]))}else i=hr(n);A.url=i}return e||(q.images[this.uuid]=A),A}}function hr(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?BM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bM=0;const fr=new P;class ct extends Ai{constructor(q=ct.DEFAULT_IMAGE,e=ct.DEFAULT_MAPPING,A=QA,n=QA,i=Vt,s=kA,r=_t,o=cA,a=ct.DEFAULT_ANISOTROPY,c=zA){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bM++}),this.uuid=ni(),this.name="",this.source=new er(q),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=A,this.wrapT=n,this.magFilter=i,this.minFilter=s,this.anisotropy=a,this.format=r,this.internalFormat=null,this.type=o,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(q&&q.depth&&q.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fr).x}get height(){return this.source.getSize(fr).y}get depth(){return this.source.getSize(fr).z}get image(){return this.source.data}set image(q=null){this.source.data=q}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(q,e){this.updateRanges.push({start:q,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(q){return this.name=q.name,this.source=q.source,this.mipmaps=q.mipmaps.slice(0),this.mapping=q.mapping,this.channel=q.channel,this.wrapS=q.wrapS,this.wrapT=q.wrapT,this.magFilter=q.magFilter,this.minFilter=q.minFilter,this.anisotropy=q.anisotropy,this.format=q.format,this.internalFormat=q.internalFormat,this.type=q.type,this.offset.copy(q.offset),this.repeat.copy(q.repeat),this.center.copy(q.center),this.rotation=q.rotation,this.matrixAutoUpdate=q.matrixAutoUpdate,this.matrix.copy(q.matrix),this.generateMipmaps=q.generateMipmaps,this.premultiplyAlpha=q.premultiplyAlpha,this.flipY=q.flipY,this.unpackAlignment=q.unpackAlignment,this.colorSpace=q.colorSpace,this.renderTarget=q.renderTarget,this.isRenderTargetTexture=q.isRenderTargetTexture,this.isArrayTexture=q.isArrayTexture,this.userData=JSON.parse(JSON.stringify(q.userData)),this.needsUpdate=!0,this}setValues(q){for(const e in q){const A=q[e];if(A===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&A&&n.isVector2&&A.isVector2||n&&A&&n.isVector3&&A.isVector3||n&&A&&n.isMatrix3&&A.isMatrix3?n.copy(A):this[e]=A}}toJSON(q){const e=q===void 0||typeof q=="string";if(!e&&q.textures[this.uuid]!==void 0)return q.textures[this.uuid];const A={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(q).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),e||(q.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(q){if(this.mapping!==ra)return q;if(q.applyMatrix3(this.matrix),q.x<0||q.x>1)switch(this.wrapS){case Fs:q.x=q.x-Math.floor(q.x);break;case QA:q.x=q.x<0?0:1;break;case fo:Math.abs(Math.floor(q.x)%2)===1?q.x=Math.ceil(q.x)-q.x:q.x=q.x-Math.floor(q.x);break}if(q.y<0||q.y>1)switch(this.wrapT){case Fs:q.y=q.y-Math.floor(q.y);break;case QA:q.y=q.y<0?0:1;break;case fo:Math.abs(Math.floor(q.y)%2)===1?q.y=Math.ceil(q.y)-q.y:q.y=q.y-Math.floor(q.y);break}return this.flipY&&(q.y=1-q.y),q}set needsUpdate(q){q===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(q){q===!0&&this.pmremVersion++}}ct.DEFAULT_IMAGE=null;ct.DEFAULT_MAPPING=ra;ct.DEFAULT_ANISOTROPY=1;class Ye{constructor(q=0,e=0,A=0,n=1){Ye.prototype.isVector4=!0,this.x=q,this.y=e,this.z=A,this.w=n}get width(){return this.z}set width(q){this.z=q}get height(){return this.w}set height(q){this.w=q}set(q,e,A,n){return this.x=q,this.y=e,this.z=A,this.w=n,this}setScalar(q){return this.x=q,this.y=q,this.z=q,this.w=q,this}setX(q){return this.x=q,this}setY(q){return this.y=q,this}setZ(q){return this.z=q,this}setW(q){return this.w=q,this}setComponent(q,e){switch(q){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+q)}return this}getComponent(q){switch(q){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+q)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(q){return this.x=q.x,this.y=q.y,this.z=q.z,this.w=q.w!==void 0?q.w:1,this}add(q){return this.x+=q.x,this.y+=q.y,this.z+=q.z,this.w+=q.w,this}addScalar(q){return this.x+=q,this.y+=q,this.z+=q,this.w+=q,this}addVectors(q,e){return this.x=q.x+e.x,this.y=q.y+e.y,this.z=q.z+e.z,this.w=q.w+e.w,this}addScaledVector(q,e){return this.x+=q.x*e,this.y+=q.y*e,this.z+=q.z*e,this.w+=q.w*e,this}sub(q){return this.x-=q.x,this.y-=q.y,this.z-=q.z,this.w-=q.w,this}subScalar(q){return this.x-=q,this.y-=q,this.z-=q,this.w-=q,this}subVectors(q,e){return this.x=q.x-e.x,this.y=q.y-e.y,this.z=q.z-e.z,this.w=q.w-e.w,this}multiply(q){return this.x*=q.x,this.y*=q.y,this.z*=q.z,this.w*=q.w,this}multiplyScalar(q){return this.x*=q,this.y*=q,this.z*=q,this.w*=q,this}applyMatrix4(q){const e=this.x,A=this.y,n=this.z,i=this.w,s=q.elements;return this.x=s[0]*e+s[4]*A+s[8]*n+s[12]*i,this.y=s[1]*e+s[5]*A+s[9]*n+s[13]*i,this.z=s[2]*e+s[6]*A+s[10]*n+s[14]*i,this.w=s[3]*e+s[7]*A+s[11]*n+s[15]*i,this}divide(q){return this.x/=q.x,this.y/=q.y,this.z/=q.z,this.w/=q.w,this}divideScalar(q){return this.multiplyScalar(1/q)}setAxisAngleFromQuaternion(q){this.w=2*Math.acos(q.w);const e=Math.sqrt(1-q.w*q.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=q.x/e,this.y=q.y/e,this.z=q.z/e),this}setAxisAngleFromRotationMatrix(q){let e,A,n,i;const o=q.elements,a=o[0],c=o[4],h=o[8],M=o[1],f=o[5],u=o[9],E=o[2],x=o[6],l=o[10];if(Math.abs(c-M)<.01&&Math.abs(h-E)<.01&&Math.abs(u-x)<.01){if(Math.abs(c+M)<.1&&Math.abs(h+E)<.1&&Math.abs(u+x)<.1&&Math.abs(a+f+l-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const z=(a+1)/2,j=(f+1)/2,R=(l+1)/2,v=(c+M)/4,B=(h+E)/4,C=(u+x)/4;return z>j&&z>R?z<.01?(A=0,n=.707106781,i=.707106781):(A=Math.sqrt(z),n=v/A,i=B/A):j>R?j<.01?(A=.707106781,n=0,i=.707106781):(n=Math.sqrt(j),A=v/n,i=C/n):R<.01?(A=.707106781,n=.707106781,i=0):(i=Math.sqrt(R),A=B/i,n=C/i),this.set(A,n,i,e),this}let p=Math.sqrt((x-u)*(x-u)+(h-E)*(h-E)+(M-c)*(M-c));return Math.abs(p)<.001&&(p=1),this.x=(x-u)/p,this.y=(h-E)/p,this.z=(M-c)/p,this.w=Math.acos((a+f+l-1)/2),this}setFromMatrixPosition(q){const e=q.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(q){return this.x=Math.min(this.x,q.x),this.y=Math.min(this.y,q.y),this.z=Math.min(this.z,q.z),this.w=Math.min(this.w,q.w),this}max(q){return this.x=Math.max(this.x,q.x),this.y=Math.max(this.y,q.y),this.z=Math.max(this.z,q.z),this.w=Math.max(this.w,q.w),this}clamp(q,e){return this.x=de(this.x,q.x,e.x),this.y=de(this.y,q.y,e.y),this.z=de(this.z,q.z,e.z),this.w=de(this.w,q.w,e.w),this}clampScalar(q,e){return this.x=de(this.x,q,e),this.y=de(this.y,q,e),this.z=de(this.z,q,e),this.w=de(this.w,q,e),this}clampLength(q,e){const A=this.length();return this.divideScalar(A||1).multiplyScalar(de(A,q,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(q){return this.x*q.x+this.y*q.y+this.z*q.z+this.w*q.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(q){return this.normalize().multiplyScalar(q)}lerp(q,e){return this.x+=(q.x-this.x)*e,this.y+=(q.y-this.y)*e,this.z+=(q.z-this.z)*e,this.w+=(q.w-this.w)*e,this}lerpVectors(q,e,A){return this.x=q.x+(e.x-q.x)*A,this.y=q.y+(e.y-q.y)*A,this.z=q.z+(e.z-q.z)*A,this.w=q.w+(e.w-q.w)*A,this}equals(q){return q.x===this.x&&q.y===this.y&&q.z===this.z&&q.w===this.w}fromArray(q,e=0){return this.x=q[e],this.y=q[e+1],this.z=q[e+2],this.w=q[e+3],this}toArray(q=[],e=0){return q[e]=this.x,q[e+1]=this.y,q[e+2]=this.z,q[e+3]=this.w,q}fromBufferAttribute(q,e){return this.x=q.getX(e),this.y=q.getY(e),this.z=q.getZ(e),this.w=q.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class HM extends Ai{constructor(q=1,e=1,A={}){super(),A=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},A),this.isRenderTarget=!0,this.width=q,this.height=e,this.depth=A.depth,this.scissor=new Ye(0,0,q,e),this.scissorTest=!1,this.viewport=new Ye(0,0,q,e);const n={width:q,height:e,depth:A.depth},i=new ct(n);this.textures=[];const s=A.count;for(let r=0;r<s;r++)this.textures[r]=i.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(A),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=A.depthTexture,this.samples=A.samples,this.multiview=A.multiview}_setTextureOptions(q={}){const e={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};q.mapping!==void 0&&(e.mapping=q.mapping),q.wrapS!==void 0&&(e.wrapS=q.wrapS),q.wrapT!==void 0&&(e.wrapT=q.wrapT),q.wrapR!==void 0&&(e.wrapR=q.wrapR),q.magFilter!==void 0&&(e.magFilter=q.magFilter),q.minFilter!==void 0&&(e.minFilter=q.minFilter),q.format!==void 0&&(e.format=q.format),q.type!==void 0&&(e.type=q.type),q.anisotropy!==void 0&&(e.anisotropy=q.anisotropy),q.colorSpace!==void 0&&(e.colorSpace=q.colorSpace),q.flipY!==void 0&&(e.flipY=q.flipY),q.generateMipmaps!==void 0&&(e.generateMipmaps=q.generateMipmaps),q.internalFormat!==void 0&&(e.internalFormat=q.internalFormat);for(let A=0;A<this.textures.length;A++)this.textures[A].setValues(e)}get texture(){return this.textures[0]}set texture(q){this.textures[0]=q}set depthTexture(q){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),q!==null&&(q.renderTarget=this),this._depthTexture=q}get depthTexture(){return this._depthTexture}setSize(q,e,A=1){if(this.width!==q||this.height!==e||this.depth!==A){this.width=q,this.height=e,this.depth=A;for(let n=0,i=this.textures.length;n<i;n++)this.textures[n].image.width=q,this.textures[n].image.height=e,this.textures[n].image.depth=A,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,q,e),this.scissor.set(0,0,q,e)}clone(){return new this.constructor().copy(this)}copy(q){this.width=q.width,this.height=q.height,this.depth=q.depth,this.scissor.copy(q.scissor),this.scissorTest=q.scissorTest,this.viewport.copy(q.viewport),this.textures.length=0;for(let e=0,A=q.textures.length;e<A;e++){this.textures[e]=q.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},q.textures[e].image);this.textures[e].source=new er(n)}return this.depthBuffer=q.depthBuffer,this.stencilBuffer=q.stencilBuffer,this.resolveDepthBuffer=q.resolveDepthBuffer,this.resolveStencilBuffer=q.resolveStencilBuffer,q.depthTexture!==null&&(this.depthTexture=q.depthTexture.clone()),this.samples=q.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class WA extends HM{constructor(q=1,e=1,A={}){super(q,e,A),this.isWebGLRenderTarget=!0}}class Ch extends ct{constructor(q=null,e=1,A=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:q,width:e,height:A,depth:n},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=QA,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(q){this.layerUpdates.add(q)}clearLayerUpdates(){this.layerUpdates.clear()}}class UM extends ct{constructor(q=null,e=1,A=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:q,width:e,height:A,depth:n},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=QA,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mn{constructor(q=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=q,this.max=e}set(q,e){return this.min.copy(q),this.max.copy(e),this}setFromArray(q){this.makeEmpty();for(let e=0,A=q.length;e<A;e+=3)this.expandByPoint(Jt.fromArray(q,e));return this}setFromBufferAttribute(q){this.makeEmpty();for(let e=0,A=q.count;e<A;e++)this.expandByPoint(Jt.fromBufferAttribute(q,e));return this}setFromPoints(q){this.makeEmpty();for(let e=0,A=q.length;e<A;e++)this.expandByPoint(q[e]);return this}setFromCenterAndSize(q,e){const A=Jt.copy(e).multiplyScalar(.5);return this.min.copy(q).sub(A),this.max.copy(q).add(A),this}setFromObject(q,e=!1){return this.makeEmpty(),this.expandByObject(q,e)}clone(){return new this.constructor().copy(this)}copy(q){return this.min.copy(q.min),this.max.copy(q.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(q){return this.isEmpty()?q.set(0,0,0):q.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(q){return this.isEmpty()?q.set(0,0,0):q.subVectors(this.max,this.min)}expandByPoint(q){return this.min.min(q),this.max.max(q),this}expandByVector(q){return this.min.sub(q),this.max.add(q),this}expandByScalar(q){return this.min.addScalar(-q),this.max.addScalar(q),this}expandByObject(q,e=!1){q.updateWorldMatrix(!1,!1);const A=q.geometry;if(A!==void 0){const i=A.getAttribute("position");if(e===!0&&i!==void 0&&q.isInstancedMesh!==!0)for(let s=0,r=i.count;s<r;s++)q.isMesh===!0?q.getVertexPosition(s,Jt):Jt.fromBufferAttribute(i,s),Jt.applyMatrix4(q.matrixWorld),this.expandByPoint(Jt);else q.boundingBox!==void 0?(q.boundingBox===null&&q.computeBoundingBox(),qs.copy(q.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),qs.copy(A.boundingBox)),qs.applyMatrix4(q.matrixWorld),this.union(qs)}const n=q.children;for(let i=0,s=n.length;i<s;i++)this.expandByObject(n[i],e);return this}containsPoint(q){return q.x>=this.min.x&&q.x<=this.max.x&&q.y>=this.min.y&&q.y<=this.max.y&&q.z>=this.min.z&&q.z<=this.max.z}containsBox(q){return this.min.x<=q.min.x&&q.max.x<=this.max.x&&this.min.y<=q.min.y&&q.max.y<=this.max.y&&this.min.z<=q.min.z&&q.max.z<=this.max.z}getParameter(q,e){return e.set((q.x-this.min.x)/(this.max.x-this.min.x),(q.y-this.min.y)/(this.max.y-this.min.y),(q.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(q){return q.max.x>=this.min.x&&q.min.x<=this.max.x&&q.max.y>=this.min.y&&q.min.y<=this.max.y&&q.max.z>=this.min.z&&q.min.z<=this.max.z}intersectsSphere(q){return this.clampPoint(q.center,Jt),Jt.distanceToSquared(q.center)<=q.radius*q.radius}intersectsPlane(q){let e,A;return q.normal.x>0?(e=q.normal.x*this.min.x,A=q.normal.x*this.max.x):(e=q.normal.x*this.max.x,A=q.normal.x*this.min.x),q.normal.y>0?(e+=q.normal.y*this.min.y,A+=q.normal.y*this.max.y):(e+=q.normal.y*this.max.y,A+=q.normal.y*this.min.y),q.normal.z>0?(e+=q.normal.z*this.min.z,A+=q.normal.z*this.max.z):(e+=q.normal.z*this.max.z,A+=q.normal.z*this.min.z),e<=-q.constant&&A>=-q.constant}intersectsTriangle(q){if(this.isEmpty())return!1;this.getCenter(fi),es.subVectors(this.max,fi),pn.subVectors(q.a,fi),Gn.subVectors(q.b,fi),In.subVectors(q.c,fi),PA.subVectors(Gn,pn),BA.subVectors(In,Gn),_A.subVectors(pn,In);let e=[0,-PA.z,PA.y,0,-BA.z,BA.y,0,-_A.z,_A.y,PA.z,0,-PA.x,BA.z,0,-BA.x,_A.z,0,-_A.x,-PA.y,PA.x,0,-BA.y,BA.x,0,-_A.y,_A.x,0];return!Mr(e,pn,Gn,In,es)||(e=[1,0,0,0,1,0,0,0,1],!Mr(e,pn,Gn,In,es))?!1:(ts.crossVectors(PA,BA),e=[ts.x,ts.y,ts.z],Mr(e,pn,Gn,In,es))}clampPoint(q,e){return e.copy(q).clamp(this.min,this.max)}distanceToPoint(q){return this.clampPoint(q,Jt).distanceTo(q)}getBoundingSphere(q){return this.isEmpty()?q.makeEmpty():(this.getCenter(q.center),q.radius=this.getSize(Jt).length()*.5),q}intersect(q){return this.min.max(q.min),this.max.min(q.max),this.isEmpty()&&this.makeEmpty(),this}union(q){return this.min.min(q.min),this.max.max(q.max),this}applyMatrix4(q){return this.isEmpty()?this:(MA[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(q),MA[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(q),MA[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(q),MA[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(q),MA[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(q),MA[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(q),MA[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(q),MA[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(q),this.setFromPoints(MA),this)}translate(q){return this.min.add(q),this.max.add(q),this}equals(q){return q.min.equals(this.min)&&q.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(q){return this.min.fromArray(q.min),this.max.fromArray(q.max),this}}const MA=[new P,new P,new P,new P,new P,new P,new P,new P],Jt=new P,qs=new mn,pn=new P,Gn=new P,In=new P,PA=new P,BA=new P,_A=new P,fi=new P,es=new P,ts=new P,$A=new P;function Mr(t,q,e,A,n){for(let i=0,s=t.length-3;i<=s;i+=3){$A.fromArray(t,i);const r=n.x*Math.abs($A.x)+n.y*Math.abs($A.y)+n.z*Math.abs($A.z),o=q.dot($A),a=e.dot($A),c=A.dot($A);if(Math.max(-Math.max(o,a,c),Math.min(o,a,c))>r)return!1}return!0}const NM=new mn,Mi=new P,lr=new P;class LA{constructor(q=new P,e=-1){this.isSphere=!0,this.center=q,this.radius=e}set(q,e){return this.center.copy(q),this.radius=e,this}setFromPoints(q,e){const A=this.center;e!==void 0?A.copy(e):NM.setFromPoints(q).getCenter(A);let n=0;for(let i=0,s=q.length;i<s;i++)n=Math.max(n,A.distanceToSquared(q[i]));return this.radius=Math.sqrt(n),this}copy(q){return this.center.copy(q.center),this.radius=q.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(q){return q.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(q){return q.distanceTo(this.center)-this.radius}intersectsSphere(q){const e=this.radius+q.radius;return q.center.distanceToSquared(this.center)<=e*e}intersectsBox(q){return q.intersectsSphere(this)}intersectsPlane(q){return Math.abs(q.distanceToPoint(this.center))<=this.radius}clampPoint(q,e){const A=this.center.distanceToSquared(q);return e.copy(q),A>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(q){return this.isEmpty()?(q.makeEmpty(),q):(q.set(this.center,this.center),q.expandByScalar(this.radius),q)}applyMatrix4(q){return this.center.applyMatrix4(q),this.radius=this.radius*q.getMaxScaleOnAxis(),this}translate(q){return this.center.add(q),this}expandByPoint(q){if(this.isEmpty())return this.center.copy(q),this.radius=0,this;Mi.subVectors(q,this.center);const e=Mi.lengthSq();if(e>this.radius*this.radius){const A=Math.sqrt(e),n=(A-this.radius)*.5;this.center.addScaledVector(Mi,n/A),this.radius+=n}return this}union(q){return q.isEmpty()?this:this.isEmpty()?(this.copy(q),this):(this.center.equals(q.center)===!0?this.radius=Math.max(this.radius,q.radius):(lr.subVectors(q.center,this.center).setLength(q.radius),this.expandByPoint(Mi.copy(q.center).add(lr)),this.expandByPoint(Mi.copy(q.center).sub(lr))),this)}equals(q){return q.center.equals(this.center)&&q.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(q){return this.radius=q.radius,this.center.fromArray(q.center),this}}const lA=new P,ur=new P,As=new P,DA=new P,xr=new P,ns=new P,dr=new P;class tr{constructor(q=new P,e=new P(0,0,-1)){this.origin=q,this.direction=e}set(q,e){return this.origin.copy(q),this.direction.copy(e),this}copy(q){return this.origin.copy(q.origin),this.direction.copy(q.direction),this}at(q,e){return e.copy(this.origin).addScaledVector(this.direction,q)}lookAt(q){return this.direction.copy(q).sub(this.origin).normalize(),this}recast(q){return this.origin.copy(this.at(q,lA)),this}closestPointToPoint(q,e){e.subVectors(q,this.origin);const A=e.dot(this.direction);return A<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,A)}distanceToPoint(q){return Math.sqrt(this.distanceSqToPoint(q))}distanceSqToPoint(q){const e=lA.subVectors(q,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(q):(lA.copy(this.origin).addScaledVector(this.direction,e),lA.distanceToSquared(q))}distanceSqToSegment(q,e,A,n){ur.copy(q).add(e).multiplyScalar(.5),As.copy(e).sub(q).normalize(),DA.copy(this.origin).sub(ur);const i=q.distanceTo(e)*.5,s=-this.direction.dot(As),r=DA.dot(this.direction),o=-DA.dot(As),a=DA.lengthSq(),c=Math.abs(1-s*s);let h,M,f,u;if(c>0)if(h=s*o-r,M=s*r-o,u=i*c,h>=0)if(M>=-u)if(M<=u){const E=1/c;h*=E,M*=E,f=h*(h+s*M+2*r)+M*(s*h+M+2*o)+a}else M=i,h=Math.max(0,-(s*M+r)),f=-h*h+M*(M+2*o)+a;else M=-i,h=Math.max(0,-(s*M+r)),f=-h*h+M*(M+2*o)+a;else M<=-u?(h=Math.max(0,-(-s*i+r)),M=h>0?-i:Math.min(Math.max(-i,-o),i),f=-h*h+M*(M+2*o)+a):M<=u?(h=0,M=Math.min(Math.max(-i,-o),i),f=M*(M+2*o)+a):(h=Math.max(0,-(s*i+r)),M=h>0?i:Math.min(Math.max(-i,-o),i),f=-h*h+M*(M+2*o)+a);else M=s>0?-i:i,h=Math.max(0,-(s*M+r)),f=-h*h+M*(M+2*o)+a;return A&&A.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(ur).addScaledVector(As,M),f}intersectSphere(q,e){lA.subVectors(q.center,this.origin);const A=lA.dot(this.direction),n=lA.dot(lA)-A*A,i=q.radius*q.radius;if(n>i)return null;const s=Math.sqrt(i-n),r=A-s,o=A+s;return o<0?null:r<0?this.at(o,e):this.at(r,e)}intersectsSphere(q){return q.radius<0?!1:this.distanceSqToPoint(q.center)<=q.radius*q.radius}distanceToPlane(q){const e=q.normal.dot(this.direction);if(e===0)return q.distanceToPoint(this.origin)===0?0:null;const A=-(this.origin.dot(q.normal)+q.constant)/e;return A>=0?A:null}intersectPlane(q,e){const A=this.distanceToPlane(q);return A===null?null:this.at(A,e)}intersectsPlane(q){const e=q.distanceToPoint(this.origin);return e===0||q.normal.dot(this.direction)*e<0}intersectBox(q,e){let A,n,i,s,r,o;const a=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,M=this.origin;return a>=0?(A=(q.min.x-M.x)*a,n=(q.max.x-M.x)*a):(A=(q.max.x-M.x)*a,n=(q.min.x-M.x)*a),c>=0?(i=(q.min.y-M.y)*c,s=(q.max.y-M.y)*c):(i=(q.max.y-M.y)*c,s=(q.min.y-M.y)*c),A>s||i>n||((i>A||isNaN(A))&&(A=i),(s<n||isNaN(n))&&(n=s),h>=0?(r=(q.min.z-M.z)*h,o=(q.max.z-M.z)*h):(r=(q.max.z-M.z)*h,o=(q.min.z-M.z)*h),A>o||r>n)||((r>A||A!==A)&&(A=r),(o<n||n!==n)&&(n=o),n<0)?null:this.at(A>=0?A:n,e)}intersectsBox(q){return this.intersectBox(q,lA)!==null}intersectTriangle(q,e,A,n,i){xr.subVectors(e,q),ns.subVectors(A,q),dr.crossVectors(xr,ns);let s=this.direction.dot(dr),r;if(s>0){if(n)return null;r=1}else if(s<0)r=-1,s=-s;else return null;DA.subVectors(this.origin,q);const o=r*this.direction.dot(ns.crossVectors(DA,ns));if(o<0)return null;const a=r*this.direction.dot(xr.cross(DA));if(a<0||o+a>s)return null;const c=-r*DA.dot(dr);return c<0?null:this.at(c/s,i)}applyMatrix4(q){return this.origin.applyMatrix4(q),this.direction.transformDirection(q),this}equals(q){return q.origin.equals(this.origin)&&q.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(q,e,A,n,i,s,r,o,a,c,h,M,f,u,E,x){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],q!==void 0&&this.set(q,e,A,n,i,s,r,o,a,c,h,M,f,u,E,x)}set(q,e,A,n,i,s,r,o,a,c,h,M,f,u,E,x){const l=this.elements;return l[0]=q,l[4]=e,l[8]=A,l[12]=n,l[1]=i,l[5]=s,l[9]=r,l[13]=o,l[2]=a,l[6]=c,l[10]=h,l[14]=M,l[3]=f,l[7]=u,l[11]=E,l[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(q){const e=this.elements,A=q.elements;return e[0]=A[0],e[1]=A[1],e[2]=A[2],e[3]=A[3],e[4]=A[4],e[5]=A[5],e[6]=A[6],e[7]=A[7],e[8]=A[8],e[9]=A[9],e[10]=A[10],e[11]=A[11],e[12]=A[12],e[13]=A[13],e[14]=A[14],e[15]=A[15],this}copyPosition(q){const e=this.elements,A=q.elements;return e[12]=A[12],e[13]=A[13],e[14]=A[14],this}setFromMatrix3(q){const e=q.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(q,e,A){return q.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this}makeBasis(q,e,A){return this.set(q.x,e.x,A.x,0,q.y,e.y,A.y,0,q.z,e.z,A.z,0,0,0,0,1),this}extractRotation(q){const e=this.elements,A=q.elements,n=1/Yn.setFromMatrixColumn(q,0).length(),i=1/Yn.setFromMatrixColumn(q,1).length(),s=1/Yn.setFromMatrixColumn(q,2).length();return e[0]=A[0]*n,e[1]=A[1]*n,e[2]=A[2]*n,e[3]=0,e[4]=A[4]*i,e[5]=A[5]*i,e[6]=A[6]*i,e[7]=0,e[8]=A[8]*s,e[9]=A[9]*s,e[10]=A[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(q){const e=this.elements,A=q.x,n=q.y,i=q.z,s=Math.cos(A),r=Math.sin(A),o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),h=Math.sin(i);if(q.order==="XYZ"){const M=s*c,f=s*h,u=r*c,E=r*h;e[0]=o*c,e[4]=-o*h,e[8]=a,e[1]=f+u*a,e[5]=M-E*a,e[9]=-r*o,e[2]=E-M*a,e[6]=u+f*a,e[10]=s*o}else if(q.order==="YXZ"){const M=o*c,f=o*h,u=a*c,E=a*h;e[0]=M+E*r,e[4]=u*r-f,e[8]=s*a,e[1]=s*h,e[5]=s*c,e[9]=-r,e[2]=f*r-u,e[6]=E+M*r,e[10]=s*o}else if(q.order==="ZXY"){const M=o*c,f=o*h,u=a*c,E=a*h;e[0]=M-E*r,e[4]=-s*h,e[8]=u+f*r,e[1]=f+u*r,e[5]=s*c,e[9]=E-M*r,e[2]=-s*a,e[6]=r,e[10]=s*o}else if(q.order==="ZYX"){const M=s*c,f=s*h,u=r*c,E=r*h;e[0]=o*c,e[4]=u*a-f,e[8]=M*a+E,e[1]=o*h,e[5]=E*a+M,e[9]=f*a-u,e[2]=-a,e[6]=r*o,e[10]=s*o}else if(q.order==="YZX"){const M=s*o,f=s*a,u=r*o,E=r*a;e[0]=o*c,e[4]=E-M*h,e[8]=u*h+f,e[1]=h,e[5]=s*c,e[9]=-r*c,e[2]=-a*c,e[6]=f*h+u,e[10]=M-E*h}else if(q.order==="XZY"){const M=s*o,f=s*a,u=r*o,E=r*a;e[0]=o*c,e[4]=-h,e[8]=a*c,e[1]=M*h+E,e[5]=s*c,e[9]=f*h-u,e[2]=u*h-f,e[6]=r*c,e[10]=E*h+M}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(q){return this.compose(FM,q,yM)}lookAt(q,e,A){const n=this.elements;return Ct.subVectors(q,e),Ct.lengthSq()===0&&(Ct.z=1),Ct.normalize(),bA.crossVectors(A,Ct),bA.lengthSq()===0&&(Math.abs(A.z)===1?Ct.x+=1e-4:Ct.z+=1e-4,Ct.normalize(),bA.crossVectors(A,Ct)),bA.normalize(),is.crossVectors(Ct,bA),n[0]=bA.x,n[4]=is.x,n[8]=Ct.x,n[1]=bA.y,n[5]=is.y,n[9]=Ct.y,n[2]=bA.z,n[6]=is.z,n[10]=Ct.z,this}multiply(q){return this.multiplyMatrices(this,q)}premultiply(q){return this.multiplyMatrices(q,this)}multiplyMatrices(q,e){const A=q.elements,n=e.elements,i=this.elements,s=A[0],r=A[4],o=A[8],a=A[12],c=A[1],h=A[5],M=A[9],f=A[13],u=A[2],E=A[6],x=A[10],l=A[14],p=A[3],z=A[7],j=A[11],R=A[15],v=n[0],B=n[4],C=n[8],m=n[12],d=n[1],G=n[5],O=n[9],D=n[13],F=n[2],U=n[6],H=n[10],y=n[14],Q=n[3],sq=n[7],Mq=n[11],aq=n[15];return i[0]=s*v+r*d+o*F+a*Q,i[4]=s*B+r*G+o*U+a*sq,i[8]=s*C+r*O+o*H+a*Mq,i[12]=s*m+r*D+o*y+a*aq,i[1]=c*v+h*d+M*F+f*Q,i[5]=c*B+h*G+M*U+f*sq,i[9]=c*C+h*O+M*H+f*Mq,i[13]=c*m+h*D+M*y+f*aq,i[2]=u*v+E*d+x*F+l*Q,i[6]=u*B+E*G+x*U+l*sq,i[10]=u*C+E*O+x*H+l*Mq,i[14]=u*m+E*D+x*y+l*aq,i[3]=p*v+z*d+j*F+R*Q,i[7]=p*B+z*G+j*U+R*sq,i[11]=p*C+z*O+j*H+R*Mq,i[15]=p*m+z*D+j*y+R*aq,this}multiplyScalar(q){const e=this.elements;return e[0]*=q,e[4]*=q,e[8]*=q,e[12]*=q,e[1]*=q,e[5]*=q,e[9]*=q,e[13]*=q,e[2]*=q,e[6]*=q,e[10]*=q,e[14]*=q,e[3]*=q,e[7]*=q,e[11]*=q,e[15]*=q,this}determinant(){const q=this.elements,e=q[0],A=q[4],n=q[8],i=q[12],s=q[1],r=q[5],o=q[9],a=q[13],c=q[2],h=q[6],M=q[10],f=q[14],u=q[3],E=q[7],x=q[11],l=q[15];return u*(+i*o*h-n*a*h-i*r*M+A*a*M+n*r*f-A*o*f)+E*(+e*o*f-e*a*M+i*s*M-n*s*f+n*a*c-i*o*c)+x*(+e*a*h-e*r*f-i*s*h+A*s*f+i*r*c-A*a*c)+l*(-n*r*c-e*o*h+e*r*M+n*s*h-A*s*M+A*o*c)}transpose(){const q=this.elements;let e;return e=q[1],q[1]=q[4],q[4]=e,e=q[2],q[2]=q[8],q[8]=e,e=q[6],q[6]=q[9],q[9]=e,e=q[3],q[3]=q[12],q[12]=e,e=q[7],q[7]=q[13],q[13]=e,e=q[11],q[11]=q[14],q[14]=e,this}setPosition(q,e,A){const n=this.elements;return q.isVector3?(n[12]=q.x,n[13]=q.y,n[14]=q.z):(n[12]=q,n[13]=e,n[14]=A),this}invert(){const q=this.elements,e=q[0],A=q[1],n=q[2],i=q[3],s=q[4],r=q[5],o=q[6],a=q[7],c=q[8],h=q[9],M=q[10],f=q[11],u=q[12],E=q[13],x=q[14],l=q[15],p=h*x*a-E*M*a+E*o*f-r*x*f-h*o*l+r*M*l,z=u*M*a-c*x*a-u*o*f+s*x*f+c*o*l-s*M*l,j=c*E*a-u*h*a+u*r*f-s*E*f-c*r*l+s*h*l,R=u*h*o-c*E*o-u*r*M+s*E*M+c*r*x-s*h*x,v=e*p+A*z+n*j+i*R;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/v;return q[0]=p*B,q[1]=(E*M*i-h*x*i-E*n*f+A*x*f+h*n*l-A*M*l)*B,q[2]=(r*x*i-E*o*i+E*n*a-A*x*a-r*n*l+A*o*l)*B,q[3]=(h*o*i-r*M*i-h*n*a+A*M*a+r*n*f-A*o*f)*B,q[4]=z*B,q[5]=(c*x*i-u*M*i+u*n*f-e*x*f-c*n*l+e*M*l)*B,q[6]=(u*o*i-s*x*i-u*n*a+e*x*a+s*n*l-e*o*l)*B,q[7]=(s*M*i-c*o*i+c*n*a-e*M*a-s*n*f+e*o*f)*B,q[8]=j*B,q[9]=(u*h*i-c*E*i-u*A*f+e*E*f+c*A*l-e*h*l)*B,q[10]=(s*E*i-u*r*i+u*A*a-e*E*a-s*A*l+e*r*l)*B,q[11]=(c*r*i-s*h*i-c*A*a+e*h*a+s*A*f-e*r*f)*B,q[12]=R*B,q[13]=(c*E*n-u*h*n+u*A*M-e*E*M-c*A*x+e*h*x)*B,q[14]=(u*r*n-s*E*n-u*A*o+e*E*o+s*A*x-e*r*x)*B,q[15]=(s*h*n-c*r*n+c*A*o-e*h*o-s*A*M+e*r*M)*B,this}scale(q){const e=this.elements,A=q.x,n=q.y,i=q.z;return e[0]*=A,e[4]*=n,e[8]*=i,e[1]*=A,e[5]*=n,e[9]*=i,e[2]*=A,e[6]*=n,e[10]*=i,e[3]*=A,e[7]*=n,e[11]*=i,this}getMaxScaleOnAxis(){const q=this.elements,e=q[0]*q[0]+q[1]*q[1]+q[2]*q[2],A=q[4]*q[4]+q[5]*q[5]+q[6]*q[6],n=q[8]*q[8]+q[9]*q[9]+q[10]*q[10];return Math.sqrt(Math.max(e,A,n))}makeTranslation(q,e,A){return q.isVector3?this.set(1,0,0,q.x,0,1,0,q.y,0,0,1,q.z,0,0,0,1):this.set(1,0,0,q,0,1,0,e,0,0,1,A,0,0,0,1),this}makeRotationX(q){const e=Math.cos(q),A=Math.sin(q);return this.set(1,0,0,0,0,e,-A,0,0,A,e,0,0,0,0,1),this}makeRotationY(q){const e=Math.cos(q),A=Math.sin(q);return this.set(e,0,A,0,0,1,0,0,-A,0,e,0,0,0,0,1),this}makeRotationZ(q){const e=Math.cos(q),A=Math.sin(q);return this.set(e,-A,0,0,A,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(q,e){const A=Math.cos(e),n=Math.sin(e),i=1-A,s=q.x,r=q.y,o=q.z,a=i*s,c=i*r;return this.set(a*s+A,a*r-n*o,a*o+n*r,0,a*r+n*o,c*r+A,c*o-n*s,0,a*o-n*r,c*o+n*s,i*o*o+A,0,0,0,0,1),this}makeScale(q,e,A){return this.set(q,0,0,0,0,e,0,0,0,0,A,0,0,0,0,1),this}makeShear(q,e,A,n,i,s){return this.set(1,A,i,0,q,1,s,0,e,n,1,0,0,0,0,1),this}compose(q,e,A){const n=this.elements,i=e._x,s=e._y,r=e._z,o=e._w,a=i+i,c=s+s,h=r+r,M=i*a,f=i*c,u=i*h,E=s*c,x=s*h,l=r*h,p=o*a,z=o*c,j=o*h,R=A.x,v=A.y,B=A.z;return n[0]=(1-(E+l))*R,n[1]=(f+j)*R,n[2]=(u-z)*R,n[3]=0,n[4]=(f-j)*v,n[5]=(1-(M+l))*v,n[6]=(x+p)*v,n[7]=0,n[8]=(u+z)*B,n[9]=(x-p)*B,n[10]=(1-(M+E))*B,n[11]=0,n[12]=q.x,n[13]=q.y,n[14]=q.z,n[15]=1,this}decompose(q,e,A){const n=this.elements;let i=Yn.set(n[0],n[1],n[2]).length();const s=Yn.set(n[4],n[5],n[6]).length(),r=Yn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(i=-i),q.x=n[12],q.y=n[13],q.z=n[14],Wt.copy(this);const a=1/i,c=1/s,h=1/r;return Wt.elements[0]*=a,Wt.elements[1]*=a,Wt.elements[2]*=a,Wt.elements[4]*=c,Wt.elements[5]*=c,Wt.elements[6]*=c,Wt.elements[8]*=h,Wt.elements[9]*=h,Wt.elements[10]*=h,e.setFromRotationMatrix(Wt),A.x=i,A.y=s,A.z=r,this}makePerspective(q,e,A,n,i,s,r=oA,o=!1){const a=this.elements,c=2*i/(e-q),h=2*i/(A-n),M=(e+q)/(e-q),f=(A+n)/(A-n);let u,E;if(o)u=i/(s-i),E=s*i/(s-i);else if(r===oA)u=-(s+i)/(s-i),E=-2*s*i/(s-i);else if(r===ks)u=-s/(s-i),E=-s*i/(s-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return a[0]=c,a[4]=0,a[8]=M,a[12]=0,a[1]=0,a[5]=h,a[9]=f,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=E,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(q,e,A,n,i,s,r=oA,o=!1){const a=this.elements,c=2/(e-q),h=2/(A-n),M=-(e+q)/(e-q),f=-(A+n)/(A-n);let u,E;if(o)u=1/(s-i),E=s/(s-i);else if(r===oA)u=-2/(s-i),E=-(s+i)/(s-i);else if(r===ks)u=-1/(s-i),E=-i/(s-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return a[0]=c,a[4]=0,a[8]=0,a[12]=M,a[1]=0,a[5]=h,a[9]=0,a[13]=f,a[2]=0,a[6]=0,a[10]=u,a[14]=E,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(q){const e=this.elements,A=q.elements;for(let n=0;n<16;n++)if(e[n]!==A[n])return!1;return!0}fromArray(q,e=0){for(let A=0;A<16;A++)this.elements[A]=q[A+e];return this}toArray(q=[],e=0){const A=this.elements;return q[e]=A[0],q[e+1]=A[1],q[e+2]=A[2],q[e+3]=A[3],q[e+4]=A[4],q[e+5]=A[5],q[e+6]=A[6],q[e+7]=A[7],q[e+8]=A[8],q[e+9]=A[9],q[e+10]=A[10],q[e+11]=A[11],q[e+12]=A[12],q[e+13]=A[13],q[e+14]=A[14],q[e+15]=A[15],q}}const Yn=new P,Wt=new ge,FM=new P(0,0,0),yM=new P(1,1,1),bA=new P,is=new P,Ct=new P,Wa=new ge,La=new eA;class xt{constructor(q=0,e=0,A=0,n=xt.DEFAULT_ORDER){this.isEuler=!0,this._x=q,this._y=e,this._z=A,this._order=n}get x(){return this._x}set x(q){this._x=q,this._onChangeCallback()}get y(){return this._y}set y(q){this._y=q,this._onChangeCallback()}get z(){return this._z}set z(q){this._z=q,this._onChangeCallback()}get order(){return this._order}set order(q){this._order=q,this._onChangeCallback()}set(q,e,A,n=this._order){return this._x=q,this._y=e,this._z=A,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(q){return this._x=q._x,this._y=q._y,this._z=q._z,this._order=q._order,this._onChangeCallback(),this}setFromRotationMatrix(q,e=this._order,A=!0){const n=q.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],h=n[2],M=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(de(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,i)):(this._x=Math.atan2(M,a),this._z=0);break;case"YXZ":this._x=Math.asin(-de(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(o,a)):(this._y=Math.atan2(-h,i),this._z=0);break;case"ZXY":this._x=Math.asin(de(M,-1,1)),Math.abs(M)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._y=0,this._z=Math.atan2(o,i));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(M,f),this._z=Math.atan2(o,i)):(this._x=0,this._z=Math.atan2(-s,a));break;case"YZX":this._z=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,a),this._y=Math.atan2(-h,i)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-de(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(M,a),this._y=Math.atan2(r,i)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,A===!0&&this._onChangeCallback(),this}setFromQuaternion(q,e,A){return Wa.makeRotationFromQuaternion(q),this.setFromRotationMatrix(Wa,e,A)}setFromVector3(q,e=this._order){return this.set(q.x,q.y,q.z,e)}reorder(q){return La.setFromEuler(this),this.setFromQuaternion(La,q)}equals(q){return q._x===this._x&&q._y===this._y&&q._z===this._z&&q._order===this._order}fromArray(q){return this._x=q[0],this._y=q[1],this._z=q[2],q[3]!==void 0&&(this._order=q[3]),this._onChangeCallback(),this}toArray(q=[],e=0){return q[e]=this._x,q[e+1]=this._y,q[e+2]=this._z,q[e+3]=this._order,q}_onChange(q){return this._onChangeCallback=q,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xt.DEFAULT_ORDER="XYZ";class xa{constructor(){this.mask=1}set(q){this.mask=(1<<q|0)>>>0}enable(q){this.mask|=1<<q|0}enableAll(){this.mask=-1}toggle(q){this.mask^=1<<q|0}disable(q){this.mask&=~(1<<q|0)}disableAll(){this.mask=0}test(q){return(this.mask&q.mask)!==0}isEnabled(q){return(this.mask&(1<<q|0))!==0}}let QM=0;const Za=new P,vn=new eA,uA=new ge,ss=new P,li=new P,kM=new P,TM=new eA,Xa=new P(1,0,0),Va=new P(0,1,0),_a=new P(0,0,1),$a={type:"added"},KM={type:"removed"},wn={type:"childadded",child:null},Er={type:"childremoved",child:null};class pe extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:QM++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pe.DEFAULT_UP.clone();const q=new P,e=new xt,A=new eA,n=new P(1,1,1);function i(){A.setFromEuler(e,!1)}function s(){e.setFromQuaternion(A,void 0,!1)}e._onChange(i),A._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:q},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ge},normalMatrix:{value:new Me}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(q){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(q),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(q){return this.quaternion.premultiply(q),this}setRotationFromAxisAngle(q,e){this.quaternion.setFromAxisAngle(q,e)}setRotationFromEuler(q){this.quaternion.setFromEuler(q,!0)}setRotationFromMatrix(q){this.quaternion.setFromRotationMatrix(q)}setRotationFromQuaternion(q){this.quaternion.copy(q)}rotateOnAxis(q,e){return vn.setFromAxisAngle(q,e),this.quaternion.multiply(vn),this}rotateOnWorldAxis(q,e){return vn.setFromAxisAngle(q,e),this.quaternion.premultiply(vn),this}rotateX(q){return this.rotateOnAxis(Xa,q)}rotateY(q){return this.rotateOnAxis(Va,q)}rotateZ(q){return this.rotateOnAxis(_a,q)}translateOnAxis(q,e){return Za.copy(q).applyQuaternion(this.quaternion),this.position.add(Za.multiplyScalar(e)),this}translateX(q){return this.translateOnAxis(Xa,q)}translateY(q){return this.translateOnAxis(Va,q)}translateZ(q){return this.translateOnAxis(_a,q)}localToWorld(q){return this.updateWorldMatrix(!0,!1),q.applyMatrix4(this.matrixWorld)}worldToLocal(q){return this.updateWorldMatrix(!0,!1),q.applyMatrix4(uA.copy(this.matrixWorld).invert())}lookAt(q,e,A){q.isVector3?ss.copy(q):ss.set(q,e,A);const n=this.parent;this.updateWorldMatrix(!0,!1),li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?uA.lookAt(li,ss,this.up):uA.lookAt(ss,li,this.up),this.quaternion.setFromRotationMatrix(uA),n&&(uA.extractRotation(n.matrixWorld),vn.setFromRotationMatrix(uA),this.quaternion.premultiply(vn.invert()))}add(q){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return q===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",q),this):(q&&q.isObject3D?(q.removeFromParent(),q.parent=this,this.children.push(q),q.dispatchEvent($a),wn.child=q,this.dispatchEvent(wn),wn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",q),this)}remove(q){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}const e=this.children.indexOf(q);return e!==-1&&(q.parent=null,this.children.splice(e,1),q.dispatchEvent(KM),Er.child=q,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){const q=this.parent;return q!==null&&q.remove(this),this}clear(){return this.remove(...this.children)}attach(q){return this.updateWorldMatrix(!0,!1),uA.copy(this.matrixWorld).invert(),q.parent!==null&&(q.parent.updateWorldMatrix(!0,!1),uA.multiply(q.parent.matrixWorld)),q.applyMatrix4(uA),q.removeFromParent(),q.parent=this,this.children.push(q),q.updateWorldMatrix(!1,!0),q.dispatchEvent($a),wn.child=q,this.dispatchEvent(wn),wn.child=null,this}getObjectById(q){return this.getObjectByProperty("id",q)}getObjectByName(q){return this.getObjectByProperty("name",q)}getObjectByProperty(q,e){if(this[q]===e)return this;for(let A=0,n=this.children.length;A<n;A++){const s=this.children[A].getObjectByProperty(q,e);if(s!==void 0)return s}}getObjectsByProperty(q,e,A=[]){this[q]===e&&A.push(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].getObjectsByProperty(q,e,A);return A}getWorldPosition(q){return this.updateWorldMatrix(!0,!1),q.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(q){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,q,kM),q}getWorldScale(q){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,TM,q),q}getWorldDirection(q){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return q.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(q){q(this);const e=this.children;for(let A=0,n=e.length;A<n;A++)e[A].traverse(q)}traverseVisible(q){if(this.visible===!1)return;q(this);const e=this.children;for(let A=0,n=e.length;A<n;A++)e[A].traverseVisible(q)}traverseAncestors(q){const e=this.parent;e!==null&&(q(e),e.traverseAncestors(q))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(q){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||q)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,q=!0);const e=this.children;for(let A=0,n=e.length;A<n;A++)e[A].updateMatrixWorld(q)}updateWorldMatrix(q,e){const A=this.parent;if(q===!0&&A!==null&&A.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateWorldMatrix(!1,!0)}}toJSON(q){const e=q===void 0||typeof q=="string",A={};e&&(q={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(r=>({...r})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(q),n.indirectTexture=this._indirectTexture.toJSON(q),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(q)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function i(r,o){return r[o.uuid]===void 0&&(r[o.uuid]=o.toJSON(q)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(q).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(q).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=i(q.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const o=r.shapes;if(Array.isArray(o))for(let a=0,c=o.length;a<c;a++){const h=o[a];i(q.shapes,h)}else i(q.shapes,o)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(q.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let o=0,a=this.material.length;o<a;o++)r.push(i(q.materials,this.material[o]));n.material=r}else n.material=i(q.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(q).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const o=this.animations[r];n.animations.push(i(q.animations,o))}}if(e){const r=s(q.geometries),o=s(q.materials),a=s(q.textures),c=s(q.images),h=s(q.shapes),M=s(q.skeletons),f=s(q.animations),u=s(q.nodes);r.length>0&&(A.geometries=r),o.length>0&&(A.materials=o),a.length>0&&(A.textures=a),c.length>0&&(A.images=c),h.length>0&&(A.shapes=h),M.length>0&&(A.skeletons=M),f.length>0&&(A.animations=f),u.length>0&&(A.nodes=u)}return A.object=n,A;function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}}clone(q){return new this.constructor().copy(this,q)}copy(q,e=!0){if(this.name=q.name,this.up.copy(q.up),this.position.copy(q.position),this.rotation.order=q.rotation.order,this.quaternion.copy(q.quaternion),this.scale.copy(q.scale),this.matrix.copy(q.matrix),this.matrixWorld.copy(q.matrixWorld),this.matrixAutoUpdate=q.matrixAutoUpdate,this.matrixWorldAutoUpdate=q.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=q.matrixWorldNeedsUpdate,this.layers.mask=q.layers.mask,this.visible=q.visible,this.castShadow=q.castShadow,this.receiveShadow=q.receiveShadow,this.frustumCulled=q.frustumCulled,this.renderOrder=q.renderOrder,this.animations=q.animations.slice(),this.userData=JSON.parse(JSON.stringify(q.userData)),e===!0)for(let A=0;A<q.children.length;A++){const n=q.children[A];this.add(n.clone())}return this}}pe.DEFAULT_UP=new P(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Lt=new P,xA=new P,mr=new P,dA=new P,Rn=new P,Cn=new P,qc=new P,jr=new P,gr=new P,zr=new P,pr=new Ye,Gr=new Ye,Ir=new Ye;class Zt{constructor(q=new P,e=new P,A=new P){this.a=q,this.b=e,this.c=A}static getNormal(q,e,A,n){n.subVectors(A,e),Lt.subVectors(q,e),n.cross(Lt);const i=n.lengthSq();return i>0?n.multiplyScalar(1/Math.sqrt(i)):n.set(0,0,0)}static getBarycoord(q,e,A,n,i){Lt.subVectors(n,e),xA.subVectors(A,e),mr.subVectors(q,e);const s=Lt.dot(Lt),r=Lt.dot(xA),o=Lt.dot(mr),a=xA.dot(xA),c=xA.dot(mr),h=s*a-r*r;if(h===0)return i.set(0,0,0),null;const M=1/h,f=(a*o-r*c)*M,u=(s*c-r*o)*M;return i.set(1-f-u,u,f)}static containsPoint(q,e,A,n){return this.getBarycoord(q,e,A,n,dA)===null?!1:dA.x>=0&&dA.y>=0&&dA.x+dA.y<=1}static getInterpolation(q,e,A,n,i,s,r,o){return this.getBarycoord(q,e,A,n,dA)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(i,dA.x),o.addScaledVector(s,dA.y),o.addScaledVector(r,dA.z),o)}static getInterpolatedAttribute(q,e,A,n,i,s){return pr.setScalar(0),Gr.setScalar(0),Ir.setScalar(0),pr.fromBufferAttribute(q,e),Gr.fromBufferAttribute(q,A),Ir.fromBufferAttribute(q,n),s.setScalar(0),s.addScaledVector(pr,i.x),s.addScaledVector(Gr,i.y),s.addScaledVector(Ir,i.z),s}static isFrontFacing(q,e,A,n){return Lt.subVectors(A,e),xA.subVectors(q,e),Lt.cross(xA).dot(n)<0}set(q,e,A){return this.a.copy(q),this.b.copy(e),this.c.copy(A),this}setFromPointsAndIndices(q,e,A,n){return this.a.copy(q[e]),this.b.copy(q[A]),this.c.copy(q[n]),this}setFromAttributeAndIndices(q,e,A,n){return this.a.fromBufferAttribute(q,e),this.b.fromBufferAttribute(q,A),this.c.fromBufferAttribute(q,n),this}clone(){return new this.constructor().copy(this)}copy(q){return this.a.copy(q.a),this.b.copy(q.b),this.c.copy(q.c),this}getArea(){return Lt.subVectors(this.c,this.b),xA.subVectors(this.a,this.b),Lt.cross(xA).length()*.5}getMidpoint(q){return q.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(q){return Zt.getNormal(this.a,this.b,this.c,q)}getPlane(q){return q.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(q,e){return Zt.getBarycoord(q,this.a,this.b,this.c,e)}getInterpolation(q,e,A,n,i){return Zt.getInterpolation(q,this.a,this.b,this.c,e,A,n,i)}containsPoint(q){return Zt.containsPoint(q,this.a,this.b,this.c)}isFrontFacing(q){return Zt.isFrontFacing(this.a,this.b,this.c,q)}intersectsBox(q){return q.intersectsTriangle(this)}closestPointToPoint(q,e){const A=this.a,n=this.b,i=this.c;let s,r;Rn.subVectors(n,A),Cn.subVectors(i,A),jr.subVectors(q,A);const o=Rn.dot(jr),a=Cn.dot(jr);if(o<=0&&a<=0)return e.copy(A);gr.subVectors(q,n);const c=Rn.dot(gr),h=Cn.dot(gr);if(c>=0&&h<=c)return e.copy(n);const M=o*h-c*a;if(M<=0&&o>=0&&c<=0)return s=o/(o-c),e.copy(A).addScaledVector(Rn,s);zr.subVectors(q,i);const f=Rn.dot(zr),u=Cn.dot(zr);if(u>=0&&f<=u)return e.copy(i);const E=f*a-o*u;if(E<=0&&a>=0&&u<=0)return r=a/(a-u),e.copy(A).addScaledVector(Cn,r);const x=c*u-f*h;if(x<=0&&h-c>=0&&f-u>=0)return qc.subVectors(i,n),r=(h-c)/(h-c+(f-u)),e.copy(n).addScaledVector(qc,r);const l=1/(x+E+M);return s=E*l,r=M*l,e.copy(A).addScaledVector(Rn,s).addScaledVector(Cn,r)}equals(q){return q.a.equals(this.a)&&q.b.equals(this.b)&&q.c.equals(this.c)}}const Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},HA={h:0,s:0,l:0},rs={h:0,s:0,l:0};function Yr(t,q,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?t+(q-t)*6*e:e<1/2?q:e<2/3?t+(q-t)*6*(2/3-e):t}class _q{constructor(q,e,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(q,e,A)}set(q,e,A){if(e===void 0&&A===void 0){const n=q;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(q,e,A);return this}setScalar(q){return this.r=q,this.g=q,this.b=q,this}setHex(q,e=We){return q=Math.floor(q),this.r=(q>>16&255)/255,this.g=(q>>8&255)/255,this.b=(q&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(q,e,A,n=Ie.workingColorSpace){return this.r=q,this.g=e,this.b=A,Ie.colorSpaceToWorking(this,n),this}setHSL(q,e,A,n=Ie.workingColorSpace){if(q=ua(q,1),e=de(e,0,1),A=de(A,0,1),e===0)this.r=this.g=this.b=A;else{const i=A<=.5?A*(1+e):A+e-A*e,s=2*A-i;this.r=Yr(s,i,q+1/3),this.g=Yr(s,i,q),this.b=Yr(s,i,q-1/3)}return Ie.colorSpaceToWorking(this,n),this}setStyle(q,e=We){function A(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+q+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(q)){let i;const s=n[1],r=n[2];switch(s){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return A(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return A(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,e);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return A(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+q)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(q)){const i=n[1],s=i.length;if(s===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(i,16),e);console.warn("THREE.Color: Invalid hex color "+q)}else if(q&&q.length>0)return this.setColorName(q,e);return this}setColorName(q,e=We){const A=Sh[q.toLowerCase()];return A!==void 0?this.setHex(A,e):console.warn("THREE.Color: Unknown color "+q),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(q){return this.r=q.r,this.g=q.g,this.b=q.b,this}copySRGBToLinear(q){return this.r=YA(q.r),this.g=YA(q.g),this.b=YA(q.b),this}copyLinearToSRGB(q){return this.r=Kn(q.r),this.g=Kn(q.g),this.b=Kn(q.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(q=We){return Ie.workingToColorSpace(Mt.copy(this),q),Math.round(de(Mt.r*255,0,255))*65536+Math.round(de(Mt.g*255,0,255))*256+Math.round(de(Mt.b*255,0,255))}getHexString(q=We){return("000000"+this.getHex(q).toString(16)).slice(-6)}getHSL(q,e=Ie.workingColorSpace){Ie.workingToColorSpace(Mt.copy(this),e);const A=Mt.r,n=Mt.g,i=Mt.b,s=Math.max(A,n,i),r=Math.min(A,n,i);let o,a;const c=(r+s)/2;if(r===s)o=0,a=0;else{const h=s-r;switch(a=c<=.5?h/(s+r):h/(2-s-r),s){case A:o=(n-i)/h+(n<i?6:0);break;case n:o=(i-A)/h+2;break;case i:o=(A-n)/h+4;break}o/=6}return q.h=o,q.s=a,q.l=c,q}getRGB(q,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Mt.copy(this),e),q.r=Mt.r,q.g=Mt.g,q.b=Mt.b,q}getStyle(q=We){Ie.workingToColorSpace(Mt.copy(this),q);const e=Mt.r,A=Mt.g,n=Mt.b;return q!==We?`color(${q} ${e.toFixed(3)} ${A.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(A*255)},${Math.round(n*255)})`}offsetHSL(q,e,A){return this.getHSL(HA),this.setHSL(HA.h+q,HA.s+e,HA.l+A)}add(q){return this.r+=q.r,this.g+=q.g,this.b+=q.b,this}addColors(q,e){return this.r=q.r+e.r,this.g=q.g+e.g,this.b=q.b+e.b,this}addScalar(q){return this.r+=q,this.g+=q,this.b+=q,this}sub(q){return this.r=Math.max(0,this.r-q.r),this.g=Math.max(0,this.g-q.g),this.b=Math.max(0,this.b-q.b),this}multiply(q){return this.r*=q.r,this.g*=q.g,this.b*=q.b,this}multiplyScalar(q){return this.r*=q,this.g*=q,this.b*=q,this}lerp(q,e){return this.r+=(q.r-this.r)*e,this.g+=(q.g-this.g)*e,this.b+=(q.b-this.b)*e,this}lerpColors(q,e,A){return this.r=q.r+(e.r-q.r)*A,this.g=q.g+(e.g-q.g)*A,this.b=q.b+(e.b-q.b)*A,this}lerpHSL(q,e){this.getHSL(HA),q.getHSL(rs);const A=Si(HA.h,rs.h,e),n=Si(HA.s,rs.s,e),i=Si(HA.l,rs.l,e);return this.setHSL(A,n,i),this}setFromVector3(q){return this.r=q.x,this.g=q.y,this.b=q.z,this}applyMatrix3(q){const e=this.r,A=this.g,n=this.b,i=q.elements;return this.r=i[0]*e+i[3]*A+i[6]*n,this.g=i[1]*e+i[4]*A+i[7]*n,this.b=i[2]*e+i[5]*A+i[8]*n,this}equals(q){return q.r===this.r&&q.g===this.g&&q.b===this.b}fromArray(q,e=0){return this.r=q[e],this.g=q[e+1],this.b=q[e+2],this}toArray(q=[],e=0){return q[e]=this.r,q[e+1]=this.g,q[e+2]=this.b,q}fromBufferAttribute(q,e){return this.r=q.getX(e),this.g=q.getY(e),this.b=q.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mt=new _q;_q.NAMES=Sh;let JM=0;class aA extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JM++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=hn,this.side=wA,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eo,this.blendDst=to,this.blendEquation=on,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _q(0,0,0),this.blendAlpha=0,this.depthFunc=Ln,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Na,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gn,this.stencilZFail=gn,this.stencilZPass=gn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(q){this._alphaTest>0!=q>0&&this.version++,this._alphaTest=q}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(q){if(q!==void 0)for(const e in q){const A=q[e];if(A===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(A):n&&n.isVector3&&A&&A.isVector3?n.copy(A):this[e]=A}}toJSON(q){const e=q===void 0||typeof q=="string";e&&(q={textures:{},images:{}});const A={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.color&&this.color.isColor&&(A.color=this.color.getHex()),this.roughness!==void 0&&(A.roughness=this.roughness),this.metalness!==void 0&&(A.metalness=this.metalness),this.sheen!==void 0&&(A.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(A.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(A.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(A.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(A.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(A.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(A.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(A.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(A.shininess=this.shininess),this.clearcoat!==void 0&&(A.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(A.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(A.clearcoatMap=this.clearcoatMap.toJSON(q).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(A.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(q).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(A.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(q).uuid,A.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(A.sheenColorMap=this.sheenColorMap.toJSON(q).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(A.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(q).uuid),this.dispersion!==void 0&&(A.dispersion=this.dispersion),this.iridescence!==void 0&&(A.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(A.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(A.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(A.iridescenceMap=this.iridescenceMap.toJSON(q).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(A.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(q).uuid),this.anisotropy!==void 0&&(A.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(A.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(A.anisotropyMap=this.anisotropyMap.toJSON(q).uuid),this.map&&this.map.isTexture&&(A.map=this.map.toJSON(q).uuid),this.matcap&&this.matcap.isTexture&&(A.matcap=this.matcap.toJSON(q).uuid),this.alphaMap&&this.alphaMap.isTexture&&(A.alphaMap=this.alphaMap.toJSON(q).uuid),this.lightMap&&this.lightMap.isTexture&&(A.lightMap=this.lightMap.toJSON(q).uuid,A.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(A.aoMap=this.aoMap.toJSON(q).uuid,A.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(A.bumpMap=this.bumpMap.toJSON(q).uuid,A.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(A.normalMap=this.normalMap.toJSON(q).uuid,A.normalMapType=this.normalMapType,A.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(A.displacementMap=this.displacementMap.toJSON(q).uuid,A.displacementScale=this.displacementScale,A.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(A.roughnessMap=this.roughnessMap.toJSON(q).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(A.metalnessMap=this.metalnessMap.toJSON(q).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(A.emissiveMap=this.emissiveMap.toJSON(q).uuid),this.specularMap&&this.specularMap.isTexture&&(A.specularMap=this.specularMap.toJSON(q).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(A.specularIntensityMap=this.specularIntensityMap.toJSON(q).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(A.specularColorMap=this.specularColorMap.toJSON(q).uuid),this.envMap&&this.envMap.isTexture&&(A.envMap=this.envMap.toJSON(q).uuid,this.combine!==void 0&&(A.combine=this.combine)),this.envMapRotation!==void 0&&(A.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(A.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(A.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(A.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(A.gradientMap=this.gradientMap.toJSON(q).uuid),this.transmission!==void 0&&(A.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(A.transmissionMap=this.transmissionMap.toJSON(q).uuid),this.thickness!==void 0&&(A.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(A.thicknessMap=this.thicknessMap.toJSON(q).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(A.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(A.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(A.size=this.size),this.shadowSide!==null&&(A.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(A.sizeAttenuation=this.sizeAttenuation),this.blending!==hn&&(A.blending=this.blending),this.side!==wA&&(A.side=this.side),this.vertexColors===!0&&(A.vertexColors=!0),this.opacity<1&&(A.opacity=this.opacity),this.transparent===!0&&(A.transparent=!0),this.blendSrc!==eo&&(A.blendSrc=this.blendSrc),this.blendDst!==to&&(A.blendDst=this.blendDst),this.blendEquation!==on&&(A.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(A.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(A.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(A.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(A.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(A.blendAlpha=this.blendAlpha),this.depthFunc!==Ln&&(A.depthFunc=this.depthFunc),this.depthTest===!1&&(A.depthTest=this.depthTest),this.depthWrite===!1&&(A.depthWrite=this.depthWrite),this.colorWrite===!1&&(A.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(A.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Na&&(A.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(A.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(A.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gn&&(A.stencilFail=this.stencilFail),this.stencilZFail!==gn&&(A.stencilZFail=this.stencilZFail),this.stencilZPass!==gn&&(A.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(A.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(A.rotation=this.rotation),this.polygonOffset===!0&&(A.polygonOffset=!0),this.polygonOffsetFactor!==0&&(A.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(A.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(A.linewidth=this.linewidth),this.dashSize!==void 0&&(A.dashSize=this.dashSize),this.gapSize!==void 0&&(A.gapSize=this.gapSize),this.scale!==void 0&&(A.scale=this.scale),this.dithering===!0&&(A.dithering=!0),this.alphaTest>0&&(A.alphaTest=this.alphaTest),this.alphaHash===!0&&(A.alphaHash=!0),this.alphaToCoverage===!0&&(A.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(A.premultipliedAlpha=!0),this.forceSinglePass===!0&&(A.forceSinglePass=!0),this.wireframe===!0&&(A.wireframe=!0),this.wireframeLinewidth>1&&(A.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(A.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(A.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(A.flatShading=!0),this.visible===!1&&(A.visible=!1),this.toneMapped===!1&&(A.toneMapped=!1),this.fog===!1&&(A.fog=!1),Object.keys(this.userData).length>0&&(A.userData=this.userData);function n(i){const s=[];for(const r in i){const o=i[r];delete o.metadata,s.push(o)}return s}if(e){const i=n(q.textures),s=n(q.images);i.length>0&&(A.textures=i),s.length>0&&(A.images=s)}return A}clone(){return new this.constructor().copy(this)}copy(q){this.name=q.name,this.blending=q.blending,this.side=q.side,this.vertexColors=q.vertexColors,this.opacity=q.opacity,this.transparent=q.transparent,this.blendSrc=q.blendSrc,this.blendDst=q.blendDst,this.blendEquation=q.blendEquation,this.blendSrcAlpha=q.blendSrcAlpha,this.blendDstAlpha=q.blendDstAlpha,this.blendEquationAlpha=q.blendEquationAlpha,this.blendColor.copy(q.blendColor),this.blendAlpha=q.blendAlpha,this.depthFunc=q.depthFunc,this.depthTest=q.depthTest,this.depthWrite=q.depthWrite,this.stencilWriteMask=q.stencilWriteMask,this.stencilFunc=q.stencilFunc,this.stencilRef=q.stencilRef,this.stencilFuncMask=q.stencilFuncMask,this.stencilFail=q.stencilFail,this.stencilZFail=q.stencilZFail,this.stencilZPass=q.stencilZPass,this.stencilWrite=q.stencilWrite;const e=q.clippingPlanes;let A=null;if(e!==null){const n=e.length;A=new Array(n);for(let i=0;i!==n;++i)A[i]=e[i].clone()}return this.clippingPlanes=A,this.clipIntersection=q.clipIntersection,this.clipShadows=q.clipShadows,this.shadowSide=q.shadowSide,this.colorWrite=q.colorWrite,this.precision=q.precision,this.polygonOffset=q.polygonOffset,this.polygonOffsetFactor=q.polygonOffsetFactor,this.polygonOffsetUnits=q.polygonOffsetUnits,this.dithering=q.dithering,this.alphaTest=q.alphaTest,this.alphaHash=q.alphaHash,this.alphaToCoverage=q.alphaToCoverage,this.premultipliedAlpha=q.premultipliedAlpha,this.forceSinglePass=q.forceSinglePass,this.visible=q.visible,this.toneMapped=q.toneMapped,this.userData=JSON.parse(JSON.stringify(q.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(q){q===!0&&this.version++}}class ZA extends aA{constructor(q){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xt,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(q)}copy(q){return super.copy(q),this.color.copy(q.color),this.map=q.map,this.lightMap=q.lightMap,this.lightMapIntensity=q.lightMapIntensity,this.aoMap=q.aoMap,this.aoMapIntensity=q.aoMapIntensity,this.specularMap=q.specularMap,this.alphaMap=q.alphaMap,this.envMap=q.envMap,this.envMapRotation.copy(q.envMapRotation),this.combine=q.combine,this.reflectivity=q.reflectivity,this.refractionRatio=q.refractionRatio,this.wireframe=q.wireframe,this.wireframeLinewidth=q.wireframeLinewidth,this.wireframeLinecap=q.wireframeLinecap,this.wireframeLinejoin=q.wireframeLinejoin,this.fog=q.fog,this}}const Xe=new P,os=new ee;let WM=0;class _e{constructor(q,e,A=!1){if(Array.isArray(q))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:WM++}),this.name="",this.array=q,this.itemSize=e,this.count=q!==void 0?q.length/e:0,this.normalized=A,this.usage=Fa,this.updateRanges=[],this.gpuType=rA,this.version=0}onUploadCallback(){}set needsUpdate(q){q===!0&&this.version++}setUsage(q){return this.usage=q,this}addUpdateRange(q,e){this.updateRanges.push({start:q,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(q){return this.name=q.name,this.array=new q.array.constructor(q.array),this.itemSize=q.itemSize,this.count=q.count,this.normalized=q.normalized,this.usage=q.usage,this.gpuType=q.gpuType,this}copyAt(q,e,A){q*=this.itemSize,A*=e.itemSize;for(let n=0,i=this.itemSize;n<i;n++)this.array[q+n]=e.array[A+n];return this}copyArray(q){return this.array.set(q),this}applyMatrix3(q){if(this.itemSize===2)for(let e=0,A=this.count;e<A;e++)os.fromBufferAttribute(this,e),os.applyMatrix3(q),this.setXY(e,os.x,os.y);else if(this.itemSize===3)for(let e=0,A=this.count;e<A;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(q),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(q){for(let e=0,A=this.count;e<A;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(q),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(q){for(let e=0,A=this.count;e<A;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(q),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(q){for(let e=0,A=this.count;e<A;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(q),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(q,e=0){return this.array.set(q,e),this}getComponent(q,e){let A=this.array[q*this.itemSize+e];return this.normalized&&(A=yn(A,this.array)),A}setComponent(q,e,A){return this.normalized&&(A=mt(A,this.array)),this.array[q*this.itemSize+e]=A,this}getX(q){let e=this.array[q*this.itemSize];return this.normalized&&(e=yn(e,this.array)),e}setX(q,e){return this.normalized&&(e=mt(e,this.array)),this.array[q*this.itemSize]=e,this}getY(q){let e=this.array[q*this.itemSize+1];return this.normalized&&(e=yn(e,this.array)),e}setY(q,e){return this.normalized&&(e=mt(e,this.array)),this.array[q*this.itemSize+1]=e,this}getZ(q){let e=this.array[q*this.itemSize+2];return this.normalized&&(e=yn(e,this.array)),e}setZ(q,e){return this.normalized&&(e=mt(e,this.array)),this.array[q*this.itemSize+2]=e,this}getW(q){let e=this.array[q*this.itemSize+3];return this.normalized&&(e=yn(e,this.array)),e}setW(q,e){return this.normalized&&(e=mt(e,this.array)),this.array[q*this.itemSize+3]=e,this}setXY(q,e,A){return q*=this.itemSize,this.normalized&&(e=mt(e,this.array),A=mt(A,this.array)),this.array[q+0]=e,this.array[q+1]=A,this}setXYZ(q,e,A,n){return q*=this.itemSize,this.normalized&&(e=mt(e,this.array),A=mt(A,this.array),n=mt(n,this.array)),this.array[q+0]=e,this.array[q+1]=A,this.array[q+2]=n,this}setXYZW(q,e,A,n,i){return q*=this.itemSize,this.normalized&&(e=mt(e,this.array),A=mt(A,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[q+0]=e,this.array[q+1]=A,this.array[q+2]=n,this.array[q+3]=i,this}onUpload(q){return this.onUploadCallback=q,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const q={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(q.name=this.name),this.usage!==Fa&&(q.usage=this.usage),q}}class Oh extends _e{constructor(q,e,A){super(new Uint16Array(q),e,A)}}class Ph extends _e{constructor(q,e,A){super(new Uint32Array(q),e,A)}}class te extends _e{constructor(q,e,A){super(new Float32Array(q),e,A)}}let LM=0;const Nt=new ge,vr=new pe,Sn=new P,St=new mn,ui=new mn,st=new P;class Ee extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:LM++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(q){return Array.isArray(q)?this.index=new(Rh(q)?Ph:Oh)(q,1):this.index=q,this}setIndirect(q){return this.indirect=q,this}getIndirect(){return this.indirect}getAttribute(q){return this.attributes[q]}setAttribute(q,e){return this.attributes[q]=e,this}deleteAttribute(q){return delete this.attributes[q],this}hasAttribute(q){return this.attributes[q]!==void 0}addGroup(q,e,A=0){this.groups.push({start:q,count:e,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(q,e){this.drawRange.start=q,this.drawRange.count=e}applyMatrix4(q){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(q),e.needsUpdate=!0);const A=this.attributes.normal;if(A!==void 0){const i=new Me().getNormalMatrix(q);A.applyNormalMatrix(i),A.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(q),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(q){return Nt.makeRotationFromQuaternion(q),this.applyMatrix4(Nt),this}rotateX(q){return Nt.makeRotationX(q),this.applyMatrix4(Nt),this}rotateY(q){return Nt.makeRotationY(q),this.applyMatrix4(Nt),this}rotateZ(q){return Nt.makeRotationZ(q),this.applyMatrix4(Nt),this}translate(q,e,A){return Nt.makeTranslation(q,e,A),this.applyMatrix4(Nt),this}scale(q,e,A){return Nt.makeScale(q,e,A),this.applyMatrix4(Nt),this}lookAt(q){return vr.lookAt(q),vr.updateMatrix(),this.applyMatrix4(vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sn).negate(),this.translate(Sn.x,Sn.y,Sn.z),this}setFromPoints(q){const e=this.getAttribute("position");if(e===void 0){const A=[];for(let n=0,i=q.length;n<i;n++){const s=q[n];A.push(s.x,s.y,s.z||0)}this.setAttribute("position",new te(A,3))}else{const A=Math.min(q.length,e.count);for(let n=0;n<A;n++){const i=q[n];e.setXYZ(n,i.x,i.y,i.z||0)}q.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);const q=this.attributes.position,e=this.morphAttributes.position;if(q&&q.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(q!==void 0){if(this.boundingBox.setFromBufferAttribute(q),e)for(let A=0,n=e.length;A<n;A++){const i=e[A];St.setFromBufferAttribute(i),this.morphTargetsRelative?(st.addVectors(this.boundingBox.min,St.min),this.boundingBox.expandByPoint(st),st.addVectors(this.boundingBox.max,St.max),this.boundingBox.expandByPoint(st)):(this.boundingBox.expandByPoint(St.min),this.boundingBox.expandByPoint(St.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new LA);const q=this.attributes.position,e=this.morphAttributes.position;if(q&&q.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(q){const A=this.boundingSphere.center;if(St.setFromBufferAttribute(q),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(st.addVectors(St.min,ui.min),St.expandByPoint(st),st.addVectors(St.max,ui.max),St.expandByPoint(st)):(St.expandByPoint(ui.min),St.expandByPoint(ui.max))}St.getCenter(A);let n=0;for(let i=0,s=q.count;i<s;i++)st.fromBufferAttribute(q,i),n=Math.max(n,A.distanceToSquared(st));if(e)for(let i=0,s=e.length;i<s;i++){const r=e[i],o=this.morphTargetsRelative;for(let a=0,c=r.count;a<c;a++)st.fromBufferAttribute(r,a),o&&(Sn.fromBufferAttribute(q,a),st.add(Sn)),n=Math.max(n,A.distanceToSquared(st))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const q=this.index,e=this.attributes;if(q===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const A=e.position,n=e.normal,i=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*A.count),4));const s=this.getAttribute("tangent"),r=[],o=[];for(let C=0;C<A.count;C++)r[C]=new P,o[C]=new P;const a=new P,c=new P,h=new P,M=new ee,f=new ee,u=new ee,E=new P,x=new P;function l(C,m,d){a.fromBufferAttribute(A,C),c.fromBufferAttribute(A,m),h.fromBufferAttribute(A,d),M.fromBufferAttribute(i,C),f.fromBufferAttribute(i,m),u.fromBufferAttribute(i,d),c.sub(a),h.sub(a),f.sub(M),u.sub(M);const G=1/(f.x*u.y-u.x*f.y);isFinite(G)&&(E.copy(c).multiplyScalar(u.y).addScaledVector(h,-f.y).multiplyScalar(G),x.copy(h).multiplyScalar(f.x).addScaledVector(c,-u.x).multiplyScalar(G),r[C].add(E),r[m].add(E),r[d].add(E),o[C].add(x),o[m].add(x),o[d].add(x))}let p=this.groups;p.length===0&&(p=[{start:0,count:q.count}]);for(let C=0,m=p.length;C<m;++C){const d=p[C],G=d.start,O=d.count;for(let D=G,F=G+O;D<F;D+=3)l(q.getX(D+0),q.getX(D+1),q.getX(D+2))}const z=new P,j=new P,R=new P,v=new P;function B(C){R.fromBufferAttribute(n,C),v.copy(R);const m=r[C];z.copy(m),z.sub(R.multiplyScalar(R.dot(m))).normalize(),j.crossVectors(v,m);const G=j.dot(o[C])<0?-1:1;s.setXYZW(C,z.x,z.y,z.z,G)}for(let C=0,m=p.length;C<m;++C){const d=p[C],G=d.start,O=d.count;for(let D=G,F=G+O;D<F;D+=3)B(q.getX(D+0)),B(q.getX(D+1)),B(q.getX(D+2))}}computeVertexNormals(){const q=this.index,e=this.getAttribute("position");if(e!==void 0){let A=this.getAttribute("normal");if(A===void 0)A=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",A);else for(let M=0,f=A.count;M<f;M++)A.setXYZ(M,0,0,0);const n=new P,i=new P,s=new P,r=new P,o=new P,a=new P,c=new P,h=new P;if(q)for(let M=0,f=q.count;M<f;M+=3){const u=q.getX(M+0),E=q.getX(M+1),x=q.getX(M+2);n.fromBufferAttribute(e,u),i.fromBufferAttribute(e,E),s.fromBufferAttribute(e,x),c.subVectors(s,i),h.subVectors(n,i),c.cross(h),r.fromBufferAttribute(A,u),o.fromBufferAttribute(A,E),a.fromBufferAttribute(A,x),r.add(c),o.add(c),a.add(c),A.setXYZ(u,r.x,r.y,r.z),A.setXYZ(E,o.x,o.y,o.z),A.setXYZ(x,a.x,a.y,a.z)}else for(let M=0,f=e.count;M<f;M+=3)n.fromBufferAttribute(e,M+0),i.fromBufferAttribute(e,M+1),s.fromBufferAttribute(e,M+2),c.subVectors(s,i),h.subVectors(n,i),c.cross(h),A.setXYZ(M+0,c.x,c.y,c.z),A.setXYZ(M+1,c.x,c.y,c.z),A.setXYZ(M+2,c.x,c.y,c.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){const q=this.attributes.normal;for(let e=0,A=q.count;e<A;e++)st.fromBufferAttribute(q,e),st.normalize(),q.setXYZ(e,st.x,st.y,st.z)}toNonIndexed(){function q(r,o){const a=r.array,c=r.itemSize,h=r.normalized,M=new a.constructor(o.length*c);let f=0,u=0;for(let E=0,x=o.length;E<x;E++){r.isInterleavedBufferAttribute?f=o[E]*r.data.stride+r.offset:f=o[E]*c;for(let l=0;l<c;l++)M[u++]=a[f++]}return new _e(M,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,A=this.index.array,n=this.attributes;for(const r in n){const o=n[r],a=q(o,A);e.setAttribute(r,a)}const i=this.morphAttributes;for(const r in i){const o=[],a=i[r];for(let c=0,h=a.length;c<h;c++){const M=a[c],f=q(M,A);o.push(f)}e.morphAttributes[r]=o}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let r=0,o=s.length;r<o;r++){const a=s[r];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){const q={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(q.uuid=this.uuid,q.type=this.type,this.name!==""&&(q.name=this.name),Object.keys(this.userData).length>0&&(q.userData=this.userData),this.parameters!==void 0){const o=this.parameters;for(const a in o)o[a]!==void 0&&(q[a]=o[a]);return q}q.data={attributes:{}};const e=this.index;e!==null&&(q.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const A=this.attributes;for(const o in A){const a=A[o];q.data.attributes[o]=a.toJSON(q.data)}const n={};let i=!1;for(const o in this.morphAttributes){const a=this.morphAttributes[o],c=[];for(let h=0,M=a.length;h<M;h++){const f=a[h];c.push(f.toJSON(q.data))}c.length>0&&(n[o]=c,i=!0)}i&&(q.data.morphAttributes=n,q.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(q.data.groups=JSON.parse(JSON.stringify(s)));const r=this.boundingSphere;return r!==null&&(q.data.boundingSphere=r.toJSON()),q}clone(){return new this.constructor().copy(this)}copy(q){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=q.name;const A=q.index;A!==null&&this.setIndex(A.clone());const n=q.attributes;for(const a in n){const c=n[a];this.setAttribute(a,c.clone(e))}const i=q.morphAttributes;for(const a in i){const c=[],h=i[a];for(let M=0,f=h.length;M<f;M++)c.push(h[M].clone(e));this.morphAttributes[a]=c}this.morphTargetsRelative=q.morphTargetsRelative;const s=q.groups;for(let a=0,c=s.length;a<c;a++){const h=s[a];this.addGroup(h.start,h.count,h.materialIndex)}const r=q.boundingBox;r!==null&&(this.boundingBox=r.clone());const o=q.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=q.drawRange.start,this.drawRange.count=q.drawRange.count,this.userData=q.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ec=new ge,qn=new tr,as=new LA,tc=new P,cs=new P,hs=new P,fs=new P,wr=new P,Ms=new P,Ac=new P,ls=new P;class ie extends pe{constructor(q=new Ee,e=new ZA){super(),this.isMesh=!0,this.type="Mesh",this.geometry=q,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(q,e){return super.copy(q,e),q.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=q.morphTargetInfluences.slice()),q.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},q.morphTargetDictionary)),this.material=Array.isArray(q.material)?q.material.slice():q.material,this.geometry=q.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,A=Object.keys(e);if(A.length>0){const n=e[A[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){const r=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=i}}}}getVertexPosition(q,e){const A=this.geometry,n=A.attributes.position,i=A.morphAttributes.position,s=A.morphTargetsRelative;e.fromBufferAttribute(n,q);const r=this.morphTargetInfluences;if(i&&r){Ms.set(0,0,0);for(let o=0,a=i.length;o<a;o++){const c=r[o],h=i[o];c!==0&&(wr.fromBufferAttribute(h,q),s?Ms.addScaledVector(wr,c):Ms.addScaledVector(wr.sub(e),c))}e.add(Ms)}return e}raycast(q,e){const A=this.geometry,n=this.material,i=this.matrixWorld;n!==void 0&&(A.boundingSphere===null&&A.computeBoundingSphere(),as.copy(A.boundingSphere),as.applyMatrix4(i),qn.copy(q.ray).recast(q.near),!(as.containsPoint(qn.origin)===!1&&(qn.intersectSphere(as,tc)===null||qn.origin.distanceToSquared(tc)>(q.far-q.near)**2))&&(ec.copy(i).invert(),qn.copy(q.ray).applyMatrix4(ec),!(A.boundingBox!==null&&qn.intersectsBox(A.boundingBox)===!1)&&this._computeIntersections(q,e,qn)))}_computeIntersections(q,e,A){let n;const i=this.geometry,s=this.material,r=i.index,o=i.attributes.position,a=i.attributes.uv,c=i.attributes.uv1,h=i.attributes.normal,M=i.groups,f=i.drawRange;if(r!==null)if(Array.isArray(s))for(let u=0,E=M.length;u<E;u++){const x=M[u],l=s[x.materialIndex],p=Math.max(x.start,f.start),z=Math.min(r.count,Math.min(x.start+x.count,f.start+f.count));for(let j=p,R=z;j<R;j+=3){const v=r.getX(j),B=r.getX(j+1),C=r.getX(j+2);n=us(this,l,q,A,a,c,h,v,B,C),n&&(n.faceIndex=Math.floor(j/3),n.face.materialIndex=x.materialIndex,e.push(n))}}else{const u=Math.max(0,f.start),E=Math.min(r.count,f.start+f.count);for(let x=u,l=E;x<l;x+=3){const p=r.getX(x),z=r.getX(x+1),j=r.getX(x+2);n=us(this,s,q,A,a,c,h,p,z,j),n&&(n.faceIndex=Math.floor(x/3),e.push(n))}}else if(o!==void 0)if(Array.isArray(s))for(let u=0,E=M.length;u<E;u++){const x=M[u],l=s[x.materialIndex],p=Math.max(x.start,f.start),z=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let j=p,R=z;j<R;j+=3){const v=j,B=j+1,C=j+2;n=us(this,l,q,A,a,c,h,v,B,C),n&&(n.faceIndex=Math.floor(j/3),n.face.materialIndex=x.materialIndex,e.push(n))}}else{const u=Math.max(0,f.start),E=Math.min(o.count,f.start+f.count);for(let x=u,l=E;x<l;x+=3){const p=x,z=x+1,j=x+2;n=us(this,s,q,A,a,c,h,p,z,j),n&&(n.faceIndex=Math.floor(x/3),e.push(n))}}}}function ZM(t,q,e,A,n,i,s,r){let o;if(q.side===zt?o=A.intersectTriangle(s,i,n,!0,r):o=A.intersectTriangle(n,i,s,q.side===wA,r),o===null)return null;ls.copy(r),ls.applyMatrix4(t.matrixWorld);const a=e.ray.origin.distanceTo(ls);return a<e.near||a>e.far?null:{distance:a,point:ls.clone(),object:t}}function us(t,q,e,A,n,i,s,r,o,a){t.getVertexPosition(r,cs),t.getVertexPosition(o,hs),t.getVertexPosition(a,fs);const c=ZM(t,q,e,A,cs,hs,fs,Ac);if(c){const h=new P;Zt.getBarycoord(Ac,cs,hs,fs,h),n&&(c.uv=Zt.getInterpolatedAttribute(n,r,o,a,h,new ee)),i&&(c.uv1=Zt.getInterpolatedAttribute(i,r,o,a,h,new ee)),s&&(c.normal=Zt.getInterpolatedAttribute(s,r,o,a,h,new P),c.normal.dot(A.direction)>0&&c.normal.multiplyScalar(-1));const M={a:r,b:o,c:a,normal:new P,materialIndex:0};Zt.getNormal(cs,hs,fs,M.normal),c.face=M,c.barycoord=h}return c}class pt extends Ee{constructor(q=1,e=1,A=1,n=1,i=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:q,height:e,depth:A,widthSegments:n,heightSegments:i,depthSegments:s};const r=this;n=Math.floor(n),i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],h=[];let M=0,f=0;u("z","y","x",-1,-1,A,e,q,s,i,0),u("z","y","x",1,-1,A,e,-q,s,i,1),u("x","z","y",1,1,q,A,e,n,s,2),u("x","z","y",1,-1,q,A,-e,n,s,3),u("x","y","z",1,-1,q,e,A,n,i,4),u("x","y","z",-1,-1,q,e,-A,n,i,5),this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2));function u(E,x,l,p,z,j,R,v,B,C,m){const d=j/B,G=R/C,O=j/2,D=R/2,F=v/2,U=B+1,H=C+1;let y=0,Q=0;const sq=new P;for(let Mq=0;Mq<H;Mq++){const aq=Mq*G-D;for(let pq=0;pq<U;pq++){const kq=pq*d-O;sq[E]=kq*p,sq[x]=aq*z,sq[l]=F,a.push(sq.x,sq.y,sq.z),sq[E]=0,sq[x]=0,sq[l]=v>0?1:-1,c.push(sq.x,sq.y,sq.z),h.push(pq/B),h.push(1-Mq/C),y+=1}}for(let Mq=0;Mq<C;Mq++)for(let aq=0;aq<B;aq++){const pq=M+aq+U*Mq,kq=M+aq+U*(Mq+1),Oq=M+(aq+1)+U*(Mq+1),Bq=M+(aq+1)+U*Mq;o.push(pq,kq,Bq),o.push(kq,Oq,Bq),Q+=6}r.addGroup(f,Q,m),f+=Q,M+=y}}copy(q){return super.copy(q),this.parameters=Object.assign({},q.parameters),this}static fromJSON(q){return new pt(q.width,q.height,q.depth,q.widthSegments,q.heightSegments,q.depthSegments)}}function _n(t){const q={};for(const e in t){q[e]={};for(const A in t[e]){const n=t[e][A];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),q[e][A]=null):q[e][A]=n.clone():Array.isArray(n)?q[e][A]=n.slice():q[e][A]=n}}return q}function jt(t){const q={};for(let e=0;e<t.length;e++){const A=_n(t[e]);for(const n in A)q[n]=A[n]}return q}function XM(t){const q=[];for(let e=0;e<t.length;e++)q.push(t[e].clone());return q}function Bh(t){const q=t.getRenderTarget();return q===null?t.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ie.workingColorSpace}const Dh={clone:_n,merge:jt};var VM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_M=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class RA extends aA{constructor(q){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=VM,this.fragmentShader=_M,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,q!==void 0&&this.setValues(q)}copy(q){return super.copy(q),this.fragmentShader=q.fragmentShader,this.vertexShader=q.vertexShader,this.uniforms=_n(q.uniforms),this.uniformsGroups=XM(q.uniformsGroups),this.defines=Object.assign({},q.defines),this.wireframe=q.wireframe,this.wireframeLinewidth=q.wireframeLinewidth,this.fog=q.fog,this.lights=q.lights,this.clipping=q.clipping,this.extensions=Object.assign({},q.extensions),this.glslVersion=q.glslVersion,this}toJSON(q){const e=super.toJSON(q);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const s=this.uniforms[n].value;s&&s.isTexture?e.uniforms[n]={type:"t",value:s.toJSON(q).uuid}:s&&s.isColor?e.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[n]={type:"m4",value:s.toArray()}:e.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const A={};for(const n in this.extensions)this.extensions[n]===!0&&(A[n]=!0);return Object.keys(A).length>0&&(e.extensions=A),e}}class bh extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=oA,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(q,e){return super.copy(q,e),this.matrixWorldInverse.copy(q.matrixWorldInverse),this.projectionMatrix.copy(q.projectionMatrix),this.projectionMatrixInverse.copy(q.projectionMatrixInverse),this.coordinateSystem=q.coordinateSystem,this}getWorldDirection(q){return super.getWorldDirection(q).negate()}updateMatrixWorld(q){super.updateMatrixWorld(q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(q,e){super.updateWorldMatrix(q,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const UA=new P,nc=new ee,ic=new ee;class kt extends bh{constructor(q=50,e=1,A=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=q,this.zoom=1,this.near=A,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(q,e){return super.copy(q,e),this.fov=q.fov,this.zoom=q.zoom,this.near=q.near,this.far=q.far,this.focus=q.focus,this.aspect=q.aspect,this.view=q.view===null?null:Object.assign({},q.view),this.filmGauge=q.filmGauge,this.filmOffset=q.filmOffset,this}setFocalLength(q){const e=.5*this.getFilmHeight()/q;this.fov=ki*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const q=Math.tan(Ci*.5*this.fov);return .5*this.getFilmHeight()/q}getEffectiveFOV(){return ki*2*Math.atan(Math.tan(Ci*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(q,e,A){UA.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(UA.x,UA.y).multiplyScalar(-q/UA.z),UA.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(UA.x,UA.y).multiplyScalar(-q/UA.z)}getViewSize(q,e){return this.getViewBounds(q,nc,ic),e.subVectors(ic,nc)}setViewOffset(q,e,A,n,i,s){this.aspect=q/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=q,this.view.fullHeight=e,this.view.offsetX=A,this.view.offsetY=n,this.view.width=i,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const q=this.near;let e=q*Math.tan(Ci*.5*this.fov)/this.zoom,A=2*e,n=this.aspect*A,i=-.5*n;const s=this.view;if(this.view!==null&&this.view.enabled){const o=s.fullWidth,a=s.fullHeight;i+=s.offsetX*n/o,e-=s.offsetY*A/a,n*=s.width/o,A*=s.height/a}const r=this.filmOffset;r!==0&&(i+=q*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+n,e,e-A,q,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(q){const e=super.toJSON(q);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const On=-90,Pn=1;class $M extends pe{constructor(q,e,A){super(),this.type="CubeCamera",this.renderTarget=A,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new kt(On,Pn,q,e);n.layers=this.layers,this.add(n);const i=new kt(On,Pn,q,e);i.layers=this.layers,this.add(i);const s=new kt(On,Pn,q,e);s.layers=this.layers,this.add(s);const r=new kt(On,Pn,q,e);r.layers=this.layers,this.add(r);const o=new kt(On,Pn,q,e);o.layers=this.layers,this.add(o);const a=new kt(On,Pn,q,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){const q=this.coordinateSystem,e=this.children.concat(),[A,n,i,s,r,o]=e;for(const a of e)this.remove(a);if(q===oA)A.up.set(0,1,0),A.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(q===ks)A.up.set(0,-1,0),A.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+q);for(const a of e)this.add(a),a.updateMatrixWorld()}update(q,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:A,activeMipmapLevel:n}=this;this.coordinateSystem!==q.coordinateSystem&&(this.coordinateSystem=q.coordinateSystem,this.updateCoordinateSystem());const[i,s,r,o,a,c]=this.children,h=q.getRenderTarget(),M=q.getActiveCubeFace(),f=q.getActiveMipmapLevel(),u=q.xr.enabled;q.xr.enabled=!1;const E=A.texture.generateMipmaps;A.texture.generateMipmaps=!1,q.setRenderTarget(A,0,n),q.render(e,i),q.setRenderTarget(A,1,n),q.render(e,s),q.setRenderTarget(A,2,n),q.render(e,r),q.setRenderTarget(A,3,n),q.render(e,o),q.setRenderTarget(A,4,n),q.render(e,a),A.texture.generateMipmaps=E,q.setRenderTarget(A,5,n),q.render(e,c),q.setRenderTarget(h,M,f),q.xr.enabled=u,A.texture.needsPMREMUpdate=!0}}class Hh extends ct{constructor(q=[],e=Zn,A,n,i,s,r,o,a,c){super(q,e,A,n,i,s,r,o,a,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(q){this.image=q}}class q3 extends WA{constructor(q=1,e={}){super(q,q,e),this.isWebGLCubeRenderTarget=!0;const A={width:q,height:q,depth:1},n=[A,A,A,A,A,A];this.texture=new Hh(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(q,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const A={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new pt(5,5,5),i=new RA({name:"CubemapFromEquirect",uniforms:_n(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:zt,blending:IA});i.uniforms.tEquirect.value=e;const s=new ie(n,i),r=e.minFilter;return e.minFilter===kA&&(e.minFilter=Vt),new $M(1,10,this).update(q,s),e.minFilter=r,s.geometry.dispose(),s.material.dispose(),this}clear(q,e=!0,A=!0,n=!0){const i=q.getRenderTarget();for(let s=0;s<6;s++)q.setRenderTarget(this,s),q.clear(e,A,n);q.setRenderTarget(i)}}class xe extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const e3={type:"move"};class Rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(q){return this._targetRay!==null&&this._targetRay.dispatchEvent(q),this._grip!==null&&this._grip.dispatchEvent(q),this._hand!==null&&this._hand.dispatchEvent(q),this}connect(q){if(q&&q.hand){const e=this._hand;if(e)for(const A of q.hand.values())this._getHandJoint(e,A)}return this.dispatchEvent({type:"connected",data:q}),this}disconnect(q){return this.dispatchEvent({type:"disconnected",data:q}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(q,e,A){let n=null,i=null,s=null;const r=this._targetRay,o=this._grip,a=this._hand;if(q&&e.session.visibilityState!=="visible-blurred"){if(a&&q.hand){s=!0;for(const E of q.hand.values()){const x=e.getJointPose(E,A),l=this._getHandJoint(a,E);x!==null&&(l.matrix.fromArray(x.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=x.radius),l.visible=x!==null}const c=a.joints["index-finger-tip"],h=a.joints["thumb-tip"],M=c.position.distanceTo(h.position),f=.02,u=.005;a.inputState.pinching&&M>f+u?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:q.handedness,target:this})):!a.inputState.pinching&&M<=f-u&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:q.handedness,target:this}))}else o!==null&&q.gripSpace&&(i=e.getPose(q.gripSpace,A),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1));r!==null&&(n=e.getPose(q.targetRaySpace,A),n===null&&i!==null&&(n=i),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(e3)))}return r!==null&&(r.visible=n!==null),o!==null&&(o.visible=i!==null),a!==null&&(a.visible=s!==null),this}_getHandJoint(q,e){if(q.joints[e.jointName]===void 0){const A=new xe;A.matrixAutoUpdate=!1,A.visible=!1,q.joints[e.jointName]=A,q.add(A)}return q.joints[e.jointName]}}class da{constructor(q,e=1,A=1e3){this.isFog=!0,this.name="",this.color=new _q(q),this.near=e,this.far=A}clone(){return new da(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class t3 extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xt,this.environmentIntensity=1,this.environmentRotation=new xt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(q,e){return super.copy(q,e),q.background!==null&&(this.background=q.background.clone()),q.environment!==null&&(this.environment=q.environment.clone()),q.fog!==null&&(this.fog=q.fog.clone()),this.backgroundBlurriness=q.backgroundBlurriness,this.backgroundIntensity=q.backgroundIntensity,this.backgroundRotation.copy(q.backgroundRotation),this.environmentIntensity=q.environmentIntensity,this.environmentRotation.copy(q.environmentRotation),q.overrideMaterial!==null&&(this.overrideMaterial=q.overrideMaterial.clone()),this.matrixAutoUpdate=q.matrixAutoUpdate,this}toJSON(q){const e=super.toJSON(q);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class A3 extends ct{constructor(q=null,e=1,A=1,n,i,s,r,o,a=Bt,c=Bt,h,M){super(null,s,r,o,a,c,n,i,h,M),this.isDataTexture=!0,this.image={data:q,width:e,height:A},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sc extends _e{constructor(q,e,A,n=1){super(q,e,A),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(q){return super.copy(q),this.meshPerAttribute=q.meshPerAttribute,this}toJSON(){const q=super.toJSON();return q.meshPerAttribute=this.meshPerAttribute,q.isInstancedBufferAttribute=!0,q}}const Bn=new ge,rc=new ge,xs=[],oc=new mn,n3=new ge,xi=new ie,di=new LA;class hA extends ie{constructor(q,e,A){super(q,e),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(A*16),16),this.instanceColor=null,this.morphTexture=null,this.count=A,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<A;n++)this.setMatrixAt(n,n3)}computeBoundingBox(){const q=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mn),q.boundingBox===null&&q.computeBoundingBox(),this.boundingBox.makeEmpty();for(let A=0;A<e;A++)this.getMatrixAt(A,Bn),oc.copy(q.boundingBox).applyMatrix4(Bn),this.boundingBox.union(oc)}computeBoundingSphere(){const q=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new LA),q.boundingSphere===null&&q.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let A=0;A<e;A++)this.getMatrixAt(A,Bn),di.copy(q.boundingSphere).applyMatrix4(Bn),this.boundingSphere.union(di)}copy(q,e){return super.copy(q,e),this.instanceMatrix.copy(q.instanceMatrix),q.morphTexture!==null&&(this.morphTexture=q.morphTexture.clone()),q.instanceColor!==null&&(this.instanceColor=q.instanceColor.clone()),this.count=q.count,q.boundingBox!==null&&(this.boundingBox=q.boundingBox.clone()),q.boundingSphere!==null&&(this.boundingSphere=q.boundingSphere.clone()),this}getColorAt(q,e){e.fromArray(this.instanceColor.array,q*3)}getMatrixAt(q,e){e.fromArray(this.instanceMatrix.array,q*16)}getMorphAt(q,e){const A=e.morphTargetInfluences,n=this.morphTexture.source.data.data,i=A.length+1,s=q*i+1;for(let r=0;r<A.length;r++)A[r]=n[s+r]}raycast(q,e){const A=this.matrixWorld,n=this.count;if(xi.geometry=this.geometry,xi.material=this.material,xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),di.copy(this.boundingSphere),di.applyMatrix4(A),q.ray.intersectsSphere(di)!==!1))for(let i=0;i<n;i++){this.getMatrixAt(i,Bn),rc.multiplyMatrices(A,Bn),xi.matrixWorld=rc,xi.raycast(q,xs);for(let s=0,r=xs.length;s<r;s++){const o=xs[s];o.instanceId=i,o.object=this,e.push(o)}xs.length=0}}setColorAt(q,e){this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,q*3)}setMatrixAt(q,e){e.toArray(this.instanceMatrix.array,q*16)}setMorphAt(q,e){const A=e.morphTargetInfluences,n=A.length+1;this.morphTexture===null&&(this.morphTexture=new A3(new Float32Array(n*this.count),n,this.count,ha,rA));const i=this.morphTexture.source.data.data;let s=0;for(let a=0;a<A.length;a++)s+=A[a];const r=this.geometry.morphTargetsRelative?1:1-s,o=n*q;i[o]=r,i.set(A,o+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Cr=new P,i3=new P,s3=new Me;class yA{constructor(q=new P(1,0,0),e=0){this.isPlane=!0,this.normal=q,this.constant=e}set(q,e){return this.normal.copy(q),this.constant=e,this}setComponents(q,e,A,n){return this.normal.set(q,e,A),this.constant=n,this}setFromNormalAndCoplanarPoint(q,e){return this.normal.copy(q),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(q,e,A){const n=Cr.subVectors(A,e).cross(i3.subVectors(q,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,q),this}copy(q){return this.normal.copy(q.normal),this.constant=q.constant,this}normalize(){const q=1/this.normal.length();return this.normal.multiplyScalar(q),this.constant*=q,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(q){return this.normal.dot(q)+this.constant}distanceToSphere(q){return this.distanceToPoint(q.center)-q.radius}projectPoint(q,e){return e.copy(q).addScaledVector(this.normal,-this.distanceToPoint(q))}intersectLine(q,e){const A=q.delta(Cr),n=this.normal.dot(A);if(n===0)return this.distanceToPoint(q.start)===0?e.copy(q.start):null;const i=-(q.start.dot(this.normal)+this.constant)/n;return i<0||i>1?null:e.copy(q.start).addScaledVector(A,i)}intersectsLine(q){const e=this.distanceToPoint(q.start),A=this.distanceToPoint(q.end);return e<0&&A>0||A<0&&e>0}intersectsBox(q){return q.intersectsPlane(this)}intersectsSphere(q){return q.intersectsPlane(this)}coplanarPoint(q){return q.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(q,e){const A=e||s3.getNormalMatrix(q),n=this.coplanarPoint(Cr).applyMatrix4(q),i=this.normal.applyMatrix3(A).normalize();return this.constant=-n.dot(i),this}translate(q){return this.constant-=q.dot(this.normal),this}equals(q){return q.normal.equals(this.normal)&&q.constant===this.constant}clone(){return new this.constructor().copy(this)}}const en=new LA,r3=new ee(.5,.5),ds=new P;class Ea{constructor(q=new yA,e=new yA,A=new yA,n=new yA,i=new yA,s=new yA){this.planes=[q,e,A,n,i,s]}set(q,e,A,n,i,s){const r=this.planes;return r[0].copy(q),r[1].copy(e),r[2].copy(A),r[3].copy(n),r[4].copy(i),r[5].copy(s),this}copy(q){const e=this.planes;for(let A=0;A<6;A++)e[A].copy(q.planes[A]);return this}setFromProjectionMatrix(q,e=oA,A=!1){const n=this.planes,i=q.elements,s=i[0],r=i[1],o=i[2],a=i[3],c=i[4],h=i[5],M=i[6],f=i[7],u=i[8],E=i[9],x=i[10],l=i[11],p=i[12],z=i[13],j=i[14],R=i[15];if(n[0].setComponents(a-s,f-c,l-u,R-p).normalize(),n[1].setComponents(a+s,f+c,l+u,R+p).normalize(),n[2].setComponents(a+r,f+h,l+E,R+z).normalize(),n[3].setComponents(a-r,f-h,l-E,R-z).normalize(),A)n[4].setComponents(o,M,x,j).normalize(),n[5].setComponents(a-o,f-M,l-x,R-j).normalize();else if(n[4].setComponents(a-o,f-M,l-x,R-j).normalize(),e===oA)n[5].setComponents(a+o,f+M,l+x,R+j).normalize();else if(e===ks)n[5].setComponents(o,M,x,j).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(q){if(q.boundingSphere!==void 0)q.boundingSphere===null&&q.computeBoundingSphere(),en.copy(q.boundingSphere).applyMatrix4(q.matrixWorld);else{const e=q.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),en.copy(e.boundingSphere).applyMatrix4(q.matrixWorld)}return this.intersectsSphere(en)}intersectsSprite(q){en.center.set(0,0,0);const e=r3.distanceTo(q.center);return en.radius=.7071067811865476+e,en.applyMatrix4(q.matrixWorld),this.intersectsSphere(en)}intersectsSphere(q){const e=this.planes,A=q.center,n=-q.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(A)<n)return!1;return!0}intersectsBox(q){const e=this.planes;for(let A=0;A<6;A++){const n=e[A];if(ds.x=n.normal.x>0?q.max.x:q.min.x,ds.y=n.normal.y>0?q.max.y:q.min.y,ds.z=n.normal.z>0?q.max.z:q.min.z,n.distanceToPoint(ds)<0)return!1}return!0}containsPoint(q){const e=this.planes;for(let A=0;A<6;A++)if(e[A].distanceToPoint(q)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ma extends aA{constructor(q){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(q)}copy(q){return super.copy(q),this.color.copy(q.color),this.map=q.map,this.linewidth=q.linewidth,this.linecap=q.linecap,this.linejoin=q.linejoin,this.fog=q.fog,this}}const Ks=new P,Js=new P,ac=new ge,Ei=new tr,Es=new LA,Sr=new P,cc=new P;class Uh extends pe{constructor(q=new Ee,e=new ma){super(),this.isLine=!0,this.type="Line",this.geometry=q,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(q,e){return super.copy(q,e),this.material=Array.isArray(q.material)?q.material.slice():q.material,this.geometry=q.geometry,this}computeLineDistances(){const q=this.geometry;if(q.index===null){const e=q.attributes.position,A=[0];for(let n=1,i=e.count;n<i;n++)Ks.fromBufferAttribute(e,n-1),Js.fromBufferAttribute(e,n),A[n]=A[n-1],A[n]+=Ks.distanceTo(Js);q.setAttribute("lineDistance",new te(A,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(q,e){const A=this.geometry,n=this.matrixWorld,i=q.params.Line.threshold,s=A.drawRange;if(A.boundingSphere===null&&A.computeBoundingSphere(),Es.copy(A.boundingSphere),Es.applyMatrix4(n),Es.radius+=i,q.ray.intersectsSphere(Es)===!1)return;ac.copy(n).invert(),Ei.copy(q.ray).applyMatrix4(ac);const r=i/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,a=this.isLineSegments?2:1,c=A.index,M=A.attributes.position;if(c!==null){const f=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);for(let E=f,x=u-1;E<x;E+=a){const l=c.getX(E),p=c.getX(E+1),z=ms(this,q,Ei,o,l,p,E);z&&e.push(z)}if(this.isLineLoop){const E=c.getX(u-1),x=c.getX(f),l=ms(this,q,Ei,o,E,x,u-1);l&&e.push(l)}}else{const f=Math.max(0,s.start),u=Math.min(M.count,s.start+s.count);for(let E=f,x=u-1;E<x;E+=a){const l=ms(this,q,Ei,o,E,E+1,E);l&&e.push(l)}if(this.isLineLoop){const E=ms(this,q,Ei,o,u-1,f,u-1);E&&e.push(E)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,A=Object.keys(e);if(A.length>0){const n=e[A[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){const r=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=i}}}}}function ms(t,q,e,A,n,i,s){const r=t.geometry.attributes.position;if(Ks.fromBufferAttribute(r,n),Js.fromBufferAttribute(r,i),e.distanceSqToSegment(Ks,Js,Sr,cc)>A)return;Sr.applyMatrix4(t.matrixWorld);const a=q.ray.origin.distanceTo(Sr);if(!(a<q.near||a>q.far))return{distance:a,point:cc.clone().applyMatrix4(t.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:t}}class Nh extends aA{constructor(q){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(q)}copy(q){return super.copy(q),this.color.copy(q.color),this.map=q.map,this.alphaMap=q.alphaMap,this.size=q.size,this.sizeAttenuation=q.sizeAttenuation,this.fog=q.fog,this}}const hc=new ge,Qo=new tr,js=new LA,gs=new P;class o3 extends pe{constructor(q=new Ee,e=new Nh){super(),this.isPoints=!0,this.type="Points",this.geometry=q,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(q,e){return super.copy(q,e),this.material=Array.isArray(q.material)?q.material.slice():q.material,this.geometry=q.geometry,this}raycast(q,e){const A=this.geometry,n=this.matrixWorld,i=q.params.Points.threshold,s=A.drawRange;if(A.boundingSphere===null&&A.computeBoundingSphere(),js.copy(A.boundingSphere),js.applyMatrix4(n),js.radius+=i,q.ray.intersectsSphere(js)===!1)return;hc.copy(n).invert(),Qo.copy(q.ray).applyMatrix4(hc);const r=i/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,a=A.index,h=A.attributes.position;if(a!==null){const M=Math.max(0,s.start),f=Math.min(a.count,s.start+s.count);for(let u=M,E=f;u<E;u++){const x=a.getX(u);gs.fromBufferAttribute(h,x),fc(gs,x,o,n,q,e,this)}}else{const M=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);for(let u=M,E=f;u<E;u++)gs.fromBufferAttribute(h,u),fc(gs,u,o,n,q,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,A=Object.keys(e);if(A.length>0){const n=e[A[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){const r=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=i}}}}}function fc(t,q,e,A,n,i,s){const r=Qo.distanceSqToPoint(t);if(r<e){const o=new P;Qo.closestPointToPoint(t,o),o.applyMatrix4(A);const a=n.ray.origin.distanceTo(o);if(a<n.near||a>n.far)return;i.push({distance:a,distanceToRay:Math.sqrt(r),point:o,index:q,face:null,faceIndex:null,barycoord:null,object:s})}}class SA extends ct{constructor(q,e,A,n,i,s,r,o,a){super(q,e,A,n,i,s,r,o,a),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fh extends ct{constructor(q,e,A=fn,n,i,s,r=Bt,o=Bt,a,c=yi,h=1){if(c!==yi&&c!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const M={width:q,height:e,depth:h};super(M,n,i,s,r,o,c,A,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(q){return super.copy(q),this.source=new er(Object.assign({},q.image)),this.compareFunction=q.compareFunction,this}toJSON(q){const e=super.toJSON(q);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class yh extends ct{constructor(q=null){super(),this.sourceTexture=q,this.isExternalTexture=!0}copy(q){return super.copy(q),this.sourceTexture=q.sourceTexture,this}}class Jn extends Ee{constructor(q=1,e=32,A=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:q,segments:e,thetaStart:A,thetaLength:n},e=Math.max(3,e);const i=[],s=[],r=[],o=[],a=new P,c=new ee;s.push(0,0,0),r.push(0,0,1),o.push(.5,.5);for(let h=0,M=3;h<=e;h++,M+=3){const f=A+h/e*n;a.x=q*Math.cos(f),a.y=q*Math.sin(f),s.push(a.x,a.y,a.z),r.push(0,0,1),c.x=(s[M]/q+1)/2,c.y=(s[M+1]/q+1)/2,o.push(c.x,c.y)}for(let h=1;h<=e;h++)i.push(h,h+1,0);this.setIndex(i),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(o,2))}copy(q){return super.copy(q),this.parameters=Object.assign({},q.parameters),this}static fromJSON(q){return new Jn(q.radius,q.segments,q.thetaStart,q.thetaLength)}}class ye extends Ee{constructor(q=1,e=1,A=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:q,radiusBottom:e,height:A,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o};const a=this;n=Math.floor(n),i=Math.floor(i);const c=[],h=[],M=[],f=[];let u=0;const E=[],x=A/2;let l=0;p(),s===!1&&(q>0&&z(!0),e>0&&z(!1)),this.setIndex(c),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(M,3)),this.setAttribute("uv",new te(f,2));function p(){const j=new P,R=new P;let v=0;const B=(e-q)/A;for(let C=0;C<=i;C++){const m=[],d=C/i,G=d*(e-q)+q;for(let O=0;O<=n;O++){const D=O/n,F=D*o+r,U=Math.sin(F),H=Math.cos(F);R.x=G*U,R.y=-d*A+x,R.z=G*H,h.push(R.x,R.y,R.z),j.set(U,B,H).normalize(),M.push(j.x,j.y,j.z),f.push(D,1-d),m.push(u++)}E.push(m)}for(let C=0;C<n;C++)for(let m=0;m<i;m++){const d=E[m][C],G=E[m+1][C],O=E[m+1][C+1],D=E[m][C+1];(q>0||m!==0)&&(c.push(d,G,D),v+=3),(e>0||m!==i-1)&&(c.push(G,O,D),v+=3)}a.addGroup(l,v,0),l+=v}function z(j){const R=u,v=new ee,B=new P;let C=0;const m=j===!0?q:e,d=j===!0?1:-1;for(let O=1;O<=n;O++)h.push(0,x*d,0),M.push(0,d,0),f.push(.5,.5),u++;const G=u;for(let O=0;O<=n;O++){const F=O/n*o+r,U=Math.cos(F),H=Math.sin(F);B.x=m*H,B.y=x*d,B.z=m*U,h.push(B.x,B.y,B.z),M.push(0,d,0),v.x=U*.5+.5,v.y=H*.5*d+.5,f.push(v.x,v.y),u++}for(let O=0;O<n;O++){const D=R+O,F=G+O;j===!0?c.push(F,F+1,D):c.push(F+1,F,D),C+=3}a.addGroup(l,C,j===!0?1:2),l+=C}}copy(q){return super.copy(q),this.parameters=Object.assign({},q.parameters),this}static fromJSON(q){return new ye(q.radiusTop,q.radiusBottom,q.height,q.radialSegments,q.heightSegments,q.openEnded,q.thetaStart,q.thetaLength)}}class ja extends Ee{constructor(q=[],e=[],A=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:q,indices:e,radius:A,detail:n};const i=[],s=[];r(n),a(A),c(),this.setAttribute("position",new te(i,3)),this.setAttribute("normal",new te(i.slice(),3)),this.setAttribute("uv",new te(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(p){const z=new P,j=new P,R=new P;for(let v=0;v<e.length;v+=3)f(e[v+0],z),f(e[v+1],j),f(e[v+2],R),o(z,j,R,p)}function o(p,z,j,R){const v=R+1,B=[];for(let C=0;C<=v;C++){B[C]=[];const m=p.clone().lerp(j,C/v),d=z.clone().lerp(j,C/v),G=v-C;for(let O=0;O<=G;O++)O===0&&C===v?B[C][O]=m:B[C][O]=m.clone().lerp(d,O/G)}for(let C=0;C<v;C++)for(let m=0;m<2*(v-C)-1;m++){const d=Math.floor(m/2);m%2===0?(M(B[C][d+1]),M(B[C+1][d]),M(B[C][d])):(M(B[C][d+1]),M(B[C+1][d+1]),M(B[C+1][d]))}}function a(p){const z=new P;for(let j=0;j<i.length;j+=3)z.x=i[j+0],z.y=i[j+1],z.z=i[j+2],z.normalize().multiplyScalar(p),i[j+0]=z.x,i[j+1]=z.y,i[j+2]=z.z}function c(){const p=new P;for(let z=0;z<i.length;z+=3){p.x=i[z+0],p.y=i[z+1],p.z=i[z+2];const j=x(p)/2/Math.PI+.5,R=l(p)/Math.PI+.5;s.push(j,1-R)}u(),h()}function h(){for(let p=0;p<s.length;p+=6){const z=s[p+0],j=s[p+2],R=s[p+4],v=Math.max(z,j,R),B=Math.min(z,j,R);v>.9&&B<.1&&(z<.2&&(s[p+0]+=1),j<.2&&(s[p+2]+=1),R<.2&&(s[p+4]+=1))}}function M(p){i.push(p.x,p.y,p.z)}function f(p,z){const j=p*3;z.x=q[j+0],z.y=q[j+1],z.z=q[j+2]}function u(){const p=new P,z=new P,j=new P,R=new P,v=new ee,B=new ee,C=new ee;for(let m=0,d=0;m<i.length;m+=9,d+=6){p.set(i[m+0],i[m+1],i[m+2]),z.set(i[m+3],i[m+4],i[m+5]),j.set(i[m+6],i[m+7],i[m+8]),v.set(s[d+0],s[d+1]),B.set(s[d+2],s[d+3]),C.set(s[d+4],s[d+5]),R.copy(p).add(z).add(j).divideScalar(3);const G=x(R);E(v,d+0,p,G),E(B,d+2,z,G),E(C,d+4,j,G)}}function E(p,z,j,R){R<0&&p.x===1&&(s[z]=p.x-1),j.x===0&&j.z===0&&(s[z]=R/2/Math.PI+.5)}function x(p){return Math.atan2(p.z,-p.x)}function l(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(q){return super.copy(q),this.parameters=Object.assign({},q.parameters),this}static fromJSON(q){return new ja(q.vertices,q.indices,q.radius,q.details)}}class OA{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(q,e){const A=this.getUtoTmapping(q);return this.getPoint(A,e)}getPoints(q=5){const e=[];for(let A=0;A<=q;A++)e.push(this.getPoint(A/q));return e}getSpacedPoints(q=5){const e=[];for(let A=0;A<=q;A++)e.push(this.getPointAt(A/q));return e}getLength(){const q=this.getLengths();return q[q.length-1]}getLengths(q=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===q+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let A,n=this.getPoint(0),i=0;e.push(0);for(let s=1;s<=q;s++)A=this.getPoint(s/q),i+=A.distanceTo(n),e.push(i),n=A;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(q,e=null){const A=this.getLengths();let n=0;const i=A.length;let s;e?s=e:s=q*A[i-1];let r=0,o=i-1,a;for(;r<=o;)if(n=Math.floor(r+(o-r)/2),a=A[n]-s,a<0)r=n+1;else if(a>0)o=n-1;else{o=n;break}if(n=o,A[n]===s)return n/(i-1);const c=A[n],M=A[n+1]-c,f=(s-c)/M;return(n+f)/(i-1)}getTangent(q,e){let n=q-1e-4,i=q+1e-4;n<0&&(n=0),i>1&&(i=1);const s=this.getPoint(n),r=this.getPoint(i),o=e||(s.isVector2?new ee:new P);return o.copy(r).sub(s).normalize(),o}getTangentAt(q,e){const A=this.getUtoTmapping(q);return this.getTangent(A,e)}computeFrenetFrames(q,e=!1){const A=new P,n=[],i=[],s=[],r=new P,o=new ge;for(let f=0;f<=q;f++){const u=f/q;n[f]=this.getTangentAt(u,new P)}i[0]=new P,s[0]=new P;let a=Number.MAX_VALUE;const c=Math.abs(n[0].x),h=Math.abs(n[0].y),M=Math.abs(n[0].z);c<=a&&(a=c,A.set(1,0,0)),h<=a&&(a=h,A.set(0,1,0)),M<=a&&A.set(0,0,1),r.crossVectors(n[0],A).normalize(),i[0].crossVectors(n[0],r),s[0].crossVectors(n[0],i[0]);for(let f=1;f<=q;f++){if(i[f]=i[f-1].clone(),s[f]=s[f-1].clone(),r.crossVectors(n[f-1],n[f]),r.length()>Number.EPSILON){r.normalize();const u=Math.acos(de(n[f-1].dot(n[f]),-1,1));i[f].applyMatrix4(o.makeRotationAxis(r,u))}s[f].crossVectors(n[f],i[f])}if(e===!0){let f=Math.acos(de(i[0].dot(i[q]),-1,1));f/=q,n[0].dot(r.crossVectors(i[0],i[q]))>0&&(f=-f);for(let u=1;u<=q;u++)i[u].applyMatrix4(o.makeRotationAxis(n[u],f*u)),s[u].crossVectors(n[u],i[u])}return{tangents:n,normals:i,binormals:s}}clone(){return new this.constructor().copy(this)}copy(q){return this.arcLengthDivisions=q.arcLengthDivisions,this}toJSON(){const q={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return q.arcLengthDivisions=this.arcLengthDivisions,q.type=this.type,q}fromJSON(q){return this.arcLengthDivisions=q.arcLengthDivisions,this}}class Qh extends OA{constructor(q=0,e=0,A=1,n=1,i=0,s=Math.PI*2,r=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=q,this.aY=e,this.xRadius=A,this.yRadius=n,this.aStartAngle=i,this.aEndAngle=s,this.aClockwise=r,this.aRotation=o}getPoint(q,e=new ee){const A=e,n=Math.PI*2;let i=this.aEndAngle-this.aStartAngle;const s=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=n;for(;i>n;)i-=n;i<Number.EPSILON&&(s?i=0:i=n),this.aClockwise===!0&&!s&&(i===n?i=-n:i=i-n);const r=this.aStartAngle+q*i;let o=this.aX+this.xRadius*Math.cos(r),a=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),M=o-this.aX,f=a-this.aY;o=M*c-f*h+this.aX,a=M*h+f*c+this.aY}return A.set(o,a)}copy(q){return super.copy(q),this.aX=q.aX,this.aY=q.aY,this.xRadius=q.xRadius,this.yRadius=q.yRadius,this.aStartAngle=q.aStartAngle,this.aEndAngle=q.aEndAngle,this.aClockwise=q.aClockwise,this.aRotation=q.aRotation,this}toJSON(){const q=super.toJSON();return q.aX=this.aX,q.aY=this.aY,q.xRadius=this.xRadius,q.yRadius=this.yRadius,q.aStartAngle=this.aStartAngle,q.aEndAngle=this.aEndAngle,q.aClockwise=this.aClockwise,q.aRotation=this.aRotation,q}fromJSON(q){return super.fromJSON(q),this.aX=q.aX,this.aY=q.aY,this.xRadius=q.xRadius,this.yRadius=q.yRadius,this.aStartAngle=q.aStartAngle,this.aEndAngle=q.aEndAngle,this.aClockwise=q.aClockwise,this.aRotation=q.aRotation,this}}class a3 extends Qh{constructor(q,e,A,n,i,s){super(q,e,A,A,n,i,s),this.isArcCurve=!0,this.type="ArcCurve"}}function ga(){let t=0,q=0,e=0,A=0;function n(i,s,r,o){t=i,q=r,e=-3*i+3*s-2*r-o,A=2*i-2*s+r+o}return{initCatmullRom:function(i,s,r,o,a){n(s,r,a*(r-i),a*(o-s))},initNonuniformCatmullRom:function(i,s,r,o,a,c,h){let M=(s-i)/a-(r-i)/(a+c)+(r-s)/c,f=(r-s)/c-(o-s)/(c+h)+(o-r)/h;M*=c,f*=c,n(s,r,M,f)},calc:function(i){const s=i*i,r=s*i;return t+q*i+e*s+A*r}}}const zs=new P,Or=new ga,Pr=new ga,Br=new ga;class Ws extends OA{constructor(q=[],e=!1,A="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=q,this.closed=e,this.curveType=A,this.tension=n}getPoint(q,e=new P){const A=e,n=this.points,i=n.length,s=(i-(this.closed?0:1))*q;let r=Math.floor(s),o=s-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/i)+1)*i:o===0&&r===i-1&&(r=i-2,o=1);let a,c;this.closed||r>0?a=n[(r-1)%i]:(zs.subVectors(n[0],n[1]).add(n[0]),a=zs);const h=n[r%i],M=n[(r+1)%i];if(this.closed||r+2<i?c=n[(r+2)%i]:(zs.subVectors(n[i-1],n[i-2]).add(n[i-1]),c=zs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let u=Math.pow(a.distanceToSquared(h),f),E=Math.pow(h.distanceToSquared(M),f),x=Math.pow(M.distanceToSquared(c),f);E<1e-4&&(E=1),u<1e-4&&(u=E),x<1e-4&&(x=E),Or.initNonuniformCatmullRom(a.x,h.x,M.x,c.x,u,E,x),Pr.initNonuniformCatmullRom(a.y,h.y,M.y,c.y,u,E,x),Br.initNonuniformCatmullRom(a.z,h.z,M.z,c.z,u,E,x)}else this.curveType==="catmullrom"&&(Or.initCatmullRom(a.x,h.x,M.x,c.x,this.tension),Pr.initCatmullRom(a.y,h.y,M.y,c.y,this.tension),Br.initCatmullRom(a.z,h.z,M.z,c.z,this.tension));return A.set(Or.calc(o),Pr.calc(o),Br.calc(o)),A}copy(q){super.copy(q),this.points=[];for(let e=0,A=q.points.length;e<A;e++){const n=q.points[e];this.points.push(n.clone())}return this.closed=q.closed,this.curveType=q.curveType,this.tension=q.tension,this}toJSON(){const q=super.toJSON();q.points=[];for(let e=0,A=this.points.length;e<A;e++){const n=this.points[e];q.points.push(n.toArray())}return q.closed=this.closed,q.curveType=this.curveType,q.tension=this.tension,q}fromJSON(q){super.fromJSON(q),this.points=[];for(let e=0,A=q.points.length;e<A;e++){const n=q.points[e];this.points.push(new P().fromArray(n))}return this.closed=q.closed,this.curveType=q.curveType,this.tension=q.tension,this}}function Mc(t,q,e,A,n){const i=(A-q)*.5,s=(n-e)*.5,r=t*t,o=t*r;return(2*e-2*A+i+s)*o+(-3*e+3*A-2*i-s)*r+i*t+e}function c3(t,q){const e=1-t;return e*e*q}function h3(t,q){return 2*(1-t)*t*q}function f3(t,q){return t*t*q}function Oi(t,q,e,A){return c3(t,q)+h3(t,e)+f3(t,A)}function M3(t,q){const e=1-t;return e*e*e*q}function l3(t,q){const e=1-t;return 3*e*e*t*q}function u3(t,q){return 3*(1-t)*t*t*q}function x3(t,q){return t*t*t*q}function Pi(t,q,e,A,n){return M3(t,q)+l3(t,e)+u3(t,A)+x3(t,n)}class d3 extends OA{constructor(q=new ee,e=new ee,A=new ee,n=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=q,this.v1=e,this.v2=A,this.v3=n}getPoint(q,e=new ee){const A=e,n=this.v0,i=this.v1,s=this.v2,r=this.v3;return A.set(Pi(q,n.x,i.x,s.x,r.x),Pi(q,n.y,i.y,s.y,r.y)),A}copy(q){return super.copy(q),this.v0.copy(q.v0),this.v1.copy(q.v1),this.v2.copy(q.v2),this.v3.copy(q.v3),this}toJSON(){const q=super.toJSON();return q.v0=this.v0.toArray(),q.v1=this.v1.toArray(),q.v2=this.v2.toArray(),q.v3=this.v3.toArray(),q}fromJSON(q){return super.fromJSON(q),this.v0.fromArray(q.v0),this.v1.fromArray(q.v1),this.v2.fromArray(q.v2),this.v3.fromArray(q.v3),this}}class E3 extends OA{constructor(q=new P,e=new P,A=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=q,this.v1=e,this.v2=A,this.v3=n}getPoint(q,e=new P){const A=e,n=this.v0,i=this.v1,s=this.v2,r=this.v3;return A.set(Pi(q,n.x,i.x,s.x,r.x),Pi(q,n.y,i.y,s.y,r.y),Pi(q,n.z,i.z,s.z,r.z)),A}copy(q){return super.copy(q),this.v0.copy(q.v0),this.v1.copy(q.v1),this.v2.copy(q.v2),this.v3.copy(q.v3),this}toJSON(){const q=super.toJSON();return q.v0=this.v0.toArray(),q.v1=this.v1.toArray(),q.v2=this.v2.toArray(),q.v3=this.v3.toArray(),q}fromJSON(q){return super.fromJSON(q),this.v0.fromArray(q.v0),this.v1.fromArray(q.v1),this.v2.fromArray(q.v2),this.v3.fromArray(q.v3),this}}class m3 extends OA{constructor(q=new ee,e=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=q,this.v2=e}getPoint(q,e=new ee){const A=e;return q===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(q).add(this.v1)),A}getPointAt(q,e){return this.getPoint(q,e)}getTangent(q,e=new ee){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(q,e){return this.getTangent(q,e)}copy(q){return super.copy(q),this.v1.copy(q.v1),this.v2.copy(q.v2),this}toJSON(){const q=super.toJSON();return q.v1=this.v1.toArray(),q.v2=this.v2.toArray(),q}fromJSON(q){return super.fromJSON(q),this.v1.fromArray(q.v1),this.v2.fromArray(q.v2),this}}class j3 extends OA{constructor(q=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=q,this.v2=e}getPoint(q,e=new P){const A=e;return q===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(q).add(this.v1)),A}getPointAt(q,e){return this.getPoint(q,e)}getTangent(q,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(q,e){return this.getTangent(q,e)}copy(q){return super.copy(q),this.v1.copy(q.v1),this.v2.copy(q.v2),this}toJSON(){const q=super.toJSON();return q.v1=this.v1.toArray(),q.v2=this.v2.toArray(),q}fromJSON(q){return super.fromJSON(q),this.v1.fromArray(q.v1),this.v2.fromArray(q.v2),this}}class g3 extends OA{constructor(q=new ee,e=new ee,A=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=q,this.v1=e,this.v2=A}getPoint(q,e=new ee){const A=e,n=this.v0,i=this.v1,s=this.v2;return A.set(Oi(q,n.x,i.x,s.x),Oi(q,n.y,i.y,s.y)),A}copy(q){return super.copy(q),this.v0.copy(q.v0),this.v1.copy(q.v1),this.v2.copy(q.v2),this}toJSON(){const q=super.toJSON();return q.v0=this.v0.toArray(),q.v1=this.v1.toArray(),q.v2=this.v2.toArray(),q}fromJSON(q){return super.fromJSON(q),this.v0.fromArray(q.v0),this.v1.fromArray(q.v1),this.v2.fromArray(q.v2),this}}class kh extends OA{constructor(q=new P,e=new P,A=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=q,this.v1=e,this.v2=A}getPoint(q,e=new P){const A=e,n=this.v0,i=this.v1,s=this.v2;return A.set(Oi(q,n.x,i.x,s.x),Oi(q,n.y,i.y,s.y),Oi(q,n.z,i.z,s.z)),A}copy(q){return super.copy(q),this.v0.copy(q.v0),this.v1.copy(q.v1),this.v2.copy(q.v2),this}toJSON(){const q=super.toJSON();return q.v0=this.v0.toArray(),q.v1=this.v1.toArray(),q.v2=this.v2.toArray(),q}fromJSON(q){return super.fromJSON(q),this.v0.fromArray(q.v0),this.v1.fromArray(q.v1),this.v2.fromArray(q.v2),this}}class z3 extends OA{constructor(q=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=q}getPoint(q,e=new ee){const A=e,n=this.points,i=(n.length-1)*q,s=Math.floor(i),r=i-s,o=n[s===0?s:s-1],a=n[s],c=n[s>n.length-2?n.length-1:s+1],h=n[s>n.length-3?n.length-1:s+2];return A.set(Mc(r,o.x,a.x,c.x,h.x),Mc(r,o.y,a.y,c.y,h.y)),A}copy(q){super.copy(q),this.points=[];for(let e=0,A=q.points.length;e<A;e++){const n=q.points[e];this.points.push(n.clone())}return this}toJSON(){const q=super.toJSON();q.points=[];for(let e=0,A=this.points.length;e<A;e++){const n=this.points[e];q.points.push(n.toArray())}return q}fromJSON(q){super.fromJSON(q),this.points=[];for(let e=0,A=q.points.length;e<A;e++){const n=q.points[e];this.points.push(new ee().fromArray(n))}return this}}var p3=Object.freeze({__proto__:null,ArcCurve:a3,CatmullRomCurve3:Ws,CubicBezierCurve:d3,CubicBezierCurve3:E3,EllipseCurve:Qh,LineCurve:m3,LineCurve3:j3,QuadraticBezierCurve:g3,QuadraticBezierCurve3:kh,SplineCurve:z3});class ii extends ja{constructor(q=1,e=0){const A=(1+Math.sqrt(5))/2,n=[-1,A,0,1,A,0,-1,-A,0,1,-A,0,0,-1,A,0,1,A,0,-1,-A,0,1,-A,A,0,-1,A,0,1,-A,0,-1,-A,0,1],i=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,i,q,e),this.type="IcosahedronGeometry",this.parameters={radius:q,detail:e}}static fromJSON(q){return new ii(q.radius,q.detail)}}class Yt extends Ee{constructor(q=1,e=1,A=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:q,height:e,widthSegments:A,heightSegments:n};const i=q/2,s=e/2,r=Math.floor(A),o=Math.floor(n),a=r+1,c=o+1,h=q/r,M=e/o,f=[],u=[],E=[],x=[];for(let l=0;l<c;l++){const p=l*M-s;for(let z=0;z<a;z++){const j=z*h-i;u.push(j,-p,0),E.push(0,0,1),x.push(z/r),x.push(1-l/o)}}for(let l=0;l<o;l++)for(let p=0;p<r;p++){const z=p+a*l,j=p+a*(l+1),R=p+1+a*(l+1),v=p+1+a*l;f.push(z,j,v),f.push(j,R,v)}this.setIndex(f),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(E,3)),this.setAttribute("uv",new te(x,2))}copy(q){return super.copy(q),this.parameters=Object.assign({},q.parameters),this}static fromJSON(q){return new Yt(q.width,q.height,q.widthSegments,q.heightSegments)}}class Ar extends Ee{constructor(q=.5,e=1,A=32,n=1,i=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:q,outerRadius:e,thetaSegments:A,phiSegments:n,thetaStart:i,thetaLength:s},A=Math.max(3,A),n=Math.max(1,n);const r=[],o=[],a=[],c=[];let h=q;const M=(e-q)/n,f=new P,u=new ee;for(let E=0;E<=n;E++){for(let x=0;x<=A;x++){const l=i+x/A*s;f.x=h*Math.cos(l),f.y=h*Math.sin(l),o.push(f.x,f.y,f.z),a.push(0,0,1),u.x=(f.x/e+1)/2,u.y=(f.y/e+1)/2,c.push(u.x,u.y)}h+=M}for(let E=0;E<n;E++){const x=E*(A+1);for(let l=0;l<A;l++){const p=l+x,z=p,j=p+A+1,R=p+A+2,v=p+1;r.push(z,j,v),r.push(j,R,v)}}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(q){return super.copy(q),this.parameters=Object.assign({},q.parameters),this}static fromJSON(q){return new Ar(q.innerRadius,q.outerRadius,q.thetaSegments,q.phiSegments,q.thetaStart,q.thetaLength)}}class qA extends Ee{constructor(q=1,e=32,A=16,n=0,i=Math.PI*2,s=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:q,widthSegments:e,heightSegments:A,phiStart:n,phiLength:i,thetaStart:s,thetaLength:r},e=Math.max(3,Math.floor(e)),A=Math.max(2,Math.floor(A));const o=Math.min(s+r,Math.PI);let a=0;const c=[],h=new P,M=new P,f=[],u=[],E=[],x=[];for(let l=0;l<=A;l++){const p=[],z=l/A;let j=0;l===0&&s===0?j=.5/e:l===A&&o===Math.PI&&(j=-.5/e);for(let R=0;R<=e;R++){const v=R/e;h.x=-q*Math.cos(n+v*i)*Math.sin(s+z*r),h.y=q*Math.cos(s+z*r),h.z=q*Math.sin(n+v*i)*Math.sin(s+z*r),u.push(h.x,h.y,h.z),M.copy(h).normalize(),E.push(M.x,M.y,M.z),x.push(v+j,1-z),p.push(a++)}c.push(p)}for(let l=0;l<A;l++)for(let p=0;p<e;p++){const z=c[l][p+1],j=c[l][p],R=c[l+1][p],v=c[l+1][p+1];(l!==0||s>0)&&f.push(z,j,v),(l!==A-1||o<Math.PI)&&f.push(j,R,v)}this.setIndex(f),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(E,3)),this.setAttribute("uv",new te(x,2))}copy(q){return super.copy(q),this.parameters=Object.assign({},q.parameters),this}static fromJSON(q){return new qA(q.radius,q.widthSegments,q.heightSegments,q.phiStart,q.phiLength,q.thetaStart,q.thetaLength)}}class ut extends Ee{constructor(q=1,e=.4,A=12,n=48,i=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:q,tube:e,radialSegments:A,tubularSegments:n,arc:i},A=Math.floor(A),n=Math.floor(n);const s=[],r=[],o=[],a=[],c=new P,h=new P,M=new P;for(let f=0;f<=A;f++)for(let u=0;u<=n;u++){const E=u/n*i,x=f/A*Math.PI*2;h.x=(q+e*Math.cos(x))*Math.cos(E),h.y=(q+e*Math.cos(x))*Math.sin(E),h.z=e*Math.sin(x),r.push(h.x,h.y,h.z),c.x=q*Math.cos(E),c.y=q*Math.sin(E),M.subVectors(h,c).normalize(),o.push(M.x,M.y,M.z),a.push(u/n),a.push(f/A)}for(let f=1;f<=A;f++)for(let u=1;u<=n;u++){const E=(n+1)*f+u-1,x=(n+1)*(f-1)+u-1,l=(n+1)*(f-1)+u,p=(n+1)*f+u;s.push(E,x,p),s.push(x,l,p)}this.setIndex(s),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(a,2))}copy(q){return super.copy(q),this.parameters=Object.assign({},q.parameters),this}static fromJSON(q){return new ut(q.radius,q.tube,q.radialSegments,q.tubularSegments,q.arc)}}class Ls extends Ee{constructor(q=new kh(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,A=1,n=8,i=!1){super(),this.type="TubeGeometry",this.parameters={path:q,tubularSegments:e,radius:A,radialSegments:n,closed:i};const s=q.computeFrenetFrames(e,i);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const r=new P,o=new P,a=new ee;let c=new P;const h=[],M=[],f=[],u=[];E(),this.setIndex(u),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(M,3)),this.setAttribute("uv",new te(f,2));function E(){for(let z=0;z<e;z++)x(z);x(i===!1?e:0),p(),l()}function x(z){c=q.getPointAt(z/e,c);const j=s.normals[z],R=s.binormals[z];for(let v=0;v<=n;v++){const B=v/n*Math.PI*2,C=Math.sin(B),m=-Math.cos(B);o.x=m*j.x+C*R.x,o.y=m*j.y+C*R.y,o.z=m*j.z+C*R.z,o.normalize(),M.push(o.x,o.y,o.z),r.x=c.x+A*o.x,r.y=c.y+A*o.y,r.z=c.z+A*o.z,h.push(r.x,r.y,r.z)}}function l(){for(let z=1;z<=e;z++)for(let j=1;j<=n;j++){const R=(n+1)*(z-1)+(j-1),v=(n+1)*z+(j-1),B=(n+1)*z+j,C=(n+1)*(z-1)+j;u.push(R,v,C),u.push(v,B,C)}}function p(){for(let z=0;z<=e;z++)for(let j=0;j<=n;j++)a.x=z/e,a.y=j/n,f.push(a.x,a.y)}}copy(q){return super.copy(q),this.parameters=Object.assign({},q.parameters),this}toJSON(){const q=super.toJSON();return q.path=this.parameters.path.toJSON(),q}static fromJSON(q){return new Ls(new p3[q.path.type]().fromJSON(q.path),q.tubularSegments,q.radius,q.radialSegments,q.closed)}}class Le extends aA{constructor(q){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(q)}copy(q){return super.copy(q),this.defines={STANDARD:""},this.color.copy(q.color),this.roughness=q.roughness,this.metalness=q.metalness,this.map=q.map,this.lightMap=q.lightMap,this.lightMapIntensity=q.lightMapIntensity,this.aoMap=q.aoMap,this.aoMapIntensity=q.aoMapIntensity,this.emissive.copy(q.emissive),this.emissiveMap=q.emissiveMap,this.emissiveIntensity=q.emissiveIntensity,this.bumpMap=q.bumpMap,this.bumpScale=q.bumpScale,this.normalMap=q.normalMap,this.normalMapType=q.normalMapType,this.normalScale.copy(q.normalScale),this.displacementMap=q.displacementMap,this.displacementScale=q.displacementScale,this.displacementBias=q.displacementBias,this.roughnessMap=q.roughnessMap,this.metalnessMap=q.metalnessMap,this.alphaMap=q.alphaMap,this.envMap=q.envMap,this.envMapRotation.copy(q.envMapRotation),this.envMapIntensity=q.envMapIntensity,this.wireframe=q.wireframe,this.wireframeLinewidth=q.wireframeLinewidth,this.wireframeLinecap=q.wireframeLinecap,this.wireframeLinejoin=q.wireframeLinejoin,this.flatShading=q.flatShading,this.fog=q.fog,this}}class G3 extends Le{constructor(q){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(q)}get anisotropy(){return this._anisotropy}set anisotropy(q){this._anisotropy>0!=q>0&&this.version++,this._anisotropy=q}get clearcoat(){return this._clearcoat}set clearcoat(q){this._clearcoat>0!=q>0&&this.version++,this._clearcoat=q}get iridescence(){return this._iridescence}set iridescence(q){this._iridescence>0!=q>0&&this.version++,this._iridescence=q}get dispersion(){return this._dispersion}set dispersion(q){this._dispersion>0!=q>0&&this.version++,this._dispersion=q}get sheen(){return this._sheen}set sheen(q){this._sheen>0!=q>0&&this.version++,this._sheen=q}get transmission(){return this._transmission}set transmission(q){this._transmission>0!=q>0&&this.version++,this._transmission=q}copy(q){return super.copy(q),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=q.anisotropy,this.anisotropyRotation=q.anisotropyRotation,this.anisotropyMap=q.anisotropyMap,this.clearcoat=q.clearcoat,this.clearcoatMap=q.clearcoatMap,this.clearcoatRoughness=q.clearcoatRoughness,this.clearcoatRoughnessMap=q.clearcoatRoughnessMap,this.clearcoatNormalMap=q.clearcoatNormalMap,this.clearcoatNormalScale.copy(q.clearcoatNormalScale),this.dispersion=q.dispersion,this.ior=q.ior,this.iridescence=q.iridescence,this.iridescenceMap=q.iridescenceMap,this.iridescenceIOR=q.iridescenceIOR,this.iridescenceThicknessRange=[...q.iridescenceThicknessRange],this.iridescenceThicknessMap=q.iridescenceThicknessMap,this.sheen=q.sheen,this.sheenColor.copy(q.sheenColor),this.sheenColorMap=q.sheenColorMap,this.sheenRoughness=q.sheenRoughness,this.sheenRoughnessMap=q.sheenRoughnessMap,this.transmission=q.transmission,this.transmissionMap=q.transmissionMap,this.thickness=q.thickness,this.thicknessMap=q.thicknessMap,this.attenuationDistance=q.attenuationDistance,this.attenuationColor.copy(q.attenuationColor),this.specularIntensity=q.specularIntensity,this.specularIntensityMap=q.specularIntensityMap,this.specularColor.copy(q.specularColor),this.specularColorMap=q.specularColorMap,this}}class Zs extends aA{constructor(q){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(q)}copy(q){return super.copy(q),this.depthPacking=q.depthPacking,this.map=q.map,this.alphaMap=q.alphaMap,this.displacementMap=q.displacementMap,this.displacementScale=q.displacementScale,this.displacementBias=q.displacementBias,this.wireframe=q.wireframe,this.wireframeLinewidth=q.wireframeLinewidth,this}}class ko extends aA{constructor(q){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(q)}copy(q){return super.copy(q),this.map=q.map,this.alphaMap=q.alphaMap,this.displacementMap=q.displacementMap,this.displacementScale=q.displacementScale,this.displacementBias=q.displacementBias,this}}class za extends pe{constructor(q,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _q(q),this.intensity=e}dispose(){}copy(q,e){return super.copy(q,e),this.color.copy(q.color),this.intensity=q.intensity,this}toJSON(q){const e=super.toJSON(q);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class I3 extends za{constructor(q,e,A){super(q,A),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _q(e)}copy(q,e){return super.copy(q,e),this.groundColor.copy(q.groundColor),this}}const Dr=new ge,lc=new P,uc=new P;class Th{constructor(q){this.camera=q,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=cA,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ea,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(q){const e=this.camera,A=this.matrix;lc.setFromMatrixPosition(q.matrixWorld),e.position.copy(lc),uc.setFromMatrixPosition(q.target.matrixWorld),e.lookAt(uc),e.updateMatrixWorld(),Dr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dr,e.coordinateSystem,e.reversedDepth),e.reversedDepth?A.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(Dr)}getViewport(q){return this._viewports[q]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(q){return this.camera=q.camera.clone(),this.intensity=q.intensity,this.bias=q.bias,this.radius=q.radius,this.autoUpdate=q.autoUpdate,this.needsUpdate=q.needsUpdate,this.normalBias=q.normalBias,this.blurSamples=q.blurSamples,this.mapSize.copy(q.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const q={};return this.intensity!==1&&(q.intensity=this.intensity),this.bias!==0&&(q.bias=this.bias),this.normalBias!==0&&(q.normalBias=this.normalBias),this.radius!==1&&(q.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(q.mapSize=this.mapSize.toArray()),q.camera=this.camera.toJSON(!1).object,delete q.camera.matrix,q}}const xc=new ge,mi=new P,br=new P;class Y3 extends Th{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new Ye(2,1,1,1),new Ye(0,1,1,1),new Ye(3,1,1,1),new Ye(1,1,1,1),new Ye(3,0,1,1),new Ye(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(q,e=0){const A=this.camera,n=this.matrix,i=q.distance||A.far;i!==A.far&&(A.far=i,A.updateProjectionMatrix()),mi.setFromMatrixPosition(q.matrixWorld),A.position.copy(mi),br.copy(A.position),br.add(this._cubeDirections[e]),A.up.copy(this._cubeUps[e]),A.lookAt(br),A.updateMatrixWorld(),n.makeTranslation(-mi.x,-mi.y,-mi.z),xc.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc,A.coordinateSystem,A.reversedDepth)}}class Bi extends za{constructor(q,e,A=0,n=2){super(q,e),this.isPointLight=!0,this.type="PointLight",this.distance=A,this.decay=n,this.shadow=new Y3}get power(){return this.intensity*4*Math.PI}set power(q){this.intensity=q/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(q,e){return super.copy(q,e),this.distance=q.distance,this.decay=q.decay,this.shadow=q.shadow.clone(),this}}class pa extends bh{constructor(q=-1,e=1,A=1,n=-1,i=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=q,this.right=e,this.top=A,this.bottom=n,this.near=i,this.far=s,this.updateProjectionMatrix()}copy(q,e){return super.copy(q,e),this.left=q.left,this.right=q.right,this.top=q.top,this.bottom=q.bottom,this.near=q.near,this.far=q.far,this.zoom=q.zoom,this.view=q.view===null?null:Object.assign({},q.view),this}setViewOffset(q,e,A,n,i,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=q,this.view.fullHeight=e,this.view.offsetX=A,this.view.offsetY=n,this.view.width=i,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const q=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),A=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let i=A-q,s=A+q,r=n+e,o=n-e;if(this.view!==null&&this.view.enabled){const a=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=a*this.view.offsetX,s=i+a*this.view.width,r-=c*this.view.offsetY,o=r-c*this.view.height}this.projectionMatrix.makeOrthographic(i,s,r,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(q){const e=super.toJSON(q);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class v3 extends Th{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kh extends za{constructor(q,e){super(q,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new v3}dispose(){this.shadow.dispose()}copy(q){return super.copy(q),this.target=q.target.clone(),this.shadow=q.shadow.clone(),this}}class w3 extends kt{constructor(q=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=q}}const dc=new ge;class R3{constructor(q,e,A=0,n=1/0){this.ray=new tr(q,e),this.near=A,this.far=n,this.camera=null,this.layers=new xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(q,e){this.ray.set(q,e)}setFromCamera(q,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(q.x,q.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(q.x,q.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(q){return dc.identity().extractRotation(q.matrixWorld),this.ray.origin.setFromMatrixPosition(q.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dc),this}intersectObject(q,e=!0,A=[]){return To(q,this,A,e),A.sort(Ec),A}intersectObjects(q,e=!0,A=[]){for(let n=0,i=q.length;n<i;n++)To(q[n],this,A,e);return A.sort(Ec),A}}function Ec(t,q){return t.distance-q.distance}function To(t,q,e,A){let n=!0;if(t.layers.test(q.layers)&&t.raycast(q,e)===!1&&(n=!1),n===!0&&A===!0){const i=t.children;for(let s=0,r=i.length;s<r;s++)To(i[s],q,e,!0)}}function mc(t,q,e,A){const n=C3(A);switch(e){case Gh:return t*q;case ha:return t*q/n.components*n.byteLength;case fa:return t*q/n.components*n.byteLength;case Yh:return t*q*2/n.components*n.byteLength;case Ma:return t*q*2/n.components*n.byteLength;case Ih:return t*q*3/n.components*n.byteLength;case _t:return t*q*4/n.components*n.byteLength;case la:return t*q*4/n.components*n.byteLength;case Rs:case Cs:return Math.floor((t+3)/4)*Math.floor((q+3)/4)*8;case Ss:case Os:return Math.floor((t+3)/4)*Math.floor((q+3)/4)*16;case lo:case xo:return Math.max(t,16)*Math.max(q,8)/4;case Mo:case uo:return Math.max(t,8)*Math.max(q,8)/2;case Eo:case mo:return Math.floor((t+3)/4)*Math.floor((q+3)/4)*8;case jo:return Math.floor((t+3)/4)*Math.floor((q+3)/4)*16;case go:return Math.floor((t+3)/4)*Math.floor((q+3)/4)*16;case zo:return Math.floor((t+4)/5)*Math.floor((q+3)/4)*16;case po:return Math.floor((t+4)/5)*Math.floor((q+4)/5)*16;case Go:return Math.floor((t+5)/6)*Math.floor((q+4)/5)*16;case Io:return Math.floor((t+5)/6)*Math.floor((q+5)/6)*16;case Yo:return Math.floor((t+7)/8)*Math.floor((q+4)/5)*16;case vo:return Math.floor((t+7)/8)*Math.floor((q+5)/6)*16;case wo:return Math.floor((t+7)/8)*Math.floor((q+7)/8)*16;case Ro:return Math.floor((t+9)/10)*Math.floor((q+4)/5)*16;case Co:return Math.floor((t+9)/10)*Math.floor((q+5)/6)*16;case So:return Math.floor((t+9)/10)*Math.floor((q+7)/8)*16;case Oo:return Math.floor((t+9)/10)*Math.floor((q+9)/10)*16;case Po:return Math.floor((t+11)/12)*Math.floor((q+9)/10)*16;case Bo:return Math.floor((t+11)/12)*Math.floor((q+11)/12)*16;case Do:case bo:case Ho:return Math.ceil(t/4)*Math.ceil(q/4)*16;case Uo:case No:return Math.ceil(t/4)*Math.ceil(q/4)*8;case Fo:case yo:return Math.ceil(t/4)*Math.ceil(q/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function C3(t){switch(t){case cA:case jh:return{byteLength:1,components:1};case Ni:case gh:case ti:return{byteLength:2,components:1};case aa:case ca:return{byteLength:2,components:4};case fn:case oa:case rA:return{byteLength:4,components:1};case zh:case ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sa);function Jh(){let t=null,q=!1,e=null,A=null;function n(i,s){e(i,s),A=t.requestAnimationFrame(n)}return{start:function(){q!==!0&&e!==null&&(A=t.requestAnimationFrame(n),q=!0)},stop:function(){t.cancelAnimationFrame(A),q=!1},setAnimationLoop:function(i){e=i},setContext:function(i){t=i}}}function S3(t){const q=new WeakMap;function e(r,o){const a=r.array,c=r.usage,h=a.byteLength,M=t.createBuffer();t.bindBuffer(o,M),t.bufferData(o,a,c),r.onUploadCallback();let f;if(a instanceof Float32Array)f=t.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)f=t.HALF_FLOAT;else if(a instanceof Uint16Array)r.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(a instanceof Int16Array)f=t.SHORT;else if(a instanceof Uint32Array)f=t.UNSIGNED_INT;else if(a instanceof Int32Array)f=t.INT;else if(a instanceof Int8Array)f=t.BYTE;else if(a instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:M,type:f,bytesPerElement:a.BYTES_PER_ELEMENT,version:r.version,size:h}}function A(r,o,a){const c=o.array,h=o.updateRanges;if(t.bindBuffer(a,r),h.length===0)t.bufferSubData(a,0,c);else{h.sort((f,u)=>f.start-u.start);let M=0;for(let f=1;f<h.length;f++){const u=h[M],E=h[f];E.start<=u.start+u.count+1?u.count=Math.max(u.count,E.start+E.count-u.start):(++M,h[M]=E)}h.length=M+1;for(let f=0,u=h.length;f<u;f++){const E=h[f];t.bufferSubData(a,E.start*c.BYTES_PER_ELEMENT,c,E.start,E.count)}o.clearUpdateRanges()}o.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),q.get(r)}function i(r){r.isInterleavedBufferAttribute&&(r=r.data);const o=q.get(r);o&&(t.deleteBuffer(o.buffer),q.delete(r))}function s(r,o){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const c=q.get(r);(!c||c.version<r.version)&&q.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const a=q.get(r);if(a===void 0)q.set(r,e(r,o));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");A(a.buffer,r,o),a.version=r.version}}return{get:n,remove:i,update:s}}var O3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P3=`#ifdef USE_ALPHAHASH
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
#endif`,B3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U3=`#ifdef USE_AOMAP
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
#endif`,N3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F3=`#ifdef USE_BATCHING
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
#endif`,y3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K3=`#ifdef USE_IRIDESCENCE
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
#endif`,J3=`#ifdef USE_BUMPMAP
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
#endif`,W3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ql=`#if defined( USE_COLOR_ALPHA )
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
#endif`,el=`#define PI 3.141592653589793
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
} // validated`,tl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Al=`vec3 transformedNormal = objectNormal;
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
#endif`,nl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,il=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ol="gl_FragColor = linearToOutputTexel( gl_FragColor );",al=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cl=`#ifdef USE_ENVMAP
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
#endif`,hl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fl=`#ifdef USE_ENVMAP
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
#endif`,Ml=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ll=`#ifdef USE_ENVMAP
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
#endif`,ul=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,El=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ml=`#ifdef USE_GRADIENTMAP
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
}`,jl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pl=`uniform bool receiveShadow;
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
#endif`,Gl=`#ifdef USE_ENVMAP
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
#endif`,Il=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rl=`PhysicalMaterial material;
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
#endif`,Cl=`struct PhysicalMaterial {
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
}`,Sl=`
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
#endif`,Ol=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ul=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yl=`#if defined( USE_POINTS_UV )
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
#endif`,Ql=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wl=`#ifdef USE_MORPHTARGETS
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
#endif`,Ll=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_l=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$l=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qu=`#ifdef USE_NORMALMAP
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
#endif`,eu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Au=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,su=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ru=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ou=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,au=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xu=`float getShadowMask() {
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
}`,du=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eu=`#ifdef USE_SKINNING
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
#endif`,mu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ju=`#ifdef USE_SKINNING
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
#endif`,gu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iu=`#ifdef USE_TRANSMISSION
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
#endif`,Yu=`#ifdef USE_TRANSMISSION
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
#endif`,vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ru=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Su=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ou=`uniform sampler2D t2D;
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
}`,Pu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hu=`#include <common>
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
}`,Uu=`#if DEPTH_PACKING == 3200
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
}`,Nu=`#define DISTANCE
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
}`,Fu=`#define DISTANCE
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
}`,yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ku=`uniform float scale;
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
}`,Tu=`uniform vec3 diffuse;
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
}`,Ku=`#include <common>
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
}`,Ju=`uniform vec3 diffuse;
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
}`,Wu=`#define LAMBERT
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
}`,Lu=`#define LAMBERT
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
}`,Zu=`#define MATCAP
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
}`,Xu=`#define MATCAP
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
}`,Vu=`#define NORMAL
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
}`,_u=`#define NORMAL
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
}`,$u=`#define PHONG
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
}`,qx=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 color;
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
}`,ax=`uniform float rotation;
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
}`,cx=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:O3,alphahash_pars_fragment:P3,alphamap_fragment:B3,alphamap_pars_fragment:D3,alphatest_fragment:b3,alphatest_pars_fragment:H3,aomap_fragment:U3,aomap_pars_fragment:N3,batching_pars_vertex:F3,batching_vertex:y3,begin_vertex:Q3,beginnormal_vertex:k3,bsdfs:T3,iridescence_fragment:K3,bumpmap_pars_fragment:J3,clipping_planes_fragment:W3,clipping_planes_pars_fragment:L3,clipping_planes_pars_vertex:Z3,clipping_planes_vertex:X3,color_fragment:V3,color_pars_fragment:_3,color_pars_vertex:$3,color_vertex:ql,common:el,cube_uv_reflection_fragment:tl,defaultnormal_vertex:Al,displacementmap_pars_vertex:nl,displacementmap_vertex:il,emissivemap_fragment:sl,emissivemap_pars_fragment:rl,colorspace_fragment:ol,colorspace_pars_fragment:al,envmap_fragment:cl,envmap_common_pars_fragment:hl,envmap_pars_fragment:fl,envmap_pars_vertex:Ml,envmap_physical_pars_fragment:Gl,envmap_vertex:ll,fog_vertex:ul,fog_pars_vertex:xl,fog_fragment:dl,fog_pars_fragment:El,gradientmap_pars_fragment:ml,lightmap_pars_fragment:jl,lights_lambert_fragment:gl,lights_lambert_pars_fragment:zl,lights_pars_begin:pl,lights_toon_fragment:Il,lights_toon_pars_fragment:Yl,lights_phong_fragment:vl,lights_phong_pars_fragment:wl,lights_physical_fragment:Rl,lights_physical_pars_fragment:Cl,lights_fragment_begin:Sl,lights_fragment_maps:Ol,lights_fragment_end:Pl,logdepthbuf_fragment:Bl,logdepthbuf_pars_fragment:Dl,logdepthbuf_pars_vertex:bl,logdepthbuf_vertex:Hl,map_fragment:Ul,map_pars_fragment:Nl,map_particle_fragment:Fl,map_particle_pars_fragment:yl,metalnessmap_fragment:Ql,metalnessmap_pars_fragment:kl,morphinstance_vertex:Tl,morphcolor_vertex:Kl,morphnormal_vertex:Jl,morphtarget_pars_vertex:Wl,morphtarget_vertex:Ll,normal_fragment_begin:Zl,normal_fragment_maps:Xl,normal_pars_fragment:Vl,normal_pars_vertex:_l,normal_vertex:$l,normalmap_pars_fragment:qu,clearcoat_normal_fragment_begin:eu,clearcoat_normal_fragment_maps:tu,clearcoat_pars_fragment:Au,iridescence_pars_fragment:nu,opaque_fragment:iu,packing:su,premultiplied_alpha_fragment:ru,project_vertex:ou,dithering_fragment:au,dithering_pars_fragment:cu,roughnessmap_fragment:hu,roughnessmap_pars_fragment:fu,shadowmap_pars_fragment:Mu,shadowmap_pars_vertex:lu,shadowmap_vertex:uu,shadowmask_pars_fragment:xu,skinbase_vertex:du,skinning_pars_vertex:Eu,skinning_vertex:mu,skinnormal_vertex:ju,specularmap_fragment:gu,specularmap_pars_fragment:zu,tonemapping_fragment:pu,tonemapping_pars_fragment:Gu,transmission_fragment:Iu,transmission_pars_fragment:Yu,uv_pars_fragment:vu,uv_pars_vertex:wu,uv_vertex:Ru,worldpos_vertex:Cu,background_vert:Su,background_frag:Ou,backgroundCube_vert:Pu,backgroundCube_frag:Bu,cube_vert:Du,cube_frag:bu,depth_vert:Hu,depth_frag:Uu,distanceRGBA_vert:Nu,distanceRGBA_frag:Fu,equirect_vert:yu,equirect_frag:Qu,linedashed_vert:ku,linedashed_frag:Tu,meshbasic_vert:Ku,meshbasic_frag:Ju,meshlambert_vert:Wu,meshlambert_frag:Lu,meshmatcap_vert:Zu,meshmatcap_frag:Xu,meshnormal_vert:Vu,meshnormal_frag:_u,meshphong_vert:$u,meshphong_frag:qx,meshphysical_vert:ex,meshphysical_frag:tx,meshtoon_vert:Ax,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ox,sprite_vert:ax,sprite_frag:cx},Jq={common:{diffuse:{value:new _q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new _q(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},iA={basic:{uniforms:jt([Jq.common,Jq.specularmap,Jq.envmap,Jq.aomap,Jq.lightmap,Jq.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:jt([Jq.common,Jq.specularmap,Jq.envmap,Jq.aomap,Jq.lightmap,Jq.emissivemap,Jq.bumpmap,Jq.normalmap,Jq.displacementmap,Jq.fog,Jq.lights,{emissive:{value:new _q(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:jt([Jq.common,Jq.specularmap,Jq.envmap,Jq.aomap,Jq.lightmap,Jq.emissivemap,Jq.bumpmap,Jq.normalmap,Jq.displacementmap,Jq.fog,Jq.lights,{emissive:{value:new _q(0)},specular:{value:new _q(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:jt([Jq.common,Jq.envmap,Jq.aomap,Jq.lightmap,Jq.emissivemap,Jq.bumpmap,Jq.normalmap,Jq.displacementmap,Jq.roughnessmap,Jq.metalnessmap,Jq.fog,Jq.lights,{emissive:{value:new _q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:jt([Jq.common,Jq.aomap,Jq.lightmap,Jq.emissivemap,Jq.bumpmap,Jq.normalmap,Jq.displacementmap,Jq.gradientmap,Jq.fog,Jq.lights,{emissive:{value:new _q(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:jt([Jq.common,Jq.bumpmap,Jq.normalmap,Jq.displacementmap,Jq.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:jt([Jq.points,Jq.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:jt([Jq.common,Jq.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:jt([Jq.common,Jq.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:jt([Jq.common,Jq.bumpmap,Jq.normalmap,Jq.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:jt([Jq.sprite,Jq.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:jt([Jq.common,Jq.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:jt([Jq.lights,Jq.fog,{color:{value:new _q(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};iA.physical={uniforms:jt([iA.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new _q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new _q(0)},specularColor:{value:new _q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const ps={r:0,b:0,g:0},tn=new xt,hx=new ge;function fx(t,q,e,A,n,i,s){const r=new _q(0);let o=i===!0?0:1,a,c,h=null,M=0,f=null;function u(z){let j=z.isScene===!0?z.background:null;return j&&j.isTexture&&(j=(z.backgroundBlurriness>0?e:q).get(j)),j}function E(z){let j=!1;const R=u(z);R===null?l(r,o):R&&R.isColor&&(l(R,1),j=!0);const v=t.xr.getEnvironmentBlendMode();v==="additive"?A.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&A.buffers.color.setClear(0,0,0,0,s),(t.autoClear||j)&&(A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(z,j){const R=u(j);R&&(R.isCubeTexture||R.mapping===qr)?(c===void 0&&(c=new ie(new pt(1,1,1),new RA({name:"BackgroundCubeMaterial",uniforms:_n(iA.backgroundCube.uniforms),vertexShader:iA.backgroundCube.vertexShader,fragmentShader:iA.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,B,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),tn.copy(j.backgroundRotation),tn.x*=-1,tn.y*=-1,tn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(tn.y*=-1,tn.z*=-1),c.material.uniforms.envMap.value=R,c.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=j.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=j.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hx.makeRotationFromEuler(tn)),c.material.toneMapped=Ie.getTransfer(R.colorSpace)!==Se,(h!==R||M!==R.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,h=R,M=R.version,f=t.toneMapping),c.layers.enableAll(),z.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(a===void 0&&(a=new ie(new Yt(2,2),new RA({name:"BackgroundMaterial",uniforms:_n(iA.background.uniforms),vertexShader:iA.background.vertexShader,fragmentShader:iA.background.fragmentShader,side:wA,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=R,a.material.uniforms.backgroundIntensity.value=j.backgroundIntensity,a.material.toneMapped=Ie.getTransfer(R.colorSpace)!==Se,R.matrixAutoUpdate===!0&&R.updateMatrix(),a.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||M!==R.version||f!==t.toneMapping)&&(a.material.needsUpdate=!0,h=R,M=R.version,f=t.toneMapping),a.layers.enableAll(),z.unshift(a,a.geometry,a.material,0,0,null))}function l(z,j){z.getRGB(ps,Bh(t)),A.buffers.color.setClear(ps.r,ps.g,ps.b,j,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return r},setClearColor:function(z,j=1){r.set(z),o=j,l(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(z){o=z,l(r,o)},render:E,addToRenderList:x,dispose:p}}function Mx(t,q){const e=t.getParameter(t.MAX_VERTEX_ATTRIBS),A={},n=M(null);let i=n,s=!1;function r(d,G,O,D,F){let U=!1;const H=h(D,O,G);i!==H&&(i=H,a(i.object)),U=f(d,D,O,F),U&&u(d,D,O,F),F!==null&&q.update(F,t.ELEMENT_ARRAY_BUFFER),(U||s)&&(s=!1,j(d,G,O,D),F!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,q.get(F).buffer))}function o(){return t.createVertexArray()}function a(d){return t.bindVertexArray(d)}function c(d){return t.deleteVertexArray(d)}function h(d,G,O){const D=O.wireframe===!0;let F=A[d.id];F===void 0&&(F={},A[d.id]=F);let U=F[G.id];U===void 0&&(U={},F[G.id]=U);let H=U[D];return H===void 0&&(H=M(o()),U[D]=H),H}function M(d){const G=[],O=[],D=[];for(let F=0;F<e;F++)G[F]=0,O[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:O,attributeDivisors:D,object:d,attributes:{},index:null}}function f(d,G,O,D){const F=i.attributes,U=G.attributes;let H=0;const y=O.getAttributes();for(const Q in y)if(y[Q].location>=0){const Mq=F[Q];let aq=U[Q];if(aq===void 0&&(Q==="instanceMatrix"&&d.instanceMatrix&&(aq=d.instanceMatrix),Q==="instanceColor"&&d.instanceColor&&(aq=d.instanceColor)),Mq===void 0||Mq.attribute!==aq||aq&&Mq.data!==aq.data)return!0;H++}return i.attributesNum!==H||i.index!==D}function u(d,G,O,D){const F={},U=G.attributes;let H=0;const y=O.getAttributes();for(const Q in y)if(y[Q].location>=0){let Mq=U[Q];Mq===void 0&&(Q==="instanceMatrix"&&d.instanceMatrix&&(Mq=d.instanceMatrix),Q==="instanceColor"&&d.instanceColor&&(Mq=d.instanceColor));const aq={};aq.attribute=Mq,Mq&&Mq.data&&(aq.data=Mq.data),F[Q]=aq,H++}i.attributes=F,i.attributesNum=H,i.index=D}function E(){const d=i.newAttributes;for(let G=0,O=d.length;G<O;G++)d[G]=0}function x(d){l(d,0)}function l(d,G){const O=i.newAttributes,D=i.enabledAttributes,F=i.attributeDivisors;O[d]=1,D[d]===0&&(t.enableVertexAttribArray(d),D[d]=1),F[d]!==G&&(t.vertexAttribDivisor(d,G),F[d]=G)}function p(){const d=i.newAttributes,G=i.enabledAttributes;for(let O=0,D=G.length;O<D;O++)G[O]!==d[O]&&(t.disableVertexAttribArray(O),G[O]=0)}function z(d,G,O,D,F,U,H){H===!0?t.vertexAttribIPointer(d,G,O,F,U):t.vertexAttribPointer(d,G,O,D,F,U)}function j(d,G,O,D){E();const F=D.attributes,U=O.getAttributes(),H=G.defaultAttributeValues;for(const y in U){const Q=U[y];if(Q.location>=0){let sq=F[y];if(sq===void 0&&(y==="instanceMatrix"&&d.instanceMatrix&&(sq=d.instanceMatrix),y==="instanceColor"&&d.instanceColor&&(sq=d.instanceColor)),sq!==void 0){const Mq=sq.normalized,aq=sq.itemSize,pq=q.get(sq);if(pq===void 0)continue;const kq=pq.buffer,Oq=pq.type,Bq=pq.bytesPerElement,iq=Oq===t.INT||Oq===t.UNSIGNED_INT||sq.gpuType===oa;if(sq.isInterleavedBufferAttribute){const k=sq.data,_=k.stride,rq=sq.offset;if(k.isInstancedInterleavedBuffer){for(let K=0;K<Q.locationSize;K++)l(Q.location+K,k.meshPerAttribute);d.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let K=0;K<Q.locationSize;K++)x(Q.location+K);t.bindBuffer(t.ARRAY_BUFFER,kq);for(let K=0;K<Q.locationSize;K++)z(Q.location+K,aq/Q.locationSize,Oq,Mq,_*Bq,(rq+aq/Q.locationSize*K)*Bq,iq)}else{if(sq.isInstancedBufferAttribute){for(let k=0;k<Q.locationSize;k++)l(Q.location+k,sq.meshPerAttribute);d.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=sq.meshPerAttribute*sq.count)}else for(let k=0;k<Q.locationSize;k++)x(Q.location+k);t.bindBuffer(t.ARRAY_BUFFER,kq);for(let k=0;k<Q.locationSize;k++)z(Q.location+k,aq/Q.locationSize,Oq,Mq,aq*Bq,aq/Q.locationSize*k*Bq,iq)}}else if(H!==void 0){const Mq=H[y];if(Mq!==void 0)switch(Mq.length){case 2:t.vertexAttrib2fv(Q.location,Mq);break;case 3:t.vertexAttrib3fv(Q.location,Mq);break;case 4:t.vertexAttrib4fv(Q.location,Mq);break;default:t.vertexAttrib1fv(Q.location,Mq)}}}}p()}function R(){C();for(const d in A){const G=A[d];for(const O in G){const D=G[O];for(const F in D)c(D[F].object),delete D[F];delete G[O]}delete A[d]}}function v(d){if(A[d.id]===void 0)return;const G=A[d.id];for(const O in G){const D=G[O];for(const F in D)c(D[F].object),delete D[F];delete G[O]}delete A[d.id]}function B(d){for(const G in A){const O=A[G];if(O[d.id]===void 0)continue;const D=O[d.id];for(const F in D)c(D[F].object),delete D[F];delete O[d.id]}}function C(){m(),s=!0,i!==n&&(i=n,a(i.object))}function m(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:C,resetDefaultState:m,dispose:R,releaseStatesOfGeometry:v,releaseStatesOfProgram:B,initAttributes:E,enableAttribute:x,disableUnusedAttributes:p}}function lx(t,q,e){let A;function n(a){A=a}function i(a,c){t.drawArrays(A,a,c),e.update(c,A,1)}function s(a,c,h){h!==0&&(t.drawArraysInstanced(A,a,c,h),e.update(c,A,h))}function r(a,c,h){if(h===0)return;q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(A,a,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,A,1)}function o(a,c,h,M){if(h===0)return;const f=q.get("WEBGL_multi_draw");if(f===null)for(let u=0;u<a.length;u++)s(a[u],c[u],M[u]);else{f.multiDrawArraysInstancedWEBGL(A,a,0,c,0,M,0,h);let u=0;for(let E=0;E<h;E++)u+=c[E]*M[E];e.update(u,A,1)}}this.setMode=n,this.render=i,this.renderInstances=s,this.renderMultiDraw=r,this.renderMultiDrawInstances=o}function ux(t,q,e,A){let n;function i(){if(n!==void 0)return n;if(q.has("EXT_texture_filter_anisotropic")===!0){const B=q.get("EXT_texture_filter_anisotropic");n=t.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(B){return!(B!==_t&&A.convert(B)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(B){const C=B===ti&&(q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float"));return!(B!==cA&&A.convert(B)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==rA&&!C)}function o(B){if(B==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp";const c=o(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const h=e.logarithmicDepthBuffer===!0,M=e.reversedDepthBuffer===!0&&q.has("EXT_clip_control"),f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),u=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),l=t.getParameter(t.MAX_VERTEX_ATTRIBS),p=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),z=t.getParameter(t.MAX_VARYING_VECTORS),j=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=u>0,v=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:o,textureFormatReadable:s,textureTypeReadable:r,precision:a,logarithmicDepthBuffer:h,reversedDepthBuffer:M,maxTextures:f,maxVertexTextures:u,maxTextureSize:E,maxCubemapSize:x,maxAttributes:l,maxVertexUniforms:p,maxVaryings:z,maxFragmentUniforms:j,vertexTextures:R,maxSamples:v}}function xx(t){const q=this;let e=null,A=0,n=!1,i=!1;const s=new yA,r=new Me,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,M){const f=h.length!==0||M||A!==0||n;return n=M,A=h.length,f},this.beginShadows=function(){i=!0,c(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(h,M){e=c(h,M,0)},this.setState=function(h,M,f){const u=h.clippingPlanes,E=h.clipIntersection,x=h.clipShadows,l=t.get(h);if(!n||u===null||u.length===0||i&&!x)i?c(null):a();else{const p=i?0:A,z=p*4;let j=l.clippingState||null;o.value=j,j=c(u,M,z,f);for(let R=0;R!==z;++R)j[R]=e[R];l.clippingState=j,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=p}};function a(){o.value!==e&&(o.value=e,o.needsUpdate=A>0),q.numPlanes=A,q.numIntersection=0}function c(h,M,f,u){const E=h!==null?h.length:0;let x=null;if(E!==0){if(x=o.value,u!==!0||x===null){const l=f+E*4,p=M.matrixWorldInverse;r.getNormalMatrix(p),(x===null||x.length<l)&&(x=new Float32Array(l));for(let z=0,j=f;z!==E;++z,j+=4)s.copy(h[z]).applyMatrix4(p,r),s.normal.toArray(x,j),x[j+3]=s.constant}o.value=x,o.needsUpdate=!0}return q.numPlanes=E,q.numIntersection=0,x}}function dx(t){let q=new WeakMap;function e(s,r){return r===co?s.mapping=Zn:r===ho&&(s.mapping=Xn),s}function A(s){if(s&&s.isTexture){const r=s.mapping;if(r===co||r===ho)if(q.has(s)){const o=q.get(s).texture;return e(o,s.mapping)}else{const o=s.image;if(o&&o.height>0){const a=new q3(o.height);return a.fromEquirectangularTexture(t,s),q.set(s,a),s.addEventListener("dispose",n),e(a.texture,s.mapping)}else return null}}return s}function n(s){const r=s.target;r.removeEventListener("dispose",n);const o=q.get(r);o!==void 0&&(q.delete(r),o.dispose())}function i(){q=new WeakMap}return{get:A,dispose:i}}const Qn=4,jc=[.125,.215,.35,.446,.526,.582],an=20,Hr=new pa,gc=new _q;let Ur=null,Nr=0,Fr=0,yr=!1;const rn=(1+Math.sqrt(5))/2,Dn=1/rn,zc=[new P(-rn,Dn,0),new P(rn,Dn,0),new P(-Dn,0,rn),new P(Dn,0,rn),new P(0,rn,-Dn),new P(0,rn,Dn),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Ex=new P;class pc{constructor(q){this._renderer=q,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(q,e=0,A=.1,n=100,i={}){const{size:s=256,position:r=Ex}=i;Ur=this._renderer.getRenderTarget(),Nr=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(q,A,n,o,r),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(q,e=null){return this._fromTexture(q,e)}fromCubemap(q,e=null){return this._fromTexture(q,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(q){this._lodMax=Math.floor(Math.log2(q)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let q=0;q<this._lodPlanes.length;q++)this._lodPlanes[q].dispose()}_cleanup(q){this._renderer.setRenderTarget(Ur,Nr,Fr),this._renderer.xr.enabled=yr,q.scissorTest=!1,Gs(q,0,0,q.width,q.height)}_fromTexture(q,e){q.mapping===Zn||q.mapping===Xn?this._setSize(q.image.length===0?16:q.image[0].width||q.image[0].image.width):this._setSize(q.image.width/4),Ur=this._renderer.getRenderTarget(),Nr=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const A=e||this._allocateTargets();return this._textureToCubeUV(q,A),this._applyPMREM(A),this._cleanup(A),A}_allocateTargets(){const q=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,A={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:ti,format:_t,colorSpace:Vn,depthBuffer:!1},n=Gc(q,e,A);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==q||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gc(q,e,A);const{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mx(i)),this._blurMaterial=jx(i,q,e)}return n}_compileMaterial(q){const e=new ie(this._lodPlanes[0],q);this._renderer.compile(e,Hr)}_sceneToCubeUV(q,e,A,n,i){const o=new kt(90,1,e,A),a=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,M=h.autoClear,f=h.toneMapping;h.getClearColor(gc),h.toneMapping=KA,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(n),h.clearDepth(),h.setRenderTarget(null));const E=new ZA({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),x=new ie(new pt,E);let l=!1;const p=q.background;p?p.isColor&&(E.color.copy(p),q.background=null,l=!0):(E.color.copy(gc),l=!0);for(let z=0;z<6;z++){const j=z%3;j===0?(o.up.set(0,a[z],0),o.position.set(i.x,i.y,i.z),o.lookAt(i.x+c[z],i.y,i.z)):j===1?(o.up.set(0,0,a[z]),o.position.set(i.x,i.y,i.z),o.lookAt(i.x,i.y+c[z],i.z)):(o.up.set(0,a[z],0),o.position.set(i.x,i.y,i.z),o.lookAt(i.x,i.y,i.z+c[z]));const R=this._cubeSize;Gs(n,j*R,z>2?R:0,R,R),h.setRenderTarget(n),l&&h.render(x,o),h.render(q,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=M,q.background=p}_textureToCubeUV(q,e){const A=this._renderer,n=q.mapping===Zn||q.mapping===Xn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=q.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ic());const i=n?this._cubemapMaterial:this._equirectMaterial,s=new ie(this._lodPlanes[0],i),r=i.uniforms;r.envMap.value=q;const o=this._cubeSize;Gs(e,0,0,3*o,2*o),A.setRenderTarget(e),A.render(s,Hr)}_applyPMREM(q){const e=this._renderer,A=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let i=1;i<n;i++){const s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),r=zc[(n-i-1)%zc.length];this._blur(q,i-1,i,s,r)}e.autoClear=A}_blur(q,e,A,n,i){const s=this._pingPongRenderTarget;this._halfBlur(q,s,e,A,n,"latitudinal",i),this._halfBlur(s,q,A,A,n,"longitudinal",i)}_halfBlur(q,e,A,n,i,s,r){const o=this._renderer,a=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,h=new ie(this._lodPlanes[n],a),M=a.uniforms,f=this._sizeLods[A]-1,u=isFinite(i)?Math.PI/(2*f):2*Math.PI/(2*an-1),E=i/u,x=isFinite(i)?1+Math.floor(c*E):an;x>an&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${an}`);const l=[];let p=0;for(let B=0;B<an;++B){const C=B/E,m=Math.exp(-C*C/2);l.push(m),B===0?p+=m:B<x&&(p+=2*m)}for(let B=0;B<l.length;B++)l[B]=l[B]/p;M.envMap.value=q.texture,M.samples.value=x,M.weights.value=l,M.latitudinal.value=s==="latitudinal",r&&(M.poleAxis.value=r);const{_lodMax:z}=this;M.dTheta.value=u,M.mipInt.value=z-A;const j=this._sizeLods[n],R=3*j*(n>z-Qn?n-z+Qn:0),v=4*(this._cubeSize-j);Gs(e,R,v,3*j,2*j),o.setRenderTarget(e),o.render(h,Hr)}}function mx(t){const q=[],e=[],A=[];let n=t;const i=t-Qn+1+jc.length;for(let s=0;s<i;s++){const r=Math.pow(2,n);e.push(r);let o=1/r;s>t-Qn?o=jc[s-t+Qn-1]:s===0&&(o=0),A.push(o);const a=1/(r-2),c=-a,h=1+a,M=[c,c,h,c,h,h,c,c,h,h,c,h],f=6,u=6,E=3,x=2,l=1,p=new Float32Array(E*u*f),z=new Float32Array(x*u*f),j=new Float32Array(l*u*f);for(let v=0;v<f;v++){const B=v%3*2/3-1,C=v>2?0:-1,m=[B,C,0,B+2/3,C,0,B+2/3,C+1,0,B,C,0,B+2/3,C+1,0,B,C+1,0];p.set(m,E*u*v),z.set(M,x*u*v);const d=[v,v,v,v,v,v];j.set(d,l*u*v)}const R=new Ee;R.setAttribute("position",new _e(p,E)),R.setAttribute("uv",new _e(z,x)),R.setAttribute("faceIndex",new _e(j,l)),q.push(R),n>Qn&&n--}return{lodPlanes:q,sizeLods:e,sigmas:A}}function Gc(t,q,e){const A=new WA(t,q,e);return A.texture.mapping=qr,A.texture.name="PMREM.cubeUv",A.scissorTest=!0,A}function Gs(t,q,e,A,n){t.viewport.set(q,e,A,n),t.scissor.set(q,e,A,n)}function jx(t,q,e){const A=new Float32Array(an),n=new P(0,1,0);return new RA({name:"SphericalGaussianBlur",defines:{n:an,CUBEUV_TEXEL_WIDTH:1/q,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:A},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:IA,depthTest:!1,depthWrite:!1})}function Ic(){return new RA({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:IA,depthTest:!1,depthWrite:!1})}function Yc(){return new RA({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:IA,depthTest:!1,depthWrite:!1})}function Ga(){return`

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
	`}function gx(t){let q=new WeakMap,e=null;function A(r){if(r&&r.isTexture){const o=r.mapping,a=o===co||o===ho,c=o===Zn||o===Xn;if(a||c){let h=q.get(r);const M=h!==void 0?h.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==M)return e===null&&(e=new pc(t)),h=a?e.fromEquirectangular(r,h):e.fromCubemap(r,h),h.texture.pmremVersion=r.pmremVersion,q.set(r,h),h.texture;if(h!==void 0)return h.texture;{const f=r.image;return a&&f&&f.height>0||c&&f&&n(f)?(e===null&&(e=new pc(t)),h=a?e.fromEquirectangular(r):e.fromCubemap(r),h.texture.pmremVersion=r.pmremVersion,q.set(r,h),r.addEventListener("dispose",i),h.texture):null}}}return r}function n(r){let o=0;const a=6;for(let c=0;c<a;c++)r[c]!==void 0&&o++;return o===a}function i(r){const o=r.target;o.removeEventListener("dispose",i);const a=q.get(o);a!==void 0&&(q.delete(o),a.dispose())}function s(){q=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:A,dispose:s}}function zx(t){const q={};function e(A){if(q[A]!==void 0)return q[A];let n;switch(A){case"WEBGL_depth_texture":n=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=t.getExtension(A)}return q[A]=n,n}return{has:function(A){return e(A)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(A){const n=e(A);return n===null&&Ti("THREE.WebGLRenderer: "+A+" extension not supported."),n}}}function px(t,q,e,A){const n={},i=new WeakMap;function s(h){const M=h.target;M.index!==null&&q.remove(M.index);for(const u in M.attributes)q.remove(M.attributes[u]);M.removeEventListener("dispose",s),delete n[M.id];const f=i.get(M);f&&(q.remove(f),i.delete(M)),A.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}function r(h,M){return n[M.id]===!0||(M.addEventListener("dispose",s),n[M.id]=!0,e.memory.geometries++),M}function o(h){const M=h.attributes;for(const f in M)q.update(M[f],t.ARRAY_BUFFER)}function a(h){const M=[],f=h.index,u=h.attributes.position;let E=0;if(f!==null){const p=f.array;E=f.version;for(let z=0,j=p.length;z<j;z+=3){const R=p[z+0],v=p[z+1],B=p[z+2];M.push(R,v,v,B,B,R)}}else if(u!==void 0){const p=u.array;E=u.version;for(let z=0,j=p.length/3-1;z<j;z+=3){const R=z+0,v=z+1,B=z+2;M.push(R,v,v,B,B,R)}}else return;const x=new(Rh(M)?Ph:Oh)(M,1);x.version=E;const l=i.get(h);l&&q.remove(l),i.set(h,x)}function c(h){const M=i.get(h);if(M){const f=h.index;f!==null&&M.version<f.version&&a(h)}else a(h);return i.get(h)}return{get:r,update:o,getWireframeAttribute:c}}function Gx(t,q,e){let A;function n(M){A=M}let i,s;function r(M){i=M.type,s=M.bytesPerElement}function o(M,f){t.drawElements(A,f,i,M*s),e.update(f,A,1)}function a(M,f,u){u!==0&&(t.drawElementsInstanced(A,f,i,M*s,u),e.update(f,A,u))}function c(M,f,u){if(u===0)return;q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(A,f,0,i,M,0,u);let x=0;for(let l=0;l<u;l++)x+=f[l];e.update(x,A,1)}function h(M,f,u,E){if(u===0)return;const x=q.get("WEBGL_multi_draw");if(x===null)for(let l=0;l<M.length;l++)a(M[l]/s,f[l],E[l]);else{x.multiDrawElementsInstancedWEBGL(A,f,0,i,M,0,E,0,u);let l=0;for(let p=0;p<u;p++)l+=f[p]*E[p];e.update(l,A,1)}}this.setMode=n,this.setIndex=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function Ix(t){const q={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function A(i,s,r){switch(e.calls++,s){case t.TRIANGLES:e.triangles+=r*(i/3);break;case t.LINES:e.lines+=r*(i/2);break;case t.LINE_STRIP:e.lines+=r*(i-1);break;case t.LINE_LOOP:e.lines+=r*i;break;case t.POINTS:e.points+=r*i;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:q,render:e,programs:null,autoReset:!0,reset:n,update:A}}function Yx(t,q,e){const A=new WeakMap,n=new Ye;function i(s,r,o){const a=s.morphTargetInfluences,c=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=c!==void 0?c.length:0;let M=A.get(r);if(M===void 0||M.count!==h){let d=function(){C.dispose(),A.delete(r),r.removeEventListener("dispose",d)};var f=d;M!==void 0&&M.texture.dispose();const u=r.morphAttributes.position!==void 0,E=r.morphAttributes.normal!==void 0,x=r.morphAttributes.color!==void 0,l=r.morphAttributes.position||[],p=r.morphAttributes.normal||[],z=r.morphAttributes.color||[];let j=0;u===!0&&(j=1),E===!0&&(j=2),x===!0&&(j=3);let R=r.attributes.position.count*j,v=1;R>q.maxTextureSize&&(v=Math.ceil(R/q.maxTextureSize),R=q.maxTextureSize);const B=new Float32Array(R*v*4*h),C=new Ch(B,R,v,h);C.type=rA,C.needsUpdate=!0;const m=j*4;for(let G=0;G<h;G++){const O=l[G],D=p[G],F=z[G],U=R*v*4*G;for(let H=0;H<O.count;H++){const y=H*m;u===!0&&(n.fromBufferAttribute(O,H),B[U+y+0]=n.x,B[U+y+1]=n.y,B[U+y+2]=n.z,B[U+y+3]=0),E===!0&&(n.fromBufferAttribute(D,H),B[U+y+4]=n.x,B[U+y+5]=n.y,B[U+y+6]=n.z,B[U+y+7]=0),x===!0&&(n.fromBufferAttribute(F,H),B[U+y+8]=n.x,B[U+y+9]=n.y,B[U+y+10]=n.z,B[U+y+11]=F.itemSize===4?n.w:1)}}M={count:h,texture:C,size:new ee(R,v)},A.set(r,M),r.addEventListener("dispose",d)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",s.morphTexture,e);else{let u=0;for(let x=0;x<a.length;x++)u+=a[x];const E=r.morphTargetsRelative?1:1-u;o.getUniforms().setValue(t,"morphTargetBaseInfluence",E),o.getUniforms().setValue(t,"morphTargetInfluences",a)}o.getUniforms().setValue(t,"morphTargetsTexture",M.texture,e),o.getUniforms().setValue(t,"morphTargetsTextureSize",M.size)}return{update:i}}function vx(t,q,e,A){let n=new WeakMap;function i(o){const a=A.render.frame,c=o.geometry,h=q.get(o,c);if(n.get(h)!==a&&(q.update(h),n.set(h,a)),o.isInstancedMesh&&(o.hasEventListener("dispose",r)===!1&&o.addEventListener("dispose",r),n.get(o)!==a&&(e.update(o.instanceMatrix,t.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,t.ARRAY_BUFFER),n.set(o,a))),o.isSkinnedMesh){const M=o.skeleton;n.get(M)!==a&&(M.update(),n.set(M,a))}return h}function s(){n=new WeakMap}function r(o){const a=o.target;a.removeEventListener("dispose",r),e.remove(a.instanceMatrix),a.instanceColor!==null&&e.remove(a.instanceColor)}return{update:i,dispose:s}}const Wh=new ct,vc=new Fh(1,1),Lh=new Ch,Zh=new UM,Xh=new Hh,wc=[],Rc=[],Cc=new Float32Array(16),Sc=new Float32Array(9),Oc=new Float32Array(4);function si(t,q,e){const A=t[0];if(A<=0||A>0)return t;const n=q*e;let i=wc[n];if(i===void 0&&(i=new Float32Array(n),wc[n]=i),q!==0){A.toArray(i,0);for(let s=1,r=0;s!==q;++s)r+=e,t[s].toArray(i,r)}return i}function At(t,q){if(t.length!==q.length)return!1;for(let e=0,A=t.length;e<A;e++)if(t[e]!==q[e])return!1;return!0}function nt(t,q){for(let e=0,A=q.length;e<A;e++)t[e]=q[e]}function nr(t,q){let e=Rc[q];e===void 0&&(e=new Int32Array(q),Rc[q]=e);for(let A=0;A!==q;++A)e[A]=t.allocateTextureUnit();return e}function wx(t,q){const e=this.cache;e[0]!==q&&(t.uniform1f(this.addr,q),e[0]=q)}function Rx(t,q){const e=this.cache;if(q.x!==void 0)(e[0]!==q.x||e[1]!==q.y)&&(t.uniform2f(this.addr,q.x,q.y),e[0]=q.x,e[1]=q.y);else{if(At(e,q))return;t.uniform2fv(this.addr,q),nt(e,q)}}function Cx(t,q){const e=this.cache;if(q.x!==void 0)(e[0]!==q.x||e[1]!==q.y||e[2]!==q.z)&&(t.uniform3f(this.addr,q.x,q.y,q.z),e[0]=q.x,e[1]=q.y,e[2]=q.z);else if(q.r!==void 0)(e[0]!==q.r||e[1]!==q.g||e[2]!==q.b)&&(t.uniform3f(this.addr,q.r,q.g,q.b),e[0]=q.r,e[1]=q.g,e[2]=q.b);else{if(At(e,q))return;t.uniform3fv(this.addr,q),nt(e,q)}}function Sx(t,q){const e=this.cache;if(q.x!==void 0)(e[0]!==q.x||e[1]!==q.y||e[2]!==q.z||e[3]!==q.w)&&(t.uniform4f(this.addr,q.x,q.y,q.z,q.w),e[0]=q.x,e[1]=q.y,e[2]=q.z,e[3]=q.w);else{if(At(e,q))return;t.uniform4fv(this.addr,q),nt(e,q)}}function Ox(t,q){const e=this.cache,A=q.elements;if(A===void 0){if(At(e,q))return;t.uniformMatrix2fv(this.addr,!1,q),nt(e,q)}else{if(At(e,A))return;Oc.set(A),t.uniformMatrix2fv(this.addr,!1,Oc),nt(e,A)}}function Px(t,q){const e=this.cache,A=q.elements;if(A===void 0){if(At(e,q))return;t.uniformMatrix3fv(this.addr,!1,q),nt(e,q)}else{if(At(e,A))return;Sc.set(A),t.uniformMatrix3fv(this.addr,!1,Sc),nt(e,A)}}function Bx(t,q){const e=this.cache,A=q.elements;if(A===void 0){if(At(e,q))return;t.uniformMatrix4fv(this.addr,!1,q),nt(e,q)}else{if(At(e,A))return;Cc.set(A),t.uniformMatrix4fv(this.addr,!1,Cc),nt(e,A)}}function Dx(t,q){const e=this.cache;e[0]!==q&&(t.uniform1i(this.addr,q),e[0]=q)}function bx(t,q){const e=this.cache;if(q.x!==void 0)(e[0]!==q.x||e[1]!==q.y)&&(t.uniform2i(this.addr,q.x,q.y),e[0]=q.x,e[1]=q.y);else{if(At(e,q))return;t.uniform2iv(this.addr,q),nt(e,q)}}function Hx(t,q){const e=this.cache;if(q.x!==void 0)(e[0]!==q.x||e[1]!==q.y||e[2]!==q.z)&&(t.uniform3i(this.addr,q.x,q.y,q.z),e[0]=q.x,e[1]=q.y,e[2]=q.z);else{if(At(e,q))return;t.uniform3iv(this.addr,q),nt(e,q)}}function Ux(t,q){const e=this.cache;if(q.x!==void 0)(e[0]!==q.x||e[1]!==q.y||e[2]!==q.z||e[3]!==q.w)&&(t.uniform4i(this.addr,q.x,q.y,q.z,q.w),e[0]=q.x,e[1]=q.y,e[2]=q.z,e[3]=q.w);else{if(At(e,q))return;t.uniform4iv(this.addr,q),nt(e,q)}}function Nx(t,q){const e=this.cache;e[0]!==q&&(t.uniform1ui(this.addr,q),e[0]=q)}function Fx(t,q){const e=this.cache;if(q.x!==void 0)(e[0]!==q.x||e[1]!==q.y)&&(t.uniform2ui(this.addr,q.x,q.y),e[0]=q.x,e[1]=q.y);else{if(At(e,q))return;t.uniform2uiv(this.addr,q),nt(e,q)}}function yx(t,q){const e=this.cache;if(q.x!==void 0)(e[0]!==q.x||e[1]!==q.y||e[2]!==q.z)&&(t.uniform3ui(this.addr,q.x,q.y,q.z),e[0]=q.x,e[1]=q.y,e[2]=q.z);else{if(At(e,q))return;t.uniform3uiv(this.addr,q),nt(e,q)}}function Qx(t,q){const e=this.cache;if(q.x!==void 0)(e[0]!==q.x||e[1]!==q.y||e[2]!==q.z||e[3]!==q.w)&&(t.uniform4ui(this.addr,q.x,q.y,q.z,q.w),e[0]=q.x,e[1]=q.y,e[2]=q.z,e[3]=q.w);else{if(At(e,q))return;t.uniform4uiv(this.addr,q),nt(e,q)}}function kx(t,q,e){const A=this.cache,n=e.allocateTextureUnit();A[0]!==n&&(t.uniform1i(this.addr,n),A[0]=n);let i;this.type===t.SAMPLER_2D_SHADOW?(vc.compareFunction=wh,i=vc):i=Wh,e.setTexture2D(q||i,n)}function Tx(t,q,e){const A=this.cache,n=e.allocateTextureUnit();A[0]!==n&&(t.uniform1i(this.addr,n),A[0]=n),e.setTexture3D(q||Zh,n)}function Kx(t,q,e){const A=this.cache,n=e.allocateTextureUnit();A[0]!==n&&(t.uniform1i(this.addr,n),A[0]=n),e.setTextureCube(q||Xh,n)}function Jx(t,q,e){const A=this.cache,n=e.allocateTextureUnit();A[0]!==n&&(t.uniform1i(this.addr,n),A[0]=n),e.setTexture2DArray(q||Lh,n)}function Wx(t){switch(t){case 5126:return wx;case 35664:return Rx;case 35665:return Cx;case 35666:return Sx;case 35674:return Ox;case 35675:return Px;case 35676:return Bx;case 5124:case 35670:return Dx;case 35667:case 35671:return bx;case 35668:case 35672:return Hx;case 35669:case 35673:return Ux;case 5125:return Nx;case 36294:return Fx;case 36295:return yx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Jx}}function Lx(t,q){t.uniform1fv(this.addr,q)}function Zx(t,q){const e=si(q,this.size,2);t.uniform2fv(this.addr,e)}function Xx(t,q){const e=si(q,this.size,3);t.uniform3fv(this.addr,e)}function Vx(t,q){const e=si(q,this.size,4);t.uniform4fv(this.addr,e)}function _x(t,q){const e=si(q,this.size,4);t.uniformMatrix2fv(this.addr,!1,e)}function $x(t,q){const e=si(q,this.size,9);t.uniformMatrix3fv(this.addr,!1,e)}function qd(t,q){const e=si(q,this.size,16);t.uniformMatrix4fv(this.addr,!1,e)}function ed(t,q){t.uniform1iv(this.addr,q)}function td(t,q){t.uniform2iv(this.addr,q)}function Ad(t,q){t.uniform3iv(this.addr,q)}function nd(t,q){t.uniform4iv(this.addr,q)}function id(t,q){t.uniform1uiv(this.addr,q)}function sd(t,q){t.uniform2uiv(this.addr,q)}function rd(t,q){t.uniform3uiv(this.addr,q)}function od(t,q){t.uniform4uiv(this.addr,q)}function ad(t,q,e){const A=this.cache,n=q.length,i=nr(e,n);At(A,i)||(t.uniform1iv(this.addr,i),nt(A,i));for(let s=0;s!==n;++s)e.setTexture2D(q[s]||Wh,i[s])}function cd(t,q,e){const A=this.cache,n=q.length,i=nr(e,n);At(A,i)||(t.uniform1iv(this.addr,i),nt(A,i));for(let s=0;s!==n;++s)e.setTexture3D(q[s]||Zh,i[s])}function hd(t,q,e){const A=this.cache,n=q.length,i=nr(e,n);At(A,i)||(t.uniform1iv(this.addr,i),nt(A,i));for(let s=0;s!==n;++s)e.setTextureCube(q[s]||Xh,i[s])}function fd(t,q,e){const A=this.cache,n=q.length,i=nr(e,n);At(A,i)||(t.uniform1iv(this.addr,i),nt(A,i));for(let s=0;s!==n;++s)e.setTexture2DArray(q[s]||Lh,i[s])}function Md(t){switch(t){case 5126:return Lx;case 35664:return Zx;case 35665:return Xx;case 35666:return Vx;case 35674:return _x;case 35675:return $x;case 35676:return qd;case 5124:case 35670:return ed;case 35667:case 35671:return td;case 35668:case 35672:return Ad;case 35669:case 35673:return nd;case 5125:return id;case 36294:return sd;case 36295:return rd;case 36296:return od;case 35678:case 36198:case 36298:case 36306:case 35682:return ad;case 35679:case 36299:case 36307:return cd;case 35680:case 36300:case 36308:case 36293:return hd;case 36289:case 36303:case 36311:case 36292:return fd}}class ld{constructor(q,e,A){this.id=q,this.addr=A,this.cache=[],this.type=e.type,this.setValue=Wx(e.type)}}class ud{constructor(q,e,A){this.id=q,this.addr=A,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Md(e.type)}}class xd{constructor(q){this.id=q,this.seq=[],this.map={}}setValue(q,e,A){const n=this.seq;for(let i=0,s=n.length;i!==s;++i){const r=n[i];r.setValue(q,e[r.id],A)}}}const Qr=/(\w+)(\])?(\[|\.)?/g;function Pc(t,q){t.seq.push(q),t.map[q.id]=q}function dd(t,q,e){const A=t.name,n=A.length;for(Qr.lastIndex=0;;){const i=Qr.exec(A),s=Qr.lastIndex;let r=i[1];const o=i[2]==="]",a=i[3];if(o&&(r=r|0),a===void 0||a==="["&&s+2===n){Pc(e,a===void 0?new ld(r,t,q):new ud(r,t,q));break}else{let h=e.map[r];h===void 0&&(h=new xd(r),Pc(e,h)),e=h}}}class Ps{constructor(q,e){this.seq=[],this.map={};const A=q.getProgramParameter(e,q.ACTIVE_UNIFORMS);for(let n=0;n<A;++n){const i=q.getActiveUniform(e,n),s=q.getUniformLocation(e,i.name);dd(i,s,this)}}setValue(q,e,A,n){const i=this.map[e];i!==void 0&&i.setValue(q,A,n)}setOptional(q,e,A){const n=e[A];n!==void 0&&this.setValue(q,A,n)}static upload(q,e,A,n){for(let i=0,s=e.length;i!==s;++i){const r=e[i],o=A[r.id];o.needsUpdate!==!1&&r.setValue(q,o.value,n)}}static seqWithValue(q,e){const A=[];for(let n=0,i=q.length;n!==i;++n){const s=q[n];s.id in e&&A.push(s)}return A}}function Bc(t,q,e){const A=t.createShader(q);return t.shaderSource(A,e),t.compileShader(A),A}const Ed=37297;let md=0;function jd(t,q){const e=t.split(`
`),A=[],n=Math.max(q-6,0),i=Math.min(q+6,e.length);for(let s=n;s<i;s++){const r=s+1;A.push(`${r===q?">":" "} ${r}: ${e[s]}`)}return A.join(`
`)}const Dc=new Me;function gd(t){Ie._getMatrix(Dc,Ie.workingColorSpace,t);const q=`mat3( ${Dc.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(t)){case Qs:return[q,"LinearTransferOETF"];case Se:return[q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[q,"LinearTransferOETF"]}}function bc(t,q,e){const A=t.getShaderParameter(q,t.COMPILE_STATUS),i=(t.getShaderInfoLog(q)||"").trim();if(A&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+jd(t.getShaderSource(q),r)}else return i}function zd(t,q){const e=gd(q);return[`vec4 ${t}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pd(t,q){let e;switch(q){case _f:e="Linear";break;case $f:e="Reinhard";break;case qM:e="Cineon";break;case mh:e="ACESFilmic";break;case tM:e="AgX";break;case AM:e="Neutral";break;case eM:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",q),e="Linear"}return"vec3 "+t+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Is=new P;function Gd(){Ie.getLuminanceCoefficients(Is);const t=Is.x.toFixed(4),q=Is.y.toFixed(4),e=Is.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${q}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Id(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ii).join(`
`)}function Yd(t){const q=[];for(const e in t){const A=t[e];A!==!1&&q.push("#define "+e+" "+A)}return q.join(`
`)}function vd(t,q){const e={},A=t.getProgramParameter(q,t.ACTIVE_ATTRIBUTES);for(let n=0;n<A;n++){const i=t.getActiveAttrib(q,n),s=i.name;let r=1;i.type===t.FLOAT_MAT2&&(r=2),i.type===t.FLOAT_MAT3&&(r=3),i.type===t.FLOAT_MAT4&&(r=4),e[s]={type:i.type,location:t.getAttribLocation(q,s),locationSize:r}}return e}function Ii(t){return t!==""}function Hc(t,q){const e=q.numSpotLightShadows+q.numSpotLightMaps-q.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,q.numPointLightShadows)}function Uc(t,q){return t.replace(/NUM_CLIPPING_PLANES/g,q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,q.numClippingPlanes-q.numClipIntersection)}const wd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(t){return t.replace(wd,Cd)}const Rd=new Map;function Cd(t,q){let e=ue[q];if(e===void 0){const A=Rd.get(q);if(A!==void 0)e=ue[A],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',q,A);else throw new Error("Can not resolve #include <"+q+">")}return Ko(e)}const Sd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nc(t){return t.replace(Sd,Od)}function Od(t,q,e,A){let n="";for(let i=parseInt(q);i<parseInt(e);i++)n+=A.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return n}function Fc(t){let q=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?q+=`
#define HIGH_PRECISION`:t.precision==="mediump"?q+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(q+=`
#define LOW_PRECISION`),q}function Pd(t){let q="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===xh?q="SHADOWMAP_TYPE_PCF":t.shadowMapType===dh?q="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===jA&&(q="SHADOWMAP_TYPE_VSM"),q}function Bd(t){let q="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Zn:case Xn:q="ENVMAP_TYPE_CUBE";break;case qr:q="ENVMAP_TYPE_CUBE_UV";break}return q}function Dd(t){let q="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Xn&&(q="ENVMAP_MODE_REFRACTION"),q}function bd(t){let q="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Eh:q="ENVMAP_BLENDING_MULTIPLY";break;case Xf:q="ENVMAP_BLENDING_MIX";break;case Vf:q="ENVMAP_BLENDING_ADD";break}return q}function Hd(t){const q=t.envMapCubeUVHeight;if(q===null)return null;const e=Math.log2(q)-2,A=1/q;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:A,maxMip:e}}function Ud(t,q,e,A){const n=t.getContext(),i=e.defines;let s=e.vertexShader,r=e.fragmentShader;const o=Pd(e),a=Bd(e),c=Dd(e),h=bd(e),M=Hd(e),f=Id(e),u=Yd(i),E=n.createProgram();let x,l,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ii).join(`
`),x.length>0&&(x+=`
`),l=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ii).join(`
`),l.length>0&&(l+=`
`)):(x=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ii).join(`
`),l=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",M?"#define CUBEUV_TEXEL_WIDTH "+M.texelWidth:"",M?"#define CUBEUV_TEXEL_HEIGHT "+M.texelHeight:"",M?"#define CUBEUV_MAX_MIP "+M.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==KA?"#define TONE_MAPPING":"",e.toneMapping!==KA?ue.tonemapping_pars_fragment:"",e.toneMapping!==KA?pd("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,zd("linearToOutputTexel",e.outputColorSpace),Gd(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ii).join(`
`)),s=Ko(s),s=Hc(s,e),s=Uc(s,e),r=Ko(r),r=Hc(r,e),r=Uc(r,e),s=Nc(s),r=Nc(r),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,l=["#define varying in",e.glslVersion===ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const z=p+x+s,j=p+l+r,R=Bc(n,n.VERTEX_SHADER,z),v=Bc(n,n.FRAGMENT_SHADER,j);n.attachShader(E,R),n.attachShader(E,v),e.index0AttributeName!==void 0?n.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(E,0,"position"),n.linkProgram(E);function B(G){if(t.debug.checkShaderErrors){const O=n.getProgramInfoLog(E)||"",D=n.getShaderInfoLog(R)||"",F=n.getShaderInfoLog(v)||"",U=O.trim(),H=D.trim(),y=F.trim();let Q=!0,sq=!0;if(n.getProgramParameter(E,n.LINK_STATUS)===!1)if(Q=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(n,E,R,v);else{const Mq=bc(n,R,"vertex"),aq=bc(n,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(E,n.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+U+`
`+Mq+`
`+aq)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(H===""||y==="")&&(sq=!1);sq&&(G.diagnostics={runnable:Q,programLog:U,vertexShader:{log:H,prefix:x},fragmentShader:{log:y,prefix:l}})}n.deleteShader(R),n.deleteShader(v),C=new Ps(n,E),m=vd(n,E)}let C;this.getUniforms=function(){return C===void 0&&B(this),C};let m;this.getAttributes=function(){return m===void 0&&B(this),m};let d=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return d===!1&&(d=n.getProgramParameter(E,Ed)),d},this.destroy=function(){A.releaseStatesOfProgram(this),n.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=md++,this.cacheKey=q,this.usedTimes=1,this.program=E,this.vertexShader=R,this.fragmentShader=v,this}let Nd=0;class Fd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(q){const e=q.vertexShader,A=q.fragmentShader,n=this._getShaderStage(e),i=this._getShaderStage(A),s=this._getShaderCacheForMaterial(q);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(q){const e=this.materialCache.get(q);for(const A of e)A.usedTimes--,A.usedTimes===0&&this.shaderCache.delete(A.code);return this.materialCache.delete(q),this}getVertexShaderID(q){return this._getShaderStage(q.vertexShader).id}getFragmentShaderID(q){return this._getShaderStage(q.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(q){const e=this.materialCache;let A=e.get(q);return A===void 0&&(A=new Set,e.set(q,A)),A}_getShaderStage(q){const e=this.shaderCache;let A=e.get(q);return A===void 0&&(A=new yd(q),e.set(q,A)),A}}class yd{constructor(q){this.id=Nd++,this.code=q,this.usedTimes=0}}function Qd(t,q,e,A,n,i,s){const r=new xa,o=new Fd,a=new Set,c=[],h=n.logarithmicDepthBuffer,M=n.vertexTextures;let f=n.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(m){return a.add(m),m===0?"uv":`uv${m}`}function x(m,d,G,O,D){const F=O.fog,U=D.geometry,H=m.isMeshStandardMaterial?O.environment:null,y=(m.isMeshStandardMaterial?e:q).get(m.envMap||H),Q=y&&y.mapping===qr?y.image.height:null,sq=u[m.type];m.precision!==null&&(f=n.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));const Mq=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,aq=Mq!==void 0?Mq.length:0;let pq=0;U.morphAttributes.position!==void 0&&(pq=1),U.morphAttributes.normal!==void 0&&(pq=2),U.morphAttributes.color!==void 0&&(pq=3);let kq,Oq,Bq,iq;if(sq){const Lq=iA[sq];kq=Lq.vertexShader,Oq=Lq.fragmentShader}else kq=m.vertexShader,Oq=m.fragmentShader,o.update(m),Bq=o.getVertexShaderID(m),iq=o.getFragmentShaderID(m);const k=t.getRenderTarget(),_=t.state.buffers.depth.getReversed(),rq=D.isInstancedMesh===!0,K=D.isBatchedMesh===!0,T=!!m.map,hq=!!m.matcap,I=!!y,X=!!m.aoMap,cq=!!m.lightMap,J=!!m.bumpMap,qq=!!m.normalMap,xq=!!m.displacementMap,nq=!!m.emissiveMap,gq=!!m.metalnessMap,Uq=!!m.roughnessMap,Nq=m.anisotropy>0,S=m.clearcoat>0,g=m.dispersion>0,Z=m.iridescence>0,lq=m.sheen>0,zq=m.transmission>0,fq=Nq&&!!m.anisotropyMap,yq=S&&!!m.clearcoatMap,wq=S&&!!m.clearcoatNormalMap,Qq=S&&!!m.clearcoatRoughnessMap,Tq=Z&&!!m.iridescenceMap,mq=Z&&!!m.iridescenceThicknessMap,Yq=lq&&!!m.sheenColorMap,$q=lq&&!!m.sheenRoughnessMap,Hq=!!m.specularMap,Sq=!!m.specularColorMap,Vq=!!m.specularIntensityMap,N=zq&&!!m.transmissionMap,oq=zq&&!!m.thicknessMap,Gq=!!m.gradientMap,b=!!m.alphaMap,eq=m.alphaTest>0,$=!!m.alphaHash,jq=!!m.extensions;let Rq=KA;m.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Rq=t.toneMapping);const Kq={shaderID:sq,shaderType:m.type,shaderName:m.name,vertexShader:kq,fragmentShader:Oq,defines:m.defines,customVertexShaderID:Bq,customFragmentShaderID:iq,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:K,batchingColor:K&&D._colorsTexture!==null,instancing:rq,instancingColor:rq&&D.instanceColor!==null,instancingMorph:rq&&D.morphTexture!==null,supportsVertexTextures:M,outputColorSpace:k===null?t.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Vn,alphaToCoverage:!!m.alphaToCoverage,map:T,matcap:hq,envMap:I,envMapMode:I&&y.mapping,envMapCubeUVHeight:Q,aoMap:X,lightMap:cq,bumpMap:J,normalMap:qq,displacementMap:M&&xq,emissiveMap:nq,normalMapObjectSpace:qq&&m.normalMapType===sM,normalMapTangentSpace:qq&&m.normalMapType===vh,metalnessMap:gq,roughnessMap:Uq,anisotropy:Nq,anisotropyMap:fq,clearcoat:S,clearcoatMap:yq,clearcoatNormalMap:wq,clearcoatRoughnessMap:Qq,dispersion:g,iridescence:Z,iridescenceMap:Tq,iridescenceThicknessMap:mq,sheen:lq,sheenColorMap:Yq,sheenRoughnessMap:$q,specularMap:Hq,specularColorMap:Sq,specularIntensityMap:Vq,transmission:zq,transmissionMap:N,thicknessMap:oq,gradientMap:Gq,opaque:m.transparent===!1&&m.blending===hn&&m.alphaToCoverage===!1,alphaMap:b,alphaTest:eq,alphaHash:$,combine:m.combine,mapUv:T&&E(m.map.channel),aoMapUv:X&&E(m.aoMap.channel),lightMapUv:cq&&E(m.lightMap.channel),bumpMapUv:J&&E(m.bumpMap.channel),normalMapUv:qq&&E(m.normalMap.channel),displacementMapUv:xq&&E(m.displacementMap.channel),emissiveMapUv:nq&&E(m.emissiveMap.channel),metalnessMapUv:gq&&E(m.metalnessMap.channel),roughnessMapUv:Uq&&E(m.roughnessMap.channel),anisotropyMapUv:fq&&E(m.anisotropyMap.channel),clearcoatMapUv:yq&&E(m.clearcoatMap.channel),clearcoatNormalMapUv:wq&&E(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qq&&E(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Tq&&E(m.iridescenceMap.channel),iridescenceThicknessMapUv:mq&&E(m.iridescenceThicknessMap.channel),sheenColorMapUv:Yq&&E(m.sheenColorMap.channel),sheenRoughnessMapUv:$q&&E(m.sheenRoughnessMap.channel),specularMapUv:Hq&&E(m.specularMap.channel),specularColorMapUv:Sq&&E(m.specularColorMap.channel),specularIntensityMapUv:Vq&&E(m.specularIntensityMap.channel),transmissionMapUv:N&&E(m.transmissionMap.channel),thicknessMapUv:oq&&E(m.thicknessMap.channel),alphaMapUv:b&&E(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(qq||Nq),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(T||b),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_,skinning:D.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:aq,morphTextureStride:pq,numDirLights:d.directional.length,numPointLights:d.point.length,numSpotLights:d.spot.length,numSpotLightMaps:d.spotLightMap.length,numRectAreaLights:d.rectArea.length,numHemiLights:d.hemi.length,numDirLightShadows:d.directionalShadowMap.length,numPointLightShadows:d.pointShadowMap.length,numSpotLightShadows:d.spotShadowMap.length,numSpotLightShadowsWithMaps:d.numSpotLightShadowsWithMaps,numLightProbes:d.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&G.length>0,shadowMapType:t.shadowMap.type,toneMapping:Rq,decodeVideoTexture:T&&m.map.isVideoTexture===!0&&Ie.getTransfer(m.map.colorSpace)===Se,decodeVideoTextureEmissive:nq&&m.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(m.emissiveMap.colorSpace)===Se,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===me,flipSided:m.side===zt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:jq&&m.extensions.clipCullDistance===!0&&A.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jq&&m.extensions.multiDraw===!0||K)&&A.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:A.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Kq.vertexUv1s=a.has(1),Kq.vertexUv2s=a.has(2),Kq.vertexUv3s=a.has(3),a.clear(),Kq}function l(m){const d=[];if(m.shaderID?d.push(m.shaderID):(d.push(m.customVertexShaderID),d.push(m.customFragmentShaderID)),m.defines!==void 0)for(const G in m.defines)d.push(G),d.push(m.defines[G]);return m.isRawShaderMaterial===!1&&(p(d,m),z(d,m),d.push(t.outputColorSpace)),d.push(m.customProgramCacheKey),d.join()}function p(m,d){m.push(d.precision),m.push(d.outputColorSpace),m.push(d.envMapMode),m.push(d.envMapCubeUVHeight),m.push(d.mapUv),m.push(d.alphaMapUv),m.push(d.lightMapUv),m.push(d.aoMapUv),m.push(d.bumpMapUv),m.push(d.normalMapUv),m.push(d.displacementMapUv),m.push(d.emissiveMapUv),m.push(d.metalnessMapUv),m.push(d.roughnessMapUv),m.push(d.anisotropyMapUv),m.push(d.clearcoatMapUv),m.push(d.clearcoatNormalMapUv),m.push(d.clearcoatRoughnessMapUv),m.push(d.iridescenceMapUv),m.push(d.iridescenceThicknessMapUv),m.push(d.sheenColorMapUv),m.push(d.sheenRoughnessMapUv),m.push(d.specularMapUv),m.push(d.specularColorMapUv),m.push(d.specularIntensityMapUv),m.push(d.transmissionMapUv),m.push(d.thicknessMapUv),m.push(d.combine),m.push(d.fogExp2),m.push(d.sizeAttenuation),m.push(d.morphTargetsCount),m.push(d.morphAttributeCount),m.push(d.numDirLights),m.push(d.numPointLights),m.push(d.numSpotLights),m.push(d.numSpotLightMaps),m.push(d.numHemiLights),m.push(d.numRectAreaLights),m.push(d.numDirLightShadows),m.push(d.numPointLightShadows),m.push(d.numSpotLightShadows),m.push(d.numSpotLightShadowsWithMaps),m.push(d.numLightProbes),m.push(d.shadowMapType),m.push(d.toneMapping),m.push(d.numClippingPlanes),m.push(d.numClipIntersection),m.push(d.depthPacking)}function z(m,d){r.disableAll(),d.supportsVertexTextures&&r.enable(0),d.instancing&&r.enable(1),d.instancingColor&&r.enable(2),d.instancingMorph&&r.enable(3),d.matcap&&r.enable(4),d.envMap&&r.enable(5),d.normalMapObjectSpace&&r.enable(6),d.normalMapTangentSpace&&r.enable(7),d.clearcoat&&r.enable(8),d.iridescence&&r.enable(9),d.alphaTest&&r.enable(10),d.vertexColors&&r.enable(11),d.vertexAlphas&&r.enable(12),d.vertexUv1s&&r.enable(13),d.vertexUv2s&&r.enable(14),d.vertexUv3s&&r.enable(15),d.vertexTangents&&r.enable(16),d.anisotropy&&r.enable(17),d.alphaHash&&r.enable(18),d.batching&&r.enable(19),d.dispersion&&r.enable(20),d.batchingColor&&r.enable(21),d.gradientMap&&r.enable(22),m.push(r.mask),r.disableAll(),d.fog&&r.enable(0),d.useFog&&r.enable(1),d.flatShading&&r.enable(2),d.logarithmicDepthBuffer&&r.enable(3),d.reversedDepthBuffer&&r.enable(4),d.skinning&&r.enable(5),d.morphTargets&&r.enable(6),d.morphNormals&&r.enable(7),d.morphColors&&r.enable(8),d.premultipliedAlpha&&r.enable(9),d.shadowMapEnabled&&r.enable(10),d.doubleSided&&r.enable(11),d.flipSided&&r.enable(12),d.useDepthPacking&&r.enable(13),d.dithering&&r.enable(14),d.transmission&&r.enable(15),d.sheen&&r.enable(16),d.opaque&&r.enable(17),d.pointsUvs&&r.enable(18),d.decodeVideoTexture&&r.enable(19),d.decodeVideoTextureEmissive&&r.enable(20),d.alphaToCoverage&&r.enable(21),m.push(r.mask)}function j(m){const d=u[m.type];let G;if(d){const O=iA[d];G=Dh.clone(O.uniforms)}else G=m.uniforms;return G}function R(m,d){let G;for(let O=0,D=c.length;O<D;O++){const F=c[O];if(F.cacheKey===d){G=F,++G.usedTimes;break}}return G===void 0&&(G=new Ud(t,d,m,i),c.push(G)),G}function v(m){if(--m.usedTimes===0){const d=c.indexOf(m);c[d]=c[c.length-1],c.pop(),m.destroy()}}function B(m){o.remove(m)}function C(){o.dispose()}return{getParameters:x,getProgramCacheKey:l,getUniforms:j,acquireProgram:R,releaseProgram:v,releaseShaderCache:B,programs:c,dispose:C}}function kd(){let t=new WeakMap;function q(s){return t.has(s)}function e(s){let r=t.get(s);return r===void 0&&(r={},t.set(s,r)),r}function A(s){t.delete(s)}function n(s,r,o){t.get(s)[r]=o}function i(){t=new WeakMap}return{has:q,get:e,remove:A,update:n,dispose:i}}function Td(t,q){return t.groupOrder!==q.groupOrder?t.groupOrder-q.groupOrder:t.renderOrder!==q.renderOrder?t.renderOrder-q.renderOrder:t.material.id!==q.material.id?t.material.id-q.material.id:t.z!==q.z?t.z-q.z:t.id-q.id}function yc(t,q){return t.groupOrder!==q.groupOrder?t.groupOrder-q.groupOrder:t.renderOrder!==q.renderOrder?t.renderOrder-q.renderOrder:t.z!==q.z?q.z-t.z:t.id-q.id}function Qc(){const t=[];let q=0;const e=[],A=[],n=[];function i(){q=0,e.length=0,A.length=0,n.length=0}function s(h,M,f,u,E,x){let l=t[q];return l===void 0?(l={id:h.id,object:h,geometry:M,material:f,groupOrder:u,renderOrder:h.renderOrder,z:E,group:x},t[q]=l):(l.id=h.id,l.object=h,l.geometry=M,l.material=f,l.groupOrder=u,l.renderOrder=h.renderOrder,l.z=E,l.group=x),q++,l}function r(h,M,f,u,E,x){const l=s(h,M,f,u,E,x);f.transmission>0?A.push(l):f.transparent===!0?n.push(l):e.push(l)}function o(h,M,f,u,E,x){const l=s(h,M,f,u,E,x);f.transmission>0?A.unshift(l):f.transparent===!0?n.unshift(l):e.unshift(l)}function a(h,M){e.length>1&&e.sort(h||Td),A.length>1&&A.sort(M||yc),n.length>1&&n.sort(M||yc)}function c(){for(let h=q,M=t.length;h<M;h++){const f=t[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:A,transparent:n,init:i,push:r,unshift:o,finish:c,sort:a}}function Kd(){let t=new WeakMap;function q(A,n){const i=t.get(A);let s;return i===void 0?(s=new Qc,t.set(A,[s])):n>=i.length?(s=new Qc,i.push(s)):s=i[n],s}function e(){t=new WeakMap}return{get:q,dispose:e}}function Jd(){const t={};return{get:function(q){if(t[q.id]!==void 0)return t[q.id];let e;switch(q.type){case"DirectionalLight":e={direction:new P,color:new _q};break;case"SpotLight":e={position:new P,direction:new P,color:new _q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new _q,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new _q,groundColor:new _q};break;case"RectAreaLight":e={color:new _q,position:new P,halfWidth:new P,halfHeight:new P};break}return t[q.id]=e,e}}}function Wd(){const t={};return{get:function(q){if(t[q.id]!==void 0)return t[q.id];let e;switch(q.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[q.id]=e,e}}}let Ld=0;function Zd(t,q){return(q.castShadow?2:0)-(t.castShadow?2:0)+(q.map?1:0)-(t.map?1:0)}function Xd(t){const q=new Jd,e=Wd(),A={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)A.probe.push(new P);const n=new P,i=new ge,s=new ge;function r(a){let c=0,h=0,M=0;for(let m=0;m<9;m++)A.probe[m].set(0,0,0);let f=0,u=0,E=0,x=0,l=0,p=0,z=0,j=0,R=0,v=0,B=0;a.sort(Zd);for(let m=0,d=a.length;m<d;m++){const G=a[m],O=G.color,D=G.intensity,F=G.distance,U=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)c+=O.r*D,h+=O.g*D,M+=O.b*D;else if(G.isLightProbe){for(let H=0;H<9;H++)A.probe[H].addScaledVector(G.sh.coefficients[H],D);B++}else if(G.isDirectionalLight){const H=q.get(G);if(H.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const y=G.shadow,Q=e.get(G);Q.shadowIntensity=y.intensity,Q.shadowBias=y.bias,Q.shadowNormalBias=y.normalBias,Q.shadowRadius=y.radius,Q.shadowMapSize=y.mapSize,A.directionalShadow[f]=Q,A.directionalShadowMap[f]=U,A.directionalShadowMatrix[f]=G.shadow.matrix,p++}A.directional[f]=H,f++}else if(G.isSpotLight){const H=q.get(G);H.position.setFromMatrixPosition(G.matrixWorld),H.color.copy(O).multiplyScalar(D),H.distance=F,H.coneCos=Math.cos(G.angle),H.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),H.decay=G.decay,A.spot[E]=H;const y=G.shadow;if(G.map&&(A.spotLightMap[R]=G.map,R++,y.updateMatrices(G),G.castShadow&&v++),A.spotLightMatrix[E]=y.matrix,G.castShadow){const Q=e.get(G);Q.shadowIntensity=y.intensity,Q.shadowBias=y.bias,Q.shadowNormalBias=y.normalBias,Q.shadowRadius=y.radius,Q.shadowMapSize=y.mapSize,A.spotShadow[E]=Q,A.spotShadowMap[E]=U,j++}E++}else if(G.isRectAreaLight){const H=q.get(G);H.color.copy(O).multiplyScalar(D),H.halfWidth.set(G.width*.5,0,0),H.halfHeight.set(0,G.height*.5,0),A.rectArea[x]=H,x++}else if(G.isPointLight){const H=q.get(G);if(H.color.copy(G.color).multiplyScalar(G.intensity),H.distance=G.distance,H.decay=G.decay,G.castShadow){const y=G.shadow,Q=e.get(G);Q.shadowIntensity=y.intensity,Q.shadowBias=y.bias,Q.shadowNormalBias=y.normalBias,Q.shadowRadius=y.radius,Q.shadowMapSize=y.mapSize,Q.shadowCameraNear=y.camera.near,Q.shadowCameraFar=y.camera.far,A.pointShadow[u]=Q,A.pointShadowMap[u]=U,A.pointShadowMatrix[u]=G.shadow.matrix,z++}A.point[u]=H,u++}else if(G.isHemisphereLight){const H=q.get(G);H.skyColor.copy(G.color).multiplyScalar(D),H.groundColor.copy(G.groundColor).multiplyScalar(D),A.hemi[l]=H,l++}}x>0&&(t.has("OES_texture_float_linear")===!0?(A.rectAreaLTC1=Jq.LTC_FLOAT_1,A.rectAreaLTC2=Jq.LTC_FLOAT_2):(A.rectAreaLTC1=Jq.LTC_HALF_1,A.rectAreaLTC2=Jq.LTC_HALF_2)),A.ambient[0]=c,A.ambient[1]=h,A.ambient[2]=M;const C=A.hash;(C.directionalLength!==f||C.pointLength!==u||C.spotLength!==E||C.rectAreaLength!==x||C.hemiLength!==l||C.numDirectionalShadows!==p||C.numPointShadows!==z||C.numSpotShadows!==j||C.numSpotMaps!==R||C.numLightProbes!==B)&&(A.directional.length=f,A.spot.length=E,A.rectArea.length=x,A.point.length=u,A.hemi.length=l,A.directionalShadow.length=p,A.directionalShadowMap.length=p,A.pointShadow.length=z,A.pointShadowMap.length=z,A.spotShadow.length=j,A.spotShadowMap.length=j,A.directionalShadowMatrix.length=p,A.pointShadowMatrix.length=z,A.spotLightMatrix.length=j+R-v,A.spotLightMap.length=R,A.numSpotLightShadowsWithMaps=v,A.numLightProbes=B,C.directionalLength=f,C.pointLength=u,C.spotLength=E,C.rectAreaLength=x,C.hemiLength=l,C.numDirectionalShadows=p,C.numPointShadows=z,C.numSpotShadows=j,C.numSpotMaps=R,C.numLightProbes=B,A.version=Ld++)}function o(a,c){let h=0,M=0,f=0,u=0,E=0;const x=c.matrixWorldInverse;for(let l=0,p=a.length;l<p;l++){const z=a[l];if(z.isDirectionalLight){const j=A.directional[h];j.direction.setFromMatrixPosition(z.matrixWorld),n.setFromMatrixPosition(z.target.matrixWorld),j.direction.sub(n),j.direction.transformDirection(x),h++}else if(z.isSpotLight){const j=A.spot[f];j.position.setFromMatrixPosition(z.matrixWorld),j.position.applyMatrix4(x),j.direction.setFromMatrixPosition(z.matrixWorld),n.setFromMatrixPosition(z.target.matrixWorld),j.direction.sub(n),j.direction.transformDirection(x),f++}else if(z.isRectAreaLight){const j=A.rectArea[u];j.position.setFromMatrixPosition(z.matrixWorld),j.position.applyMatrix4(x),s.identity(),i.copy(z.matrixWorld),i.premultiply(x),s.extractRotation(i),j.halfWidth.set(z.width*.5,0,0),j.halfHeight.set(0,z.height*.5,0),j.halfWidth.applyMatrix4(s),j.halfHeight.applyMatrix4(s),u++}else if(z.isPointLight){const j=A.point[M];j.position.setFromMatrixPosition(z.matrixWorld),j.position.applyMatrix4(x),M++}else if(z.isHemisphereLight){const j=A.hemi[E];j.direction.setFromMatrixPosition(z.matrixWorld),j.direction.transformDirection(x),E++}}}return{setup:r,setupView:o,state:A}}function kc(t){const q=new Xd(t),e=[],A=[];function n(c){a.camera=c,e.length=0,A.length=0}function i(c){e.push(c)}function s(c){A.push(c)}function r(){q.setup(e)}function o(c){q.setupView(e,c)}const a={lightsArray:e,shadowsArray:A,camera:null,lights:q,transmissionRenderTarget:{}};return{init:n,state:a,setupLights:r,setupLightsView:o,pushLight:i,pushShadow:s}}function Vd(t){let q=new WeakMap;function e(n,i=0){const s=q.get(n);let r;return s===void 0?(r=new kc(t),q.set(n,[r])):i>=s.length?(r=new kc(t),s.push(r)):r=s[i],r}function A(){q=new WeakMap}return{get:e,dispose:A}}const _d=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$d=`uniform sampler2D shadow_pass;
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
}`;function qE(t,q,e){let A=new Ea;const n=new ee,i=new ee,s=new Ye,r=new Zs({depthPacking:ys}),o=new ko,a={},c=e.maxTextureSize,h={[wA]:zt,[zt]:wA,[me]:me},M=new RA({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:_d,fragmentShader:$d}),f=M.clone();f.defines.HORIZONTAL_PASS=1;const u=new Ee;u.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new ie(u,M),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xh;let l=this.type;this.render=function(v,B,C){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||v.length===0)return;const m=t.getRenderTarget(),d=t.getActiveCubeFace(),G=t.getActiveMipmapLevel(),O=t.state;O.setBlending(IA),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const D=l!==jA&&this.type===jA,F=l===jA&&this.type!==jA;for(let U=0,H=v.length;U<H;U++){const y=v[U],Q=y.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",y,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;n.copy(Q.mapSize);const sq=Q.getFrameExtents();if(n.multiply(sq),i.copy(Q.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(i.x=Math.floor(c/sq.x),n.x=i.x*sq.x,Q.mapSize.x=i.x),n.y>c&&(i.y=Math.floor(c/sq.y),n.y=i.y*sq.y,Q.mapSize.y=i.y)),Q.map===null||D===!0||F===!0){const aq=this.type!==jA?{minFilter:Bt,magFilter:Bt}:{};Q.map!==null&&Q.map.dispose(),Q.map=new WA(n.x,n.y,aq),Q.map.texture.name=y.name+".shadowMap",Q.camera.updateProjectionMatrix()}t.setRenderTarget(Q.map),t.clear();const Mq=Q.getViewportCount();for(let aq=0;aq<Mq;aq++){const pq=Q.getViewport(aq);s.set(i.x*pq.x,i.y*pq.y,i.x*pq.z,i.y*pq.w),O.viewport(s),Q.updateMatrices(y,aq),A=Q.getFrustum(),j(B,C,Q.camera,y,this.type)}Q.isPointLightShadow!==!0&&this.type===jA&&p(Q,C),Q.needsUpdate=!1}l=this.type,x.needsUpdate=!1,t.setRenderTarget(m,d,G)};function p(v,B){const C=q.update(E);M.defines.VSM_SAMPLES!==v.blurSamples&&(M.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,M.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new WA(n.x,n.y)),M.uniforms.shadow_pass.value=v.map.texture,M.uniforms.resolution.value=v.mapSize,M.uniforms.radius.value=v.radius,t.setRenderTarget(v.mapPass),t.clear(),t.renderBufferDirect(B,null,C,M,E,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,t.setRenderTarget(v.map),t.clear(),t.renderBufferDirect(B,null,C,f,E,null)}function z(v,B,C,m){let d=null;const G=C.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(G!==void 0)d=G;else if(d=C.isPointLight===!0?o:r,t.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const O=d.uuid,D=B.uuid;let F=a[O];F===void 0&&(F={},a[O]=F);let U=F[D];U===void 0&&(U=d.clone(),F[D]=U,B.addEventListener("dispose",R)),d=U}if(d.visible=B.visible,d.wireframe=B.wireframe,m===jA?d.side=B.shadowSide!==null?B.shadowSide:B.side:d.side=B.shadowSide!==null?B.shadowSide:h[B.side],d.alphaMap=B.alphaMap,d.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,d.map=B.map,d.clipShadows=B.clipShadows,d.clippingPlanes=B.clippingPlanes,d.clipIntersection=B.clipIntersection,d.displacementMap=B.displacementMap,d.displacementScale=B.displacementScale,d.displacementBias=B.displacementBias,d.wireframeLinewidth=B.wireframeLinewidth,d.linewidth=B.linewidth,C.isPointLight===!0&&d.isMeshDistanceMaterial===!0){const O=t.properties.get(d);O.light=C}return d}function j(v,B,C,m,d){if(v.visible===!1)return;if(v.layers.test(B.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&d===jA)&&(!v.frustumCulled||A.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,v.matrixWorld);const D=q.update(v),F=v.material;if(Array.isArray(F)){const U=D.groups;for(let H=0,y=U.length;H<y;H++){const Q=U[H],sq=F[Q.materialIndex];if(sq&&sq.visible){const Mq=z(v,sq,m,d);v.onBeforeShadow(t,v,B,C,D,Mq,Q),t.renderBufferDirect(C,null,D,Mq,v,Q),v.onAfterShadow(t,v,B,C,D,Mq,Q)}}}else if(F.visible){const U=z(v,F,m,d);v.onBeforeShadow(t,v,B,C,D,U,null),t.renderBufferDirect(C,null,D,U,v,null),v.onAfterShadow(t,v,B,C,D,U,null)}}const O=v.children;for(let D=0,F=O.length;D<F;D++)j(O[D],B,C,m,d)}function R(v){v.target.removeEventListener("dispose",R);for(const C in a){const m=a[C],d=v.target.uuid;d in m&&(m[d].dispose(),delete m[d])}}}const eE={[Ao]:no,[io]:oo,[so]:ao,[Ln]:ro,[no]:Ao,[oo]:io,[ao]:so,[ro]:Ln};function tE(t,q){function e(){let N=!1;const oq=new Ye;let Gq=null;const b=new Ye(0,0,0,0);return{setMask:function(eq){Gq!==eq&&!N&&(t.colorMask(eq,eq,eq,eq),Gq=eq)},setLocked:function(eq){N=eq},setClear:function(eq,$,jq,Rq,Kq){Kq===!0&&(eq*=Rq,$*=Rq,jq*=Rq),oq.set(eq,$,jq,Rq),b.equals(oq)===!1&&(t.clearColor(eq,$,jq,Rq),b.copy(oq))},reset:function(){N=!1,Gq=null,b.set(-1,0,0,0)}}}function A(){let N=!1,oq=!1,Gq=null,b=null,eq=null;return{setReversed:function($){if(oq!==$){const jq=q.get("EXT_clip_control");$?jq.clipControlEXT(jq.LOWER_LEFT_EXT,jq.ZERO_TO_ONE_EXT):jq.clipControlEXT(jq.LOWER_LEFT_EXT,jq.NEGATIVE_ONE_TO_ONE_EXT),oq=$;const Rq=eq;eq=null,this.setClear(Rq)}},getReversed:function(){return oq},setTest:function($){$?k(t.DEPTH_TEST):_(t.DEPTH_TEST)},setMask:function($){Gq!==$&&!N&&(t.depthMask($),Gq=$)},setFunc:function($){if(oq&&($=eE[$]),b!==$){switch($){case Ao:t.depthFunc(t.NEVER);break;case no:t.depthFunc(t.ALWAYS);break;case io:t.depthFunc(t.LESS);break;case Ln:t.depthFunc(t.LEQUAL);break;case so:t.depthFunc(t.EQUAL);break;case ro:t.depthFunc(t.GEQUAL);break;case oo:t.depthFunc(t.GREATER);break;case ao:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}b=$}},setLocked:function($){N=$},setClear:function($){eq!==$&&(oq&&($=1-$),t.clearDepth($),eq=$)},reset:function(){N=!1,Gq=null,b=null,eq=null,oq=!1}}}function n(){let N=!1,oq=null,Gq=null,b=null,eq=null,$=null,jq=null,Rq=null,Kq=null;return{setTest:function(Lq){N||(Lq?k(t.STENCIL_TEST):_(t.STENCIL_TEST))},setMask:function(Lq){oq!==Lq&&!N&&(t.stencilMask(Lq),oq=Lq)},setFunc:function(Lq,Pe,Ze){(Gq!==Lq||b!==Pe||eq!==Ze)&&(t.stencilFunc(Lq,Pe,Ze),Gq=Lq,b=Pe,eq=Ze)},setOp:function(Lq,Pe,Ze){($!==Lq||jq!==Pe||Rq!==Ze)&&(t.stencilOp(Lq,Pe,Ze),$=Lq,jq=Pe,Rq=Ze)},setLocked:function(Lq){N=Lq},setClear:function(Lq){Kq!==Lq&&(t.clearStencil(Lq),Kq=Lq)},reset:function(){N=!1,oq=null,Gq=null,b=null,eq=null,$=null,jq=null,Rq=null,Kq=null}}}const i=new e,s=new A,r=new n,o=new WeakMap,a=new WeakMap;let c={},h={},M=new WeakMap,f=[],u=null,E=!1,x=null,l=null,p=null,z=null,j=null,R=null,v=null,B=new _q(0,0,0),C=0,m=!1,d=null,G=null,O=null,D=null,F=null;const U=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,y=0;const Q=t.getParameter(t.VERSION);Q.indexOf("WebGL")!==-1?(y=parseFloat(/^WebGL (\d)/.exec(Q)[1]),H=y>=1):Q.indexOf("OpenGL ES")!==-1&&(y=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),H=y>=2);let sq=null,Mq={};const aq=t.getParameter(t.SCISSOR_BOX),pq=t.getParameter(t.VIEWPORT),kq=new Ye().fromArray(aq),Oq=new Ye().fromArray(pq);function Bq(N,oq,Gq,b){const eq=new Uint8Array(4),$=t.createTexture();t.bindTexture(N,$),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let jq=0;jq<Gq;jq++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(oq,0,t.RGBA,1,1,b,0,t.RGBA,t.UNSIGNED_BYTE,eq):t.texImage2D(oq+jq,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,eq);return $}const iq={};iq[t.TEXTURE_2D]=Bq(t.TEXTURE_2D,t.TEXTURE_2D,1),iq[t.TEXTURE_CUBE_MAP]=Bq(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),iq[t.TEXTURE_2D_ARRAY]=Bq(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),iq[t.TEXTURE_3D]=Bq(t.TEXTURE_3D,t.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),r.setClear(0),k(t.DEPTH_TEST),s.setFunc(Ln),J(!1),qq(Da),k(t.CULL_FACE),X(IA);function k(N){c[N]!==!0&&(t.enable(N),c[N]=!0)}function _(N){c[N]!==!1&&(t.disable(N),c[N]=!1)}function rq(N,oq){return h[N]!==oq?(t.bindFramebuffer(N,oq),h[N]=oq,N===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=oq),N===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=oq),!0):!1}function K(N,oq){let Gq=f,b=!1;if(N){Gq=M.get(oq),Gq===void 0&&(Gq=[],M.set(oq,Gq));const eq=N.textures;if(Gq.length!==eq.length||Gq[0]!==t.COLOR_ATTACHMENT0){for(let $=0,jq=eq.length;$<jq;$++)Gq[$]=t.COLOR_ATTACHMENT0+$;Gq.length=eq.length,b=!0}}else Gq[0]!==t.BACK&&(Gq[0]=t.BACK,b=!0);b&&t.drawBuffers(Gq)}function T(N){return u!==N?(t.useProgram(N),u=N,!0):!1}const hq={[on]:t.FUNC_ADD,[Pf]:t.FUNC_SUBTRACT,[Bf]:t.FUNC_REVERSE_SUBTRACT};hq[Df]=t.MIN,hq[bf]=t.MAX;const I={[Hf]:t.ZERO,[Uf]:t.ONE,[Nf]:t.SRC_COLOR,[eo]:t.SRC_ALPHA,[Kf]:t.SRC_ALPHA_SATURATE,[kf]:t.DST_COLOR,[yf]:t.DST_ALPHA,[Ff]:t.ONE_MINUS_SRC_COLOR,[to]:t.ONE_MINUS_SRC_ALPHA,[Tf]:t.ONE_MINUS_DST_COLOR,[Qf]:t.ONE_MINUS_DST_ALPHA,[Jf]:t.CONSTANT_COLOR,[Wf]:t.ONE_MINUS_CONSTANT_COLOR,[Lf]:t.CONSTANT_ALPHA,[Zf]:t.ONE_MINUS_CONSTANT_ALPHA};function X(N,oq,Gq,b,eq,$,jq,Rq,Kq,Lq){if(N===IA){E===!0&&(_(t.BLEND),E=!1);return}if(E===!1&&(k(t.BLEND),E=!0),N!==Of){if(N!==x||Lq!==m){if((l!==on||j!==on)&&(t.blendEquation(t.FUNC_ADD),l=on,j=on),Lq)switch(N){case hn:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ba:t.blendFunc(t.ONE,t.ONE);break;case Ha:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ua:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case hn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ba:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Ha:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ua:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}p=null,z=null,R=null,v=null,B.set(0,0,0),C=0,x=N,m=Lq}return}eq=eq||oq,$=$||Gq,jq=jq||b,(oq!==l||eq!==j)&&(t.blendEquationSeparate(hq[oq],hq[eq]),l=oq,j=eq),(Gq!==p||b!==z||$!==R||jq!==v)&&(t.blendFuncSeparate(I[Gq],I[b],I[$],I[jq]),p=Gq,z=b,R=$,v=jq),(Rq.equals(B)===!1||Kq!==C)&&(t.blendColor(Rq.r,Rq.g,Rq.b,Kq),B.copy(Rq),C=Kq),x=N,m=!1}function cq(N,oq){N.side===me?_(t.CULL_FACE):k(t.CULL_FACE);let Gq=N.side===zt;oq&&(Gq=!Gq),J(Gq),N.blending===hn&&N.transparent===!1?X(IA):X(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),i.setMask(N.colorWrite);const b=N.stencilWrite;r.setTest(b),b&&(r.setMask(N.stencilWriteMask),r.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),r.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),nq(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?k(t.SAMPLE_ALPHA_TO_COVERAGE):_(t.SAMPLE_ALPHA_TO_COVERAGE)}function J(N){d!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),d=N)}function qq(N){N!==Cf?(k(t.CULL_FACE),N!==G&&(N===Da?t.cullFace(t.BACK):N===Sf?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):_(t.CULL_FACE),G=N}function xq(N){N!==O&&(H&&t.lineWidth(N),O=N)}function nq(N,oq,Gq){N?(k(t.POLYGON_OFFSET_FILL),(D!==oq||F!==Gq)&&(t.polygonOffset(oq,Gq),D=oq,F=Gq)):_(t.POLYGON_OFFSET_FILL)}function gq(N){N?k(t.SCISSOR_TEST):_(t.SCISSOR_TEST)}function Uq(N){N===void 0&&(N=t.TEXTURE0+U-1),sq!==N&&(t.activeTexture(N),sq=N)}function Nq(N,oq,Gq){Gq===void 0&&(sq===null?Gq=t.TEXTURE0+U-1:Gq=sq);let b=Mq[Gq];b===void 0&&(b={type:void 0,texture:void 0},Mq[Gq]=b),(b.type!==N||b.texture!==oq)&&(sq!==Gq&&(t.activeTexture(Gq),sq=Gq),t.bindTexture(N,oq||iq[N]),b.type=N,b.texture=oq)}function S(){const N=Mq[sq];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function g(){try{t.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{t.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lq(){try{t.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zq(){try{t.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fq(){try{t.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yq(){try{t.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wq(){try{t.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Qq(){try{t.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tq(){try{t.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mq(){try{t.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Yq(N){kq.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),kq.copy(N))}function $q(N){Oq.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),Oq.copy(N))}function Hq(N,oq){let Gq=a.get(oq);Gq===void 0&&(Gq=new WeakMap,a.set(oq,Gq));let b=Gq.get(N);b===void 0&&(b=t.getUniformBlockIndex(oq,N.name),Gq.set(N,b))}function Sq(N,oq){const b=a.get(oq).get(N);o.get(oq)!==b&&(t.uniformBlockBinding(oq,b,N.__bindingPointIndex),o.set(oq,b))}function Vq(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),c={},sq=null,Mq={},h={},M=new WeakMap,f=[],u=null,E=!1,x=null,l=null,p=null,z=null,j=null,R=null,v=null,B=new _q(0,0,0),C=0,m=!1,d=null,G=null,O=null,D=null,F=null,kq.set(0,0,t.canvas.width,t.canvas.height),Oq.set(0,0,t.canvas.width,t.canvas.height),i.reset(),s.reset(),r.reset()}return{buffers:{color:i,depth:s,stencil:r},enable:k,disable:_,bindFramebuffer:rq,drawBuffers:K,useProgram:T,setBlending:X,setMaterial:cq,setFlipSided:J,setCullFace:qq,setLineWidth:xq,setPolygonOffset:nq,setScissorTest:gq,activeTexture:Uq,bindTexture:Nq,unbindTexture:S,compressedTexImage2D:g,compressedTexImage3D:Z,texImage2D:Tq,texImage3D:mq,updateUBOMapping:Hq,uniformBlockBinding:Sq,texStorage2D:wq,texStorage3D:Qq,texSubImage2D:lq,texSubImage3D:zq,compressedTexSubImage2D:fq,compressedTexSubImage3D:yq,scissor:Yq,viewport:$q,reset:Vq}}function AE(t,q,e,A,n,i,s){const r=q.has("WEBGL_multisampled_render_to_texture")?q.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new ee,c=new WeakMap;let h;const M=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(S,g){return f?new OffscreenCanvas(S,g):Ts("canvas")}function E(S,g,Z){let lq=1;const zq=Nq(S);if((zq.width>Z||zq.height>Z)&&(lq=Z/Math.max(zq.width,zq.height)),lq<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const fq=Math.floor(lq*zq.width),yq=Math.floor(lq*zq.height);h===void 0&&(h=u(fq,yq));const wq=g?u(fq,yq):h;return wq.width=fq,wq.height=yq,wq.getContext("2d").drawImage(S,0,0,fq,yq),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+zq.width+"x"+zq.height+") to ("+fq+"x"+yq+")."),wq}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+zq.width+"x"+zq.height+")."),S;return S}function x(S){return S.generateMipmaps}function l(S){t.generateMipmap(S)}function p(S){return S.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?t.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function z(S,g,Z,lq,zq=!1){if(S!==null){if(t[S]!==void 0)return t[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let fq=g;if(g===t.RED&&(Z===t.FLOAT&&(fq=t.R32F),Z===t.HALF_FLOAT&&(fq=t.R16F),Z===t.UNSIGNED_BYTE&&(fq=t.R8)),g===t.RED_INTEGER&&(Z===t.UNSIGNED_BYTE&&(fq=t.R8UI),Z===t.UNSIGNED_SHORT&&(fq=t.R16UI),Z===t.UNSIGNED_INT&&(fq=t.R32UI),Z===t.BYTE&&(fq=t.R8I),Z===t.SHORT&&(fq=t.R16I),Z===t.INT&&(fq=t.R32I)),g===t.RG&&(Z===t.FLOAT&&(fq=t.RG32F),Z===t.HALF_FLOAT&&(fq=t.RG16F),Z===t.UNSIGNED_BYTE&&(fq=t.RG8)),g===t.RG_INTEGER&&(Z===t.UNSIGNED_BYTE&&(fq=t.RG8UI),Z===t.UNSIGNED_SHORT&&(fq=t.RG16UI),Z===t.UNSIGNED_INT&&(fq=t.RG32UI),Z===t.BYTE&&(fq=t.RG8I),Z===t.SHORT&&(fq=t.RG16I),Z===t.INT&&(fq=t.RG32I)),g===t.RGB_INTEGER&&(Z===t.UNSIGNED_BYTE&&(fq=t.RGB8UI),Z===t.UNSIGNED_SHORT&&(fq=t.RGB16UI),Z===t.UNSIGNED_INT&&(fq=t.RGB32UI),Z===t.BYTE&&(fq=t.RGB8I),Z===t.SHORT&&(fq=t.RGB16I),Z===t.INT&&(fq=t.RGB32I)),g===t.RGBA_INTEGER&&(Z===t.UNSIGNED_BYTE&&(fq=t.RGBA8UI),Z===t.UNSIGNED_SHORT&&(fq=t.RGBA16UI),Z===t.UNSIGNED_INT&&(fq=t.RGBA32UI),Z===t.BYTE&&(fq=t.RGBA8I),Z===t.SHORT&&(fq=t.RGBA16I),Z===t.INT&&(fq=t.RGBA32I)),g===t.RGB&&(Z===t.UNSIGNED_INT_5_9_9_9_REV&&(fq=t.RGB9_E5),Z===t.UNSIGNED_INT_10F_11F_11F_REV&&(fq=t.R11F_G11F_B10F)),g===t.RGBA){const yq=zq?Qs:Ie.getTransfer(lq);Z===t.FLOAT&&(fq=t.RGBA32F),Z===t.HALF_FLOAT&&(fq=t.RGBA16F),Z===t.UNSIGNED_BYTE&&(fq=yq===Se?t.SRGB8_ALPHA8:t.RGBA8),Z===t.UNSIGNED_SHORT_4_4_4_4&&(fq=t.RGBA4),Z===t.UNSIGNED_SHORT_5_5_5_1&&(fq=t.RGB5_A1)}return(fq===t.R16F||fq===t.R32F||fq===t.RG16F||fq===t.RG32F||fq===t.RGBA16F||fq===t.RGBA32F)&&q.get("EXT_color_buffer_float"),fq}function j(S,g){let Z;return S?g===null||g===fn||g===Fi?Z=t.DEPTH24_STENCIL8:g===rA?Z=t.DEPTH32F_STENCIL8:g===Ni&&(Z=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===fn||g===Fi?Z=t.DEPTH_COMPONENT24:g===rA?Z=t.DEPTH_COMPONENT32F:g===Ni&&(Z=t.DEPTH_COMPONENT16),Z}function R(S,g){return x(S)===!0||S.isFramebufferTexture&&S.minFilter!==Bt&&S.minFilter!==Vt?Math.log2(Math.max(g.width,g.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?g.mipmaps.length:1}function v(S){const g=S.target;g.removeEventListener("dispose",v),C(g),g.isVideoTexture&&c.delete(g)}function B(S){const g=S.target;g.removeEventListener("dispose",B),d(g)}function C(S){const g=A.get(S);if(g.__webglInit===void 0)return;const Z=S.source,lq=M.get(Z);if(lq){const zq=lq[g.__cacheKey];zq.usedTimes--,zq.usedTimes===0&&m(S),Object.keys(lq).length===0&&M.delete(Z)}A.remove(S)}function m(S){const g=A.get(S);t.deleteTexture(g.__webglTexture);const Z=S.source,lq=M.get(Z);delete lq[g.__cacheKey],s.memory.textures--}function d(S){const g=A.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),A.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let lq=0;lq<6;lq++){if(Array.isArray(g.__webglFramebuffer[lq]))for(let zq=0;zq<g.__webglFramebuffer[lq].length;zq++)t.deleteFramebuffer(g.__webglFramebuffer[lq][zq]);else t.deleteFramebuffer(g.__webglFramebuffer[lq]);g.__webglDepthbuffer&&t.deleteRenderbuffer(g.__webglDepthbuffer[lq])}else{if(Array.isArray(g.__webglFramebuffer))for(let lq=0;lq<g.__webglFramebuffer.length;lq++)t.deleteFramebuffer(g.__webglFramebuffer[lq]);else t.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&t.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&t.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let lq=0;lq<g.__webglColorRenderbuffer.length;lq++)g.__webglColorRenderbuffer[lq]&&t.deleteRenderbuffer(g.__webglColorRenderbuffer[lq]);g.__webglDepthRenderbuffer&&t.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const Z=S.textures;for(let lq=0,zq=Z.length;lq<zq;lq++){const fq=A.get(Z[lq]);fq.__webglTexture&&(t.deleteTexture(fq.__webglTexture),s.memory.textures--),A.remove(Z[lq])}A.remove(S)}let G=0;function O(){G=0}function D(){const S=G;return S>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+n.maxTextures),G+=1,S}function F(S){const g=[];return g.push(S.wrapS),g.push(S.wrapT),g.push(S.wrapR||0),g.push(S.magFilter),g.push(S.minFilter),g.push(S.anisotropy),g.push(S.internalFormat),g.push(S.format),g.push(S.type),g.push(S.generateMipmaps),g.push(S.premultiplyAlpha),g.push(S.flipY),g.push(S.unpackAlignment),g.push(S.colorSpace),g.join()}function U(S,g){const Z=A.get(S);if(S.isVideoTexture&&gq(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&Z.__version!==S.version){const lq=S.image;if(lq===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lq.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{iq(Z,S,g);return}}else S.isExternalTexture&&(Z.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(t.TEXTURE_2D,Z.__webglTexture,t.TEXTURE0+g)}function H(S,g){const Z=A.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&Z.__version!==S.version){iq(Z,S,g);return}e.bindTexture(t.TEXTURE_2D_ARRAY,Z.__webglTexture,t.TEXTURE0+g)}function y(S,g){const Z=A.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&Z.__version!==S.version){iq(Z,S,g);return}e.bindTexture(t.TEXTURE_3D,Z.__webglTexture,t.TEXTURE0+g)}function Q(S,g){const Z=A.get(S);if(S.version>0&&Z.__version!==S.version){k(Z,S,g);return}e.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture,t.TEXTURE0+g)}const sq={[Fs]:t.REPEAT,[QA]:t.CLAMP_TO_EDGE,[fo]:t.MIRRORED_REPEAT},Mq={[Bt]:t.NEAREST,[nM]:t.NEAREST_MIPMAP_NEAREST,[$i]:t.NEAREST_MIPMAP_LINEAR,[Vt]:t.LINEAR,[or]:t.LINEAR_MIPMAP_NEAREST,[kA]:t.LINEAR_MIPMAP_LINEAR},aq={[rM]:t.NEVER,[MM]:t.ALWAYS,[oM]:t.LESS,[wh]:t.LEQUAL,[aM]:t.EQUAL,[fM]:t.GEQUAL,[cM]:t.GREATER,[hM]:t.NOTEQUAL};function pq(S,g){if(g.type===rA&&q.has("OES_texture_float_linear")===!1&&(g.magFilter===Vt||g.magFilter===or||g.magFilter===$i||g.magFilter===kA||g.minFilter===Vt||g.minFilter===or||g.minFilter===$i||g.minFilter===kA)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(S,t.TEXTURE_WRAP_S,sq[g.wrapS]),t.texParameteri(S,t.TEXTURE_WRAP_T,sq[g.wrapT]),(S===t.TEXTURE_3D||S===t.TEXTURE_2D_ARRAY)&&t.texParameteri(S,t.TEXTURE_WRAP_R,sq[g.wrapR]),t.texParameteri(S,t.TEXTURE_MAG_FILTER,Mq[g.magFilter]),t.texParameteri(S,t.TEXTURE_MIN_FILTER,Mq[g.minFilter]),g.compareFunction&&(t.texParameteri(S,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(S,t.TEXTURE_COMPARE_FUNC,aq[g.compareFunction])),q.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Bt||g.minFilter!==$i&&g.minFilter!==kA||g.type===rA&&q.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||A.get(g).__currentAnisotropy){const Z=q.get("EXT_texture_filter_anisotropic");t.texParameterf(S,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,n.getMaxAnisotropy())),A.get(g).__currentAnisotropy=g.anisotropy}}}function kq(S,g){let Z=!1;S.__webglInit===void 0&&(S.__webglInit=!0,g.addEventListener("dispose",v));const lq=g.source;let zq=M.get(lq);zq===void 0&&(zq={},M.set(lq,zq));const fq=F(g);if(fq!==S.__cacheKey){zq[fq]===void 0&&(zq[fq]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,Z=!0),zq[fq].usedTimes++;const yq=zq[S.__cacheKey];yq!==void 0&&(zq[S.__cacheKey].usedTimes--,yq.usedTimes===0&&m(g)),S.__cacheKey=fq,S.__webglTexture=zq[fq].texture}return Z}function Oq(S,g,Z){return Math.floor(Math.floor(S/Z)/g)}function Bq(S,g,Z,lq){const fq=S.updateRanges;if(fq.length===0)e.texSubImage2D(t.TEXTURE_2D,0,0,0,g.width,g.height,Z,lq,g.data);else{fq.sort((mq,Yq)=>mq.start-Yq.start);let yq=0;for(let mq=1;mq<fq.length;mq++){const Yq=fq[yq],$q=fq[mq],Hq=Yq.start+Yq.count,Sq=Oq($q.start,g.width,4),Vq=Oq(Yq.start,g.width,4);$q.start<=Hq+1&&Sq===Vq&&Oq($q.start+$q.count-1,g.width,4)===Sq?Yq.count=Math.max(Yq.count,$q.start+$q.count-Yq.start):(++yq,fq[yq]=$q)}fq.length=yq+1;const wq=t.getParameter(t.UNPACK_ROW_LENGTH),Qq=t.getParameter(t.UNPACK_SKIP_PIXELS),Tq=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,g.width);for(let mq=0,Yq=fq.length;mq<Yq;mq++){const $q=fq[mq],Hq=Math.floor($q.start/4),Sq=Math.ceil($q.count/4),Vq=Hq%g.width,N=Math.floor(Hq/g.width),oq=Sq,Gq=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Vq),t.pixelStorei(t.UNPACK_SKIP_ROWS,N),e.texSubImage2D(t.TEXTURE_2D,0,Vq,N,oq,Gq,Z,lq,g.data)}S.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,wq),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Qq),t.pixelStorei(t.UNPACK_SKIP_ROWS,Tq)}}function iq(S,g,Z){let lq=t.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(lq=t.TEXTURE_2D_ARRAY),g.isData3DTexture&&(lq=t.TEXTURE_3D);const zq=kq(S,g),fq=g.source;e.bindTexture(lq,S.__webglTexture,t.TEXTURE0+Z);const yq=A.get(fq);if(fq.version!==yq.__version||zq===!0){e.activeTexture(t.TEXTURE0+Z);const wq=Ie.getPrimaries(Ie.workingColorSpace),Qq=g.colorSpace===zA?null:Ie.getPrimaries(g.colorSpace),Tq=g.colorSpace===zA||wq===Qq?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tq);let mq=E(g.image,!1,n.maxTextureSize);mq=Uq(g,mq);const Yq=i.convert(g.format,g.colorSpace),$q=i.convert(g.type);let Hq=z(g.internalFormat,Yq,$q,g.colorSpace,g.isVideoTexture);pq(lq,g);let Sq;const Vq=g.mipmaps,N=g.isVideoTexture!==!0,oq=yq.__version===void 0||zq===!0,Gq=fq.dataReady,b=R(g,mq);if(g.isDepthTexture)Hq=j(g.format===Qi,g.type),oq&&(N?e.texStorage2D(t.TEXTURE_2D,1,Hq,mq.width,mq.height):e.texImage2D(t.TEXTURE_2D,0,Hq,mq.width,mq.height,0,Yq,$q,null));else if(g.isDataTexture)if(Vq.length>0){N&&oq&&e.texStorage2D(t.TEXTURE_2D,b,Hq,Vq[0].width,Vq[0].height);for(let eq=0,$=Vq.length;eq<$;eq++)Sq=Vq[eq],N?Gq&&e.texSubImage2D(t.TEXTURE_2D,eq,0,0,Sq.width,Sq.height,Yq,$q,Sq.data):e.texImage2D(t.TEXTURE_2D,eq,Hq,Sq.width,Sq.height,0,Yq,$q,Sq.data);g.generateMipmaps=!1}else N?(oq&&e.texStorage2D(t.TEXTURE_2D,b,Hq,mq.width,mq.height),Gq&&Bq(g,mq,Yq,$q)):e.texImage2D(t.TEXTURE_2D,0,Hq,mq.width,mq.height,0,Yq,$q,mq.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){N&&oq&&e.texStorage3D(t.TEXTURE_2D_ARRAY,b,Hq,Vq[0].width,Vq[0].height,mq.depth);for(let eq=0,$=Vq.length;eq<$;eq++)if(Sq=Vq[eq],g.format!==_t)if(Yq!==null)if(N){if(Gq)if(g.layerUpdates.size>0){const jq=mc(Sq.width,Sq.height,g.format,g.type);for(const Rq of g.layerUpdates){const Kq=Sq.data.subarray(Rq*jq/Sq.data.BYTES_PER_ELEMENT,(Rq+1)*jq/Sq.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,eq,0,0,Rq,Sq.width,Sq.height,1,Yq,Kq)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,eq,0,0,0,Sq.width,Sq.height,mq.depth,Yq,Sq.data)}else e.compressedTexImage3D(t.TEXTURE_2D_ARRAY,eq,Hq,Sq.width,Sq.height,mq.depth,0,Sq.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?Gq&&e.texSubImage3D(t.TEXTURE_2D_ARRAY,eq,0,0,0,Sq.width,Sq.height,mq.depth,Yq,$q,Sq.data):e.texImage3D(t.TEXTURE_2D_ARRAY,eq,Hq,Sq.width,Sq.height,mq.depth,0,Yq,$q,Sq.data)}else{N&&oq&&e.texStorage2D(t.TEXTURE_2D,b,Hq,Vq[0].width,Vq[0].height);for(let eq=0,$=Vq.length;eq<$;eq++)Sq=Vq[eq],g.format!==_t?Yq!==null?N?Gq&&e.compressedTexSubImage2D(t.TEXTURE_2D,eq,0,0,Sq.width,Sq.height,Yq,Sq.data):e.compressedTexImage2D(t.TEXTURE_2D,eq,Hq,Sq.width,Sq.height,0,Sq.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?Gq&&e.texSubImage2D(t.TEXTURE_2D,eq,0,0,Sq.width,Sq.height,Yq,$q,Sq.data):e.texImage2D(t.TEXTURE_2D,eq,Hq,Sq.width,Sq.height,0,Yq,$q,Sq.data)}else if(g.isDataArrayTexture)if(N){if(oq&&e.texStorage3D(t.TEXTURE_2D_ARRAY,b,Hq,mq.width,mq.height,mq.depth),Gq)if(g.layerUpdates.size>0){const eq=mc(mq.width,mq.height,g.format,g.type);for(const $ of g.layerUpdates){const jq=mq.data.subarray($*eq/mq.data.BYTES_PER_ELEMENT,($+1)*eq/mq.data.BYTES_PER_ELEMENT);e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,$,mq.width,mq.height,1,Yq,$q,jq)}g.clearLayerUpdates()}else e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,mq.width,mq.height,mq.depth,Yq,$q,mq.data)}else e.texImage3D(t.TEXTURE_2D_ARRAY,0,Hq,mq.width,mq.height,mq.depth,0,Yq,$q,mq.data);else if(g.isData3DTexture)N?(oq&&e.texStorage3D(t.TEXTURE_3D,b,Hq,mq.width,mq.height,mq.depth),Gq&&e.texSubImage3D(t.TEXTURE_3D,0,0,0,0,mq.width,mq.height,mq.depth,Yq,$q,mq.data)):e.texImage3D(t.TEXTURE_3D,0,Hq,mq.width,mq.height,mq.depth,0,Yq,$q,mq.data);else if(g.isFramebufferTexture){if(oq)if(N)e.texStorage2D(t.TEXTURE_2D,b,Hq,mq.width,mq.height);else{let eq=mq.width,$=mq.height;for(let jq=0;jq<b;jq++)e.texImage2D(t.TEXTURE_2D,jq,Hq,eq,$,0,Yq,$q,null),eq>>=1,$>>=1}}else if(Vq.length>0){if(N&&oq){const eq=Nq(Vq[0]);e.texStorage2D(t.TEXTURE_2D,b,Hq,eq.width,eq.height)}for(let eq=0,$=Vq.length;eq<$;eq++)Sq=Vq[eq],N?Gq&&e.texSubImage2D(t.TEXTURE_2D,eq,0,0,Yq,$q,Sq):e.texImage2D(t.TEXTURE_2D,eq,Hq,Yq,$q,Sq);g.generateMipmaps=!1}else if(N){if(oq){const eq=Nq(mq);e.texStorage2D(t.TEXTURE_2D,b,Hq,eq.width,eq.height)}Gq&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,Yq,$q,mq)}else e.texImage2D(t.TEXTURE_2D,0,Hq,Yq,$q,mq);x(g)&&l(lq),yq.__version=fq.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function k(S,g,Z){if(g.image.length!==6)return;const lq=kq(S,g),zq=g.source;e.bindTexture(t.TEXTURE_CUBE_MAP,S.__webglTexture,t.TEXTURE0+Z);const fq=A.get(zq);if(zq.version!==fq.__version||lq===!0){e.activeTexture(t.TEXTURE0+Z);const yq=Ie.getPrimaries(Ie.workingColorSpace),wq=g.colorSpace===zA?null:Ie.getPrimaries(g.colorSpace),Qq=g.colorSpace===zA||yq===wq?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qq);const Tq=g.isCompressedTexture||g.image[0].isCompressedTexture,mq=g.image[0]&&g.image[0].isDataTexture,Yq=[];for(let $=0;$<6;$++)!Tq&&!mq?Yq[$]=E(g.image[$],!0,n.maxCubemapSize):Yq[$]=mq?g.image[$].image:g.image[$],Yq[$]=Uq(g,Yq[$]);const $q=Yq[0],Hq=i.convert(g.format,g.colorSpace),Sq=i.convert(g.type),Vq=z(g.internalFormat,Hq,Sq,g.colorSpace),N=g.isVideoTexture!==!0,oq=fq.__version===void 0||lq===!0,Gq=zq.dataReady;let b=R(g,$q);pq(t.TEXTURE_CUBE_MAP,g);let eq;if(Tq){N&&oq&&e.texStorage2D(t.TEXTURE_CUBE_MAP,b,Vq,$q.width,$q.height);for(let $=0;$<6;$++){eq=Yq[$].mipmaps;for(let jq=0;jq<eq.length;jq++){const Rq=eq[jq];g.format!==_t?Hq!==null?N?Gq&&e.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,jq,0,0,Rq.width,Rq.height,Hq,Rq.data):e.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,jq,Vq,Rq.width,Rq.height,0,Rq.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?Gq&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,jq,0,0,Rq.width,Rq.height,Hq,Sq,Rq.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,jq,Vq,Rq.width,Rq.height,0,Hq,Sq,Rq.data)}}}else{if(eq=g.mipmaps,N&&oq){eq.length>0&&b++;const $=Nq(Yq[0]);e.texStorage2D(t.TEXTURE_CUBE_MAP,b,Vq,$.width,$.height)}for(let $=0;$<6;$++)if(mq){N?Gq&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Yq[$].width,Yq[$].height,Hq,Sq,Yq[$].data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Vq,Yq[$].width,Yq[$].height,0,Hq,Sq,Yq[$].data);for(let jq=0;jq<eq.length;jq++){const Kq=eq[jq].image[$].image;N?Gq&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,jq+1,0,0,Kq.width,Kq.height,Hq,Sq,Kq.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,jq+1,Vq,Kq.width,Kq.height,0,Hq,Sq,Kq.data)}}else{N?Gq&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Hq,Sq,Yq[$]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Vq,Hq,Sq,Yq[$]);for(let jq=0;jq<eq.length;jq++){const Rq=eq[jq];N?Gq&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,jq+1,0,0,Hq,Sq,Rq.image[$]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,jq+1,Vq,Hq,Sq,Rq.image[$])}}}x(g)&&l(t.TEXTURE_CUBE_MAP),fq.__version=zq.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function _(S,g,Z,lq,zq,fq){const yq=i.convert(Z.format,Z.colorSpace),wq=i.convert(Z.type),Qq=z(Z.internalFormat,yq,wq,Z.colorSpace),Tq=A.get(g),mq=A.get(Z);if(mq.__renderTarget=g,!Tq.__hasExternalTextures){const Yq=Math.max(1,g.width>>fq),$q=Math.max(1,g.height>>fq);zq===t.TEXTURE_3D||zq===t.TEXTURE_2D_ARRAY?e.texImage3D(zq,fq,Qq,Yq,$q,g.depth,0,yq,wq,null):e.texImage2D(zq,fq,Qq,Yq,$q,0,yq,wq,null)}e.bindFramebuffer(t.FRAMEBUFFER,S),nq(g)?r.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,lq,zq,mq.__webglTexture,0,xq(g)):(zq===t.TEXTURE_2D||zq>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&zq<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,lq,zq,mq.__webglTexture,fq),e.bindFramebuffer(t.FRAMEBUFFER,null)}function rq(S,g,Z){if(t.bindRenderbuffer(t.RENDERBUFFER,S),g.depthBuffer){const lq=g.depthTexture,zq=lq&&lq.isDepthTexture?lq.type:null,fq=j(g.stencilBuffer,zq),yq=g.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,wq=xq(g);nq(g)?r.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,wq,fq,g.width,g.height):Z?t.renderbufferStorageMultisample(t.RENDERBUFFER,wq,fq,g.width,g.height):t.renderbufferStorage(t.RENDERBUFFER,fq,g.width,g.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,yq,t.RENDERBUFFER,S)}else{const lq=g.textures;for(let zq=0;zq<lq.length;zq++){const fq=lq[zq],yq=i.convert(fq.format,fq.colorSpace),wq=i.convert(fq.type),Qq=z(fq.internalFormat,yq,wq,fq.colorSpace),Tq=xq(g);Z&&nq(g)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Tq,Qq,g.width,g.height):nq(g)?r.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Tq,Qq,g.width,g.height):t.renderbufferStorage(t.RENDERBUFFER,Qq,g.width,g.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function K(S,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(t.FRAMEBUFFER,S),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lq=A.get(g.depthTexture);lq.__renderTarget=g,(!lq.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),U(g.depthTexture,0);const zq=lq.__webglTexture,fq=xq(g);if(g.depthTexture.format===yi)nq(g)?r.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,zq,0,fq):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,zq,0);else if(g.depthTexture.format===Qi)nq(g)?r.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,zq,0,fq):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,zq,0);else throw new Error("Unknown depthTexture format")}function T(S){const g=A.get(S),Z=S.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==S.depthTexture){const lq=S.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),lq){const zq=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,lq.removeEventListener("dispose",zq)};lq.addEventListener("dispose",zq),g.__depthDisposeCallback=zq}g.__boundDepthTexture=lq}if(S.depthTexture&&!g.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const lq=S.texture.mipmaps;lq&&lq.length>0?K(g.__webglFramebuffer[0],S):K(g.__webglFramebuffer,S)}else if(Z){g.__webglDepthbuffer=[];for(let lq=0;lq<6;lq++)if(e.bindFramebuffer(t.FRAMEBUFFER,g.__webglFramebuffer[lq]),g.__webglDepthbuffer[lq]===void 0)g.__webglDepthbuffer[lq]=t.createRenderbuffer(),rq(g.__webglDepthbuffer[lq],S,!1);else{const zq=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fq=g.__webglDepthbuffer[lq];t.bindRenderbuffer(t.RENDERBUFFER,fq),t.framebufferRenderbuffer(t.FRAMEBUFFER,zq,t.RENDERBUFFER,fq)}}else{const lq=S.texture.mipmaps;if(lq&&lq.length>0?e.bindFramebuffer(t.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(t.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=t.createRenderbuffer(),rq(g.__webglDepthbuffer,S,!1);else{const zq=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fq=g.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fq),t.framebufferRenderbuffer(t.FRAMEBUFFER,zq,t.RENDERBUFFER,fq)}}e.bindFramebuffer(t.FRAMEBUFFER,null)}function hq(S,g,Z){const lq=A.get(S);g!==void 0&&_(lq.__webglFramebuffer,S,S.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Z!==void 0&&T(S)}function I(S){const g=S.texture,Z=A.get(S),lq=A.get(g);S.addEventListener("dispose",B);const zq=S.textures,fq=S.isWebGLCubeRenderTarget===!0,yq=zq.length>1;if(yq||(lq.__webglTexture===void 0&&(lq.__webglTexture=t.createTexture()),lq.__version=g.version,s.memory.textures++),fq){Z.__webglFramebuffer=[];for(let wq=0;wq<6;wq++)if(g.mipmaps&&g.mipmaps.length>0){Z.__webglFramebuffer[wq]=[];for(let Qq=0;Qq<g.mipmaps.length;Qq++)Z.__webglFramebuffer[wq][Qq]=t.createFramebuffer()}else Z.__webglFramebuffer[wq]=t.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){Z.__webglFramebuffer=[];for(let wq=0;wq<g.mipmaps.length;wq++)Z.__webglFramebuffer[wq]=t.createFramebuffer()}else Z.__webglFramebuffer=t.createFramebuffer();if(yq)for(let wq=0,Qq=zq.length;wq<Qq;wq++){const Tq=A.get(zq[wq]);Tq.__webglTexture===void 0&&(Tq.__webglTexture=t.createTexture(),s.memory.textures++)}if(S.samples>0&&nq(S)===!1){Z.__webglMultisampledFramebuffer=t.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(t.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let wq=0;wq<zq.length;wq++){const Qq=zq[wq];Z.__webglColorRenderbuffer[wq]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Z.__webglColorRenderbuffer[wq]);const Tq=i.convert(Qq.format,Qq.colorSpace),mq=i.convert(Qq.type),Yq=z(Qq.internalFormat,Tq,mq,Qq.colorSpace,S.isXRRenderTarget===!0),$q=xq(S);t.renderbufferStorageMultisample(t.RENDERBUFFER,$q,Yq,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+wq,t.RENDERBUFFER,Z.__webglColorRenderbuffer[wq])}t.bindRenderbuffer(t.RENDERBUFFER,null),S.depthBuffer&&(Z.__webglDepthRenderbuffer=t.createRenderbuffer(),rq(Z.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(t.FRAMEBUFFER,null)}}if(fq){e.bindTexture(t.TEXTURE_CUBE_MAP,lq.__webglTexture),pq(t.TEXTURE_CUBE_MAP,g);for(let wq=0;wq<6;wq++)if(g.mipmaps&&g.mipmaps.length>0)for(let Qq=0;Qq<g.mipmaps.length;Qq++)_(Z.__webglFramebuffer[wq][Qq],S,g,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+wq,Qq);else _(Z.__webglFramebuffer[wq],S,g,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+wq,0);x(g)&&l(t.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yq){for(let wq=0,Qq=zq.length;wq<Qq;wq++){const Tq=zq[wq],mq=A.get(Tq);let Yq=t.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Yq=S.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),e.bindTexture(Yq,mq.__webglTexture),pq(Yq,Tq),_(Z.__webglFramebuffer,S,Tq,t.COLOR_ATTACHMENT0+wq,Yq,0),x(Tq)&&l(Yq)}e.unbindTexture()}else{let wq=t.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(wq=S.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),e.bindTexture(wq,lq.__webglTexture),pq(wq,g),g.mipmaps&&g.mipmaps.length>0)for(let Qq=0;Qq<g.mipmaps.length;Qq++)_(Z.__webglFramebuffer[Qq],S,g,t.COLOR_ATTACHMENT0,wq,Qq);else _(Z.__webglFramebuffer,S,g,t.COLOR_ATTACHMENT0,wq,0);x(g)&&l(wq),e.unbindTexture()}S.depthBuffer&&T(S)}function X(S){const g=S.textures;for(let Z=0,lq=g.length;Z<lq;Z++){const zq=g[Z];if(x(zq)){const fq=p(S),yq=A.get(zq).__webglTexture;e.bindTexture(fq,yq),l(fq),e.unbindTexture()}}}const cq=[],J=[];function qq(S){if(S.samples>0){if(nq(S)===!1){const g=S.textures,Z=S.width,lq=S.height;let zq=t.COLOR_BUFFER_BIT;const fq=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,yq=A.get(S),wq=g.length>1;if(wq)for(let Tq=0;Tq<g.length;Tq++)e.bindFramebuffer(t.FRAMEBUFFER,yq.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Tq,t.RENDERBUFFER,null),e.bindFramebuffer(t.FRAMEBUFFER,yq.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Tq,t.TEXTURE_2D,null,0);e.bindFramebuffer(t.READ_FRAMEBUFFER,yq.__webglMultisampledFramebuffer);const Qq=S.texture.mipmaps;Qq&&Qq.length>0?e.bindFramebuffer(t.DRAW_FRAMEBUFFER,yq.__webglFramebuffer[0]):e.bindFramebuffer(t.DRAW_FRAMEBUFFER,yq.__webglFramebuffer);for(let Tq=0;Tq<g.length;Tq++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(zq|=t.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(zq|=t.STENCIL_BUFFER_BIT)),wq){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,yq.__webglColorRenderbuffer[Tq]);const mq=A.get(g[Tq]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,mq,0)}t.blitFramebuffer(0,0,Z,lq,0,0,Z,lq,zq,t.NEAREST),o===!0&&(cq.length=0,J.length=0,cq.push(t.COLOR_ATTACHMENT0+Tq),S.depthBuffer&&S.resolveDepthBuffer===!1&&(cq.push(fq),J.push(fq),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,J)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,cq))}if(e.bindFramebuffer(t.READ_FRAMEBUFFER,null),e.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),wq)for(let Tq=0;Tq<g.length;Tq++){e.bindFramebuffer(t.FRAMEBUFFER,yq.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Tq,t.RENDERBUFFER,yq.__webglColorRenderbuffer[Tq]);const mq=A.get(g[Tq]).__webglTexture;e.bindFramebuffer(t.FRAMEBUFFER,yq.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Tq,t.TEXTURE_2D,mq,0)}e.bindFramebuffer(t.DRAW_FRAMEBUFFER,yq.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&o){const g=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[g])}}}function xq(S){return Math.min(n.maxSamples,S.samples)}function nq(S){const g=A.get(S);return S.samples>0&&q.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function gq(S){const g=s.render.frame;c.get(S)!==g&&(c.set(S,g),S.update())}function Uq(S,g){const Z=S.colorSpace,lq=S.format,zq=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||Z!==Vn&&Z!==zA&&(Ie.getTransfer(Z)===Se?(lq!==_t||zq!==cA)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),g}function Nq(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(a.width=S.naturalWidth||S.width,a.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(a.width=S.displayWidth,a.height=S.displayHeight):(a.width=S.width,a.height=S.height),a}this.allocateTextureUnit=D,this.resetTextureUnits=O,this.setTexture2D=U,this.setTexture2DArray=H,this.setTexture3D=y,this.setTextureCube=Q,this.rebindTextures=hq,this.setupRenderTarget=I,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=qq,this.setupDepthRenderbuffer=T,this.setupFrameBufferTexture=_,this.useMultisampledRTT=nq}function nE(t,q){function e(A,n=zA){let i;const s=Ie.getTransfer(n);if(A===cA)return t.UNSIGNED_BYTE;if(A===aa)return t.UNSIGNED_SHORT_4_4_4_4;if(A===ca)return t.UNSIGNED_SHORT_5_5_5_1;if(A===zh)return t.UNSIGNED_INT_5_9_9_9_REV;if(A===ph)return t.UNSIGNED_INT_10F_11F_11F_REV;if(A===jh)return t.BYTE;if(A===gh)return t.SHORT;if(A===Ni)return t.UNSIGNED_SHORT;if(A===oa)return t.INT;if(A===fn)return t.UNSIGNED_INT;if(A===rA)return t.FLOAT;if(A===ti)return t.HALF_FLOAT;if(A===Gh)return t.ALPHA;if(A===Ih)return t.RGB;if(A===_t)return t.RGBA;if(A===yi)return t.DEPTH_COMPONENT;if(A===Qi)return t.DEPTH_STENCIL;if(A===ha)return t.RED;if(A===fa)return t.RED_INTEGER;if(A===Yh)return t.RG;if(A===Ma)return t.RG_INTEGER;if(A===la)return t.RGBA_INTEGER;if(A===Rs||A===Cs||A===Ss||A===Os)if(s===Se)if(i=q.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(A===Rs)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(A===Cs)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(A===Ss)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(A===Os)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=q.get("WEBGL_compressed_texture_s3tc"),i!==null){if(A===Rs)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(A===Cs)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(A===Ss)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(A===Os)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(A===Mo||A===lo||A===uo||A===xo)if(i=q.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(A===Mo)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(A===lo)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(A===uo)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(A===xo)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(A===Eo||A===mo||A===jo)if(i=q.get("WEBGL_compressed_texture_etc"),i!==null){if(A===Eo||A===mo)return s===Se?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(A===jo)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(A===go||A===zo||A===po||A===Go||A===Io||A===Yo||A===vo||A===wo||A===Ro||A===Co||A===So||A===Oo||A===Po||A===Bo)if(i=q.get("WEBGL_compressed_texture_astc"),i!==null){if(A===go)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(A===zo)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(A===po)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(A===Go)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(A===Io)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(A===Yo)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(A===vo)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(A===wo)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(A===Ro)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(A===Co)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(A===So)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(A===Oo)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(A===Po)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(A===Bo)return s===Se?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(A===Do||A===bo||A===Ho)if(i=q.get("EXT_texture_compression_bptc"),i!==null){if(A===Do)return s===Se?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(A===bo)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(A===Ho)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(A===Uo||A===No||A===Fo||A===yo)if(i=q.get("EXT_texture_compression_rgtc"),i!==null){if(A===Uo)return i.COMPRESSED_RED_RGTC1_EXT;if(A===No)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(A===Fo)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(A===yo)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return A===Fi?t.UNSIGNED_INT_24_8:t[A]!==void 0?t[A]:null}return{convert:e}}const iE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sE=`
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

}`;class rE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(q,e){if(this.texture===null){const A=new yh(q.texture);(q.depthNear!==e.depthNear||q.depthFar!==e.depthFar)&&(this.depthNear=q.depthNear,this.depthFar=q.depthFar),this.texture=A}}getMesh(q){if(this.texture!==null&&this.mesh===null){const e=q.cameras[0].viewport,A=new RA({vertexShader:iE,fragmentShader:sE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Yt(20,20),A)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class oE extends Ai{constructor(q,e){super();const A=this;let n=null,i=1,s=null,r="local-floor",o=1,a=null,c=null,h=null,M=null,f=null,u=null;const E=typeof XRWebGLBinding<"u",x=new rE,l={},p=e.getContextAttributes();let z=null,j=null;const R=[],v=[],B=new ee;let C=null;const m=new kt;m.viewport=new Ye;const d=new kt;d.viewport=new Ye;const G=[m,d],O=new w3;let D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(iq){let k=R[iq];return k===void 0&&(k=new Rr,R[iq]=k),k.getTargetRaySpace()},this.getControllerGrip=function(iq){let k=R[iq];return k===void 0&&(k=new Rr,R[iq]=k),k.getGripSpace()},this.getHand=function(iq){let k=R[iq];return k===void 0&&(k=new Rr,R[iq]=k),k.getHandSpace()};function U(iq){const k=v.indexOf(iq.inputSource);if(k===-1)return;const _=R[k];_!==void 0&&(_.update(iq.inputSource,iq.frame,a||s),_.dispatchEvent({type:iq.type,data:iq.inputSource}))}function H(){n.removeEventListener("select",U),n.removeEventListener("selectstart",U),n.removeEventListener("selectend",U),n.removeEventListener("squeeze",U),n.removeEventListener("squeezestart",U),n.removeEventListener("squeezeend",U),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",y);for(let iq=0;iq<R.length;iq++){const k=v[iq];k!==null&&(v[iq]=null,R[iq].disconnect(k))}D=null,F=null,x.reset();for(const iq in l)delete l[iq];q.setRenderTarget(z),f=null,M=null,h=null,n=null,j=null,Bq.stop(),A.isPresenting=!1,q.setPixelRatio(C),q.setSize(B.width,B.height,!1),A.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(iq){i=iq,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(iq){r=iq,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||s},this.setReferenceSpace=function(iq){a=iq},this.getBaseLayer=function(){return M!==null?M:f},this.getBinding=function(){return h===null&&E&&(h=new XRWebGLBinding(n,e)),h},this.getFrame=function(){return u},this.getSession=function(){return n},this.setSession=async function(iq){if(n=iq,n!==null){if(z=q.getRenderTarget(),n.addEventListener("select",U),n.addEventListener("selectstart",U),n.addEventListener("selectend",U),n.addEventListener("squeeze",U),n.addEventListener("squeezestart",U),n.addEventListener("squeezeend",U),n.addEventListener("end",H),n.addEventListener("inputsourceschange",y),p.xrCompatible!==!0&&await e.makeXRCompatible(),C=q.getPixelRatio(),q.getSize(B),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let _=null,rq=null,K=null;p.depth&&(K=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_=p.stencil?Qi:yi,rq=p.stencil?Fi:fn);const T={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:i};h=this.getBinding(),M=h.createProjectionLayer(T),n.updateRenderState({layers:[M]}),q.setPixelRatio(1),q.setSize(M.textureWidth,M.textureHeight,!1),j=new WA(M.textureWidth,M.textureHeight,{format:_t,type:cA,depthTexture:new Fh(M.textureWidth,M.textureHeight,rq,void 0,void 0,void 0,void 0,void 0,void 0,_),stencilBuffer:p.stencil,colorSpace:q.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}else{const _={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(n,e,_),n.updateRenderState({baseLayer:f}),q.setPixelRatio(1),q.setSize(f.framebufferWidth,f.framebufferHeight,!1),j=new WA(f.framebufferWidth,f.framebufferHeight,{format:_t,type:cA,colorSpace:q.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}j.isXRRenderTarget=!0,this.setFoveation(o),a=null,s=await n.requestReferenceSpace(r),Bq.setContext(n),Bq.start(),A.isPresenting=!0,A.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function y(iq){for(let k=0;k<iq.removed.length;k++){const _=iq.removed[k],rq=v.indexOf(_);rq>=0&&(v[rq]=null,R[rq].disconnect(_))}for(let k=0;k<iq.added.length;k++){const _=iq.added[k];let rq=v.indexOf(_);if(rq===-1){for(let T=0;T<R.length;T++)if(T>=v.length){v.push(_),rq=T;break}else if(v[T]===null){v[T]=_,rq=T;break}if(rq===-1)break}const K=R[rq];K&&K.connect(_)}}const Q=new P,sq=new P;function Mq(iq,k,_){Q.setFromMatrixPosition(k.matrixWorld),sq.setFromMatrixPosition(_.matrixWorld);const rq=Q.distanceTo(sq),K=k.projectionMatrix.elements,T=_.projectionMatrix.elements,hq=K[14]/(K[10]-1),I=K[14]/(K[10]+1),X=(K[9]+1)/K[5],cq=(K[9]-1)/K[5],J=(K[8]-1)/K[0],qq=(T[8]+1)/T[0],xq=hq*J,nq=hq*qq,gq=rq/(-J+qq),Uq=gq*-J;if(k.matrixWorld.decompose(iq.position,iq.quaternion,iq.scale),iq.translateX(Uq),iq.translateZ(gq),iq.matrixWorld.compose(iq.position,iq.quaternion,iq.scale),iq.matrixWorldInverse.copy(iq.matrixWorld).invert(),K[10]===-1)iq.projectionMatrix.copy(k.projectionMatrix),iq.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const Nq=hq+gq,S=I+gq,g=xq-Uq,Z=nq+(rq-Uq),lq=X*I/S*Nq,zq=cq*I/S*Nq;iq.projectionMatrix.makePerspective(g,Z,lq,zq,Nq,S),iq.projectionMatrixInverse.copy(iq.projectionMatrix).invert()}}function aq(iq,k){k===null?iq.matrixWorld.copy(iq.matrix):iq.matrixWorld.multiplyMatrices(k.matrixWorld,iq.matrix),iq.matrixWorldInverse.copy(iq.matrixWorld).invert()}this.updateCamera=function(iq){if(n===null)return;let k=iq.near,_=iq.far;x.texture!==null&&(x.depthNear>0&&(k=x.depthNear),x.depthFar>0&&(_=x.depthFar)),O.near=d.near=m.near=k,O.far=d.far=m.far=_,(D!==O.near||F!==O.far)&&(n.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,F=O.far),O.layers.mask=iq.layers.mask|6,m.layers.mask=O.layers.mask&3,d.layers.mask=O.layers.mask&5;const rq=iq.parent,K=O.cameras;aq(O,rq);for(let T=0;T<K.length;T++)aq(K[T],rq);K.length===2?Mq(O,m,d):O.projectionMatrix.copy(m.projectionMatrix),pq(iq,O,rq)};function pq(iq,k,_){_===null?iq.matrix.copy(k.matrixWorld):(iq.matrix.copy(_.matrixWorld),iq.matrix.invert(),iq.matrix.multiply(k.matrixWorld)),iq.matrix.decompose(iq.position,iq.quaternion,iq.scale),iq.updateMatrixWorld(!0),iq.projectionMatrix.copy(k.projectionMatrix),iq.projectionMatrixInverse.copy(k.projectionMatrixInverse),iq.isPerspectiveCamera&&(iq.fov=ki*2*Math.atan(1/iq.projectionMatrix.elements[5]),iq.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(M===null&&f===null))return o},this.setFoveation=function(iq){o=iq,M!==null&&(M.fixedFoveation=iq),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=iq)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)},this.getCameraTexture=function(iq){return l[iq]};let kq=null;function Oq(iq,k){if(c=k.getViewerPose(a||s),u=k,c!==null){const _=c.views;f!==null&&(q.setRenderTargetFramebuffer(j,f.framebuffer),q.setRenderTarget(j));let rq=!1;_.length!==O.cameras.length&&(O.cameras.length=0,rq=!0);for(let I=0;I<_.length;I++){const X=_[I];let cq=null;if(f!==null)cq=f.getViewport(X);else{const qq=h.getViewSubImage(M,X);cq=qq.viewport,I===0&&(q.setRenderTargetTextures(j,qq.colorTexture,qq.depthStencilTexture),q.setRenderTarget(j))}let J=G[I];J===void 0&&(J=new kt,J.layers.enable(I),J.viewport=new Ye,G[I]=J),J.matrix.fromArray(X.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(X.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(cq.x,cq.y,cq.width,cq.height),I===0&&(O.matrix.copy(J.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),rq===!0&&O.cameras.push(J)}const K=n.enabledFeatures;if(K&&K.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&E){h=A.getBinding();const I=h.getDepthInformation(_[0]);I&&I.isValid&&I.texture&&x.init(I,n.renderState)}if(K&&K.includes("camera-access")&&E){q.state.unbindTexture(),h=A.getBinding();for(let I=0;I<_.length;I++){const X=_[I].camera;if(X){let cq=l[X];cq||(cq=new yh,l[X]=cq);const J=h.getCameraImage(X);cq.sourceTexture=J}}}}for(let _=0;_<R.length;_++){const rq=v[_],K=R[_];rq!==null&&K!==void 0&&K.update(rq,k,a||s)}kq&&kq(iq,k),k.detectedPlanes&&A.dispatchEvent({type:"planesdetected",data:k}),u=null}const Bq=new Jh;Bq.setAnimationLoop(Oq),this.setAnimationLoop=function(iq){kq=iq},this.dispose=function(){}}}const An=new xt,aE=new ge;function cE(t,q){function e(x,l){x.matrixAutoUpdate===!0&&x.updateMatrix(),l.value.copy(x.matrix)}function A(x,l){l.color.getRGB(x.fogColor.value,Bh(t)),l.isFog?(x.fogNear.value=l.near,x.fogFar.value=l.far):l.isFogExp2&&(x.fogDensity.value=l.density)}function n(x,l,p,z,j){l.isMeshBasicMaterial||l.isMeshLambertMaterial?i(x,l):l.isMeshToonMaterial?(i(x,l),h(x,l)):l.isMeshPhongMaterial?(i(x,l),c(x,l)):l.isMeshStandardMaterial?(i(x,l),M(x,l),l.isMeshPhysicalMaterial&&f(x,l,j)):l.isMeshMatcapMaterial?(i(x,l),u(x,l)):l.isMeshDepthMaterial?i(x,l):l.isMeshDistanceMaterial?(i(x,l),E(x,l)):l.isMeshNormalMaterial?i(x,l):l.isLineBasicMaterial?(s(x,l),l.isLineDashedMaterial&&r(x,l)):l.isPointsMaterial?o(x,l,p,z):l.isSpriteMaterial?a(x,l):l.isShadowMaterial?(x.color.value.copy(l.color),x.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function i(x,l){x.opacity.value=l.opacity,l.color&&x.diffuse.value.copy(l.color),l.emissive&&x.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(x.map.value=l.map,e(l.map,x.mapTransform)),l.alphaMap&&(x.alphaMap.value=l.alphaMap,e(l.alphaMap,x.alphaMapTransform)),l.bumpMap&&(x.bumpMap.value=l.bumpMap,e(l.bumpMap,x.bumpMapTransform),x.bumpScale.value=l.bumpScale,l.side===zt&&(x.bumpScale.value*=-1)),l.normalMap&&(x.normalMap.value=l.normalMap,e(l.normalMap,x.normalMapTransform),x.normalScale.value.copy(l.normalScale),l.side===zt&&x.normalScale.value.negate()),l.displacementMap&&(x.displacementMap.value=l.displacementMap,e(l.displacementMap,x.displacementMapTransform),x.displacementScale.value=l.displacementScale,x.displacementBias.value=l.displacementBias),l.emissiveMap&&(x.emissiveMap.value=l.emissiveMap,e(l.emissiveMap,x.emissiveMapTransform)),l.specularMap&&(x.specularMap.value=l.specularMap,e(l.specularMap,x.specularMapTransform)),l.alphaTest>0&&(x.alphaTest.value=l.alphaTest);const p=q.get(l),z=p.envMap,j=p.envMapRotation;z&&(x.envMap.value=z,An.copy(j),An.x*=-1,An.y*=-1,An.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),x.envMapRotation.value.setFromMatrix4(aE.makeRotationFromEuler(An)),x.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=l.reflectivity,x.ior.value=l.ior,x.refractionRatio.value=l.refractionRatio),l.lightMap&&(x.lightMap.value=l.lightMap,x.lightMapIntensity.value=l.lightMapIntensity,e(l.lightMap,x.lightMapTransform)),l.aoMap&&(x.aoMap.value=l.aoMap,x.aoMapIntensity.value=l.aoMapIntensity,e(l.aoMap,x.aoMapTransform))}function s(x,l){x.diffuse.value.copy(l.color),x.opacity.value=l.opacity,l.map&&(x.map.value=l.map,e(l.map,x.mapTransform))}function r(x,l){x.dashSize.value=l.dashSize,x.totalSize.value=l.dashSize+l.gapSize,x.scale.value=l.scale}function o(x,l,p,z){x.diffuse.value.copy(l.color),x.opacity.value=l.opacity,x.size.value=l.size*p,x.scale.value=z*.5,l.map&&(x.map.value=l.map,e(l.map,x.uvTransform)),l.alphaMap&&(x.alphaMap.value=l.alphaMap,e(l.alphaMap,x.alphaMapTransform)),l.alphaTest>0&&(x.alphaTest.value=l.alphaTest)}function a(x,l){x.diffuse.value.copy(l.color),x.opacity.value=l.opacity,x.rotation.value=l.rotation,l.map&&(x.map.value=l.map,e(l.map,x.mapTransform)),l.alphaMap&&(x.alphaMap.value=l.alphaMap,e(l.alphaMap,x.alphaMapTransform)),l.alphaTest>0&&(x.alphaTest.value=l.alphaTest)}function c(x,l){x.specular.value.copy(l.specular),x.shininess.value=Math.max(l.shininess,1e-4)}function h(x,l){l.gradientMap&&(x.gradientMap.value=l.gradientMap)}function M(x,l){x.metalness.value=l.metalness,l.metalnessMap&&(x.metalnessMap.value=l.metalnessMap,e(l.metalnessMap,x.metalnessMapTransform)),x.roughness.value=l.roughness,l.roughnessMap&&(x.roughnessMap.value=l.roughnessMap,e(l.roughnessMap,x.roughnessMapTransform)),l.envMap&&(x.envMapIntensity.value=l.envMapIntensity)}function f(x,l,p){x.ior.value=l.ior,l.sheen>0&&(x.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),x.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(x.sheenColorMap.value=l.sheenColorMap,e(l.sheenColorMap,x.sheenColorMapTransform)),l.sheenRoughnessMap&&(x.sheenRoughnessMap.value=l.sheenRoughnessMap,e(l.sheenRoughnessMap,x.sheenRoughnessMapTransform))),l.clearcoat>0&&(x.clearcoat.value=l.clearcoat,x.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(x.clearcoatMap.value=l.clearcoatMap,e(l.clearcoatMap,x.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,e(l.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(x.clearcoatNormalMap.value=l.clearcoatNormalMap,e(l.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===zt&&x.clearcoatNormalScale.value.negate())),l.dispersion>0&&(x.dispersion.value=l.dispersion),l.iridescence>0&&(x.iridescence.value=l.iridescence,x.iridescenceIOR.value=l.iridescenceIOR,x.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(x.iridescenceMap.value=l.iridescenceMap,e(l.iridescenceMap,x.iridescenceMapTransform)),l.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=l.iridescenceThicknessMap,e(l.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),l.transmission>0&&(x.transmission.value=l.transmission,x.transmissionSamplerMap.value=p.texture,x.transmissionSamplerSize.value.set(p.width,p.height),l.transmissionMap&&(x.transmissionMap.value=l.transmissionMap,e(l.transmissionMap,x.transmissionMapTransform)),x.thickness.value=l.thickness,l.thicknessMap&&(x.thicknessMap.value=l.thicknessMap,e(l.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=l.attenuationDistance,x.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(x.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(x.anisotropyMap.value=l.anisotropyMap,e(l.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=l.specularIntensity,x.specularColor.value.copy(l.specularColor),l.specularColorMap&&(x.specularColorMap.value=l.specularColorMap,e(l.specularColorMap,x.specularColorMapTransform)),l.specularIntensityMap&&(x.specularIntensityMap.value=l.specularIntensityMap,e(l.specularIntensityMap,x.specularIntensityMapTransform))}function u(x,l){l.matcap&&(x.matcap.value=l.matcap)}function E(x,l){const p=q.get(l).light;x.referencePosition.value.setFromMatrixPosition(p.matrixWorld),x.nearDistance.value=p.shadow.camera.near,x.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:A,refreshMaterialUniforms:n}}function hE(t,q,e,A){let n={},i={},s=[];const r=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function o(p,z){const j=z.program;A.uniformBlockBinding(p,j)}function a(p,z){let j=n[p.id];j===void 0&&(u(p),j=c(p),n[p.id]=j,p.addEventListener("dispose",x));const R=z.program;A.updateUBOMapping(p,R);const v=q.render.frame;i[p.id]!==v&&(M(p),i[p.id]=v)}function c(p){const z=h();p.__bindingPointIndex=z;const j=t.createBuffer(),R=p.__size,v=p.usage;return t.bindBuffer(t.UNIFORM_BUFFER,j),t.bufferData(t.UNIFORM_BUFFER,R,v),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,z,j),j}function h(){for(let p=0;p<r;p++)if(s.indexOf(p)===-1)return s.push(p),p;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function M(p){const z=n[p.id],j=p.uniforms,R=p.__cache;t.bindBuffer(t.UNIFORM_BUFFER,z);for(let v=0,B=j.length;v<B;v++){const C=Array.isArray(j[v])?j[v]:[j[v]];for(let m=0,d=C.length;m<d;m++){const G=C[m];if(f(G,v,m,R)===!0){const O=G.__offset,D=Array.isArray(G.value)?G.value:[G.value];let F=0;for(let U=0;U<D.length;U++){const H=D[U],y=E(H);typeof H=="number"||typeof H=="boolean"?(G.__data[0]=H,t.bufferSubData(t.UNIFORM_BUFFER,O+F,G.__data)):H.isMatrix3?(G.__data[0]=H.elements[0],G.__data[1]=H.elements[1],G.__data[2]=H.elements[2],G.__data[3]=0,G.__data[4]=H.elements[3],G.__data[5]=H.elements[4],G.__data[6]=H.elements[5],G.__data[7]=0,G.__data[8]=H.elements[6],G.__data[9]=H.elements[7],G.__data[10]=H.elements[8],G.__data[11]=0):(H.toArray(G.__data,F),F+=y.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,O,G.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(p,z,j,R){const v=p.value,B=z+"_"+j;if(R[B]===void 0)return typeof v=="number"||typeof v=="boolean"?R[B]=v:R[B]=v.clone(),!0;{const C=R[B];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return R[B]=v,!0}else if(C.equals(v)===!1)return C.copy(v),!0}return!1}function u(p){const z=p.uniforms;let j=0;const R=16;for(let B=0,C=z.length;B<C;B++){const m=Array.isArray(z[B])?z[B]:[z[B]];for(let d=0,G=m.length;d<G;d++){const O=m[d],D=Array.isArray(O.value)?O.value:[O.value];for(let F=0,U=D.length;F<U;F++){const H=D[F],y=E(H),Q=j%R,sq=Q%y.boundary,Mq=Q+sq;j+=sq,Mq!==0&&R-Mq<y.storage&&(j+=R-Mq),O.__data=new Float32Array(y.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=j,j+=y.storage}}}const v=j%R;return v>0&&(j+=R-v),p.__size=j,p.__cache={},this}function E(p){const z={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(z.boundary=4,z.storage=4):p.isVector2?(z.boundary=8,z.storage=8):p.isVector3||p.isColor?(z.boundary=16,z.storage=12):p.isVector4?(z.boundary=16,z.storage=16):p.isMatrix3?(z.boundary=48,z.storage=48):p.isMatrix4?(z.boundary=64,z.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),z}function x(p){const z=p.target;z.removeEventListener("dispose",x);const j=s.indexOf(z.__bindingPointIndex);s.splice(j,1),t.deleteBuffer(n[z.id]),delete n[z.id],delete i[z.id]}function l(){for(const p in n)t.deleteBuffer(n[p]);s=[],n={},i={}}return{bind:o,update:a,dispose:l}}class fE{constructor(q={}){const{canvas:e=SM(),context:A=null,depth:n=!0,stencil:i=!1,alpha:s=!1,antialias:r=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:a=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:M=!1}=q;this.isWebGLRenderer=!0;let f;if(A!==null){if(typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=A.getContextAttributes().alpha}else f=s;const u=new Uint32Array(4),E=new Int32Array(4);let x=null,l=null;const p=[],z=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=KA,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const j=this;let R=!1;this._outputColorSpace=We;let v=0,B=0,C=null,m=-1,d=null;const G=new Ye,O=new Ye;let D=null;const F=new _q(0);let U=0,H=e.width,y=e.height,Q=1,sq=null,Mq=null;const aq=new Ye(0,0,H,y),pq=new Ye(0,0,H,y);let kq=!1;const Oq=new Ea;let Bq=!1,iq=!1;const k=new ge,_=new P,rq=new Ye,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let T=!1;function hq(){return C===null?Q:1}let I=A;function X(Y,L){return e.getContext(Y,L)}try{const Y={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sa}`),e.addEventListener("webglcontextlost",Gq,!1),e.addEventListener("webglcontextrestored",b,!1),e.addEventListener("webglcontextcreationerror",eq,!1),I===null){const L="webgl2";if(I=X(L,Y),I===null)throw X(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(Y){throw console.error("THREE.WebGLRenderer: "+Y.message),Y}let cq,J,qq,xq,nq,gq,Uq,Nq,S,g,Z,lq,zq,fq,yq,wq,Qq,Tq,mq,Yq,$q,Hq,Sq,Vq;function N(){cq=new zx(I),cq.init(),Hq=new nE(I,cq),J=new ux(I,cq,q,Hq),qq=new tE(I,cq),J.reversedDepthBuffer&&M&&qq.buffers.depth.setReversed(!0),xq=new Ix(I),nq=new kd,gq=new AE(I,cq,qq,nq,J,Hq,xq),Uq=new dx(j),Nq=new gx(j),S=new S3(I),Sq=new Mx(I,S),g=new px(I,S,xq,Sq),Z=new vx(I,g,S,xq),mq=new Yx(I,J,gq),wq=new xx(nq),lq=new Qd(j,Uq,Nq,cq,J,Sq,wq),zq=new cE(j,nq),fq=new Kd,yq=new Vd(cq),Tq=new fx(j,Uq,Nq,qq,Z,f,o),Qq=new qE(j,Z,J),Vq=new hE(I,xq,J,qq),Yq=new lx(I,cq,xq),$q=new Gx(I,cq,xq),xq.programs=lq.programs,j.capabilities=J,j.extensions=cq,j.properties=nq,j.renderLists=fq,j.shadowMap=Qq,j.state=qq,j.info=xq}N();const oq=new oE(j,I);this.xr=oq,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const Y=cq.get("WEBGL_lose_context");Y&&Y.loseContext()},this.forceContextRestore=function(){const Y=cq.get("WEBGL_lose_context");Y&&Y.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(Y){Y!==void 0&&(Q=Y,this.setSize(H,y,!1))},this.getSize=function(Y){return Y.set(H,y)},this.setSize=function(Y,L,W=!0){if(oq.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=Y,y=L,e.width=Math.floor(Y*Q),e.height=Math.floor(L*Q),W===!0&&(e.style.width=Y+"px",e.style.height=L+"px"),this.setViewport(0,0,Y,L)},this.getDrawingBufferSize=function(Y){return Y.set(H*Q,y*Q).floor()},this.setDrawingBufferSize=function(Y,L,W){H=Y,y=L,Q=W,e.width=Math.floor(Y*W),e.height=Math.floor(L*W),this.setViewport(0,0,Y,L)},this.getCurrentViewport=function(Y){return Y.copy(G)},this.getViewport=function(Y){return Y.copy(aq)},this.setViewport=function(Y,L,W,tq){Y.isVector4?aq.set(Y.x,Y.y,Y.z,Y.w):aq.set(Y,L,W,tq),qq.viewport(G.copy(aq).multiplyScalar(Q).round())},this.getScissor=function(Y){return Y.copy(pq)},this.setScissor=function(Y,L,W,tq){Y.isVector4?pq.set(Y.x,Y.y,Y.z,Y.w):pq.set(Y,L,W,tq),qq.scissor(O.copy(pq).multiplyScalar(Q).round())},this.getScissorTest=function(){return kq},this.setScissorTest=function(Y){qq.setScissorTest(kq=Y)},this.setOpaqueSort=function(Y){sq=Y},this.setTransparentSort=function(Y){Mq=Y},this.getClearColor=function(Y){return Y.copy(Tq.getClearColor())},this.setClearColor=function(){Tq.setClearColor(...arguments)},this.getClearAlpha=function(){return Tq.getClearAlpha()},this.setClearAlpha=function(){Tq.setClearAlpha(...arguments)},this.clear=function(Y=!0,L=!0,W=!0){let tq=0;if(Y){let V=!1;if(C!==null){const Cq=C.texture.format;V=Cq===la||Cq===Ma||Cq===fa}if(V){const Cq=C.texture.type,Fq=Cq===cA||Cq===fn||Cq===Ni||Cq===Fi||Cq===aa||Cq===ca,Xq=Tq.getClearColor(),qe=Tq.getClearAlpha(),oe=Xq.r,ae=Xq.g,Ae=Xq.b;Fq?(u[0]=oe,u[1]=ae,u[2]=Ae,u[3]=qe,I.clearBufferuiv(I.COLOR,0,u)):(E[0]=oe,E[1]=ae,E[2]=Ae,E[3]=qe,I.clearBufferiv(I.COLOR,0,E))}else tq|=I.COLOR_BUFFER_BIT}L&&(tq|=I.DEPTH_BUFFER_BIT),W&&(tq|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(tq)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Gq,!1),e.removeEventListener("webglcontextrestored",b,!1),e.removeEventListener("webglcontextcreationerror",eq,!1),Tq.dispose(),fq.dispose(),yq.dispose(),nq.dispose(),Uq.dispose(),Nq.dispose(),Z.dispose(),Sq.dispose(),Vq.dispose(),lq.dispose(),oq.dispose(),oq.removeEventListener("sessionstart",Ze),oq.removeEventListener("sessionend",vt),qt.stop()};function Gq(Y){Y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function b(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const Y=xq.autoReset,L=Qq.enabled,W=Qq.autoUpdate,tq=Qq.needsUpdate,V=Qq.type;N(),xq.autoReset=Y,Qq.enabled=L,Qq.autoUpdate=W,Qq.needsUpdate=tq,Qq.type=V}function eq(Y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",Y.statusMessage)}function $(Y){const L=Y.target;L.removeEventListener("dispose",$),jq(L)}function jq(Y){Rq(Y),nq.remove(Y)}function Rq(Y){const L=nq.get(Y).programs;L!==void 0&&(L.forEach(function(W){lq.releaseProgram(W)}),Y.isShaderMaterial&&lq.releaseShaderCache(Y))}this.renderBufferDirect=function(Y,L,W,tq,V,Cq){L===null&&(L=K);const Fq=V.isMesh&&V.matrixWorld.determinant()<0,Xq=vq(Y,L,W,tq,V);qq.setMaterial(tq,Fq);let qe=W.index,oe=1;if(tq.wireframe===!0){if(qe=g.getWireframeAttribute(W),qe===void 0)return;oe=2}const ae=W.drawRange,Ae=W.attributes.position;let je=ae.start*oe,Ce=(ae.start+ae.count)*oe;Cq!==null&&(je=Math.max(je,Cq.start*oe),Ce=Math.min(Ce,(Cq.start+Cq.count)*oe)),qe!==null?(je=Math.max(je,0),Ce=Math.min(Ce,qe.count)):Ae!=null&&(je=Math.max(je,0),Ce=Math.min(Ce,Ae.count));const Je=Ce-je;if(Je<0||Je===1/0)return;Sq.setup(V,tq,Xq,W,qe);let Ue,De=Yq;if(qe!==null&&(Ue=S.get(qe),De=$q,De.setIndex(Ue)),V.isMesh)tq.wireframe===!0?(qq.setLineWidth(tq.wireframeLinewidth*hq()),De.setMode(I.LINES)):De.setMode(I.TRIANGLES);else if(V.isLine){let se=tq.linewidth;se===void 0&&(se=1),qq.setLineWidth(se*hq()),V.isLineSegments?De.setMode(I.LINES):V.isLineLoop?De.setMode(I.LINE_LOOP):De.setMode(I.LINE_STRIP)}else V.isPoints?De.setMode(I.POINTS):V.isSprite&&De.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ti("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(cq.get("WEBGL_multi_draw"))De.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const se=V._multiDrawStarts,Qe=V._multiDrawCounts,Ge=V._multiDrawCount,wt=qe?S.get(qe).bytesPerElement:1,jn=nq.get(tq).currentProgram.getUniforms();for(let Rt=0;Rt<Ge;Rt++)jn.setValue(I,"_gl_DrawID",Rt),De.render(se[Rt]/wt,Qe[Rt])}else if(V.isInstancedMesh)De.renderInstances(je,Je,V.count);else if(W.isInstancedBufferGeometry){const se=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Qe=Math.min(W.instanceCount,se);De.renderInstances(je,Je,Qe)}else De.render(je,Je)};function Kq(Y,L,W){Y.transparent===!0&&Y.side===me&&Y.forceSinglePass===!1?(Y.side=zt,Y.needsUpdate=!0,dq(Y,L,W),Y.side=wA,Y.needsUpdate=!0,dq(Y,L,W),Y.side=me):dq(Y,L,W)}this.compile=function(Y,L,W=null){W===null&&(W=Y),l=yq.get(W),l.init(L),z.push(l),W.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(l.pushLight(V),V.castShadow&&l.pushShadow(V))}),Y!==W&&Y.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(l.pushLight(V),V.castShadow&&l.pushShadow(V))}),l.setupLights();const tq=new Set;return Y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Cq=V.material;if(Cq)if(Array.isArray(Cq))for(let Fq=0;Fq<Cq.length;Fq++){const Xq=Cq[Fq];Kq(Xq,W,V),tq.add(Xq)}else Kq(Cq,W,V),tq.add(Cq)}),l=z.pop(),tq},this.compileAsync=function(Y,L,W=null){const tq=this.compile(Y,L,W);return new Promise(V=>{function Cq(){if(tq.forEach(function(Fq){nq.get(Fq).currentProgram.isReady()&&tq.delete(Fq)}),tq.size===0){V(Y);return}setTimeout(Cq,10)}cq.get("KHR_parallel_shader_compile")!==null?Cq():setTimeout(Cq,10)})};let Lq=null;function Pe(Y){Lq&&Lq(Y)}function Ze(){qt.stop()}function vt(){qt.start()}const qt=new Jh;qt.setAnimationLoop(Pe),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(Y){Lq=Y,oq.setAnimationLoop(Y),Y===null?qt.stop():qt.start()},oq.addEventListener("sessionstart",Ze),oq.addEventListener("sessionend",vt),this.render=function(Y,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),oq.enabled===!0&&oq.isPresenting===!0&&(oq.cameraAutoUpdate===!0&&oq.updateCamera(L),L=oq.getCamera()),Y.isScene===!0&&Y.onBeforeRender(j,Y,L,C),l=yq.get(Y,z.length),l.init(L),z.push(l),k.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Oq.setFromProjectionMatrix(k,oA,L.reversedDepth),iq=this.localClippingEnabled,Bq=wq.init(this.clippingPlanes,iq),x=fq.get(Y,p.length),x.init(),p.push(x),oq.enabled===!0&&oq.isPresenting===!0){const Cq=j.xr.getDepthSensingMesh();Cq!==null&&Be(Cq,L,-1/0,j.sortObjects)}Be(Y,L,0,j.sortObjects),x.finish(),j.sortObjects===!0&&x.sort(sq,Mq),T=oq.enabled===!1||oq.isPresenting===!1||oq.hasDepthSensing()===!1,T&&Tq.addToRenderList(x,Y),this.info.render.frame++,Bq===!0&&wq.beginShadows();const W=l.state.shadowsArray;Qq.render(W,Y,L),Bq===!0&&wq.endShadows(),this.info.autoReset===!0&&this.info.reset();const tq=x.opaque,V=x.transmissive;if(l.setupLights(),L.isArrayCamera){const Cq=L.cameras;if(V.length>0)for(let Fq=0,Xq=Cq.length;Fq<Xq;Fq++){const qe=Cq[Fq];Pq(tq,V,Y,qe)}T&&Tq.render(Y);for(let Fq=0,Xq=Cq.length;Fq<Xq;Fq++){const qe=Cq[Fq];Dq(x,Y,qe,qe.viewport)}}else V.length>0&&Pq(tq,V,Y,L),T&&Tq.render(Y),Dq(x,Y,L);C!==null&&B===0&&(gq.updateMultisampleRenderTarget(C),gq.updateRenderTargetMipmap(C)),Y.isScene===!0&&Y.onAfterRender(j,Y,L),Sq.resetDefaultState(),m=-1,d=null,z.pop(),z.length>0?(l=z[z.length-1],Bq===!0&&wq.setGlobalState(j.clippingPlanes,l.state.camera)):l=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Be(Y,L,W,tq){if(Y.visible===!1)return;if(Y.layers.test(L.layers)){if(Y.isGroup)W=Y.renderOrder;else if(Y.isLOD)Y.autoUpdate===!0&&Y.update(L);else if(Y.isLight)l.pushLight(Y),Y.castShadow&&l.pushShadow(Y);else if(Y.isSprite){if(!Y.frustumCulled||Oq.intersectsSprite(Y)){tq&&rq.setFromMatrixPosition(Y.matrixWorld).applyMatrix4(k);const Fq=Z.update(Y),Xq=Y.material;Xq.visible&&x.push(Y,Fq,Xq,W,rq.z,null)}}else if((Y.isMesh||Y.isLine||Y.isPoints)&&(!Y.frustumCulled||Oq.intersectsObject(Y))){const Fq=Z.update(Y),Xq=Y.material;if(tq&&(Y.boundingSphere!==void 0?(Y.boundingSphere===null&&Y.computeBoundingSphere(),rq.copy(Y.boundingSphere.center)):(Fq.boundingSphere===null&&Fq.computeBoundingSphere(),rq.copy(Fq.boundingSphere.center)),rq.applyMatrix4(Y.matrixWorld).applyMatrix4(k)),Array.isArray(Xq)){const qe=Fq.groups;for(let oe=0,ae=qe.length;oe<ae;oe++){const Ae=qe[oe],je=Xq[Ae.materialIndex];je&&je.visible&&x.push(Y,Fq,je,W,rq.z,Ae)}}else Xq.visible&&x.push(Y,Fq,Xq,W,rq.z,null)}}const Cq=Y.children;for(let Fq=0,Xq=Cq.length;Fq<Xq;Fq++)Be(Cq[Fq],L,W,tq)}function Dq(Y,L,W,tq){const V=Y.opaque,Cq=Y.transmissive,Fq=Y.transparent;l.setupLightsView(W),Bq===!0&&wq.setGlobalState(j.clippingPlanes,W),tq&&qq.viewport(G.copy(tq)),V.length>0&&w(V,L,W),Cq.length>0&&w(Cq,L,W),Fq.length>0&&w(Fq,L,W),qq.buffers.depth.setTest(!0),qq.buffers.depth.setMask(!0),qq.buffers.color.setMask(!0),qq.setPolygonOffset(!1)}function Pq(Y,L,W,tq){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[tq.id]===void 0&&(l.state.transmissionRenderTarget[tq.id]=new WA(1,1,{generateMipmaps:!0,type:cq.has("EXT_color_buffer_half_float")||cq.has("EXT_color_buffer_float")?ti:cA,minFilter:kA,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));const Cq=l.state.transmissionRenderTarget[tq.id],Fq=tq.viewport||G;Cq.setSize(Fq.z*j.transmissionResolutionScale,Fq.w*j.transmissionResolutionScale);const Xq=j.getRenderTarget(),qe=j.getActiveCubeFace(),oe=j.getActiveMipmapLevel();j.setRenderTarget(Cq),j.getClearColor(F),U=j.getClearAlpha(),U<1&&j.setClearColor(16777215,.5),j.clear(),T&&Tq.render(W);const ae=j.toneMapping;j.toneMapping=KA;const Ae=tq.viewport;if(tq.viewport!==void 0&&(tq.viewport=void 0),l.setupLightsView(tq),Bq===!0&&wq.setGlobalState(j.clippingPlanes,tq),w(Y,W,tq),gq.updateMultisampleRenderTarget(Cq),gq.updateRenderTargetMipmap(Cq),cq.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Ce=0,Je=L.length;Ce<Je;Ce++){const Ue=L[Ce],De=Ue.object,se=Ue.geometry,Qe=Ue.material,Ge=Ue.group;if(Qe.side===me&&De.layers.test(tq.layers)){const wt=Qe.side;Qe.side=zt,Qe.needsUpdate=!0,Aq(De,W,tq,se,Qe,Ge),Qe.side=wt,Qe.needsUpdate=!0,je=!0}}je===!0&&(gq.updateMultisampleRenderTarget(Cq),gq.updateRenderTargetMipmap(Cq))}j.setRenderTarget(Xq,qe,oe),j.setClearColor(F,U),Ae!==void 0&&(tq.viewport=Ae),j.toneMapping=ae}function w(Y,L,W){const tq=L.isScene===!0?L.overrideMaterial:null;for(let V=0,Cq=Y.length;V<Cq;V++){const Fq=Y[V],Xq=Fq.object,qe=Fq.geometry,oe=Fq.group;let ae=Fq.material;ae.allowOverride===!0&&tq!==null&&(ae=tq),Xq.layers.test(W.layers)&&Aq(Xq,L,W,qe,ae,oe)}}function Aq(Y,L,W,tq,V,Cq){Y.onBeforeRender(j,L,W,tq,V,Cq),Y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,Y.matrixWorld),Y.normalMatrix.getNormalMatrix(Y.modelViewMatrix),V.onBeforeRender(j,L,W,tq,Y,Cq),V.transparent===!0&&V.side===me&&V.forceSinglePass===!1?(V.side=zt,V.needsUpdate=!0,j.renderBufferDirect(W,L,tq,V,Y,Cq),V.side=wA,V.needsUpdate=!0,j.renderBufferDirect(W,L,tq,V,Y,Cq),V.side=me):j.renderBufferDirect(W,L,tq,V,Y,Cq),Y.onAfterRender(j,L,W,tq,V,Cq)}function dq(Y,L,W){L.isScene!==!0&&(L=K);const tq=nq.get(Y),V=l.state.lights,Cq=l.state.shadowsArray,Fq=V.state.version,Xq=lq.getParameters(Y,V.state,Cq,L,W),qe=lq.getProgramCacheKey(Xq);let oe=tq.programs;tq.environment=Y.isMeshStandardMaterial?L.environment:null,tq.fog=L.fog,tq.envMap=(Y.isMeshStandardMaterial?Nq:Uq).get(Y.envMap||tq.environment),tq.envMapRotation=tq.environment!==null&&Y.envMap===null?L.environmentRotation:Y.envMapRotation,oe===void 0&&(Y.addEventListener("dispose",$),oe=new Map,tq.programs=oe);let ae=oe.get(qe);if(ae!==void 0){if(tq.currentProgram===ae&&tq.lightsStateVersion===Fq)return Iq(Y,Xq),ae}else Xq.uniforms=lq.getUniforms(Y),Y.onBeforeCompile(Xq,j),ae=lq.acquireProgram(Xq,qe),oe.set(qe,ae),tq.uniforms=Xq.uniforms;const Ae=tq.uniforms;return(!Y.isShaderMaterial&&!Y.isRawShaderMaterial||Y.clipping===!0)&&(Ae.clippingPlanes=wq.uniform),Iq(Y,Xq),tq.needsLights=bq(Y),tq.lightsStateVersion=Fq,tq.needsLights&&(Ae.ambientLightColor.value=V.state.ambient,Ae.lightProbe.value=V.state.probe,Ae.directionalLights.value=V.state.directional,Ae.directionalLightShadows.value=V.state.directionalShadow,Ae.spotLights.value=V.state.spot,Ae.spotLightShadows.value=V.state.spotShadow,Ae.rectAreaLights.value=V.state.rectArea,Ae.ltc_1.value=V.state.rectAreaLTC1,Ae.ltc_2.value=V.state.rectAreaLTC2,Ae.pointLights.value=V.state.point,Ae.pointLightShadows.value=V.state.pointShadow,Ae.hemisphereLights.value=V.state.hemi,Ae.directionalShadowMap.value=V.state.directionalShadowMap,Ae.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ae.spotShadowMap.value=V.state.spotShadowMap,Ae.spotLightMatrix.value=V.state.spotLightMatrix,Ae.spotLightMap.value=V.state.spotLightMap,Ae.pointShadowMap.value=V.state.pointShadowMap,Ae.pointShadowMatrix.value=V.state.pointShadowMatrix),tq.currentProgram=ae,tq.uniformsList=null,ae}function uq(Y){if(Y.uniformsList===null){const L=Y.currentProgram.getUniforms();Y.uniformsList=Ps.seqWithValue(L.seq,Y.uniforms)}return Y.uniformsList}function Iq(Y,L){const W=nq.get(Y);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function vq(Y,L,W,tq,V){L.isScene!==!0&&(L=K),gq.resetTextureUnits();const Cq=L.fog,Fq=tq.isMeshStandardMaterial?L.environment:null,Xq=C===null?j.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Vn,qe=(tq.isMeshStandardMaterial?Nq:Uq).get(tq.envMap||Fq),oe=tq.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ae=!!W.attributes.tangent&&(!!tq.normalMap||tq.anisotropy>0),Ae=!!W.morphAttributes.position,je=!!W.morphAttributes.normal,Ce=!!W.morphAttributes.color;let Je=KA;tq.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Je=j.toneMapping);const Ue=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,De=Ue!==void 0?Ue.length:0,se=nq.get(tq),Qe=l.state.lights;if(Bq===!0&&(iq===!0||Y!==d)){const dt=Y===d&&tq.id===m;wq.setState(tq,Y,dt)}let Ge=!1;tq.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Qe.state.version||se.outputColorSpace!==Xq||V.isBatchedMesh&&se.batching===!1||!V.isBatchedMesh&&se.batching===!0||V.isBatchedMesh&&se.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&se.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&se.instancing===!1||!V.isInstancedMesh&&se.instancing===!0||V.isSkinnedMesh&&se.skinning===!1||!V.isSkinnedMesh&&se.skinning===!0||V.isInstancedMesh&&se.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&se.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&se.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&se.instancingMorph===!1&&V.morphTexture!==null||se.envMap!==qe||tq.fog===!0&&se.fog!==Cq||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==wq.numPlanes||se.numIntersection!==wq.numIntersection)||se.vertexAlphas!==oe||se.vertexTangents!==ae||se.morphTargets!==Ae||se.morphNormals!==je||se.morphColors!==Ce||se.toneMapping!==Je||se.morphTargetsCount!==De)&&(Ge=!0):(Ge=!0,se.__version=tq.version);let wt=se.currentProgram;Ge===!0&&(wt=dq(tq,L,V));let jn=!1,Rt=!1,hi=!1;const ke=wt.getUniforms(),Ht=se.uniforms;if(qq.useProgram(wt.program)&&(jn=!0,Rt=!0,hi=!0),tq.id!==m&&(m=tq.id,Rt=!0),jn||d!==Y){qq.buffers.depth.getReversed()&&Y.reversedDepth!==!0&&(Y._reversedDepth=!0,Y.updateProjectionMatrix()),ke.setValue(I,"projectionMatrix",Y.projectionMatrix),ke.setValue(I,"viewMatrix",Y.matrixWorldInverse);const Gt=ke.map.cameraPosition;Gt!==void 0&&Gt.setValue(I,_.setFromMatrixPosition(Y.matrixWorld)),J.logarithmicDepthBuffer&&ke.setValue(I,"logDepthBufFC",2/(Math.log(Y.far+1)/Math.LN2)),(tq.isMeshPhongMaterial||tq.isMeshToonMaterial||tq.isMeshLambertMaterial||tq.isMeshBasicMaterial||tq.isMeshStandardMaterial||tq.isShaderMaterial)&&ke.setValue(I,"isOrthographic",Y.isOrthographicCamera===!0),d!==Y&&(d=Y,Rt=!0,hi=!0)}if(V.isSkinnedMesh){ke.setOptional(I,V,"bindMatrix"),ke.setOptional(I,V,"bindMatrixInverse");const dt=V.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),ke.setValue(I,"boneTexture",dt.boneTexture,gq))}V.isBatchedMesh&&(ke.setOptional(I,V,"batchingTexture"),ke.setValue(I,"batchingTexture",V._matricesTexture,gq),ke.setOptional(I,V,"batchingIdTexture"),ke.setValue(I,"batchingIdTexture",V._indirectTexture,gq),ke.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&ke.setValue(I,"batchingColorTexture",V._colorsTexture,gq));const Ut=W.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&mq.update(V,W,wt),(Rt||se.receiveShadow!==V.receiveShadow)&&(se.receiveShadow=V.receiveShadow,ke.setValue(I,"receiveShadow",V.receiveShadow)),tq.isMeshGouraudMaterial&&tq.envMap!==null&&(Ht.envMap.value=qe,Ht.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),tq.isMeshStandardMaterial&&tq.envMap===null&&L.environment!==null&&(Ht.envMapIntensity.value=L.environmentIntensity),Rt&&(ke.setValue(I,"toneMappingExposure",j.toneMappingExposure),se.needsLights&&Eq(Ht,hi),Cq&&tq.fog===!0&&zq.refreshFogUniforms(Ht,Cq),zq.refreshMaterialUniforms(Ht,tq,Q,y,l.state.transmissionRenderTarget[Y.id]),Ps.upload(I,uq(se),Ht,gq)),tq.isShaderMaterial&&tq.uniformsNeedUpdate===!0&&(Ps.upload(I,uq(se),Ht,gq),tq.uniformsNeedUpdate=!1),tq.isSpriteMaterial&&ke.setValue(I,"center",V.center),ke.setValue(I,"modelViewMatrix",V.modelViewMatrix),ke.setValue(I,"normalMatrix",V.normalMatrix),ke.setValue(I,"modelMatrix",V.matrixWorld),tq.isShaderMaterial||tq.isRawShaderMaterial){const dt=tq.uniformsGroups;for(let Gt=0,rr=dt.length;Gt<rr;Gt++){const VA=dt[Gt];Vq.update(VA,wt),Vq.bind(VA,wt)}}return wt}function Eq(Y,L){Y.ambientLightColor.needsUpdate=L,Y.lightProbe.needsUpdate=L,Y.directionalLights.needsUpdate=L,Y.directionalLightShadows.needsUpdate=L,Y.pointLights.needsUpdate=L,Y.pointLightShadows.needsUpdate=L,Y.spotLights.needsUpdate=L,Y.spotLightShadows.needsUpdate=L,Y.rectAreaLights.needsUpdate=L,Y.hemisphereLights.needsUpdate=L}function bq(Y){return Y.isMeshLambertMaterial||Y.isMeshToonMaterial||Y.isMeshPhongMaterial||Y.isMeshStandardMaterial||Y.isShadowMaterial||Y.isShaderMaterial&&Y.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(Y,L,W){const tq=nq.get(Y);tq.__autoAllocateDepthBuffer=Y.resolveDepthBuffer===!1,tq.__autoAllocateDepthBuffer===!1&&(tq.__useRenderToTexture=!1),nq.get(Y.texture).__webglTexture=L,nq.get(Y.depthTexture).__webglTexture=tq.__autoAllocateDepthBuffer?void 0:W,tq.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Y,L){const W=nq.get(Y);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0};const Wq=I.createFramebuffer();this.setRenderTarget=function(Y,L=0,W=0){C=Y,v=L,B=W;let tq=!0,V=null,Cq=!1,Fq=!1;if(Y){const qe=nq.get(Y);if(qe.__useDefaultFramebuffer!==void 0)qq.bindFramebuffer(I.FRAMEBUFFER,null),tq=!1;else if(qe.__webglFramebuffer===void 0)gq.setupRenderTarget(Y);else if(qe.__hasExternalTextures)gq.rebindTextures(Y,nq.get(Y.texture).__webglTexture,nq.get(Y.depthTexture).__webglTexture);else if(Y.depthBuffer){const Ae=Y.depthTexture;if(qe.__boundDepthTexture!==Ae){if(Ae!==null&&nq.has(Ae)&&(Y.width!==Ae.image.width||Y.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gq.setupDepthRenderbuffer(Y)}}const oe=Y.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Fq=!0);const ae=nq.get(Y).__webglFramebuffer;Y.isWebGLCubeRenderTarget?(Array.isArray(ae[L])?V=ae[L][W]:V=ae[L],Cq=!0):Y.samples>0&&gq.useMultisampledRTT(Y)===!1?V=nq.get(Y).__webglMultisampledFramebuffer:Array.isArray(ae)?V=ae[W]:V=ae,G.copy(Y.viewport),O.copy(Y.scissor),D=Y.scissorTest}else G.copy(aq).multiplyScalar(Q).floor(),O.copy(pq).multiplyScalar(Q).floor(),D=kq;if(W!==0&&(V=Wq),qq.bindFramebuffer(I.FRAMEBUFFER,V)&&tq&&qq.drawBuffers(Y,V),qq.viewport(G),qq.scissor(O),qq.setScissorTest(D),Cq){const qe=nq.get(Y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+L,qe.__webglTexture,W)}else if(Fq){const qe=L;for(let oe=0;oe<Y.textures.length;oe++){const ae=nq.get(Y.textures[oe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+oe,ae.__webglTexture,W,qe)}}else if(Y!==null&&W!==0){const qe=nq.get(Y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qe.__webglTexture,W)}m=-1},this.readRenderTargetPixels=function(Y,L,W,tq,V,Cq,Fq,Xq=0){if(!(Y&&Y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=nq.get(Y).__webglFramebuffer;if(Y.isWebGLCubeRenderTarget&&Fq!==void 0&&(qe=qe[Fq]),qe){qq.bindFramebuffer(I.FRAMEBUFFER,qe);try{const oe=Y.textures[Xq],ae=oe.format,Ae=oe.type;if(!J.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=Y.width-tq&&W>=0&&W<=Y.height-V&&(Y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Xq),I.readPixels(L,W,tq,V,Hq.convert(ae),Hq.convert(Ae),Cq))}finally{const oe=C!==null?nq.get(C).__webglFramebuffer:null;qq.bindFramebuffer(I.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(Y,L,W,tq,V,Cq,Fq,Xq=0){if(!(Y&&Y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=nq.get(Y).__webglFramebuffer;if(Y.isWebGLCubeRenderTarget&&Fq!==void 0&&(qe=qe[Fq]),qe)if(L>=0&&L<=Y.width-tq&&W>=0&&W<=Y.height-V){qq.bindFramebuffer(I.FRAMEBUFFER,qe);const oe=Y.textures[Xq],ae=oe.format,Ae=oe.type;if(!J.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const je=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,je),I.bufferData(I.PIXEL_PACK_BUFFER,Cq.byteLength,I.STREAM_READ),Y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Xq),I.readPixels(L,W,tq,V,Hq.convert(ae),Hq.convert(Ae),0);const Ce=C!==null?nq.get(C).__webglFramebuffer:null;qq.bindFramebuffer(I.FRAMEBUFFER,Ce);const Je=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await OM(I,Je,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,je),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Cq),I.deleteBuffer(je),I.deleteSync(Je),Cq}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Y,L=null,W=0){const tq=Math.pow(2,-W),V=Math.floor(Y.image.width*tq),Cq=Math.floor(Y.image.height*tq),Fq=L!==null?L.x:0,Xq=L!==null?L.y:0;gq.setTexture2D(Y,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,Fq,Xq,V,Cq),qq.unbindTexture()};const le=I.createFramebuffer(),re=I.createFramebuffer();this.copyTextureToTexture=function(Y,L,W=null,tq=null,V=0,Cq=null){Cq===null&&(V!==0?(Ti("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Cq=V,V=0):Cq=0);let Fq,Xq,qe,oe,ae,Ae,je,Ce,Je;const Ue=Y.isCompressedTexture?Y.mipmaps[Cq]:Y.image;if(W!==null)Fq=W.max.x-W.min.x,Xq=W.max.y-W.min.y,qe=W.isBox3?W.max.z-W.min.z:1,oe=W.min.x,ae=W.min.y,Ae=W.isBox3?W.min.z:0;else{const Ut=Math.pow(2,-V);Fq=Math.floor(Ue.width*Ut),Xq=Math.floor(Ue.height*Ut),Y.isDataArrayTexture?qe=Ue.depth:Y.isData3DTexture?qe=Math.floor(Ue.depth*Ut):qe=1,oe=0,ae=0,Ae=0}tq!==null?(je=tq.x,Ce=tq.y,Je=tq.z):(je=0,Ce=0,Je=0);const De=Hq.convert(L.format),se=Hq.convert(L.type);let Qe;L.isData3DTexture?(gq.setTexture3D(L,0),Qe=I.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(gq.setTexture2DArray(L,0),Qe=I.TEXTURE_2D_ARRAY):(gq.setTexture2D(L,0),Qe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,L.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,L.unpackAlignment);const Ge=I.getParameter(I.UNPACK_ROW_LENGTH),wt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),jn=I.getParameter(I.UNPACK_SKIP_PIXELS),Rt=I.getParameter(I.UNPACK_SKIP_ROWS),hi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ue.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ue.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,oe),I.pixelStorei(I.UNPACK_SKIP_ROWS,ae),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ae);const ke=Y.isDataArrayTexture||Y.isData3DTexture,Ht=L.isDataArrayTexture||L.isData3DTexture;if(Y.isDepthTexture){const Ut=nq.get(Y),dt=nq.get(L),Gt=nq.get(Ut.__renderTarget),rr=nq.get(dt.__renderTarget);qq.bindFramebuffer(I.READ_FRAMEBUFFER,Gt.__webglFramebuffer),qq.bindFramebuffer(I.DRAW_FRAMEBUFFER,rr.__webglFramebuffer);for(let VA=0;VA<qe;VA++)ke&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nq.get(Y).__webglTexture,V,Ae+VA),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nq.get(L).__webglTexture,Cq,Je+VA)),I.blitFramebuffer(oe,ae,Fq,Xq,je,Ce,Fq,Xq,I.DEPTH_BUFFER_BIT,I.NEAREST);qq.bindFramebuffer(I.READ_FRAMEBUFFER,null),qq.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||Y.isRenderTargetTexture||nq.has(Y)){const Ut=nq.get(Y),dt=nq.get(L);qq.bindFramebuffer(I.READ_FRAMEBUFFER,le),qq.bindFramebuffer(I.DRAW_FRAMEBUFFER,re);for(let Gt=0;Gt<qe;Gt++)ke?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.__webglTexture,V,Ae+Gt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ut.__webglTexture,V),Ht?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.__webglTexture,Cq,Je+Gt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,dt.__webglTexture,Cq),V!==0?I.blitFramebuffer(oe,ae,Fq,Xq,je,Ce,Fq,Xq,I.COLOR_BUFFER_BIT,I.NEAREST):Ht?I.copyTexSubImage3D(Qe,Cq,je,Ce,Je+Gt,oe,ae,Fq,Xq):I.copyTexSubImage2D(Qe,Cq,je,Ce,oe,ae,Fq,Xq);qq.bindFramebuffer(I.READ_FRAMEBUFFER,null),qq.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ht?Y.isDataTexture||Y.isData3DTexture?I.texSubImage3D(Qe,Cq,je,Ce,Je,Fq,Xq,qe,De,se,Ue.data):L.isCompressedArrayTexture?I.compressedTexSubImage3D(Qe,Cq,je,Ce,Je,Fq,Xq,qe,De,Ue.data):I.texSubImage3D(Qe,Cq,je,Ce,Je,Fq,Xq,qe,De,se,Ue):Y.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Cq,je,Ce,Fq,Xq,De,se,Ue.data):Y.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Cq,je,Ce,Ue.width,Ue.height,De,Ue.data):I.texSubImage2D(I.TEXTURE_2D,Cq,je,Ce,Fq,Xq,De,se,Ue);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ge),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,wt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,jn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Rt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,hi),Cq===0&&L.generateMipmaps&&I.generateMipmap(Qe),qq.unbindTexture()},this.initRenderTarget=function(Y){nq.get(Y).__webglFramebuffer===void 0&&gq.setupRenderTarget(Y)},this.initTexture=function(Y){Y.isCubeTexture?gq.setTextureCube(Y,0):Y.isData3DTexture?gq.setTexture3D(Y,0):Y.isDataArrayTexture||Y.isCompressedArrayTexture?gq.setTexture2DArray(Y,0):gq.setTexture2D(Y,0),qq.unbindTexture()},this.resetState=function(){v=0,B=0,C=null,qq.reset(),Sq.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oA}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(q){this._outputColorSpace=q;const e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(q),e.unpackColorSpace=Ie._getUnpackColorSpace()}}const Te={minX:-38,maxX:11,minZ:-1.7,maxZ:4.85},Ne={minX:2.25,maxX:38,minZ:10.8,maxZ:16.2},lt={minZ:4.85,maxZ:10.85,y:-.31},rt={x:6.2,z0:4.75,z1:10.95,width:2.9,rise:.72},He={x:-4.4,z:-4.8,scale:.9},Jo={x:-36.2,z:3.45},ME={minX:-44,maxX:44,minZ:-10,maxZ:19},lE=[{name:"西街修伞",note:"檐下补好一把伞，再慢慢上路。",x:-33,z:1.1,bank:"near"},{name:"一碗热汤",note:"灶火还温着，雨声从布棚上滚下来。",x:-25,z:1.1,bank:"near"},{name:"早市货栈",note:"来货放到檐里，空筐又带回街上。",x:-17,z:1.1,bank:"near"},{name:"听雨茶舍",note:"檐外是雨，桌边是闲话。",x:-4.4,z:1.1,bank:"near"},{name:"桥头小集",note:"孩子围在糖葫芦旁，送货人让过伞客。",x:5.3,z:2.2,bank:"near"},{name:"河岸竹作",note:"编完一只竹篮，先放到干燥的架子上。",x:16,z:14,bank:"far"},{name:"布坊收雨",note:"一场雨来了，刚收下的布还带着潮气。",x:24,z:14,bank:"far"},{name:"河埠歇脚",note:"码头还有人在忙，你可以在这儿停一会儿。",x:33,z:14,bank:"far"}],Fe={offset:[6,12.8,24],height:10.2,targetHeight:.85,leadX:3.4,leadZ:-.8,minX:-34.3,maxX:35,minZ:-.4,maxZ:15.2},uE=1536,xE=1024,dE={hat:{front:{crop:[104,7,203,494],aspect:.4109311740890688,handRight:[.33251231527093594,.41700404858299595],handLeft:[-.29310344827586204,.41700404858299595]},back:{crop:[104,518,209,496],aspect:.4213709677419355,handRight:[.2942583732057416,.40524193548387094],handLeft:[-.30861244019138756,.4032258064516129]}},man:{front:{crop:[482,7,188,494],aspect:.3805668016194332,handRight:[.32978723404255317,.41700404858299595],handLeft:[-.35106382978723405,.41700404858299595]},back:{crop:[481,519,195,495],aspect:.3939393939393939,handRight:[.32564102564102565,.397979797979798],handLeft:[-.36666666666666664,.397979797979798]}},woman:{front:{crop:[877,33,173,468],aspect:.3696581196581197,handRight:[.28034682080924855,.4337606837606838],handLeft:[-.2861271676300578,.4337606837606838]},back:{crop:[871,546,181,468],aspect:.38675213675213677,handRight:[.31767955801104975,.4188034188034188],handLeft:[-.3397790055248619,.4188034188034188]}},child:{front:{crop:[1269,98,147,403],aspect:.36476426799007444,handRight:[.35034013605442177,.42431761786600497],handLeft:[-.35034013605442177,.42431761786600497]},back:{crop:[1269,612,147,402],aspect:.3656716417910448,handRight:[.3299319727891156,.42039800995024873],handLeft:[-.3435374149659864,.42039800995024873]}}},Ia={width:uE,height:xE,roles:dE},EE=1536,mE=1024,jE={cook:{front:{crop:[42,24,266,475],aspect:.56,handRight:[.37969924812030076,.4842105263157894],handLeft:[-.04135338345864664,.5010526315789474]},back:{crop:[37,528,266,475],aspect:.56,handRight:[.33834586466165417,.5515789473684211],handLeft:[-.2142857142857143,.5726315789473684]}},fruitSeller:{front:{crop:[331,13,333,486],aspect:.6851851851851852,handRight:[.39489489489489493,.6440329218106996],handLeft:[-.10060060060060061,.522633744855967]},back:{crop:[330,518,333,486],aspect:.6851851851851852,handRight:[.37387387387387383,.6419753086419753],handLeft:[-.17267267267267267,.5761316872427984]}},porter:{front:{crop:[690,28,194,472],aspect:.4110169491525424,handRight:[.35051546391752575,.6652542372881356],handLeft:[.07216494845360821,.6673728813559322]},back:{crop:[692,531,194,472],aspect:.4110169491525424,handRight:[.3402061855670103,.5741525423728814],handLeft:[-.29381443298969073,.597457627118644]}},elder:{front:{crop:[998,15,190,484],aspect:.3925619834710744,handRight:[.12631578947368416,.49586776859504134],handLeft:[-.06842105263157894,.4979338842975206]},back:{crop:[1e3,519,190,484],aspect:.3925619834710744,handRight:[.3052631578947368,.506198347107438],handLeft:[-.31052631578947365,.5165289256198347]}},childAlt:{front:{crop:[1260,86,263,413],aspect:.6368038740920097,handRight:[.19581749049429653,.7869249394673123],handLeft:[-.42395437262357416,.4576271186440678]},back:{crop:[1234,590,263,413],aspect:.6368038740920097,handRight:[.43916349809885935,.47699757869249393],handLeft:[-.18441064638783272,.7820823244552058]}}},Vh={width:EE,height:mE,roles:jE},gE="./assets/paper-figures-dc7a7614b1d0.webp",zE="./assets/paper-trades-787b2d06f0a1.webp",pE={...Ia.roles,...Vh.roles},Ki={people:{metadata:Ia,dataUrl:gE},occupations:{metadata:Vh,dataUrl:zE}},Tc=new Map;let GE;const Bs=new Map;function IE(t){return t in Ia.roles?"people":"occupations"}function _h(t){let q=Tc.get(t);if(!q){const e=document.createElement("canvas");e.width=Ki[t].metadata.width,e.height=Ki[t].metadata.height,q=new er(e),Tc.set(t,q)}return q}function Kc(t,q){const e=t+":"+q;if(Bs.has(e))return Bs.get(e);const A=IE(t),n=Ki[A],i=pE[t][q],[s,r,o,a]=i.crop,c=new ct;return c.source=_h(A),c.colorSpace=We,c.name="paper-person:"+e,c.wrapS=c.wrapT=QA,c.magFilter=Vt,c.minFilter=kA,c.generateMipmaps=!0,c.anisotropy=4,c.repeat.set(o/n.metadata.width,a/n.metadata.height),c.offset.set(s/n.metadata.width,1-(r+a)/n.metadata.height),c.userData={paperAspect:i.aspect,paperBottomFraction:0,handRight:i.handRight,handLeft:i.handLeft,role:t,side:q,atlas:A,embeddedPaperAtlas:!0},c.needsUpdate=!0,Bs.set(e,c),c}function Jc(t){return new Promise((q,e)=>{const A=new Image;A.onload=()=>{try{const n=Ki[t],i=A.naturalWidth||A.width,s=A.naturalHeight||A.height;if(i!==n.metadata.width||s!==n.metadata.height)throw new Error("纸人图集尺寸不正确，请重新打开完整的游戏文件。");const r=_h(t),a=r.data.getContext("2d");if(!a)throw new Error("无法建立纸人绘图画布");a.clearRect(0,0,i,s),a.drawImage(A,0,0);const c=a.getImageData(0,0,i,s).data;for(const h of Object.values(n.metadata.roles))for(const M of Object.values(h)){const[f,u,E,x]=M.crop;if(f<0||u<0||E<=0||x<=0||f+E>i||u+x>s)throw new Error("纸人图集裁剪范围不正确，请重新打开完整的游戏文件。");let l=0;for(let p=u;p<u+x;p++)for(let z=f;z<f+E;z++)c[(p*i+z)*4+3]>=108&&l++;if(l<Math.max(16,E*x*.02))throw new Error("纸人人物图像为空，请重新打开完整的游戏文件。")}r.needsUpdate=!0;for(const h of Bs.values())h.source===r&&(h.needsUpdate=!0);q()}catch(n){e(n)}},A.onerror=()=>e(new Error("纸人图集未能读取，请重新打开完整的离线文件。")),A.src=Ki[t].dataUrl})}function YE(){return GE??=Promise.all([Jc("people"),Jc("occupations")]).then(()=>{})}const vE={front:{cloth:[[-.238916,.692308],[.238916,.692308],[-.293103,.560729],[.32266,.55668],[.017241,.244939]],clothBounds:[.151897,.87766,.09,.727308],hat:{crown:[-.002463,.97166],left:[-.352217,.854251],right:[.352217,.854251]}},back:{cloth:[[-.241627,.691532],[.246411,.691532],[-.294258,.554435],[.327751,.554435],[.011962,.247984]],clothBounds:[.150742,.882751,.09,.726532],hat:{crown:[.002392,.97379],left:[-.342105,.866935],right:[.351675,.866935]}}},wE={front:{cloth:[[-.239362,.690283],[.260638,.692308],[-.340426,.554656],[.37234,.554656],[.005319,.321862]],clothBounds:[.104574,.92734,.09,.727308]},back:{cloth:[[-.233333,.69899],[.223077,.69899],[-.320513,.565657],[.335897,.565657],[.007692,.317172]],clothBounds:[.124487,.890897,.09,.73399]}},RE={front:{cloth:[[-.239884,.711538],[.199422,.709402],[-.367052,.564103],[.343931,.564103],[.00289,.282051]],clothBounds:[.077948,.898931,.09,.746538]},back:{cloth:[[-.245856,.709402],[.234807,.709402],[-.345304,.57265],[.350829,.57265],[-.002762,.264957]],clothBounds:[.099696,.905829,.09,.744402]}},CE={front:{cloth:[[-.207483,.657568],[.221088,.657568],[-.336735,.53598],[.370748,.533499],[.010204,.397022]],clothBounds:[.108265,.925748,.09,.692568]},back:{cloth:[[-.207483,.659204],[.227891,.659204],[-.336735,.544776],[.370748,.544776],[.003401,.400498]],clothBounds:[.108265,.925748,.09,.694204]}},SE={front:{cloth:[[-.184211,.732632],[.233083,.717895],[-.218045,.618947],[.330827,.595789],[.022556,.313684]],clothBounds:[.226955,.885827,.09,.767632]},back:{cloth:[[-.203008,.741053],[.270677,.747368],[-.203008,.637895],[.308271,.625263],[.022556,.296842]],clothBounds:[.241992,.863271,.09,.782368]}},OE={front:{cloth:[[-.172673,.697531],[.046547,.716049],[-.277778,.59465],[.127628,.646091],[-.115616,.263374]],clothBounds:[.143198,.682628,.09,.757222]},back:{cloth:[[-.166667,.716049],[.043544,.744856],[-.313814,.621399],[.127628,.633745],[-.115616,.298354]],clothBounds:[.131186,.682628,.09,.779856]}},PE={front:{cloth:[[-.164948,.722458],[.268041,.735169],[-.298969,.650424],[.360825,.627119],[.051546,.432203]],clothBounds:[.146031,.915825,.09,.770169]},back:{cloth:[[-.319588,.692797],[.28866,.711864],[-.407216,.635593],[.407216,.622881],[.005155,.417373]],clothBounds:[.037784,.962216,.09,.746864]}},BE={front:{cloth:[[-.163158,.719008],[.257895,.719008],[-.252632,.613636],[.357895,.597107],[.021053,.258264]],clothBounds:[.192368,.912895,.09,.754008]},back:{cloth:[[-.257895,.710744],[.321053,.706612],[-.305263,.590909],[.352632,.582645],[.026316,.245868]],clothBounds:[.139737,.907632,.09,.745744]}},DE={front:{cloth:[[-.06654,.639225],[.104563,.646489],[-.203422,.515738],[.009506,.53753],[-.036122,.428571]],clothBounds:[.241578,.659563,.09,.681489]},back:{cloth:[[-.123574,.644068],[.062738,.646489],[-.104563,.506053],[.169202,.474576],[-.013308,.409201]],clothBounds:[.321426,.724202,.09,.681489]}},bn={hat:vE,man:wE,woman:RE,child:CE,cook:SE,fruitSeller:OE,porter:PE,elder:BE,childAlt:DE};function bE(t,q){const e={value:0},A={value:0},n={value:q*1.73},i=t.map(()=>({value:new Ye(.12,.88,.09,.76)}));return t.forEach((s,r)=>{s.onBeforeCompile=o=>{o.uniforms.uPaperWet=e,o.uniforms.uPaperHem=A,o.uniforms.uPaperRainSeed=n,o.uniforms.uPaperClothBounds=i[r],o.vertexShader=`varying vec2 vPaperPrintUv;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vPaperPrintUv=uv;`),o.fragmentShader=`uniform float uPaperWet; uniform float uPaperHem; uniform float uPaperRainSeed;
uniform vec4 uPaperClothBounds; varying vec2 vPaperPrintUv;
`+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
vec2 clothUv=vPaperPrintUv;
float clothMask=smoothstep(uPaperClothBounds.x-.035,uPaperClothBounds.x+.065,clothUv.x)
 *(1.0-smoothstep(uPaperClothBounds.y-.065,uPaperClothBounds.y+.035,clothUv.x))
 *smoothstep(uPaperClothBounds.z,uPaperClothBounds.z+.035,clothUv.y)
 *(1.0-smoothstep(uPaperClothBounds.w-.035,uPaperClothBounds.w+.018,clothUv.y));
// Erode the print alpha by six atlas pixels, protecting the cream cut-paper rim
// without confusing a pale cloth apron with the same coloured paper edge.
vec2 printInset=vec2(6.0/1536.0,6.0/1024.0);
float innerPrint=min(min(texture2D(map,vMapUv+vec2(printInset.x,0.0)).a,
 texture2D(map,vMapUv-vec2(printInset.x,0.0)).a),
 min(texture2D(map,vMapUv+vec2(0.0,printInset.y)).a,
 texture2D(map,vMapUv-vec2(0.0,printInset.y)).a));
float printInterior=smoothstep(.44,.86,innerPrint);
float dampMottle=.82+.10*sin(clothUv.x*24.0+sin(clothUv.y*19.0+uPaperRainSeed)*1.7)
 +.08*sin(clothUv.y*31.0+clothUv.x*11.0+uPaperRainSeed);
float shoulder=smoothstep(.36,.68,clothUv.y);
float soakedHem=1.0-smoothstep(.17,.32,clothUv.y);
float damp=clamp((uPaperWet*(.55+shoulder*.45)+uPaperHem*soakedHem*.65)*dampMottle,0.0,1.0);
diffuseColor.rgb*=mix(vec3(1.0),vec3(.73,.78,.79),damp*clothMask*printInterior);
`)},s.customProgramCacheKey=()=>"paper-damp-cloth-v1",s.userData.paperWetness={shoulder:0,hem:0}}),{setBounds(s,r){i[s].value.set(r[0],r[1],r[2],r[3])},update(s,r,o=0){const a=ve.clamp(Number.isFinite(r)?r:0,0,.1),c=ve.clamp(Number.isFinite(s)?s:0,0,1),h=ve.clamp(c*.48+(Number.isFinite(o)?o:0)*.7,0,1);e.value=ve.lerp(e.value,c,1-Math.exp(-a*(c>e.value?.14:.018))),A.value=ve.lerp(A.value,h,1-Math.exp(-a*(h>A.value?.2:.012)));for(const M of t)M.userData.paperWetness={shoulder:e.value,hem:A.value};return{shoulder:e.value,hem:A.value}}}}const HE={rootV:.26,rigidV:.075,cycleDistance:.5,lift:.095,views:{front:[[.305419,.001012],[.726601,.001012]],back:[[.334928,.003024],[.65311,.003024]]},shoeV:.065,division:{front:[.488571,.540985],back:[.472919,.531866]}},UE={rootV:.37,rigidV:.08,cycleDistance:.62,lift:.115,views:{front:[[.260638,.001012],[.757979,.001012]],back:[[.317949,.00303],[.671795,.00303]]},shoeV:.075,division:{front:[.480851,.540426],back:[.465846,.529026]}},NE={rootV:.3,rigidV:.065,cycleDistance:.48,lift:.088,views:{front:[[.33815,.001068],[.67341,.003205]],back:[[.383978,.003205],[.618785,.003205]]},shoeV:.043,division:{front:[.495145,.504855],back:[.506409,.515691]}},FE={rootV:.43,rigidV:.105,cycleDistance:.48,lift:.13,views:{front:[[.255102,.001241],[.765306,.003722]],back:[[.333333,.003731],[.683673,.003731]]},shoeV:.08,division:{front:[.48585,.527755],back:[.487347,.533061]}},yE={rootV:.39,rigidV:.105,cycleDistance:.56,lift:.1,views:{front:[[.276316,.003158],[.734962,.009474]],back:[[.323308,.003158],[.676692,.001053]]},shoeV:.08,division:{front:[.41609,.508722],back:[.445714,.546767]}},QE={rootV:.31,rigidV:.065,cycleDistance:.48,lift:.09,views:{front:[[.376877,.003086],[.626126,.009259]],back:[[.427928,.001029],[.578078,.005144]]},shoeV:.06,division:{front:[.478078,.494895],back:[.491411,.511592]}},kE={rootV:.43,rigidV:.11,cycleDistance:.58,lift:.105,views:{front:[[.291237,.003178],[.739691,.018008]],back:[[.278351,.003178],[.623946,.005297]]},shoeV:.08,division:{front:[.427113,.464639],back:[.415567,.476186]}},TE={rootV:.29,rigidV:.06,cycleDistance:.46,lift:.075,views:{front:[[.292105,.003099],[.742105,.007231]],back:[[.336842,.003099],[.660526,.003099]]},shoeV:.03,division:{front:[.468842,.510105],back:[.481684,.528842]}},KE={rootV:.43,rigidV:.115,cycleDistance:.48,lift:.13,views:{front:[[.336502,.003632],[.678707,.013317]],back:[[.404943,.003632],[.661597,.001211]]},shoeV:.065,division:{front:[.444639,.502129],back:[.50251,.562129]}},JE={hat:HE,man:UE,woman:NE,child:FE,cook:yE,fruitSeller:QE,porter:kE,elder:TE,childAlt:KE},Wo=ve.clamp,Ds=(t,q,e)=>{const A=Wo((e-t)/(q-t),0,1);return A*A*(3-2*A)},Wc=t=>[...new Set(t.map(q=>Math.round(q*1e6)/1e6))].sort((q,e)=>q-e);function WE(t,q,e){const A=JE[t];let n="front";const i=Wc([...Array.from({length:17},(v,B)=>B/16),...Object.values(A.views).flat().map(v=>v[0]),...Object.values(A.division).flat()]),s=Wc([0,.015,.03,.05,.075,.1,.13,.16,.2,.24,.28,.32,.36,.4,.44,.5,.65,.8,1,A.rootV,A.rigidV,A.shoeV,...Object.values(A.views).flat().map(v=>v[1])]),r=new Float32Array(i.length*s.length*3),o=new Float32Array(i.length*s.length*2),a=[];for(let v=0;v<s.length;v++)for(let B=0;B<i.length;B++){const C=v*i.length+B;if(r[C*3]=(i[B]-.5)*q,r[C*3+1]=s[v]*e,o[C*2]=i[B],o[C*2+1]=s[v],B<i.length-1&&v<s.length-1){const m=C,d=C+1,G=C+i.length,O=G+1;a.push(m,d,O,m,O,G)}}const c=new Ee;c.setAttribute("position",new _e(r,3).setUsage(lM)),c.setAttribute("uv",new _e(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.paperLegDeformation=!0,c.boundingSphere=new LA(new P(0,e*.5,0),e*.9);const h=[0,1].map(()=>({x:0,y:0,z:0,lift:0,phase:0,planted:!0}));let M;const f=new Float64Array(6).fill(NaN),u={meshUpdates:0,skippedUpdates:0};function E(v){return A.views[n][v]}function x(){if(M===n&&h.every((d,G)=>d.x===f[G*3]&&d.y===f[G*3+1]&&d.z===f[G*3+2])){u.skippedUpdates++;return}M=n,h.forEach((d,G)=>{f[G*3]=d.x,f[G*3+1]=d.y,f[G*3+2]=d.z});const[B,C]=A.division[n],m=(B+C)*.5;for(let d=0;d<s.length;d++)for(let G=0;G<i.length;G++){const O=(d*i.length+G)*3,D=1-Ds(A.rigidV,A.rootV,s[d]),F=ve.lerp((C-B)*.5,.07,Ds(A.shoeV,A.rootV,s[d])),U=Ds(m-F,m+F,i[G]),H=1-U;r[O]=(i[G]-.5)*q+(h[0].x*H+h[1].x*U)*D,r[O+1]=s[d]*e+(h[0].y*H+h[1].y*U)*D,r[O+2]=(h[0].z*H+h[1].z*U)*D}c.attributes.position.needsUpdate=!0,c.computeVertexNormals(),u.meshUpdates++}function l(v,B){let C=0,m=v.length-1;for(;C+1<m;){const d=C+m>>1;v[d]<=B?C=d:m=d}return Math.min(v.length-2,C)}const p=new P,z=new P,j=new P;function R(v,B,C,m=!1){const d=Wo(v,0,1),G=Wo(B,0,1),O=l(i,d),D=l(s,G),F=(d-i[O])/(i[O+1]-i[O]),U=(G-s[D])/(s[D+1]-s[D]),H=D*i.length+O,y=m?c.attributes.normal:c.attributes.position;return p.fromBufferAttribute(y,H),F>=U?(z.fromBufferAttribute(y,H+1),j.fromBufferAttribute(y,H+i.length+1),C.copy(p).multiplyScalar(1-F).addScaledVector(z,F-U).addScaledVector(j,U)):(z.fromBufferAttribute(y,H+i.length+1),j.fromBufferAttribute(y,H+i.length),C.copy(p).multiplyScalar(1-U).addScaledVector(z,F).addScaledVector(j,U-F)),m?C.normalize():C}return{geometry:c,profile:A,legs:h,footUV:E,stats:u,setView(v){n=v},apply(){x()},sample:(v,B,C=new P)=>R(v,B,C),normal:(v,B,C=new P)=>R(v,B,C,!0)}}function LE(t,q,e){const A=(t%1+1)%1,n=.6,i=q*n;if(A<n)return{along:i*(.5-A/n),lift:0,phase:A,planted:!0};const s=(A-n)/(1-n);return{along:i*(-.5+Ds(0,1,s)),lift:Math.sin(Math.PI*s)*e,phase:A,planted:!1}}const Ys=Math.PI*2,Lc=Math.atan2(Fe.offset[0],Fe.offset[2]),Zc=ve.clamp,Hn=ve.lerp,Un=.42;function $h(t={}){const q=t.variant??0,e=Math.max(.1,t.scale??1),A=t.role??(t.child?"child":t.hat?"hat":q%2?"man":"woman"),n={front:Kc(A,"front"),back:Kc(A,"back")},i=1.48,s=Number(n.front.userData.paperAspect),r=s>.15&&s<1.4?s*i:t.hat?.95:.78,o=.008,a=Math.min(r*.29,.245),c=new xe;c.name="Upright paper resident",c.scale.setScalar(e),c.userData.dynamic=!0,c.userData.representation="upright-cut-paper",c.userData.viewCount=2,c.userData.paperView="front",c.userData.paperRole=A,c.userData.paperMetrics={width:r,height:i,thickness:o,footHalfWidth:a};const h=new xe;h.name="Paper billboard",c.add(h);const M=new xe;M.name="Paper prop layer",h.add(M);const f=WE(A,r,i),u=f.geometry,E=new Le({map:n.front,color:16777215,roughness:1,metalness:0,alphaTest:Un,side:wA,shadowSide:me,transparent:!1,depthWrite:!0}),x=new Le({map:n.back,color:15984852,roughness:1,metalness:0,alphaTest:Un,side:zt,transparent:!1,depthWrite:!0}),l=bE([E,x],q);l.setBounds(0,bn[A].front.clothBounds),l.setBounds(1,bn[A].back.clothBounds);const p=new ie(u,E);p.name="Paper front print",p.position.z=o/2,p.castShadow=!0,p.receiveShadow=!0,p.customDepthMaterial=new Zs({depthPacking:ys,map:n.front,alphaTest:Un,side:me}),p.customDistanceMaterial=new ko({map:n.front,alphaTest:Un,side:me}),M.add(p);const z=new ie(u,x);z.name="Paper reverse print",z.position.z=-o/2,z.castShadow=!1,z.receiveShadow=!0,z.customDepthMaterial=new Zs({depthPacking:ys,map:n.back,alphaTest:Un,side:me}),z.customDistanceMaterial=new ko({map:n.back,alphaTest:Un,side:me}),M.add(z);const j=new xe;j.name="Right hand anchor";const R=new xe;R.name="Left hand anchor",M.add(j,R);const v=Math.min(r*.29,.245),B=i*.535;function C(J){const qq=n[J].userData,xq=J==="front"?1:-1;for(const[nq,gq,Uq]of[[j,"handRight",v*xq],[R,"handLeft",-v*xq]]){const Nq=qq[gq],S=Array.isArray(Nq)&&Nq.length===2&&Nq.every(Number.isFinite)&&Math.abs(Nq[0])<=.55&&Nq[1]>=0&&Nq[1]<=1;f.sample(S?Nq[0]+.5:Uq/r+.5,S?Nq[1]:B/i,nq.position),nq.position.z+=o/2+.02}}C("front");const m=new xe;m.name="Paper bottom edge",M.add(m);const d=[],G=[];for(const J of[-a,-a/2,0,a/2,a])for(const qq of[-o/2,o/2]){const xq=new pe;xq.position.set(J,0,qq),xq.name=`Paper edge support ${d.length}`,m.add(xq),d.push(xq),G.push([.5+J/r,0,qq])}const O=new pe;O.name="Paper support left",O.position.set(-a,0,0);const D=new pe;D.name="Paper support right",D.position.set(a,0,0),M.add(O,D);let F="front",U=1,H=q*1.371%Ys,y=0,Q=0,sq=0,Mq=0,aq=0;const pq=new P;function kq(J){if(J===F)return;F=J,f.setView(J);const qq=J==="front"?"back":"front";E.map=n[J],x.map=n[qq],p.customDepthMaterial.map=n[J],p.customDistanceMaterial.map=n[J],z.customDepthMaterial.map=n[qq],z.customDistanceMaterial.map=n[qq],c.userData.paperView=J,l.setBounds(0,bn[A][J].clothBounds),l.setBounds(1,bn[A][qq].clothBounds)}let Oq=0,Bq=0;const iq=[new P,new P],k=(J,qq,xq,nq,gq)=>{const Uq=Zc(Number.isFinite(xq)?xq:.016666666666666666,0,.08),Nq=Math.max(0,Number.isFinite(qq)?Math.abs(qq):0)/e,S=nq??(Nq>.025?"walk":"idle"),g=S!=="sit"&&Nq>.025,Z=1-Math.exp(-Uq*12);y=Hn(y,g?1:0,Z),Q=Hn(Q,S==="sit"?1:0,Z),sq=Hn(sq,S==="talk"||c.userData.residentTalking||Number(c.userData.marketSpeaking)>0?1:0,Z),Mq=Hn(Mq,S==="work"?1:0,Z),aq=Hn(aq,S==="push"?1:0,Z);const lq=f.profile.cycleDistance*(1-.14*aq);if(g){Oq+=Nq*Uq;const N=H+Nq*Uq/lq*Ys;Bq+=Math.floor(N/Math.PI)-Math.floor(H/Math.PI),H=N%Ys}const viewYaw=globalThis.qmActiveCamera?Math.atan2(globalThis.qmActiveCamera.position.x-c.position.x,globalThis.qmActiveCamera.position.z-c.position.z):Lc,zq=c.rotation.y-viewYaw,fq=Math.cos(zq),yq=Math.sin(zq);fq>.24?kq("front"):fq<-.24&&kq("back"),yq>.38?U=1:yq<-.38&&(U=-1),h.rotation.y=viewYaw-c.rotation.y,h.updateMatrix(),M.scale.set(U,Hn(1,.77,Q),1);const wq=(N,oq)=>{const Gq=gq?.(N,oq)??0;return Number.isFinite(Gq)?Gq:0};pq.set(-a,0,0).applyMatrix4(h.matrix);const Qq=wq(pq.x,pq.z);pq.set(a,0,0).applyMatrix4(h.matrix);const Tq=wq(pq.x,pq.z),mq=Math.atan2(Tq-Qq,a*2),Yq=(Number.isFinite(J)?J:0)+q*.67,$q=Math.sin(H)*.005*y,Hq=Math.sin(Yq*1.8)*sq*.009,Sq=Math.sin(Yq*2.2)*Mq*.012;M.rotation.set(.01*y+.028*aq+.009*Mq,0,Zc(mq,-.48,.48)+$q+Hq+Sq-yq*aq*.02),M.position.set(0,.004+.006*(1-Math.cos(H*2))*y,0),M.updateMatrix();const Vq=Math.max(.3,M.matrix.elements[5]);for(let N=0;N<2;N++){const oq=f.legs[N],Gq=f.footUV(N),b=H/Ys+(U>0?N:1-N)*.5,eq=LE(b,lq,f.profile.lift*(1-.22*aq));oq.x=eq.along*yq*U*y,oq.z=eq.along*fq*y,oq.y=-Gq[1]*i,oq.lift=eq.lift*y,oq.phase=eq.phase,oq.planted=eq.planted||y<.03;for(let $=0;$<4;$++){pq.set((Gq[0]-.5)*r+oq.x,Gq[1]*i+oq.y,oq.z).applyMatrix4(M.matrix).applyMatrix4(h.matrix);const jq=(wq(pq.x,pq.z)+oq.lift-pq.y)/Vq;if(oq.y+=jq,Math.abs(jq)<1e-8)break}}f.apply();for(let N=0;N<2;N++){const oq=f.footUV(N);f.sample(oq[0],oq[1],iq[N]),(N===0?O:D).position.copy(iq[N])}for(let N=0;N<d.length;N++)f.sample(G[N][0],G[N][1],d[N].position),d[N].position.z+=G[N][2];C(F),c.userData.gaitPhase=H,c.userData.paperMirror=U,c.userData.paperMotion={gait:y,seated:Q,tilt:M.rotation.z,supportLift:M.position.y,pose:S},c.userData.paperGait={representation:"two-printed-leg-regions",cycleDistance:lq,travelled:Oq,footfallCount:Bq,blend:y,rootV:f.profile.rootV,rigidV:f.profile.rigidV,shoeV:f.profile.shoeV,division:f.profile.division[F],upperBodyStableAbove:f.profile.rootV,meshUpdates:f.stats.meshUpdates,skippedMeshUpdates:f.stats.skippedUpdates,feet:f.legs.map((N,oq)=>({side:oq?"right":"left",uv:[...f.footUV(oq)],phase:N.phase,planted:N.planted,lift:N.lift,local:iq[oq].toArray()}))}};k(0,0,1/60,"idle");const _=Array.from({length:5},()=>new P),rq=new P,K=new P,T=new P,hq=new P;function I(){M.updateWorldMatrix(!0,!1),bn[A][F].cloth.forEach((xq,nq)=>{f.sample(xq[0]+.5,xq[1],_[nq]),_[nq].z+=o/2+.006,_[nq].applyMatrix4(M.matrixWorld)}),rq.set(0,0,1).transformDirection(M.matrixWorld);const qq={cloth:{points:_,normal:rq}};if(A==="hat"){const xq=bn.hat[F].hat,nq=(S,g)=>S.set(g[0]*r,g[1]*i,o/2).applyMatrix4(M.matrixWorld);nq(K,xq.crown),nq(T,xq.left),nq(hq,xq.right);const gq=hq.x-T.x,Uq=hq.z-T.z,Nq=Math.max(.001,Math.hypot(gq,Uq));qq.hat={kind:"hat",x:(T.x+hq.x)/2,z:(T.z+hq.z)/2,y:K.y,rimY:(T.y+hq.y)/2,r:Nq/2,radiusZ:.019*e,axis:{x:gq/Nq,z:Uq/Nq}}}return qq}function X(J,qq,xq=0){c.userData.wetness=l.update(J,qq,xq)}function cq(J,qq,xq=new P){return M.updateWorldMatrix(!0,!1),f.sample(J,qq,xq),xq.z+=o/2,xq.applyMatrix4(M.matrixWorld)}return{group:c,update:k,rainContacts:I,setRainExposure:X,paperPoint:cq}}const kr=new Map,Lo=ve.clamp,ji=(t,q,e)=>{const A=Lo((e-t)/(q-t),0,1);return A*A*(3-2*A)},ZE=(t,q,e)=>.45*Math.sin(t*7.1+q*3.8+e)+.3*Math.sin(t*15.3-q*11.7+e*2.3)+.25*Math.cos(t*29.7+q*21.3+e*.7),XE=(t,q,e)=>{const A=Math.sin(t*127.1+q*311.7+e*71.9)*43758.5453;return A-Math.floor(A)};function VE(t,q){const e=t+":"+q;if(kr.has(e))return kr.get(e);const A=t==="linen"||t==="oilcloth",n=A?512:256,i=t==="wood"?512:256,s=Array.from({length:3},()=>{const c=document.createElement("canvas");c.width=n,c.height=i;const h=c.getContext("2d");return{canvas:c,ctx:h,image:h.createImageData(n,i)}}),r=q*.913+3.17;for(let c=0;c<i;c++)for(let h=0;h<n;h++){const M=(h+.5)/n,f=(c+.5)/i,u=ZE(M,f,r),E=XE(h,c,r)-.5;let x=.96,l=.5,p=.9;if(A){const j=Math.sin(M*Math.PI*256),R=Math.sin(f*Math.PI*160),v=Math.cos(M*Math.PI*(q%2?12:10)+Math.sin(f*4)*.22),B=ji(.78,.99,f)*(.75+.25*Math.sin(M*19+r));x=.945+u*.019+j*.012+R*.01+v*.018-B*(t==="oilcloth"?.11:.075),l=.5+j*.07+R*.05+v*.11,p=t==="oilcloth"?.73:.96;const C=q%3===1?[.28,.71]:q%3===2?[.22,.49,.78]:[.34,.68];for(const m of C){const d=Math.abs(M-m);x-=Math.exp(-d*d/18e-6)*.095,l+=Math.exp(-d*d/12e-6)*.14,d>.004&&d<.007&&Math.floor(f*75)%2===0&&(x+=.035)}q===0&&M>.13&&M<.3&&f>.28&&f<.55&&(x*=.91,l+=.035,Math.min(M-.13,.3-M,f-.28,.55-f)<.012&&(x*=.91)),q===1&&Math.min(Math.abs(M-.13),Math.abs(M-.87))<.025&&(x*=.88),q===2&&(x-=Math.exp(-Math.pow((M-.73)/.12,2)-Math.pow((f-.47)/.18,2))*.045),q===3&&(x+=Math.sin(M*Math.PI*44)*.015),q===4&&Math.min(Math.abs(M-.09),Math.abs(M-.91))<.028&&(x*=.83),q===5&&(x-=Math.exp(-Math.pow((M-.25)/.15,2)-Math.pow((f-.85)/.13,2))*.045),p=Lo(p-B*.1+E*.018,.5,1)}else if(t==="wood"){const j=M+.017*Math.sin(f*8+r)+.01*Math.sin(f*21+r*.4),R=Math.sin(j*190+Math.sin(f*16)*.6),v=Math.sin(j*31),B=Math.sqrt(Math.pow((M-.67)*3.8,2)+Math.pow((f-.32)*.68,2)),C=Math.exp(-Math.pow((M-.67)*8,2)-Math.pow((f-.32)*3,2)),m=1-ji(0,.035,M)+ji(.965,1,M);x=.9+v*.037+R*.025+u*.014+E*.01+C*Math.sin(B*135)*.04+m*.045,l=.5+R*.13+v*.1+C*Math.sin(B*135)*.09,p=.84+u*.035-m*.045}else if(t==="bamboo"){const j=Math.floor(M*16),R=Math.floor(f*14),v=M*16-j,B=f*14-R,C=(j+R)%2===0?v:B,m=Math.min(C,1-C),d=Math.sin(C*Math.PI);x=.87+d*.1+u*.022+E*.01,x-=Math.exp(-m*60)*.12,l=.34+d*.3,p=.86+u*.025}else if(t==="plaster"){const j=ji(.65,1,f)*(.7+.3*Math.sin(M*11+r));x=.97+u*.027+E*.012-j*.13,l=.5+u*.08+E*.09,p=.95-j*.05}else if(t==="stone")x=.92+u*.045+E*.019,l=.5+u*.16+E*.08,p=.76+u*.07;else if(t==="ceramic"){const j=Math.sin(f*Math.PI*38)*.015;x=.96+u*.021+j,l=.5+j*.7+u*.018,p=.43+u*.055}else t==="tile"&&(x=.92+u*.035+E*.012-ji(.83,1,f)*.06,l=.5+u*.09+E*.035,p=.73+u*.06);const z=(c*n+h)*4;for(const[j,R]of[x,l,p].entries()){const v=s[j].image.data,B=Math.round(Lo(R,0,1)*255);v[z]=v[z+1]=v[z+2]=B,v[z+3]=255}}const o=s.map(({canvas:c,ctx:h,image:M},f)=>{h.putImageData(M,0,0);const u=new SA(c);return u.name=`surface-${e}-${f===0?"colour":f===1?"relief":"roughness"}`,u.colorSpace=f===0?We:zA,u.anisotropy=4,u.wrapS=u.wrapT=Fs,u.userData.proceduralSurface=t,u}),a={map:o[0],bumpMap:o[1],roughnessMap:o[2]};return kr.set(e,a),a}function ne(t,q,e={}){const{variant:A=0,...n}=e,i={linen:.012,oilcloth:.009,wood:.018,bamboo:.017,plaster:.012,stone:.023,ceramic:.003,tile:.008}[t],s=new Le({color:q,roughness:1,metalness:0,...VE(t,A),bumpScale:i,...n});return s.name=`${t} · quiet weathered surface`,s.userData.surfaceKind=t,s.userData.surfaceVariant=A,s}const we={plaster:14141866,plasterLight:15195072,timber:4797995,timberWarm:7360826,endGrain:9990988,stone:9538938,floor:10258544,roof:5203301,brass:11047257,paper:14996134,celadon:8890523,tea:4863526};function Re(t,q={}){if(!q.map&&typeof t=="number"){const e=[we.timber,we.timberWarm,we.endGrain,we.floor].includes(t)?"wood":[we.plaster,we.plasterLight].includes(t)?"plaster":t===we.stone?"stone":t===we.celadon?"ceramic":t===we.paper?"linen":void 0;if(e)return ne(e,t,q)}return new Le({color:t,roughness:.9,metalness:0,...q})}const Zo=new pt(1,1,1),qf=Zo.clone();{const t=qf.getAttribute("uv");for(let q=0;q<t.count;q++){const e=t.getX(q);t.setXY(q,t.getY(q),e)}}const _E=new ye(1,1,1,10),$E=new ye(.79,1,1,10),qm=new ii(1,1),gi=new pe;class Mn{group=new xe;batches=new Map;put(q,e,A,n,i=new xt){const s=`${q.uuid}:${e.uuid}`;let r=this.batches.get(s);r||(r={geo:q,mat:e,matrices:[]},this.batches.set(s,r)),gi.position.copy(A),gi.scale.copy(n),gi.rotation.copy(i),gi.updateMatrix(),r.matrices.push(gi.matrix.clone())}box(q,e,A,n,i,s,r,o=0,a=0,c=0){this.put(q.userData.surfaceKind==="wood"&&i>s&&i>r?qf:Zo,q,new P(e,A,n),new P(i,s,r),new xt(o,a,c))}cylinder(q,e,A,n,i,s,r=!1){this.put(r?$E:_E,q,new P(e,A,n),new P(i,s,i))}ball(q,e,A,n,i,s=i,r=i){this.put(qm,q,new P(e,A,n),new P(i,s,r))}beam(q,e,A,n){const i=A.clone().sub(e),s=new eA().setFromUnitVectors(new P(0,1,0),i.clone().normalize());this.put(Zo,q,e.clone().add(A).multiplyScalar(.5),new P(n,i.length(),n),new xt().setFromQuaternion(s))}finish(){for(const q of this.batches.values()){const e=new hA(q.geo,q.mat,q.matrices.length);q.matrices.forEach((A,n)=>e.setMatrixAt(n,A)),e.castShadow=!0,e.receiveShadow=!0,e.name="architectural-batch",this.group.add(e)}return this.batches.clear(),this.group}}function pA(t,q){const e=new ie(t,q);return e.castShadow=!0,e.receiveShadow=!0,e}function em(t,q="#40372c",e="#e8d6ae",A=!1){const n=document.createElement("canvas");n.width=A?256:1024,n.height=A?768:256;const i=n.getContext("2d");i.fillStyle=q,i.fillRect(0,0,n.width,n.height),i.globalAlpha=.055;for(let r=0;r<90;r++){i.fillStyle=r%2?"#ffffff":"#000000";const o=r*137.51%n.width,a=r*73.29%n.height;i.fillRect(o,a,n.width*.11,1.4)}if(i.globalAlpha=1,i.fillStyle=e,i.textAlign="center",i.textBaseline="middle",i.font=`600 ${A?142:154}px "Noto Serif SC","Songti SC","STSong",serif`,A){const r=n.height/(t.length+.5);[...t].forEach((o,a)=>i.fillText(o,128,r*(a+.75)))}else{const r=Math.min(195,880/t.length);[...t].forEach((o,a)=>i.fillText(o,512+(a-(t.length-1)/2)*r,137))}const s=new SA(n);return s.colorSpace=We,s.anisotropy=4,s}function Di(t,q,e,A,n,i,s,r=!1,o=!1){const a=pA(new pt(i,s,.09),Re(we.timber));a.position.set(e,A,n),t.add(a);const c=em(q,o?"#ddcba2":"#3e372d",o?"#534331":"#e4ce99",r),h=new ie(new Yt(i*.9,s*.84),Re(16777215,{map:c}));h.position.set(e,A,n+.051),t.add(h);const M=new Mn,f=Re(we.endGrain);return M.box(f,e,A+s/2,n+.025,i+.045,.035,.06),M.box(f,e,A-s/2,n+.025,i+.045,.035,.06),M.box(f,e-i/2,A,n+.025,.035,s,.06),M.box(f,e+i/2,A,n+.025,.035,s,.06),t.add(M.finish()),a}function tm(){const t=[],q=[],e=[];for(let i=0;i<2;i++)for(let s=0;s<=6;s++){const r=s/6-.5;t.push(r,.035+Math.cos(r*Math.PI)*.15,i-.5),e.push(s/6,i)}for(let i=0;i<6;i++){const s=i,r=i+1,o=i+6+1,a=o+1;q.push(s,o,r,r,o,a)}const n=new Ee;return n.setAttribute("position",new te(t,3)),n.setAttribute("uv",new te(e,2)),n.setIndex(q),n.computeVertexNormals(),n}const Am=tm();function Xo(t,q,e){const A=new xe;A.name=q.name??"curved-tile-roof",t.add(A);const n=q.width/2,i=q.depth/2,s=n*.72,r=q.z??0,o=q.color??we.roof,a=ne("tile",o,{side:me}),c=ne("tile",new _q(o).multiplyScalar(1.14),{side:me}),h=Re(new _q(o).multiplyScalar(.7)),M=(d,G,O)=>{const D=.19*Math.pow(O,5)*Math.pow(Math.abs(G),4),F=q.eave+q.rise*Math.pow(1-O,1.55)+D;return d<2?new P(G*(s+(n-s)*O),F,(d===0?1:-1)*i*O+r):new P((d===2?1:-1)*(s+(n-s)*O),F,G*i*O+r)},f=[],u=[],E=[],x=16,l=24;for(let d=0;d<4;d++){const G=f.length/3;for(let O=0;O<=x;O++)for(let D=0;D<=l;D++){const F=M(d,D/l*2-1,O/x);f.push(F.x,F.y,F.z),E.push(D/l,O/x)}for(let O=0;O<x;O++)for(let D=0;D<l;D++){const F=G+O*(l+1)+D,U=F+1,H=F+l+1,y=H+1;u.push(F,H,U,U,H,y)}}const p=new Ee;p.setAttribute("position",new te(f,3)),p.setAttribute("uv",new te(E,2)),p.setIndex(u),p.computeVertexNormals();const z=pA(p,a);z.name="curved-roof-rain-surface",z.userData.rainSurface="roof",A.add(z),e?.push(z);const j=[],R=[],v=Math.max(7,Math.round(Math.sqrt(i*i+q.rise*q.rise)/.24)),B=new pe;for(let d=0;d<4;d++)for(let G=0;G<v;G++){const O=(G+.55)/v,D=d<2?2*(s+(n-s)*O):2*i*O,F=Math.max(1,Math.round(D/.26));for(let U=0;U<F;U++){const H=(U+.5)/F*2-1,y=M(d,H,O),Q=M(d,H+.001,O).sub(y).normalize();let Mq=M(d,H,Math.min(1,O+.001)).sub(y).normalize().clone().cross(Q).normalize();Mq.y<0&&(Q.negate(),Mq.negate());const aq=Q.clone().cross(Mq).normalize(),pq=M(d,H,Math.min(1,O+.5/v)).distanceTo(M(d,H,Math.max(0,O-.5/v))),kq=new ge().makeBasis(Q,Mq,aq);B.position.copy(y).addScaledVector(Mq,.025),B.quaternion.setFromRotationMatrix(kq),B.scale.set(D/F*.99,.24,pq*1.12),B.updateMatrix(),j.push(B.matrix.clone());const Oq=.88+(G*19+U*7+d*13)%17/16*.22;R.push(new _q(Oq,Oq,Oq))}}const C=new hA(Am,c,j.length);j.forEach((d,G)=>{C.setMatrixAt(G,d),C.setColorAt(G,R[G])}),C.castShadow=!0,C.receiveShadow=!0,C.name="individual-curved-roof-tiles",A.add(C),e?.push(C);for(let d=0;d<4;d++){const G=Array.from({length:25},(D,F)=>M(d,F/24*2-1,1)),O=pA(new Ls(new Ws(G),24,.085,5,!1),h);A.add(O),e?.push(O)}for(const d of[0,1])for(const G of[-1,1]){const O=Array.from({length:18},(F,U)=>M(d,G,U/17).add(new P(0,.08,0))),D=pA(new Ls(new Ws(O),17,.07,5,!1),h);A.add(D),e?.push(D)}const m=pA(new ye(.11,.11,s*2+.2,8),h);m.rotation.z=Math.PI/2,m.position.set(0,q.eave+q.rise+.06,r),A.add(m),e?.push(m);for(const d of[-1,1]){const G=pA(new pt(.32,.2,.2),h);G.position.set(d*(s+.13),q.eave+q.rise+.12,r),G.rotation.z=d*.28,A.add(G),e?.push(G)}return A}function bs(t,q,e,A,n,i,s,r,o=0,a=!0){const c=new Mn;a&&c.box(e,0,0,-.035,s,r,.04);for(const f of[-1,1])c.box(q,f*s/2,0,0,.055,r+.08,.09),c.box(q,0,f*r/2,0,s,.055,.09);const h=Math.max(3,Math.round(s/.27));for(let f=1;f<h;f++)c.box(q,f/h*s-s/2,0,.012,.027,r,.065);for(const f of[-r*.22,r*.22])c.box(q,0,f,.025,s,.035,.075);const M=c.finish();M.position.set(A,n,i),M.rotation.y=o,t.group.add(M)}function Tr(t,q,e,A,n,i,s,r=.04,o=!1){const a=r+.75;o?t.cylinder(n,q,a,e,.62,.095):t.box(n,q,a,e,1.2,.09,.78);for(const h of[-.43,.43])for(const M of[-.25,.25])t.box(A,q+h,r+.36,e+M,.075,.72,.075);t.box(A,q,r+.23,e,.91,.055,.06),t.ball(i,q-.12,a+.15,e,.16,.13,.14),t.cylinder(i,q-.12,a+.28,e,.105,.033),t.ball(i,q-.12,a+.315,e,.027),t.beam(i,new P(q+.005,a+.11,e),new P(q+.15,a+.21,e),.065);const c=pA(new ut(.09,.023,5,10,Math.PI*1.5),i);c.position.set(q-.26,a+.15,e),c.rotation.z=Math.PI/4,t.group.add(c);for(const h of[-.38,.36])t.cylinder(i,q+h,a+.055,e+.12,.09,.035),t.cylinder(i,q+h,a+.105,e+.12,.063,.085,!0),t.cylinder(s,q+h,a+.15,e+.12,.046,.006);for(const h of[-.78,.78]){t.box(n,q,r+.41,e+h,.75,.08,.32);for(const M of[-.25,.25])t.box(A,q+M,r+.19,e+h,.07,.38,.23)}}function nm(){const t=new xe;t.name="cinnabar-paper-lantern";const q=Re(12274994,{emissive:15297842,emissiveIntensity:.36,roughness:1,flatShading:!0}),e=pA(new qA(1,12,7),q);e.scale.set(.22,.29,.22),t.add(e);const A=new Mn,n=Re(6962728),i=Re(11768143);A.cylinder(n,0,.255,0,.13,.04),A.cylinder(n,0,-.255,0,.13,.04),A.cylinder(i,0,.335,0,.012,.14),A.cylinder(i,0,-.36,0,.02,.16);for(const s of[-.025,0,.025])A.box(i,s,-.475,0,.008,.15,.009);return t.add(A.finish()),t}function ef(t,q,e){const i=[],s=[],r=[];for(let c=0;c<=8;c++)for(let h=0;h<=12;h++){const M=h/12,f=c/8,u=-f*.3-Math.sin(f*Math.PI)*.08+Math.cos(M*Math.PI*8)*.015;i.push((M-.5)*t,u,f*q),r.push(M,1-f)}for(let c=0;c<8;c++)for(let h=0;h<12;h++){const M=c*13+h,f=M+12+1;s.push(M,f,M+1,M+1,f,f+1)}const o=new Ee;o.setAttribute("position",new te(i,3)),o.setAttribute("uv",new te(r,2)),o.setIndex(s),o.computeVertexNormals();const a=pA(o,e);return a.name="cloth-canopy-rain-surface",a.userData.rainSurface="awning",a}function im(){const t=new Mn,q=t.group;q.name="listening-rain-teahouse";const e=[],A=Re(we.timber),n=Re(we.timberWarm),i=Re(we.endGrain),s=Re(we.plaster),r=Re(we.plasterLight),o=Re(we.stone),a=Re(we.floor),c=Re(we.paper,{emissive:7426090,emissiveIntensity:.12}),h=ne("ceramic",we.celadon),M=Re(we.tea),f=.04;t.box(o,0,-.12,.48,8.3,.32,6.5),t.box(a,0,.015,.48,8.12,.05,6.34);for(let E=0;E<20;E++)t.box(n,-3.9+E*.41,.045,.5,.012,.012,6);t.box(o,0,-.11,3.82,5.8,.2,.4),t.box(s,0,1.8,-2.43,7.8,3.52,.22);for(const E of[-1,1])t.box(s,E*3.9,1.8,-.3,.2,3.52,4.28),t.box(A,E*3.91,.46,-.2,.23,.82,4.5),t.box(A,E*3.92,1.05,-.2,.25,.1,4.5),t.box(n,E*3.94,2.6,-.25,.06,.1,4.4),bs(t,n,c,E*4.015,1.95,-.5,1.42,1.3,E*Math.PI/2);for(const E of[-3.75,-1.3,1.3,3.75]){t.box(A,E,1.82,1.75,.19,3.56,.19),t.box(A,E,1.48,3.28,.17,2.88,.17),t.box(o,E,.17,3.28,.29,.26,.29),t.box(i,E,2.77,3.28,.33,.12,.3);for(const x of[-1,1])t.beam(n,new P(E,2.48,3.28),new P(E+x*.43,2.87,3.28),.07)}for(const E of[-2.42,-.3,1.75])t.box(A,0,3.48,E,8.13,.19,.2);t.box(A,0,2.89,3.28,8.25,.18,.2);for(const E of[-1,1])t.box(A,E*3.75,3.5,-.3,.19,.18,4.5),t.box(n,E*3.74,2.72,2.53,.14,.16,1.8,.27);for(const E of[-2.5,0,2.5])bs(t,n,c,E,2.13,-2.29,1.75,1.25),t.box(n,E,.62,-2.28,1.8,1.05,.06);for(const E of[-2.48,2.48])bs(t,A,r,E,3.08,1.78,1.78,.56,0,!1);for(const E of[-3.12,3.12]){const x=new Mn;for(let p=0;p<5;p++)x.box(n,0,.2+p*.36,0,.66,.29,.065);for(const p of[-.35,.35])x.box(A,p,.97,0,.055,1.91,.1);const l=x.finish();l.position.set(E,.24,1.88),l.rotation.y=Math.sign(E)*.55,q.add(l)}for(const E of[-2.37,1.77])t.box(r,0,3.67,E,7.76,.37,.18),t.box(A,0,3.88,E,8.05,.16,.22);for(const E of[-1,1])t.box(r,E*3.79,3.67,-.3,.18,.37,4.2),t.box(A,E*3.84,3.88,-.3,.22,.16,4.5);Xo(q,{width:9.12,depth:5.7,eave:3.7,rise:1.35,name:"main-teahouse-roof"},e),Xo(q,{width:8.85,depth:2.75,eave:2.97,rise:.72,z:2.73,name:"veranda-roof"},e),Di(q,"听雨茶舍",0,2.58,3.43,2.28,.52),Di(q,"清茶",-3.6,1.98,3.4,.34,.91,!0,!0),Di(q,"慢坐",3.6,1.98,3.4,.34,.91,!0,!0),Tr(t,2,2.8,A,i,h,M,f,!0),Tr(t,-2.1,.15,A,i,h,M,f),Tr(t,-1.65,-1.45,A,i,h,M,f),t.box(n,2.35,.57,-1.65,2.1,1.06,.8),t.box(i,2.35,1.13,-1.65,2.23,.1,.91);for(const E of[1.65,2.35,3.05])t.box(A,E,.56,-1.23,.62,.79,.055),t.ball(Re(we.brass),E+.19,.64,-1.18,.024),t.cylinder(h,E,1.36,-1.63,.17,.34,!0),t.cylinder(A,E,1.55,-1.63,.143,.055);for(const E of[1.8,2.42]){t.box(n,2.4,E,-2.1,2.43,.065,.35);for(let x=0;x<5;x++)t.cylinder(x%2?h:c,1.46+x*.45,E+.15,-2.07,.09+x%2*.025,.25,!0)}for(const E of[-1,1]){t.box(n,E*3.17,.75,3.28,.93,.09,.11);for(const x of[-.3,0,.3])t.box(A,E*3.17+x,.4,3.28,.045,.62,.045)}const u=[new P(-2.5,2.38,3.5),new P(2.5,2.38,3.5)];for(const E of u){const x=nm();x.position.copy(E),q.add(x)}return t.finish(),q.userData.floorHeight=f,q.userData.bounds={min:[-4.75,-.28,-3.13],max:[4.75,5.7,4.2]},{group:q,occluders:e,lanterns:u,teaTable:new P(2,f,2.8),colliders:[{x:0,z:-2.45,w:8,d:.32},{x:-3.9,z:-.3,w:.3,d:4.6},{x:3.9,z:-.3,w:.3,d:4.6},{x:2.35,z:-1.65,w:2.2,d:.92},{x:2,z:2.8,w:1.25,d:1.25},{x:-2.1,z:.15,w:1.25,d:.86},{x:-1.65,z:-1.45,w:1.25,d:.86},...[-3.75,-1.3,1.3,3.75].map(E=>({x:E,z:3.28,w:.28,d:.28}))]}}function Kr(t={}){const q=t.width??4.7,e=4,A=new Mn,n=A.group;n.name=`quiet-shop-${t.label??"布庄"}`;const i=Re(we.timber),s=Re(we.timberWarm),r=Re(we.plasterLight),o=Re(we.stone),a=Re(we.paper,{emissive:8806713,emissiveIntensity:.08});A.box(o,0,-.08,0,q+.22,.26,e+.22),A.box(r,0,1.57,0,q,3.05,e),A.box(s,0,.45,2.025,q,.81,.07);for(const h of[-q/2+.09,.28,q/2-.09])A.box(i,h,1.58,2.08,.15,3.16,.17);for(const h of[.91,2.56,3.08])A.box(i,0,h,2.08,q+.18,.11,.17);A.box(Re(3750449),q*.28,1.14,2.05,q*.24,2.22,.055),A.box(s,q*.42,1.18,2.3,q*.22,2.2,.07,0,-.7),bs(A,s,a,-q*.23,1.75,2.11,q*.43,1.23);for(const h of[-1,1])A.box(i,h*(q/2+.025),1.52,0,.09,.12,e),A.box(i,h*(q/2+.025),.49,0,.09,.82,e);Xo(n,{width:q+1.17,depth:e+1.18,eave:3.08,rise:t.kind==="food"?.76:t.kind==="grain"?1.32:1.16,color:t.roof??6583153}),Di(n,t.label??"青禾布庄",-.18,2.81,2.2,Math.min(2.25,q*.6),.44);const c=ef(q*.58,.87,ne("linen",11709829,{side:me,variant:t.kind==="food"?1:t.kind==="grain"?2:4}));c.position.set(-q*.14,2.43,2.18),n.add(c);for(const h of[-q*.43,q*.15])A.box(s,h,1.13,3.03,.065,2.25,.065);A.box(s,-q*.14,2.13,3.03,q*.61,.06,.07),A.box(s,-q*.23,.84,2.4,1.38,.09,.62);for(const h of[-.45,.45])A.box(i,-q*.23+h,.41,2.4,.07,.8,.42);if(t.kind==="food")for(let h=0;h<2;h++){A.cylinder(ne("bamboo",10586717),-q*.27+h*.62,1,2.35,.28,.22);for(let M=0;M<5;M++){const f=M*Math.PI*2/5;A.ball(Re(14337947),-q*.27+h*.62+Math.cos(f)*.15,1.15,2.35+Math.sin(f)*.15,.09,.06,.09)}}else if(t.kind==="grain")for(let h=0;h<3;h++)A.cylinder(ne("linen",10457455),-.9+h*.7,.42,2.65,.3,.72),A.ball(Re(13022079),-.9+h*.7,.8,2.65,.27,.05,.27);else for(const[h,M]of[8228235,10580823,12759690].entries())A.box(ne("linen",M),-q*.23,.97+h*.105,2.4,1.14-h*.08,.095,.4);return A.finish(),n.userData.bounds={min:[-q/2-.67,-.21,-2.68],max:[q/2+.67,4.55,3.1]},n}function Xc(t){const q=new Mn,e=q.group;e.name=`${t}-street-stall`;const A=Re(we.timberWarm),n=Re(we.timber),i=ne("bamboo",10587483),r=ne(t==="fruit"?"oilcloth":"linen",t==="cloth"?7176580:t==="fruit"?12891789:11501920,{side:me,variant:t==="cloth"?4:t==="fruit"?1:5}),o=2.65;q.box(A,0,.81,0,o-.12,.12,1.48-.12),q.box(n,0,.49,.58,o-.24,.54,.09);for(const h of[-o/2+.16,o/2-.16])for(const M of[-.57,.57])q.box(A,h,.4,M,.085,.8,.085),q.cylinder(i,h,1.18,M,.038,2.36);q.box(i,0,2.34,-.62,2.77,.065,.075),q.box(i,0,2.04,.94,2.77,.065,.075);const c=ef(2.9,1.73,r);c.position.set(0,2.36,-.7),e.add(c);for(let h=0;h<9;h++)q.box(r,-1.29+h*.325,2,1.02,.305,.16+h%2*.035,.026);if(Di(e,t==="tea"?"热茶":t==="fruit"?"鲜果":"素布",.69,1.58,.91,.65,.35,!1,!0),t==="fruit"){const h=[Re(12880700),Re(10902843),Re(9806955)];for(let M=0;M<3;M++){const f=(M-1)*.76;q.box(i,f,.96,.03,.69,.19,.79),q.box(n,f,1.06,.03,.58,.01,.66);for(let u=0;u<3;u++)for(let E=0;E<3;E++)q.ball(h[M],f+(E-1)*.17,1.125+(u+E)%2*.025,(u-1)*.19,.095,.095,.09)}}else if(t==="cloth"){const h=[9200224,7506824,12036738,5990779];for(let M=0;M<4;M++){const f=ne("linen",h[M]);q.box(f,(M-1.5)*.52,.97+M%2*.07,.02,.43,.18,1.03)}q.box(ne("linen",8557713),-.7,.51,.76,.51,.83,.035)}else{const h=ne("ceramic",8428686);q.cylinder(h,-.68,1.12,-.1,.22,.48,!0),q.cylinder(n,-.68,1.38,-.1,.19,.055);for(let f=0;f<5;f++)q.cylinder(h,-.24+f*.24,.94,.2,.071,.12,!0);const M=ne("bamboo",11705192);q.cylinder(M,.65,.98,-.2,.33,.21),q.cylinder(M,.65,1.16,-.2,.32,.11);for(let f=0;f<7;f++)q.box(A,.65,1.222,-.44+f*.08,.51,.015,.025)}return q.finish(),e.userData.bounds={min:[-1.5,0,-.76],max:[1.5,2.45,1.08]},e}const ri=[{x:(Te.minX+Te.maxX)/2,z:(Te.minZ+Te.maxZ)/2,w:Te.maxX-Te.minX,d:Te.maxZ-Te.minZ},{x:He.x,z:-3.6,w:6.6,d:5.8},{x:rt.x,z:(rt.z0+rt.z1)/2,w:2.75,d:rt.z1-rt.z0+.4},{x:(Ne.minX+Ne.maxX)/2,z:(Ne.minZ+Ne.maxZ)/2,w:Ne.maxX-Ne.minX,d:Ne.maxZ-Ne.minZ}],Ya=[],Vo=new Map,va=.23,wa=1e-5;function Et(t){Ya.push(t),Vo.clear()}function Vc(t,q,e=0){return Math.abs(t.x-q.x)<q.w/2+e&&Math.abs(t.z-q.z)<q.d/2+e}function Ot(t,q=va){return[t,{x:t.x+q,z:t.z},{x:t.x-q,z:t.z},{x:t.x,z:t.z+q},{x:t.x,z:t.z-q}].every(A=>ri.some(n=>Vc(A,n)))&&!Ya.some(A=>Vc(t,A,q+wa))}function ln(t){const q=(t.z-rt.z0)/(rt.z1-rt.z0);return t.x>He.x-4.1*He.scale&&t.x<He.x+4.1*He.scale&&t.z>He.z-2.6*He.scale&&t.z<He.z+3.65*He.scale?.04*He.scale:Math.abs(t.x-rt.x)<rt.width/2+.12&&q>0&&q<1?.015+Math.sin(q*Math.PI)*rt.rise:.015}function sm(t,q,e){const A={x:t.x+q,z:t.z+e};if(Ot(A)&&gA(t,A))return A;const n={x:t.x+q,z:t.z},i={x:t.x,z:t.z+e};return Ot(n)&&gA(t,n)?n:Ot(i)&&gA(t,i)?i:{x:t.x,z:t.z}}const un=.3,Ra=Math.floor(Math.min(...ri.map(t=>t.x-t.w/2)))-1,Ca=Math.floor(Math.min(...ri.map(t=>t.z-t.d/2)))-1,It=Math.ceil((Math.max(...ri.map(t=>t.x+t.w/2))+1-Ra)/un)+1,Yi=Math.ceil((Math.max(...ri.map(t=>t.z+t.d/2))+1-Ca)/un)+1,EA=t=>({x:Ra+t%It*un,z:Ca+Math.floor(t/It)*un}),rm=t=>Math.max(0,Math.min(It-1,Math.round((t.x-Ra)/un)))+Math.max(0,Math.min(Yi-1,Math.round((t.z-Ca)/un)))*It;function tf(t,q,e,A=0){let n=0,i=1;for(const[s,r,o,a]of[[t.x,q.x-t.x,e.x-e.w/2-A,e.x+e.w/2+A],[t.z,q.z-t.z,e.z-e.d/2-A,e.z+e.d/2+A]]){if(o>a)return null;if(Math.abs(r)<1e-12){if(s<o||s>a)return null;continue}const c=(o-s)/r,h=(a-s)/r;if(n=Math.max(n,Math.min(c,h)),i=Math.min(i,Math.max(c,h)),n>i)return null}return[n,i]}function om(t,q){const e=ri.map(n=>tf(t,q,n,-wa)).filter(n=>n!==null).sort((n,i)=>n[0]-i[0]);let A=0;for(const[n,i]of e){if(n>A+1e-12)return!1;if(A=Math.max(A,i),A>=1)return!0}return!1}function gA(t,q,e=va){if(![t.x,t.z,q.x,q.z].every(Number.isFinite)||Ya.some(A=>tf(t,q,A,e+wa)!==null))return!1;for(const[A,n]of[[0,0],[e,0],[-e,0],[0,e],[0,-e]])if(!om({x:t.x+A,z:t.z+n},{x:q.x+A,z:q.z+n}))return!1;return!0}class am{values=[];get length(){return this.values.length}push(q,e){const A={id:q,score:e};let n=this.values.length;for(this.values.push(A);n;){const i=n-1>>1;if(this.values[i].score<=e)break;this.values[n]=this.values[i],n=i}this.values[n]=A}pop(){const q=this.values[0],e=this.values.pop();if(!this.values.length)return q;let A=0;for(;;){const n=A*2+1;if(n>=this.values.length)break;const i=n+1,s=i<this.values.length&&this.values[i].score<this.values[n].score?i:n;if(this.values[s].score>=e.score)break;this.values[A]=this.values[s],A=s}return this.values[A]=e,q}}function vi(t,q,e=va){if(!Number.isFinite(e)||e<0||!Ot(t,e)||!Ot(q,e))return[];if(gA(t,q,e))return[q];let A=Vo.get(e);A||(A=new Uint8Array(It*Yi),Vo.set(e,A));function n(R){let v=A[R];return v||(v=Ot(EA(R),e)?2:1,A[R]=v),v===2}function i(R){const v=rm(R),B=v%It,C=Math.floor(v/It);if(n(v)&&gA(R,EA(v),e))return v;let m=-1,d=1/0;for(let G=-2;G<=2;G++)for(let O=-2;O<=2;O++){const D=B+O,F=C+G;if(D<0||D>=It||F<0||F>=Yi)continue;const U=D+F*It,H=EA(U),y=(H.x-R.x)**2+(H.z-R.z)**2;y<d&&n(U)&&gA(R,H,e)&&(m=U,d=y)}return m}const s=i(t),r=i(q);if(s<0||r<0)return[];const o=It*Yi,a=new am,c=new Uint8Array(o),h=new Int32Array(o),M=new Float64Array(o);h.fill(-1),M.fill(1/0),M[s]=0;const f=EA(r),u=R=>{const v=EA(R);return Math.hypot(v.x-f.x,v.z-f.z)};a.push(s,u(s));let E=!1,x=0;for(;a.length&&x<o;){const R=a.pop().id;if(c[R])continue;if(R===r){E=!0;break}c[R]=1,x++;const v=EA(R),B=R%It,C=Math.floor(R/It);for(let m=-1;m<=1;m++)for(let d=-1;d<=1;d++){if(!d&&!m)continue;const G=B+d,O=C+m;if(G<0||G>=It||O<0||O>=Yi)continue;const D=G+O*It;if(c[D]||!n(D))continue;const F=EA(D);if(!gA(v,F,e))continue;const U=M[R]+un*Math.hypot(d,m);U<M[D]&&(h[D]=R,M[D]=U,a.push(D,U+u(D)))}}if(!E)return[];const l=[q];let p=r;for(;p!==s;)if(l.push(EA(p)),p=h[p],p<0)return[];l.push(EA(s),t),l.reverse();const z=[];let j=0;for(;j<l.length-1;){if(!gA(l[j],l[j+1],e))return[];let R=j+1;for(let v=j+2;v<l.length&&gA(l[j],l[v],e);v++)R=v;z.push(l[R]),j=R}return z}function cm(t={}){let q=(t.seed??1847)>>>0;const e=()=>(q=Math.imul(q,1664525)+1013904223>>>0,q/4294967296),A=new xe;A.name="ink-willow",A.scale.setScalar(t.scale??1);const n=t.lean??.16,i=(D,F,U)=>new P(D+n*F/5,F,U),s=[],r=[],o=[],a=[],c=new _q,h=new P(0,1,0),M=new eA;function f(D,F,U,H=12,y=8,Q=!1){const sq=new Ws(D),Mq=[],aq=[];for(let Oq=0;Oq<=H;Oq++){const Bq=Oq/H,iq=sq.getPoint(Bq),k=(F*Math.pow(1-Bq,.9)+U*Bq)*(1+Math.sin(Bq*10.1)*.035);M.setFromUnitVectors(h,sq.getTangent(Bq).normalize());const _=[],rq=[];for(let K=0;K<y;K++){const T=K*Math.PI*2/y;_.push(new P(Math.cos(T)*k,0,Math.sin(T)*k).applyQuaternion(M).add(iq)),c.set(Q?6450001:6776921).multiplyScalar(.77+.26*(Math.sin(T*2+.6)*.5+.5)+.08*Bq),rq.push(c.clone())}Mq.push(_),aq.push(rq)}const pq=Q?o:s,kq=Q?a:r;for(let Oq=0;Oq<H;Oq++)for(let Bq=0;Bq<y;Bq++){const iq=(Bq+1)%y;for(const[k,_]of[[Oq,Bq],[Oq+1,Bq],[Oq,iq],[Oq,iq],[Oq+1,Bq],[Oq+1,iq]])pq.push(...Mq[k][_].toArray()),kq.push(...aq[k][_].toArray())}return sq}f([i(0,0,0),i(-.13,.65,.025),i(.01,1.5,-.05),i(.2,2.45,-.03),i(.08,3.35,.04),i(-.06,4.15,-.1)],.245,.036,20,10);for(let D=0;D<6;D++){const F=D*1.047+e()*.3,U=.48+e()*.25;f([i(.01,.45,.01),i(Math.cos(F)*.26,.12,Math.sin(F)*.26),i(Math.cos(F)*U,.02,Math.sin(F)*U)],.087,.014,7,7)}const E=[[i(.12,2.1,0),i(-.45,3.2,.2),i(-1.12,4.15,.45),i(-2.05,4.4,.58)],[i(.15,2.6,.03),i(.95,3.4,.28),i(1.75,4.25,.5),i(2.25,4.04,.72)],[i(.18,2.7,-.03),i(.5,3.65,-.9),i(1.08,4.65,-1.45),i(1.5,4.76,-1.72)],[i(.13,3,-.02),i(-.65,4,-.35),i(-1.32,4.46,-1.12),i(-1.74,4.31,-1.57)],[i(.07,3.3,.04),i(.16,4.2,.85),i(.62,4.95,1.48),i(.85,4.78,1.9)],[i(.06,3.42,0),i(-.15,4.45,-.18),i(-.3,5.12,-.52),i(-.45,4.99,-.87)],[i(.18,2.38,.08),i(.15,3.3,1.05),i(-.22,4,1.55),i(-.58,3.81,1.95)],[i(.13,3.1,-.04),i(.82,4,-.16),i(1.5,4.7,-.27),i(1.91,4.49,-.5)]].map((D,F)=>f(D,.11-F*.006,.014,15,8));f([i(.08,1.8,.01),i(-.35,2.15,.42),i(-.66,2.25,.75),i(-.83,2.47,.91)],.053,.006,9,7);const x=new Ee,l=[[0,0,0],[-.055,-.095,.004],[0,-.125,.018],[.058,-.095,.004],[-.043,-.22,.027],[.012,-.245,.041],[.057,-.22,.026],[.035,-.36,.058]],p=[[0,1,2],[0,2,3],[1,4,5],[1,5,2],[2,5,6],[2,6,3],[4,7,5],[5,7,6]];x.setAttribute("position",new te(p.flatMap(D=>D.flatMap(F=>l[F])),3)),x.computeVertexNormals();const z=[],j=[],R=new pe,v=[5466961,6387279,6978644,7898717,8687722,5465683].map(D=>new _q(D));function B(D,F,U,H,y){const Q=e()*Math.PI*2;for(let sq=0;sq<F;sq++){if(!H&&sq>2&&e()<.055)continue;const Mq=.06+(sq+(e()-.5)*.48)/F*.91,aq=D.getPoint(Mq),pq=sq%2?1:-1,kq=.43+.57*Math.sin(Mq*Math.PI*.98);R.position.copy(aq),R.rotation.set(-.08+e()*.44,U+pq*.72+Math.sin(Q+Mq*4)*.22+(e()-.5)*.38,pq*(.25+e()*.46)+(H?.2:0));const Oq=(.72+e()*.57)*kq;R.scale.set((.74+e()*.48)*kq,Oq,1),R.updateMatrix(),z.push(R.matrix.clone()),j.push(v[y%v.length].clone().lerp(v[(y+2)%v.length],e()*.3).multiplyScalar(.92+e()*.15))}}E.forEach((D,F)=>{for(let U=0;U<4;U++){const H=.46+U*.16,y=D.getPoint(H),Q=Math.atan2(y.z,y.x)+(U%2?.64:-.53),sq=.48+e()*.39,Mq=y.clone().add(new P(Math.cos(Q)*sq,.1+e()*.23,Math.sin(Q)*sq)),aq=f([y,y.clone().lerp(Mq,.45).add(new P(0,.19,0)),Mq],.023,.005,7,5,!0);B(aq,9,Q,!0,(F+U)%6);for(let pq=0;pq<4;pq++){const kq=aq.getPoint(.29+pq*.225),Oq=Q+(e()-.5)*1.1,Bq=1.05+e()*1.28+(U>1?.18:0),iq=.18+e()*.32,k=new P(Math.cos(Oq)*iq,0,Math.sin(Oq)*iq),_=f([kq,kq.clone().add(k.clone().multiplyScalar(.6)).add(new P(0,-.26*Bq,0)),kq.clone().add(k).add(new P(0,-.63*Bq,0)),kq.clone().add(k.clone().multiplyScalar(.86)).add(new P(.04,-Bq,.02))],.008,.0015,9,4,!0);B(_,Math.round(Bq*13),Oq,!1,(F+Math.floor(U/2)+pq)%6)}}});function C(D,F,U){const H=new Ee;H.setAttribute("position",new te(D,3)),H.setAttribute("color",new te(F,3)),H.computeVertexNormals(),H.computeBoundingSphere();const y=new ie(H,new Le({color:16777215,vertexColors:!0,roughness:.96,metalness:0}));return y.material.userData.weatherSurface="bark",y.name=U,y.castShadow=!0,y.receiveShadow=!0,y}A.add(C(s,r,"willow-ink-branches"));const m=new xe;m.name="willow-leaf-curtains",m.userData.dynamic=!0;const d=C(o,a,"willow-fine-twigs");d.castShadow=!1,m.add(d);const G=new hA(x,new Le({color:16777215,roughness:.92,metalness:0,side:me,flatShading:!0}),z.length);G.material.userData.weatherSurface="foliage",G.name="willow-lance-leaves",G.castShadow=!0,G.receiveShadow=!0,z.forEach((D,F)=>{G.setMatrixAt(F,D),G.setColorAt(F,j[F])}),G.instanceMatrix.needsUpdate=!0,G.computeBoundingBox(),G.computeBoundingSphere(),m.add(G),A.add(m);const O=e()*Math.PI*2;return{group:A,update(D,F=1){const U=.65+.35*ve.clamp(F,0,1);m.rotation.z=(Math.sin(D*.31+O)*.0045+Math.sin(D*.71+O)*.0016)*U,m.rotation.x=Math.sin(D*.26+O*1.3)*.003*U}}}function hm(t,q){const e=new WA(1024,512,{type:ti,samples:0}),A=new RA({name:q.name,uniforms:Dh.clone(q.uniforms),vertexShader:q.vertexShader,fragmentShader:q.fragmentShader}),n=new ie(t,A),i=new ge,s=new P,r=new yA,o=new P,a=new P,c=new ge,h=new P,M=new P,f=new P,u=new Ye,E=new Ye,x=new ge;let l=null,p=!1;return A.uniforms.tDiffuse.value=e.texture,A.uniforms.textureMatrix.value=i,n.onBeforeRender=(z,j,R)=>{if(p||(o.setFromMatrixPosition(n.matrixWorld),a.setFromMatrixPosition(R.matrixWorld),c.extractRotation(n.matrixWorld),s.set(0,0,1).applyMatrix4(c).normalize(),h.subVectors(o,a),h.dot(s)>0))return;(!l||l.type!==R.type)&&(l=R.clone()),l.copy(R,!1),h.reflect(s).negate().add(o),c.extractRotation(R.matrixWorld),M.set(0,0,-1).applyMatrix4(c).add(a),f.subVectors(o,M).reflect(s).negate().add(o),l.position.copy(h),l.up.set(0,1,0).applyMatrix4(c).reflect(s),l.lookAt(f),l.updateMatrixWorld(!0),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(R.projectionMatrix).multiply(l.matrixWorldInverse).multiply(n.matrixWorld),r.setFromNormalAndCoplanarPoint(s,o).applyMatrix4(l.matrixWorldInverse),u.set(r.normal.x,r.normal.y,r.normal.z,r.constant),x.copy(R.projectionMatrix).invert(),E.set(Math.sign(u.x),Math.sign(u.y),1,1).applyMatrix4(x);const v=u.dot(E);if(Math.abs(v)<1e-8)return;u.multiplyScalar(2/v);const B=l.projectionMatrix.elements;B[2]=u.x-B[3],B[6]=u.y-B[7],B[10]=u.z-B[11],B[14]=u.w-B[15],l.projectionMatrixInverse.copy(l.projectionMatrix).invert();const C=z.getRenderTarget(),m=z.xr.enabled,d=z.shadowMap.autoUpdate,G=n.visible;p=!0,n.visible=!1;try{z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(e),z.state.buffers.depth.setMask(!0),z.autoClear||z.clear(),z.render(j,l)}finally{z.xr.enabled=m,z.shadowMap.autoUpdate=d,z.setRenderTarget(C);const O=R.viewport;O&&z.state.viewport(O),n.visible=G,p=!1}},{mesh:n,dispose(){e.dispose(),A.dispose(),t.dispose()}}}const wi=[[-34,3.5,1.25,.32],[-27,3.6,1.35,.27],[-20,3.6,1.15,.36],[-14,3.8,1.1,.25],[-9.2,3.8,1.6,.35],[-5.5,2,1.3,.3],[-2,3.6,1.65,.45],[.9,3.85,1.15,.28],[4.1,3.5,.85,.38],[6.6,2.4,.65,.46],[8.6,3.7,1.05,.34],[-.9,-.15,.85,.25],[14,14.6,1.1,.33],[23,14.8,1.2,.29],[31,14.3,1.25,.34],[36,14.7,.9,.26]];function Af(t){return wi.some(([q,e,A,n])=>{const i=(t.x-q)/A,s=(t.z-e)/n,r=Math.atan2(s,i);return Math.hypot(i,s)<(1+.09*Math.sin(r*3)+.055*Math.cos(r*7))*.97})}function fm(){const t=new xe;t.name="rain-darkened-paving-and-puddles";const q=new G3({color:6584949,roughness:.25,metalness:0,clearcoat:.24,clearcoatRoughness:.24,transparent:!0,opacity:.3,depthWrite:!1});for(const[s,r,o,a]of wi){const c=[],h=u=>{const E=1+.09*Math.sin(u*3)+.055*Math.cos(u*7);return[s+Math.cos(u)*o*E,.027,r+Math.sin(u)*a*E]};for(let u=0;u<48;u++)c.push(s,.027,r,...h((u+1)*Math.PI*2/48),...h(u*Math.PI*2/48));const M=new Ee;M.setAttribute("position",new te(c,3)),M.computeVertexNormals();const f=new ie(M,q);f.receiveShadow=!0,f.renderOrder=2,t.add(f)}const e={uWetness:{value:1},uRain:{value:1},color:{value:new _q(9546404)},tDiffuse:{value:null},textureMatrix:{value:new ge},uTime:{value:0},uPatches:{value:wi.map(s=>new Ye(s[0],s[1],s[2],s[3]))}},A=hm(new Yt(88,23),{name:"RainPuddleReflection",uniforms:e,vertexShader:`uniform mat4 textureMatrix; varying vec4 vUv; varying vec2 vGround;
#include <common>
#include <logdepthbuf_pars_vertex>
void main(){ vUv=textureMatrix*vec4(position,1.0); vGround=(modelMatrix*vec4(position,1.0)).xz;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
#include <logdepthbuf_vertex>
}`,fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; uniform float uWetness; uniform float uRain; uniform vec4 uPatches[${wi.length}]; varying vec4 vUv; varying vec2 vGround;
#include <logdepthbuf_pars_fragment>
void main(){
#include <logdepthbuf_fragment>
 float mask=0.0;
 for(int i=0;i<${wi.length};i++){vec2 p=(vGround-uPatches[i].xy)/uPatches[i].zw; float a=atan(p.y,p.x);
 float shape=1.0+.09*sin(a*3.0)+.055*cos(a*7.0);mask=max(mask,1.0-smoothstep(.91,1.0,length(p)/shape));}
 if(mask<.01)discard;
 vec4 q=vUv; q.xy+=vec2(sin(vGround.y*48.0+uTime*3.1),cos(vGround.x*39.0-uTime*2.7))*(.00010+.00055*uRain)*q.w;
 vec3 reflected=texture2DProj(tDiffuse,q).rgb;
 gl_FragColor=vec4(reflected*.83+vec3(.012,.020,.018),mask*.44*uWetness);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),n=A.mesh;n.rotation.x=-Math.PI/2,n.position.set(0,.035,6),n.name="wet-street-planar-reflection";const i=n.material;return i.transparent=!0,i.depthWrite=!1,n.renderOrder=3,n.userData.offlineOmit=!0,n.userData.dynamic=!0,t.add(n),{group:t,setWeather(s,r){const o=ve.clamp(Number.isFinite(s)?s:0,0,1),a=ve.clamp(Number.isFinite(r)?r:0,0,1);t.visible=o>.008,n.visible=o>.015,q.opacity=.3*o,q.clearcoat=.24*o,q.roughness=.39-.14*o,i.uniforms.uWetness.value=o,i.uniforms.uRain.value=a,t.userData.weather={wetness:o,rain:a,reflectionActive:t.visible&&n.visible}},update(s){i.uniforms.uTime.value=s},dispose(){A.dispose(),q.dispose();for(const s of t.children)s!==n&&s.geometry.dispose()}}}function Sa(t,q=!1){const e=t[0].index!==null,A=new Set(Object.keys(t[0].attributes)),n=new Set(Object.keys(t[0].morphAttributes)),i={},s={},r=t[0].morphTargetsRelative,o=new Ee;let a=0;for(let c=0;c<t.length;++c){const h=t[c];let M=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!A.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;i[f]===void 0&&(i[f]=[]),i[f].push(h.attributes[f]),M++}if(M!==A.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(r!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.morphAttributes[f])}if(q){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;o.addGroup(a,f,c),a+=f}}if(e){let c=0;const h=[];for(let M=0;M<t.length;++M){const f=t[M].index;for(let u=0;u<f.count;++u)h.push(f.getX(u)+c);c+=t[M].attributes.position.count}o.setIndex(h)}for(const c in i){const h=_c(i[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;o.setAttribute(c,h)}for(const c in s){const h=s[c][0].length;if(h===0)break;o.morphAttributes=o.morphAttributes||{},o.morphAttributes[c]=[];for(let M=0;M<h;++M){const f=[];for(let E=0;E<s[c].length;++E)f.push(s[c][E][M]);const u=_c(f);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;o.morphAttributes[c].push(u)}}return o}function _c(t){let q,e,A,n=-1,i=0;for(let a=0;a<t.length;++a){const c=t[a];if(q===void 0&&(q=c.array.constructor),q!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(A===void 0&&(A=c.normalized),A!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=c.count*e}const s=new q(i),r=new _e(s,e,A);let o=0;for(let a=0;a<t.length;++a){const c=t[a];if(c.isInterleavedBufferAttribute){const h=o/e;for(let M=0,f=c.count;M<f;M++)for(let u=0;u<e;u++){const E=c.getComponent(M,u);r.setComponent(M+h,u,E)}}else s.set(c.array,o);o+=c.count*e}return n!==void 0&&(r.gpuType=n),r}const Mm=new pt(1,1,1),AA=new ye(1,1,1,14),_o=new ut(1,.035,4,18),Ji=new ii(1,2),fe={timber:6639933,timberLight:10322008,timberDark:4603443,basket:11375720,basketDark:8086853,linen:12035457,flour:14207138,dough:15061672,crust:11897936,indigo:6651270,clothClay:10844510,clothOchre:12034680,fruit:13077839,paleFruit:11975544};class lm{parts=new Map;transform=new pe;add(q,e,A,n,i=[0,0,0]){this.transform.position.set(...A),this.transform.scale.set(...n),this.transform.rotation.set(...i),this.transform.updateMatrix();const s=q.index?q.toNonIndexed():q.clone(),r=[fe.timber,fe.timberLight,fe.timberDark].includes(e)?"wood":[fe.basket,fe.basketDark].includes(e)?"bamboo":[fe.linen,fe.indigo,fe.clothClay,fe.clothOchre].includes(e)?"linen":"plain",o=s.getAttribute("uv");if(o&&r==="wood"&&n[0]>n[1]&&n[0]>n[2])for(let M=0;M<o.count;M++){const f=o.getX(M);o.setXY(M,o.getY(M),f)}o||s.setAttribute("uv",new te(new Float32Array(s.getAttribute("position").count*2),2)),s.applyMatrix4(this.transform.matrix),s.getAttribute("normal")||s.computeVertexNormals();const a=s.getAttribute("position").count,c=new _q(e),h=new Float32Array(a*3);for(let M=0;M<a;M++)h.set([c.r,c.g,c.b],M*3);s.setAttribute("color",new _e(h,3)),this.parts.has(r)||this.parts.set(r,[]),this.parts.get(r).push(s)}box(q,e,A,n,i,s,r,o=0){this.add(Mm,q,[e,A,n],[i,s,r],[0,o,0])}rod(q,e,A,n){const i=A.clone().sub(e),s=new xt().setFromQuaternion(new eA().setFromUnitVectors(new P(0,1,0),i.clone().normalize()));this.add(AA,q,e.clone().add(A).multiplyScalar(.5).toArray(),[n,i.length(),n],[s.x,s.y,s.z])}finish(q){const e=new xe;e.name=q;for(const[A,n]of this.parts){const i=Sa(n,!1);if(n.forEach(o=>o.dispose()),!i)throw new Error("Market material batch could not be consolidated.");i.computeBoundingSphere();const s=A==="plain"?new Le({color:16777215,vertexColors:!0,roughness:.91,metalness:0,flatShading:!0}):ne(A,16777215,{vertexColors:!0,flatShading:!0}),r=new ie(i,s);r.name="Market "+A+" goods batch",r.castShadow=!0,r.receiveShadow=!0,e.add(r)}return this.parts.clear(),e}}function vs(t,q,e,A,n,i){const s=new ye(n,n*.78,i,14,1,!0);t.add(s,fe.basket,[q,e+i/2,A],[1,1,1]),s.dispose(),t.add(AA,fe.basketDark,[q,e+.035,A],[n*.79,.055,n*.79]);for(let r=0;r<4;r++){const o=r/3,a=n*(.79+o*.21);t.add(_o,r===3?fe.timberLight:fe.basketDark,[q,e+.045+(i-.06)*o,A],[a,a,a],[Math.PI/2,0,0])}}function Jr(t,q,e,A,n=.105){t.add(Ji,fe.dough,[q,e,A],[n,n*.68,n]);for(const i of[-.8,.15,.9])t.rod(fe.flour,new P(q+Math.sin(i)*n*.14,e+n*.61,A+Math.cos(i)*n*.14),new P(q+Math.sin(i)*n*.72,e+n*.4,A+Math.cos(i)*n*.72),.008)}function Wr(t,q,e,A,n=0){t.add(Ji,fe.linen,[q,.015+A*.44,e],[.23,A*.49,.205],[0,.12,n]),t.add(AA,fe.basketDark,[q+n*.1,.015+A*.89,e],[.067,.065,.067]),t.add(Ji,fe.linen,[q+n*.1,.015+A*.97,e],[.09,.072,.075])}function um(t,q){const e=[],A=[],n=[],i=[{x:-11.36,h:1.15,colour:fe.indigo},{x:-10.91,h:1.06,colour:fe.clothOchre},{x:-10.46,h:.93,colour:fe.clothClay}],s=1.82,r=-1.89,o=.4;for(const[M,f]of i.entries()){const u=new _q(f.colour);for(let E=0;E<8;E++){const x=E/8,l=(E+1)/8,p=(z,j)=>[f.x+(z-.5)*o,s-j*f.h,r+Math.sin(j*4.2+M)*.018+Math.sin(z*Math.PI)*.025];for(const[z,j]of[[0,x],[1,l],[1,x],[0,x],[0,l],[1,l]])e.push(...p(z,j)),A.push(u.r,u.g,u.b),n.push(z,1-j)}}t.rod(fe.timberDark,new P(-11.62,s+.06,r),new P(-10.19,s+.06,r),.024);const a=new Ee;a.setAttribute("position",new te(e,3)),a.setAttribute("color",new te(A,3)),a.setAttribute("uv",new te(n,2)),a.computeVertexNormals();const c=ne("linen",16777215,{vertexColors:!0,side:me}),h=new ie(a,c);return h.name="Cloth shop displayed whole lengths",h.castShadow=!0,h.receiveShadow=!0,h.userData.dynamic=!0,q.add(h),{geometry:a,original:new Float32Array(e),top:s,phase:.9,amplitude:.032}}function xm(t){const q=document.createElement("canvas");q.width=512,q.height=256;const e=q.getContext("2d");e.fillStyle="#d6c19b",e.fillRect(0,0,512,256),e.fillStyle="#654d37",e.font='600 93px "Noto Serif SC", "Songti SC", "STSong", serif',e.textAlign="center",e.textBaseline="middle";for(const[a,c]of["蒸饼","新布"].entries())[...c].forEach((h,M)=>e.fillText(h,128+a*256,68+M*116));const A=new SA(q);A.colorSpace=We,A.anisotropy=4;const n=[],i=[],s=[{x:-8.08,y:1.79,z:.7,w:.28,h:.62},{x:-9.05,y:1.83,z:-1.78,w:.31,h:.67}];for(const[a,c]of s.entries()){const h=[c.x-c.w/2,c.y,c.z],M=[c.x+c.w/2,c.y,c.z],f=[c.x+c.w*.46,c.y-c.h,c.z+.015],u=[c.x-c.w*.5,c.y-c.h+.008,c.z+.015];n.push(...h,...u,...M,...M,...u,...f),i.push(a/2,1,a/2,0,(a+1)/2,1,(a+1)/2,1,a/2,0,(a+1)/2,0)}const r=new Ee;r.setAttribute("position",new te(n,3)),r.setAttribute("uv",new te(i,2)),r.computeVertexNormals();const o=new ie(r,new Le({map:A,roughness:1,side:me}));return o.name="Two working shop cloth signs",o.castShadow=!0,o.receiveShadow=!0,o.userData.dynamic=!0,t.add(o),{geometry:r,original:new Float32Array(n),top:1.83,phase:2.1,amplitude:.023}}function dm(t){const q=document.createElement("canvas");q.width=q.height=64;const e=q.getContext("2d"),A=e.createRadialGradient(32,32,1,32,32,30);A.addColorStop(0,"rgba(246,240,219,.38)"),A.addColorStop(.45,"rgba(246,240,219,.13)"),A.addColorStop(1,"rgba(246,240,219,0)"),e.fillStyle=A,e.fillRect(0,0,64,64);const n=new SA(q);n.colorSpace=We;const i=new ZA({map:n,transparent:!0,opacity:.42,depthWrite:!1,side:me});i.forceSinglePass=!0;const s=new hA(new Yt(.35,.45),i,14);s.name="Visible steam above open bun tray",s.userData.dynamic=!0,s.castShadow=!1,s.receiveShadow=!1,s.frustumCulled=!1,t.add(s);const r=new pe,o=Math.atan2(Fe.offset[0],Fe.offset[2]);return a=>{for(let c=0;c<s.count;c++){const h=(a*.18+c/s.count)%1,M=Math.sin(h*Math.PI),f=Math.sin(c*2.4+a*.23);r.position.set(-8.54+f*(.025+h*.075),1.21+h*.43,-.25+h*.12),r.rotation.set(0,o,f*.08),r.scale.set(M*(.55+h*.5),M*(.65+h*.55),1),r.updateMatrix(),s.setMatrixAt(c,r.matrix)}s.instanceMatrix.needsUpdate=!0}}function Em(){const t=new xe;t.name="Working market counters and goods";const q=new lm,e=[{x:4.15,z:-.25,w:1.25,d:.7},{x:5.55,z:-.95,w:.9,d:.65},{x:10.1,z:.685,w:.78,d:1.12},{x:-11.05,z:-1.3,w:1.1,d:.48},{x:7.08,z:13.48,w:.76,d:.68}];vs(q,-8.54,1.035,-.27,.315,.2);for(let h=0;h<6;h++){const M=h*Math.PI/3;Jr(q,-8.54+Math.cos(M)*.175,1.18,-.27+Math.sin(M)*.175,.092)}Jr(q,-8.54,1.21,-.27,.1);const A=new xt(0,.15,-.72),n=new eA().setFromEuler(A),i=new xt().setFromQuaternion(n.clone().multiply(new eA().setFromAxisAngle(new P(1,0,0),Math.PI/2))),s=new P(-8.22,1.29,-.4).addScaledVector(new P(0,1,0).applyQuaternion(n),.026);q.add(AA,fe.basket,[-8.22,1.29,-.4],[.3,.045,.3],[A.x,A.y,A.z]),q.add(_o,fe.basketDark,s.toArray(),[.3,.3,.3],[i.x,i.y,i.z]),q.box(fe.linen,-9.08,.737,.12,.48,.018,.29,-.08),q.add(AA,fe.timberDark,[-9.1,.77,.12],[.15,.035,.15]);for(let h=0;h<3;h++)Jr(q,-9.17+h*.075,.825,.12,.065);q.box(fe.timberLight,4.15,.76,-.25,1.25,.11,.7);for(const h of[3.66,4.64])for(const M of[-.48,-.02])q.box(fe.timber,h,.37,M,.09,.74,.09);q.box(fe.timberDark,4.15,.3,-.25,1.06,.065,.065),q.add(AA,fe.flour,[3.94,.82,-.24],[.27,.012,.235]),q.add(Ji,fe.dough,[3.88,.88,-.26],[.18,.074,.14]),q.add(AA,fe.timberLight,[3.97,.87,-.06],[.035,.52,.035],[0,0,Math.PI/2]);for(const h of[-1,1])q.add(AA,fe.timberDark,[3.97+h*.29,.87,-.06],[.022,.1,.022],[0,0,Math.PI/2]);vs(q,4.48,.82,-.24,.2,.1);for(let h=0;h<4;h++){const M=4.48+Math.sin(h*2.4)*.1,f=-.24+Math.cos(h*2.4)*.09;q.add(AA,fe.dough,[M,.955+h%2*.025,f],[.1,.058,.1]),q.add(AA,fe.crust,[M,.986+h%2*.025,f],[.066,.003,.06])}Wr(q,5.34,-1.08,.6,-.12),Wr(q,5.72,-1.05,.7,.08),Wr(q,5.51,-.8,.51,-.06),q.rod(fe.timberLight,new P(5.1,.1,-1.25),new P(5.99,.12,-1.25),.027);for(const[h,M]of[.43,.94].entries()){vs(q,10.1,.015,M,.29,.4);for(let f=0;f<7;f++){const u=f*2.4,E=f===0?0:.17;q.add(Ji,h?fe.paleFruit:fe.fruit,[10.1+Math.cos(u)*E,.42+(f===0?.08:0),M+Math.sin(u)*E],[.1,.11,.1])}}q.box(fe.timberLight,-11.05,.43,-1.3,1.1,.1,.48);for(const h of[-11.43,-10.67])q.box(fe.timber,h,.215,-1.3,.11,.43,.35);q.box(fe.indigo,-11.3,.5,-1.29,.36,.055,.32,.05),q.box(fe.clothOchre,-11.3,.55,-1.29,.31,.045,.29,.05),vs(q,7.08,.015,13.48,.31,.4),q.box(fe.linen,7.08,.45,13.48,.53,.12,.38,-.07);for(let h=0;h<3;h++)q.add(_o,fe.basketDark,[7.07,.535+h*.012,13.48],[.13+h*.025,.1+h*.025,.13+h*.025],[Math.PI/2,0,0]);const r=um(q,t),o=xm(t);t.add(q.finish("Batched material groups for market worktops and delivered goods"));const a=dm(t);function c(h,M){for(const f of[r,o]){const u=f.geometry.getAttribute("position");for(let E=0;E<u.count;E++){const x=E*3,l=f.original[x],p=f.original[x+1],z=f.original[x+2],j=Math.max(0,f.top-p);u.setXYZ(E,l,p,z+Math.sin(h*.78+l*1.8+f.phase)*j*f.amplitude)}u.needsUpdate=!0,f.geometry.computeVertexNormals()}a(h)}return c(0),t.userData.marketStations=["west-steamed-buns","fresh-flatbread-board","rice-delivery","fruit-side-baskets","cloth-waiting-bench","landing-hamper"],t.userData.additionalDrawCalls=7,{group:t,colliders:e,shelters:[],update:c}}const Ft={wood:7559230,dark:4800306,bamboo:10849373,cream:13812379,cloth:8162693,rust:10909529,blue:6585986,stone:8951948,ceramic:8954778,food:14204294},$o=(t,q=.88)=>new Le({color:t,roughness:q,metalness:0,flatShading:!0}),ze={wood:ne("wood",Ft.wood),dark:ne("wood",Ft.dark),bamboo:ne("bamboo",Ft.bamboo),cream:ne("plaster",Ft.cream),cloth:ne("linen",Ft.cloth),rust:ne("linen",Ft.rust),blue:ne("tile",Ft.blue),stone:ne("stone",Ft.stone),ceramic:ne("ceramic",Ft.ceramic),food:$o(Ft.food)},mm=ne("linen",12496265),NA=ne("wood",Ft.bamboo,{bumpScale:.006}),jm=ne("bamboo",Ft.bamboo,{side:me}),nf=new pt(1,1,1),sf=nf.clone(),gm=new ii(1,1),nn=new ye(1,1,1,10);{const t=sf.getAttribute("uv");for(let q=0;q<t.count;q++){const e=t.getX(q);t.setXY(q,t.getY(q),e)}}function zm(){const t=new xe;t.name="West street and river workshop continuation";const q=[],e=[],A=[],n=[];function i(d,G,O,D,F,U,H,y,Q=t){const sq=new ie(d,G);return sq.position.set(O,D,F),sq.scale.set(U,H,y),sq.castShadow=!0,sq.receiveShadow=!0,Q.add(sq),sq}const s=(d,G,O,D,F,U,H=ze.wood,y=t)=>i(H.userData.surfaceKind==="wood"&&D>F&&D>U?sf:nf,H,d,G,O,D,F,U,y);function r(d,G,O){i(nn,NA,d,O/2,G,.038,O,.038),q.push({x:d,z:G,w:.09,d:.09})}function o(d,G,O,D,F,U=3,H=0){const y=[],Q=[],aq=[.1,.065,.055,.085,.075,.075][H]??.075,pq=(K,T)=>[d+(K-.5)*O,U-T*.26-Math.sin(K*Math.PI)*Math.sin(T*Math.PI)*aq-Math.sin(K*Math.PI*(H===4?10:8))*Math.sin(T*Math.PI)*.018,G+(T-.5)*D];for(let K=0;K<10;K++)for(let T=0;T<32;T++)for(const[hq,I]of[[T/32,K/10],[T/32,(K+1)/10],[(T+1)/32,K/10],[(T+1)/32,K/10],[T/32,(K+1)/10],[(T+1)/32,(K+1)/10]])y.push(...pq(hq,I)),Q.push(hq,1-I);const kq=new Ee;kq.setAttribute("position",new te(y,3)),kq.setAttribute("uv",new te(Q,2)),kq.computeVertexNormals();const Oq=ne(H===0||H===2?"oilcloth":"linen",F,{variant:H,side:me}),Bq=new ie(kq,Oq);Bq.name=["Mended oilcloth at umbrella repair","Bound linen over the soup stove","Dark waxed cloth at the cargo depot","Coarse woven bamboo workshop shade","Indigo edged cloth workshop shade","Weathered river tea awning"][H],Bq.castShadow=!0,Bq.receiveShadow=!0,Bq.userData.rainSurface="awning",Bq.userData.playerOccluder=!0,Bq.userData.fadeGroup=Bq.uuid,Bq.userData.materialStory=H,t.add(Bq),A.push(Bq);for(const K of[-1,1])r(d+K*(O/2-.08),G+D/2-.02,U-.26),r(d+K*(O/2-.08),G-D/2+.02,U);s(d,U-.25,G+D/2,O,.055,.06,NA),s(d,U,G-D/2,O,.055,.06,NA);const iq=[],k=[];for(let K=0;K<32;K++){const T=K/32,hq=(K+1)/32,I=xq=>.045+(H===1||H===5?.025*(.5+.5*Math.cos(xq*Math.PI*14)):.01*Math.sin(xq*Math.PI*12)),X=pq(T,1),cq=pq(hq,1),J=[X[0],X[1]-I(T),X[2]+.012],qq=[cq[0],cq[1]-I(hq),cq[2]+.012];iq.push(...X,...J,...cq,...cq,...J,...qq),k.push(T,0,T,.1,hq,0,hq,0,T,.1,hq,.1)}const _=new Ee;_.setAttribute("position",new te(iq,3)),_.setAttribute("uv",new te(k,2)),_.computeVertexNormals();const rq=new ie(_,Oq);rq.name="Folded rain-dark canopy hem",rq.castShadow=!0,rq.receiveShadow=!0,t.add(rq);for(const K of[.25,.75]){const T=new P(...pq(K,0)),hq=new P(...pq(K,1)),I=hq.clone().sub(T),X=i(nn,NA,...T.clone().add(hq).multiplyScalar(.5).toArray(),.018,I.length(),.018);X.position.y-=.12,X.quaternion.setFromUnitVectors(new P(0,1,0),I.normalize())}return e.push({x:d,z:G,w:O,d:D,y:U,eaveY:U-.26}),Bq}function a(d,G,O=2,D=.7,F=.76){for(let U=0;U<3;U++)s(d,F,G+(U-1)*D/3,O,.1,D/3-.012);for(const U of[-1,1])for(const H of[-1,1])s(d+U*(O/2-.13),F/2,G+H*(D/2-.1),.1,F,.1,ze.dark);s(d,.25,G,O-.22,.065,.065,ze.dark),q.push({x:d,z:G,w:O,d:D})}function c(d,G,O=.29,D=.5){const F=i(new ye(O,O*.79,D,12,1,!0),jm,d,D/2,G,1,1,1),U=i(new Jn(O*.8,16),ze.dark,d,.028,G,1,1,1);U.rotation.x=-Math.PI/2;const H=i(new ut(O,.022,5,20),ze.bamboo,d,D,G,1,1,1);H.rotation.x=-Math.PI/2;for(let y=1;y<5;y++){const Q=i(new ut(O*(.8+y*.04),.012,4,16),ze.wood,d,y*D/5,G,1,1,1);Q.rotation.x=-Math.PI/2}return q.push({x:d,z:G,w:O*2,d:O*2}),F}function h(d,G,O=.5){i(gm,mm,d,O*.43,G,O*.55,O*.43,O*.42),s(d,O*.42,G,O*.08,O*.75,O*.86,ze.bamboo),q.push({x:d,z:G,w:O*1.1,d:O*.84})}function M(d,G,O,D=2.32,F=.52){const U=document.createElement("canvas");U.width=256,U.height=384;const H=U.getContext("2d");H.fillStyle="#cbbc96",H.fillRect(0,0,U.width,U.height),H.fillStyle="#b4a27b",H.fillRect(0,0,12,384),H.fillRect(244,0,12,384),H.fillRect(0,370,256,14),H.fillStyle="#534332",H.font='500 136px "Noto Serif SC",serif',H.textAlign="center",H.textBaseline="middle",[...d].forEach((aq,pq)=>H.fillText(aq,128,384*(pq+.5)/d.length));const y=new SA(U);y.colorSpace=We,y.anisotropy=4;const Q=new Yt(F,.78,1,4),sq=Q.getAttribute("position");for(let aq=0;aq<sq.count;aq++)sq.setZ(aq,.016*Math.sin(sq.getY(aq)*8));Q.computeVertexNormals();const Mq=new ie(Q,new Le({map:y,roughness:1,side:me}));return Mq.name="Readable hanging trade cloth "+d,Mq.position.set(G,D,O),Mq.castShadow=!0,Mq.receiveShadow=!0,t.add(Mq),s(G,D+.4,O,F+.055,.027,.035,NA),s(G,D-.4,O,F+.035,.025,.032,NA),i(nn,NA,G,D+.49,O,.012,.17,.012),Mq}function f(d,G,O,D=.13){const F=i(new qA(D,10,6,0,Math.PI*2,0,Math.PI/2),ze.ceramic,d,G,O,1,.65,1);F.rotation.x=Math.PI,i(new Jn(D*.84,12),ze.food,d,G+.006,O,1,1,1).rotation.x=-Math.PI/2}function u(d,G,O,D,F,U=0){const H=new xe;H.position.set(d,G,O),H.rotation.z=U,t.add(H);const y=[];for(let Mq=0;Mq<12;Mq++){const aq=Mq*Math.PI/6,pq=(Mq+1)*Math.PI/6;y.push(0,.24,0,Math.cos(aq)*D,0,Math.sin(aq)*D,Math.cos(pq)*D,0,Math.sin(pq)*D)}const Q=new Ee;Q.setAttribute("position",new te(y,3)),Q.computeVertexNormals();const sq=new ie(Q,$o(F));sq.material.side=me,sq.castShadow=!0,H.add(sq),i(nn,ze.bamboo,0,-.28,0,.018,.85,.018,H);for(let Mq=0;Mq<12;Mq++){const aq=new P(Math.cos(Mq*Math.PI/6)*D,0,Math.sin(Mq*Math.PI/6)*D),pq=new P(0,.235,0),kq=aq.clone().sub(pq);i(nn,ze.bamboo,...pq.clone().add(aq).multiplyScalar(.5).toArray(),.008,kq.length(),.008,H).quaternion.setFromUnitVectors(new P(0,1,0),kq.normalize())}}o(-33,.15,4.8,2.8,9081468,3.1,0),a(-33,-.48,2.4,.75),M("修伞",-35.6,1.57,2.38),u(-33,.98,-.45,.55,12822904,.16),u(-35,1.1,-.65,.43,8165008,-.3);for(let d=0;d<7;d++){const G=s(-33.6+d*.065,.83,-.35,.025,.025,.58,ze.bamboo);G.rotation.y=.23}s(-32.3,.86,-.48,.56,.085,.48,ze.rust),c(-31.1,-.55,.25,.55),o(-25,.1,5.3,3,10127980,3.15,1),a(-25.3,-.45,2.2,.78),M("热汤",-27.84,1.62,2.4),i(nn,ze.dark,-24,.38,-.6,.34,.76,.34),q.push({x:-24,z:-.6,w:.75,d:.75});const E=ne("ceramic",5662560,{roughness:1});i(new ye(.36,.3,.36,16,1,!0),E,-24,.91,-.6,1,1,1);const x=i(new Jn(.325,20),$o(9205325,.7),-24,1.035,-.6,1,1,1);x.rotation.x=-Math.PI/2;const l=i(new ut(.35,.025,5,24),E,-24,1.09,-.6,1,1,1);l.rotation.x=-Math.PI/2;for(let d=0;d<4;d++)f(-26.05+d*.42,.82,-.33);const p=new ie(new ye(.13,.13,.3,10),new Le({color:12951920,emissive:12353607,emissiveIntensity:.12,roughness:.9}));p.name="Low warm paper shade above the soup counter",p.position.set(-25.1,2.34,-.1),p.castShadow=!0,t.add(p),i(nn,NA,-25.1,2.72,-.1,.008,.44,.008);const z=new Bi(16762001,3.2,5,2);z.position.set(-25.1,2.1,-.1),t.add(z),h(-27.2,-.7,.55),s(-26.2,.87,-.58,.52,.1,.45,ze.cream),o(-17,.1,5.2,3,7439997,3.05,2),a(-16.1,-.52,1.35,.72),M("货栈",-19.78,1.62,2.3);for(const[d,G,O]of[[-18.8,-.8,.62],[-18.15,-.68,.6],[-17.4,-.82,.52]])h(d,G,O);c(-15,-.8,.36,.63),s(-16.15,.84,-.5,.7,.04,.45,ze.cream);for(let d=0;d<5;d++)s(-17.9+d*.12,.1,-1.23,.07,.12,.92,ze.wood);for(const[d,G]of[[-33,6.2],[-25,6.5],[-17,6.3]]){s(d,1.12,-2,G,2.24,.22,ze.cream),s(d,2.28,-2,G+.12,.12,.34,ze.blue),s(d,.2,-1.875,G,.32,.045,ze.stone);for(const O of[-1,1])s(d+O*G/2,1.15,-1.98,.14,2.3,.3,ze.dark)}for(const d of[-37.2,-29.3,-21.3,-13.4])s(d,.22,-1.2,1.25,.44,.65,ze.stone),c(d,-1.2,.22,.53);o(16,12,4.9,2.7,10131840,3,3),a(15.8,11.85,2.5,.72),M("竹作",13.35,13.37,2.28);for(const[d,G,O]of[[17.8,12,.34],[18.4,11.75,.29],[14,11.6,.31]])c(d,G,O,.48);for(let d=0;d<11;d++){const G=s(15.5+d*.065,.84,11.85,.023,.018,.58,ze.bamboo);G.rotation.y=.12}i(new ut(.28,.035,5,18),ze.bamboo,16.45,.87,11.9,1,1,1).rotation.x=-Math.PI/2,o(24,12,5.3,2.7,8162443,3.12,4),a(23.3,11.9,1.75,.7),M("收布",21.15,13.37,2.4);for(const[d,G]of[9332311,7441546,12364414].entries()){const O=s(24+d*.6,1.35,11.25,.5,1.4,.035,ne("linen",G));O.userData.dynamic=!0,n.push(O),s(23.1,.85+d*.075,11.9,1.1-d*.06,.065,.45,ne("linen",G))}s(24.6,2.1,11.25,2.1,.05,.06,ze.bamboo),c(26,11.8,.32,.44),o(33,12,5.5,2.7,7900028,3.05,5),a(31.85,11.9,1.7,.72),M("茶歇",30.05,13.37,2.33);for(let d=0;d<3;d++)f(31.3+d*.42,.83,12,.1);i(new ye(.17,.22,.36,10),ze.ceramic,32.1,.99,11.72,1,1,1);for(const[d,G,O]of[[34.5,11.75,.58],[35.15,11.8,.52],[34.75,12.3,.5]])h(d,G,O);const j=new ie(new ye(.14,.14,.35,10),new Le({color:14003568,emissive:12353607,emissiveIntensity:.35,roughness:.8}));j.position.set(31.4,2.3,12.8),t.add(j);const R=new Bi(16765338,3.5,4.5,2);R.position.set(31.4,2,12.6),t.add(R);const v=new xe;v.name="Cargo punt tied at the river landing",v.position.set(33.1,-.2,9.85),v.userData.dynamic=!0,t.add(v),s(0,0,0,3.2,.14,1.15,ze.dark,v);for(const d of[-1,1])s(0,.18,d*.59,3.4,.34,.07,ze.wood,v),s(d*1.65,.18,0,.08,.34,1.18,ze.wood,v);for(const d of[-.7,.15,.85])s(d,.25,0,.6,.36,.72,ze.bamboo,v);const B=new Uh(new Ee().setFromPoints([new P(34.65,-.02,10.3),new P(35.45,.24,11)]),new ma({color:6904640}));t.add(B);for(const d of[12.3,20.5,28.5,37.5])s(d,.45,11.2,.9,.9,.36,ze.stone),s(d,.93,11.2,1.05,.08,.46,ze.cream);const C=[{x:-36.8,z:1.5},{x:36.8,z:13.8}];for(const d of C){s(d.x,.41,d.z,1.2,.13,.45,ze.wood);for(const G of[-1,1])s(d.x+G*.4,.2,d.z,.12,.4,.35,ze.dark);q.push({x:d.x,z:d.z,w:1.2,d:.45})}const m=pm();return t.userData.streetChapters=6,t.userData.residentPlans=m.length,{group:t,colliders:q,shelters:e,rainMeshes:A,residents:m,update(d){for(const[G,O]of n.entries())O.rotation.z=Math.sin(d*.63+G*.8)*.012;v.position.y=-.2+Math.sin(d*.47)*.009,v.rotation.z=Math.sin(d*.39)*.004}}}const Zq=(t,q,e,A,n,i,s)=>({key:t,label:q,x:e,z:A,pose:n,duration:i,durationVariation:i*.18,partnerId:s});function pm(){return[{id:"west-umbrella-maker",name:"Umbrella repairer fitting a new rib",job:"补伞匠",role:"man",prop:"cloth",pace:.36,soundKind:"conversation",rainResponse:"sheltered-work",shelterStage:0,stages:[Zq("repair","换好一根伞骨",-33.5,.75,"work",8),Zq("serve","把补好的伞交给客人",-33.1,1.15,"talk",4,"west-umbrella-client"),Zq("sort","整理下一把伞的布片",-33.8,.65,"work",6)]},{id:"west-umbrella-client",name:"Neighbour waiting for a repaired umbrella",job:"取伞街坊",role:"woman",pace:.36,rainResponse:"seek-cover",shelterStage:0,stages:[Zq("shelter","在伞棚边避雨",-32.3,.75,"idle",5),Zq("collect","听师傅交代补好的伞",-32.15,1.5,"talk",4,"west-umbrella-maker"),Zq("check","走到棚口检查伞面",-31.35,2,"idle",5),Zq("return","回来等同行的人",-32.3,.75,"idle",7)]},{id:"west-umbrella-helper",name:"Apprentice sorting dry umbrella cloth",job:"伞铺学徒",role:"childAlt",scale:.73,prop:"cloth",pace:.38,rainResponse:"sheltered-work",shelterStage:0,stages:[Zq("sort","分好干燥的补伞布",-34.45,.55,"work",8),Zq("assist","给师傅递下一块布",-34,1.45,"talk",3,"west-umbrella-maker"),Zq("watch","站在棚沿看路过的人",-34.6,1.9,"idle",6)]},{id:"west-soup-cook",name:"Soup cook keeping the pot warm",job:"热汤摊主",role:"cook",pace:.33,soundKind:"bun",rainResponse:"sheltered-work",shelterStage:0,stages:[Zq("prepare","在热锅边备一碗汤",-25.5,.65,"work",7),Zq("serve","招呼等汤的客人",-25.35,1.15,"talk",4,"west-soup-customer"),Zq("reset","收拾碗和案板",-26.35,.55,"work",6)]},{id:"west-soup-customer",name:"Customer warming their hands around a bowl",job:"喝汤客人",role:"woman",prop:"bowl",pace:.34,rainResponse:"seek-cover",shelterStage:0,stages:[Zq("wait","在汤摊里等候",-24.4,.85,"idle",5),Zq("order","向摊主接过热汤",-24.35,1.45,"talk",4,"west-soup-cook"),Zq("drink","退到棚边慢慢喝汤",-23.25,1.65,"idle",9),Zq("return","把碗送回摊边",-24.4,.85,"work",3)]},{id:"west-soup-neighbour",name:"Old neighbour chatting beside the soup counter",job:"等雨老街坊",role:"elder",prop:"bowl",pace:.29,soundKind:"conversation",rainResponse:"sheltered-work",shelterStage:0,stages:[Zq("warm","捧着碗暖手",-26.7,1.15,"idle",9),Zq("chat","和熟识的摊主聊两句",-26.5,1.65,"talk",5,"west-soup-cook"),Zq("rain","看一眼檐外的雨",-27,1.9,"idle",7)]},{id:"west-cargo-porter",name:"Porter moving bundles inside the west depot",job:"货栈挑夫",role:"porter",pace:.5,soundKind:"porter",rainResponse:"brief-outdoor-work",shelterStage:0,stages:[Zq("pickup","在货栈檐下接一包货",-18.35,.65,"work",5),Zq("carry","绕过空筐把货送进来",-19.15,2,"idle",1),Zq("deliver","等伙计点清货物",-17.1,1.8,"talk",4,"west-cargo-clerk"),Zq("return","回到货堆接下一包",-18.35,.65,"work",4)]},{id:"west-cargo-clerk",name:"Depot clerk checking arriving bundles",job:"货栈记账伙计",role:"man",pace:.32,soundKind:"conversation",rainResponse:"sheltered-work",shelterStage:0,stages:[Zq("count","在账板前核对数目",-16.35,.55,"work",8),Zq("receive","接应送来的货包",-16.25,1.5,"talk",4,"west-cargo-porter"),Zq("stack","整理刚收到的东西",-15.35,.75,"work",7)]},{id:"west-cargo-picker",name:"Market shopper choosing a delivered basket",job:"挑货顾客",role:"fruitSeller",prop:"fruit",pace:.35,rainResponse:"seek-cover",shelterStage:0,stages:[Zq("browse","在货栈棚里挑一只筐",-15.25,1.45,"idle",8),Zq("ask","问伙计新货放在哪里",-15.65,2.05,"talk",4,"west-cargo-clerk"),Zq("step-back","拿着篮子让出搬货的位置",-14.15,2,"idle",7)]},{id:"river-basket-maker",name:"Basket maker weaving at the river workbench",job:"河岸竹匠",role:"elder",pace:.3,soundKind:"conversation",rainResponse:"sheltered-work",shelterStage:0,stages:[Zq("weave","把竹篾压进篮沿",15.25,12.95,"work",10),Zq("show","把新编的篮子给客人看",15.35,13.55,"talk",5,"river-basket-buyer"),Zq("trim","回到案边修齐竹篾",14.65,12.9,"work",7)]},{id:"river-basket-buyer",name:"Buyer comparing the river workshop baskets",job:"买篮子的客人",role:"woman",prop:"fruit",pace:.33,rainResponse:"seek-cover",shelterStage:0,stages:[Zq("wait","在竹棚前等师傅收口",16.55,13,"idle",8),Zq("choose","挑一只编好的篮子",16.45,13.65,"talk",4,"river-basket-maker"),Zq("inspect","退到路边试试篮子提手",17.15,14.2,"idle",7)]},{id:"river-basket-helper",name:"Basket apprentice carrying finished work to the shelf",job:"竹作学徒",role:"man",prop:"fruit",pace:.37,rainResponse:"sheltered-work",shelterStage:0,stages:[Zq("collect","把编好的竹篮放上架",17.8,12.95,"work",6),Zq("assist","过来听师傅交代下一只篮子",14.1,13.75,"talk",4,"river-basket-maker"),Zq("return","回架边整理竹篮",17.8,12.95,"work",6)]},{id:"river-cloth-keeper",name:"Cloth worker folding bolts brought in from rain",job:"布坊掌柜",role:"woman",prop:"cloth",pace:.34,soundKind:"cloth",rainResponse:"sheltered-work",shelterStage:0,stages:[Zq("fold","把收下来的布叠整齐",23,12.9,"work",8),Zq("serve","给客人看干燥的布料",23.15,13.6,"talk",4,"river-cloth-customer"),Zq("check","检查布边有没有受潮",22.4,13,"work",6)]},{id:"river-cloth-customer",name:"Customer choosing cloth beneath the river awning",job:"挑布客人",role:"man",pace:.31,rainResponse:"seek-cover",shelterStage:0,stages:[Zq("wait","在布棚里等一等",24.3,13,"idle",6),Zq("choose","摸一摸掌柜递来的布",24.25,13.65,"talk",4,"river-cloth-keeper"),Zq("look","到棚口对着天光看颜色",25.2,14.2,"idle",7)]},{id:"river-cloth-helper",name:"Cloth apprentice sheltering freshly gathered fabric",job:"收布学徒",role:"childAlt",scale:.78,prop:"cloth",pace:.4,rainResponse:"brief-outdoor-work",shelterStage:0,stages:[Zq("stack","把刚收进来的布放好",25.45,12.95,"work",7),Zq("fetch","去棚边接一匹待收的布",26.55,14.1,"work",3),Zq("bring","把布送到掌柜手边",22.1,13.9,"talk",3,"river-cloth-keeper")]},{id:"river-tea-keeper",name:"Landing tea keeper pouring for passing workers",job:"河埠茶摊主",role:"cook",prop:"bowl",pace:.31,soundKind:"tea",rainResponse:"sheltered-work",shelterStage:0,stages:[Zq("pour","给过路人斟一碗茶",31.5,13,"work",7),Zq("serve","招呼客人到棚下歇脚",31.8,13.65,"talk",4,"river-tea-guest"),Zq("tidy","把茶碗收回案边",30.8,13.1,"work",5)]},{id:"river-tea-guest",name:"Traveller pausing for tea by the tied cargo boat",job:"歇脚旅人",role:"elder",prop:"bowl",pace:.3,rainResponse:"seek-cover",shelterStage:0,stages:[Zq("rest","在棚下捧着热茶歇脚",33,13,"idle",10),Zq("chat","问茶摊主河上的雨势",33,13.7,"talk",5,"river-tea-keeper"),Zq("watch-boat","去岸边看看系住的小船",32.4,14.45,"idle",8)]},{id:"river-cargo-hand",name:"Landing worker checking cargo under the shelter",job:"河埠装货人",role:"porter",pace:.44,soundKind:"porter",rainResponse:"brief-outdoor-work",shelterStage:0,stages:[Zq("count","在棚内点好避雨的货包",34.25,13.1,"work",7),Zq("deliver","把小件送到河埠伙计手边",35.4,14.35,"talk",4,"river-supply-runner"),Zq("dry","回到棚沿擦去包裹上的水",34.25,13.1,"work",5)]},{id:"west-umbrella-walker",name:"Umbrella walker visiting the west morning market",job:"西街过路伞客",role:"hat",umbrella:11903096,pace:.44,soundKind:"conversation",rainResponse:"covered-travel",stages:[Zq("enter","沿河走进西街早市",-35.2,3.65,"umbrella",3),Zq("pause-repair","停在修伞铺外等同行人",-29.5,2.65,"umbrella",6,"west-umbrella-client"),Zq("look-food","经过热汤摊时放慢脚步",-22.8,3.65,"umbrella",4),Zq("return","沿原路慢慢走回去",-35.2,3.65,"umbrella",3)]},{id:"river-umbrella-walker",name:"Umbrella neighbour walking between river workshops",job:"河岸过路街坊",role:"woman",umbrella:8492948,pace:.47,rainResponse:"covered-travel",stages:[Zq("leave-bridge","从桥头走向河岸作坊",11.2,15.45,"umbrella",4),Zq("watch-weaving","站在竹作外看看新篮子",19.2,14.8,"umbrella",6,"river-basket-helper"),Zq("pass-cloth","沿布坊外边慢慢走",27.7,15.45,"umbrella",3),Zq("return","回桥头等熟人",11.2,15.45,"umbrella",5)]},{id:"river-supply-runner",name:"Supplier exchanging small bundles at the river landing",job:"河埠送货伙计",role:"man",prop:"cloth",pace:.49,rainResponse:"brief-outdoor-work",shelterStage:0,stages:[Zq("wait","在茶棚边等货物点清",35.2,13.15,"idle",7),Zq("receive","接过装货人递来的小包",36.2,14.65,"talk",4,"river-cargo-hand"),Zq("carry","把小包送往布坊方向",28.9,15,"idle",3),Zq("return","回到河埠再核对一遍",35.2,13.15,"work",5)]}]}const Lr=t=>ve.clamp(Number.isFinite(t)?t:0,0,1),$c={stone:{dark:.22,rough:.22},tile:{dark:.16,rough:.19},wood:{dark:.08,rough:.05},bamboo:{dark:.06,rough:.03},linen:{dark:.07,rough:.015},oilcloth:{dark:.12,rough:.1},plaster:{dark:.025,rough:0},ceramic:{dark:0,rough:0},foliage:{dark:.07,rough:.03},bark:{dark:.1,rough:.025}};function Gm(t){const q=new WeakMap;let e=[],A=[],n=[],i=-1;function s(){i=t.children.length;const r=new Set,o=new Set;t.traverse(a=>{a.isPointLight&&o.add(a);const c=a;if(c.isMesh)for(const h of Array.isArray(c.material)?c.material:[c.material]){const M=h;M.isMeshStandardMaterial&&r.add(M)}}),e=[],n=[];for(const a of r){const c=String(a.userData.surfaceKind??a.userData.weatherSurface??"");if($c[c]){let h=q.get(a);if(!h){const M=Number(a.userData.weatherColorFactor)||1,f=Number.isFinite(a.userData.weatherDryRoughness)?Number(a.userData.weatherDryRoughness):a.roughness;h={material:a,color:a.color.clone().multiplyScalar(1/M),roughness:f,kind:c},q.set(a,h),a.userData.weatherDryRoughness=f}e.push(h)}if(a.emissiveIntensity>0&&a.emissive.getHex()!==0){const h=Number.isFinite(a.userData.weatherEmissive)?Number(a.userData.weatherEmissive):a.emissiveIntensity;a.userData.weatherEmissive=h,n.push({material:a,intensity:h})}}A=[...o].map(a=>{const c=Number.isFinite(a.userData.weatherIntensity)?Number(a.userData.weatherIntensity):a.intensity;return a.userData.weatherIntensity=c,{light:a,intensity:c}})}return{update(r){t.children.length!==i&&s();const o=Lr(r.wetness),a=Lr(r.cloud),c=Lr(r.rain);for(const{material:h,color:M,roughness:f,kind:u}of e){const E=$c[u],x=1-E.dark*o;h.color.copy(M).multiplyScalar(x),h.roughness=Math.max(.45,f-E.rough*o),h.userData.weatherColorFactor=x}for(const{light:h,intensity:M}of A)h.intensity=M*(.38+.62*a);for(const{material:h,intensity:M}of n)h.emissiveIntensity=M*(.42+.58*a);t.userData.weather={rain:c,wetness:o,cloud:a,affectedMaterials:e.length}}}}const Xs=(t,q=1)=>new Le({color:t,roughness:q,metalness:0,flatShading:!0}),Im={wood:6837056},Ve=new pe;let Hs=1847;function Qt(){return Hs=Hs*1664525+1013904223>>>0,Hs/4294967296}function et(t,q,e,A,n,i,s,r){const o=new ie(new pt(q,e,A),r);return o.position.set(n,i,s),o.castShadow=!0,o.receiveShadow=!0,t.add(o),o}function Vs(t,q,e,A,n,i=6){const s=e.clone().sub(q),r=new ie(new ye(A*.85,A,s.length(),i),n);return r.position.copy(q).add(e).multiplyScalar(.5),r.quaternion.setFromUnitVectors(new P(0,1,0),s.normalize()),r.castShadow=!0,r.receiveShadow=!0,t.add(r),r}function Ym(){const t=document.createElement("canvas");t.width=t.height=128;const q=t.getContext("2d"),e=q.createRadialGradient(64,64,3,64,64,63);e.addColorStop(0,"rgba(23,36,29,.6)"),e.addColorStop(.45,"rgba(23,36,29,.27)"),e.addColorStop(1,"rgba(23,36,29,0)"),q.fillStyle=e,q.fillRect(0,0,128,128);const A=new SA(t);return A.colorSpace=We,A}const vm=Ym();function qa(t,q,e=.45){const A=new ie(new Yt(t,q),new ZA({map:vm,transparent:!0,opacity:e,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));return A.rotation.x=-Math.PI/2,A.position.y=.022,A.renderOrder=2,A}function wm(t){const q=ne("stone",10266530,{variant:1,bumpScale:.014});et(t,Te.maxX-Te.minX,.05,Te.maxZ-Te.minZ,(Te.minX+Te.maxX)/2,-.017,(Te.minZ+Te.maxZ)/2,ne("stone",7636862,{variant:0,bumpScale:.009})),et(t,Ne.maxX-Ne.minX,.05,Ne.maxZ-lt.maxZ,(Ne.minX+Ne.maxX)/2,-.017,(lt.maxZ+Ne.maxZ)/2,ne("stone",7636862,{variant:0,bumpScale:.009}));const e=new pt(.91,.075,.57),A=new _q;for(const[s,r,o,a,c]of[["Near-bank continuous stone paving",Te.minX-1,-1.55,Math.ceil((Te.maxX-Te.minX+2.3)/.96),11],["Far-bank continuous workshop paving",Ne.minX-.5,11.15,Math.ceil((Ne.maxX-Ne.minX+1.2)/.96),9]]){const h=new hA(e,q,a*c);h.name=s,h.castShadow=!1,h.receiveShadow=!0;let M=0;for(let f=0;f<c;f++)for(let u=0;u<a;u++){const E=r+u*.96+f%2*.48,x=o+f*.58;Ve.position.set(E,-.0225+(Qt()-.5)*.01,x),Ve.rotation.set(0,(Qt()-.5)*.025,0),Ve.scale.set(.97+Qt()*.03,1,.98+Qt()*.02),Ve.updateMatrix(),h.setMatrixAt(M,Ve.matrix),A.setHSL(.45+Qt()*.02,.018+Qt()*.015,.72+Qt()*.055),h.setColorAt(M++,A)}t.add(h)}const n=144,i=new hA(new pt(.74,.12,.42),ne("stone",9937561,{variant:2,bumpScale:.018}),n*2);for(let s=0;s<n*2;s++)Ve.position.set(-55+s%n*.77,-.03,s<n?4.72:10.97),Ve.rotation.set(0,0,0),Ve.scale.set(1,1,1),Ve.updateMatrix(),i.setMatrixAt(s,Ve.matrix);i.receiveShadow=!0,i.castShadow=!0,t.add(i)}function qh(t,q){const A=new hA(new pt(.96,.31,.24),ne("stone",10726816,{variant:3,bumpScale:.022}),420),n=new _q;let i=0;for(let s=0;s<3;s++)for(let r=0;r<140;r++)Ve.position.set(-70+r+s%2*.5,-.25-s*.3,q),Ve.rotation.set(0,0,0),Ve.scale.set(1,1,1),Ve.updateMatrix(),A.setMatrixAt(i,Ve.matrix),n.setHSL(.18,.07,.45+Qt()*.12),A.setColorAt(i++,n);A.receiveShadow=!0,A.castShadow=!0,t.add(A)}function Rm(t){const q=new xe,e=[],A=[],n=new _q,i=rt.x,s=rt.z0,r=rt.z1-rt.z0,o=32,a=rt.width;function c(l,p,z=0){return[i+p,ln({x:i,z:l})+z,l]}function h(l,p,z,j,R){e.push(...l,...p,...j,...p,...z,...j);for(let v=0;v<6;v++)A.push(R.r,R.g,R.b)}for(let l=0;l<o;l++){const p=s+r*l/o,z=s+r*(l+1)/o;n.setHex(l%3===0?11908514:10857884),h(c(p,-a/2),c(z,-a/2),c(z,a/2),c(p,a/2),n);const j=n.clone().multiplyScalar(.72);h(c(p,-a/2,-.4),c(z,-a/2,-.4),c(z,-a/2),c(p,-a/2),j),h(c(p,a/2),c(z,a/2),c(z,a/2,-.4),c(p,a/2,-.4),j)}const M=new Ee;M.setAttribute("position",new te(e,3)),M.setAttribute("color",new te(A,3)),M.computeVertexNormals();const f=[];for(let l=0;l<e.length;l+=3)f.push(e[l]*.7,e[l+2]*.7);M.setAttribute("uv",new te(f,2));const u=new ie(M,ne("stone",16777215,{vertexColors:!0,variant:1,side:me,bumpScale:.012}));u.receiveShadow=!0,u.castShadow=!0,q.add(u);const E=ne("stone",9609099,{variant:0}),x=ne("stone",12960422,{variant:2});for(const l of[-1,1]){const p=[];for(let z=0;z<=12;z++){const j=s+r*z/12,R=ln({x:i,z:j});et(q,.16,.69,.16,i+l*1.39,R+.35,j,E),et(q,.25,.1,.25,i+l*1.39,R+.73,j,x),p.push(new P(i+l*1.39,R+.69,j))}for(let z=0;z<12;z++)Vs(q,p[z],p[z+1],.065,E,4)}return t.add(q),u}function Cm(){const t=new xe,q=ne("wood",8413512,{variant:1}),e=ne("wood",11242336,{variant:0}),A=[[-1.8,0],[-1.15,-.55],[1.1,-.55],[1.8,0],[1.1,.55],[-1.15,.55]],n=[];for(let c=0;c<6;c++){const h=A[c],M=A[(c+1)%6];n.push(h[0],.18,h[1],M[0],.18,M[1],h[0]*.8,-.18,h[1]*.7,M[0],.18,M[1],M[0]*.8,-.18,M[1]*.7,h[0]*.8,-.18,h[1]*.7)}const i=new Ee;i.setAttribute("position",new te(n,3)),i.computeVertexNormals();const s=[];for(let c=0;c<n.length;c+=3)s.push((n[c]+1.8)/3.6,(n[c+1]+.18)/.4);i.setAttribute("uv",new te(s,2));const r=new ie(i,q);r.castShadow=!0,t.add(r),et(t,2.8,.08,.78,0,-.08,0,q);for(let c=0;c<6;c++){const h=A[c],M=A[(c+1)%6];Vs(t,new P(h[0],.2,h[1]),new P(M[0],.2,M[1]),.045,e)}for(const c of[-.85,.85])et(t,.32,.08,.94,c,.16,0,e);const o=new ye(.55,.55,1.25,10,1,!0,Math.PI/2,Math.PI),a=new ie(o,ne("oilcloth",12889724,{variant:2,side:me,flatShading:!0}));a.rotation.z=Math.PI/2,a.position.set(.05,.34,0),t.add(a);for(const c of[-.57,.67])for(const h of[-1,1])et(t,.04,.43,.04,c,.26,h*.5,e);return Vs(t,new P(-1.3,.2,.35),new P(-2.2,.5,1.25),.035,e),t.position.set(-5.8,-.24,7.35),t.rotation.y=.08,t}function Sm(t){const q=new Ee;q.setAttribute("position",new te([-.035,0,0,.035,0,0,.05,.55,.03,.035,0,0,.13,.4,.1,.05,.55,.03],3)),q.computeVertexNormals();const e=260,A=new hA(q,new Le({color:8028246,side:me,roughness:1}),e);for(let n=0;n<e;n++){const i=Math.floor(n/20),s=-43+i*6.9+(Qt()-.5)*.75,r=(i%2?4.95:10.76)+(Qt()-.5)*.16;Ve.position.set(s,-.18,r),Ve.rotation.set(0,Qt()*6.28,0),Ve.scale.setScalar(.6+Qt()*.8),Ve.updateMatrix(),A.setMatrixAt(n,Ve.matrix)}A.castShadow=!0,A.receiveShadow=!0,t.add(A)}function Nn(t,q,e,A,n=0){const i=new xe,s=ne("plaster",13552816,{variant:1}),r=ne("stone",9804934,{variant:2}),o=ne("tile",5860964,{variant:0});et(i,A,1.38,.3,0,.69,0,s),et(i,A,.3,.35,0,.15,0,r),et(i,A+.12,.12,.5,0,1.44,0,o);const a=new ie(new ye(.17,.17,A+.16,3),o);a.rotation.z=Math.PI/2,a.position.set(0,1.53,0),a.castShadow=!0,i.add(a);for(const c of[-A/2,A/2])et(i,.38,1.6,.45,c,.8,0,s);i.position.set(q,0,e),i.rotation.y=n,t.add(i)}function Om(){const t=document.createElement("canvas");t.width=t.height=64;const q=t.getContext("2d"),e=q.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(247,241,221,.55)"),e.addColorStop(1,"rgba(247,241,221,0)"),q.fillStyle=e,q.fillRect(0,0,64,64),new SA(t)}function Pm(t,q,e,A=.3){const n=ne("bamboo",11573613,{variant:1}),i=new xe,s=new ie(new ye(A,A*.78,.44,12),n);s.position.y=.22,s.castShadow=!0,s.receiveShadow=!0,i.add(s);const r=new ie(new ut(A,.022,4,16),Xs(12624491));r.rotation.x=Math.PI/2,r.position.y=.45,i.add(r);for(let o=0;o<4;o++){const a=new ie(new ut(A*(.81+o*.045),.009,3,16),Xs(7166268));a.rotation.x=Math.PI/2,a.position.y=.08+o*.085,i.add(a)}i.position.set(q,0,e),t.add(i)}function Zr(t,q,e,A,n,i,s=2.3){const r=[],o=[],a=ne("linen",i,{variant:3,side:me});for(let f=0;f<12;f++){const u=f/12,E=(f+1)/12,x=(l,p)=>[q+(l-.5)*A,s-p*.25-Math.sin(l*Math.PI*6)*.018,e+(p-.5)*n];r.push(...x(u,0),...x(u,1),...x(E,0),...x(E,0),...x(u,1),...x(E,1)),o.push(u,1,u,0,E,1,E,1,u,0,E,0)}const c=new Ee;c.setAttribute("position",new te(r,3)),c.setAttribute("uv",new te(o,2)),c.computeVertexNormals();const h=new ie(c,a);h.castShadow=!0,h.receiveShadow=!0,h.userData.rainSurface="awning",h.userData.playerOccluder=!0,h.userData.fadeGroup=h.uuid,t.add(h);const M=ne("wood",9732963,{variant:2,bumpScale:.009});for(const f of[-1,1])et(t,.06,s-.23,.06,q+f*A*.47,(s-.23)/2,e+n*.5,M),Vs(t,new P(q+f*A*.47,s,e-n*.5),new P(q+f*A*.47,s-.25,e+n*.5),.03,M);return et(t,A,.07,.04,q,s-.27,e+n*.5,M),{x:q,z:e,w:A,d:n,y:s-.12}}function Bm(){Hs=1847;const t=new xe,q=[],e=[],A=[],n=[];t.name="long-riverside-rain-market";const i=ne("stone",8885645,{variant:4,bumpScale:.007});for(const k of["map","bumpMap","roughnessMap"])i[k]=i[k].clone(),i[k].repeat.set(28,12),i[k].needsUpdate=!0;et(t,140,.65,60,0,-.35,lt.minZ-30,i),et(t,140,.65,60,0,-.34,lt.maxZ+30,i),wm(t),qh(t,lt.minZ),qh(t,lt.maxZ),Sm(t);const s=new ie(new Yt(Te.maxX-Te.minX+3,12),new ZA({visible:!1}));s.rotation.x=-Math.PI/2,s.position.set((Te.minX+Te.maxX)/2,.014,-1.15),t.add(s),e.push(s);const r=s.clone();r.geometry=new Yt(Ne.maxX-Ne.minX+1,Ne.maxZ-Ne.minZ+1),r.position.set((Ne.minX+Ne.maxX)/2,.014,(Ne.minZ+Ne.maxZ)/2),t.add(r),e.push(r,Rm(t));const o=new Yt(140,lt.maxZ-lt.minZ,220,24),a=new Le({color:5668729,roughness:.29,metalness:.08}),c={value:0},h={value:1},M=new _q(7180672),f=new _q(5668729);a.onBeforeCompile=k=>{k.uniforms.uRiverTime=c,k.uniforms.uRiverRain=h,k.vertexShader=`uniform float uRiverTime; uniform float uRiverRain;
varying vec2 vRiver;
`+k.vertexShader,k.vertexShader=k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRiver = position.xy;
transformed.z += sin(position.x * 2.4 + uRiverTime*.75)*cos(position.y*4.0 + uRiverTime*.5)*(.004+.004*uRiverRain);`),k.fragmentShader=`uniform float uRiverTime; uniform float uRiverRain;
varying vec2 vRiver;
`+k.fragmentShader,k.fragmentShader=k.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float edge = smoothstep(1.75,3.0,abs(vRiver.y));
float bank = smoothstep(2.78,3.0,abs(vRiver.y));
float bridgeShade = 1.0 - .48*(1.0-smoothstep(1.15,2.1,abs(vRiver.x-6.2)));
float flow = sin(vRiver.y*4.8+sin(vRiver.x*.85-uRiverTime*.48)*1.4+uRiverTime*.22);
float fine = sin(vRiver.y*12.0+vRiver.x*1.7-uRiverTime*.65);
diffuseColor.rgb *= mix(vec3(.58,.77,.82),vec3(1.13,1.09,.93),edge)*bridgeShade*(1.0-.24*bank);
diffuseColor.rgb *= 1.0 + .045*flow + .018*fine;
float glint = pow(max(0.,flow),18.)*pow(max(0.,sin(vRiver.x*3.4+uRiverTime*.6+fine*.5)),6.);
diffuseColor.rgb += glint*mix(vec3(.14,.13,.085),vec3(.035,.045,.05),uRiverRain)*bridgeShade;`),k.fragmentShader=k.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 riverT = normalize(dFdx(vViewPosition));
vec3 riverB = normalize(cross(normal,riverT));
float riverSlopeA = cos(vRiver.y*4.8+sin(vRiver.x*.85-uRiverTime*.48)*1.4+uRiverTime*.22);
float riverSlopeB = cos(vRiver.y*12.0+vRiver.x*1.7-uRiverTime*.65);
normal = normalize(normal + riverT*riverSlopeB*.035 + riverB*riverSlopeA*mix(.085,.13,uRiverRain));`)};const u=new ie(o,a);u.name="rain-river",u.rotation.x=-Math.PI/2,u.position.set(0,lt.y,(lt.minZ+lt.maxZ)/2),u.receiveShadow=!0,t.add(u);const E=fm();t.add(E.group);const x=im();x.group.position.set(He.x,0,He.z),x.group.scale.setScalar(He.scale),t.add(x.group);for(const k of x.colliders)Et({x:k.x*He.scale+He.x,z:k.z*He.scale+He.z,w:k.w*He.scale,d:k.d*He.scale});q.push(...x.occluders);const l=x.teaTable.clone().multiplyScalar(He.scale).add(x.group.position);for(const k of[l.z-.78,l.z+.78])Et({x:l.x,z:k,w:.7,d:.3});A.push({x:He.x,z:He.z-.1,w:8.6,d:5.5,y:5.1,eaveY:3.33},{x:He.x,z:-2.05,w:8.3,d:2.1,y:3.18,eaveY:2.67});for(const k of x.lanterns){const _=new Bi(16764824,5.8,5.8,2);_.position.copy(k).multiplyScalar(He.scale).add(x.group.position),t.add(_)}const p=qa(9.4,6.5,.32);p.position.set(He.x,.026,-4.2),t.add(p);const z=Kr({label:"春和布庄",width:3.55,roof:5466727});z.position.set(-10.25,0,-4.45),z.scale.setScalar(.87),t.add(z),Et({x:-10.25,z:-4.1,w:3.4,d:4.5}),A.push({x:-10.25,z:-4.45,w:4.15,d:4.55,y:3.96,eaveY:2.68});const j=Kr({label:"陈记炊饼",width:4.25,roof:6582893,kind:"food"});j.position.set(2.7,0,-4.25),j.scale.setScalar(.87),t.add(j),Et({x:2.7,z:-3.85,w:3.9,d:4.4}),A.push({x:2.7,z:-4.25,w:4.75,d:4.5,y:3.96,eaveY:2.68});const R=Kr({label:"米行",width:3.6,roof:5792862,kind:"grain"});R.position.set(9,0,-1.85),R.rotation.y=-Math.PI/2,R.scale.setScalar(.78),t.add(R),Et({x:8.8,z:-1.85,w:3.5,d:3.1}),A.push({x:9,z:-1.85,w:4.1,d:3.9,y:3.55,eaveY:2.4}),Nn(t,-4.4,-8.8,8.8),Nn(t,4.4,-7.4,5),Nn(t,-38.45,.5,8.5,Math.PI/2),Nn(t,11.3,-.4,7.8,Math.PI/2);const v=Xc("tea");v.position.set(-9.1,0,-.1),v.scale.setScalar(.86),t.add(v),Et({x:-9.1,z:-.1,w:2.3,d:1.42}),A.push({x:-9.1,z:.05,w:2.55,d:1.6,y:2});const B=Xc("fruit");B.position.set(8.6,0,.95),B.rotation.y=-.13,B.scale.setScalar(.83),t.add(B),Et({x:8.6,z:.95,w:2.4,d:1.55}),A.push({x:8.6,z:.95,w:2.65,d:1.65,y:1.98}),Et({x:1.5,z:0,w:2.15,d:1.6}),A.push(Zr(t,-6.5,-.75,2.8,1.6,7440254,2.45)),A.push(Zr(t,3.45,-1.05,2.75,1.55,10719602,2.45));for(const[k,_]of[[-10.4,-.8],[4.6,-1.2],[8,-.7]])Pm(t,k,_),Et({x:k,z:_,w:.58,d:.58});for(let k=0;k<3;k++){const _=new ie(new ye(.35,.35,.19,14),Xs(11178343));_.position.set(3,.95+k*.18,-1.05),_.castShadow=!0,t.add(_)}const C=new ie(new ye(.38,.46,.82,8),Xs(4937298));C.position.set(3,.41,-1.05),C.castShadow=!0,t.add(C),Et({x:3,z:-1.05,w:.85,d:.85});const m=new Bi(16752986,4.8,4,2);m.position.set(3,.55,-.8),t.add(m);const d=new Le({color:14065750,emissive:16033101,emissiveIntensity:.65,roughness:.75});for(const[k,_]of[[-9.9,-1.2],[3.9,-1.4],[7.6,.25]]){const rq=new ie(new ye(.13,.13,.34,10),d);rq.position.set(k,1.9,_),t.add(rq);const K=new Bi(16761986,4,4.5,2);K.position.copy(rq.position),t.add(K)}const O=[[-39.7,4,.72,112],[13.2,4.05,.72,732],[-13.8,12.55,.7,931],[-11.4,-7.5,.85,731],[-29.4,-3.7,.67,118],[20.3,11.25,.6,371],[38.7,11.7,.63,611]].map(([k,_,rq,K])=>{const T=cm({seed:K,scale:rq,lean:k<0?.28:-.22});return T.group.position.set(k,0,_),t.add(T.group),Et({x:k,z:_,w:.65,d:.65}),T});Nn(t,-6.4,12.9,12.4),Nn(t,38.45,13.55,5,Math.PI/2);const D=new xe,F=ne("wood",7831924,{variant:2});et(D,1.9,.15,.52,0,.43,0,F),et(D,.22,.4,.4,-.63,.2,0,F),et(D,.22,.4,.4,.63,.2,0,F),D.position.set(8.7,0,12.8),t.add(D),Et({x:8.7,z:12.8,w:1.9,d:.55}),A.push(Zr(t,8.4,12.4,3.25,2.1,6519410,2.8));const U=Cm();U.userData.dynamic=!0,t.add(U);const H=new Uh(new Ee().setFromPoints([new P(-7.45,-.01,7.35),new P(-8.1,.18,4.85)]),new ma({color:6445638}));t.add(H),et(t,.16,.63,.16,4.42,.23,4.62,ne("wood",Im.wood,{variant:1})),Et({x:4.42,z:4.62,w:.18,d:.18});const y=new Ee,Q=new Float32Array(72),sq=[];for(let k=0;k<24;k++)sq.push(new P(k<8?-9.15:k<16?3:l.x,k<8?1.08:k<16?1.58:.85,k<8?-.1:k<16?-1.05:l.z)),Q.set(sq[k].toArray(),k*3);y.setAttribute("position",new _e(Q,3));const Mq=new Nh({color:14802384,size:.29,map:Om(),transparent:!0,opacity:.2,depthWrite:!1,sizeAttenuation:!0}),aq=new o3(y,Mq);aq.userData.dynamic=!0,t.add(aq);const pq=Em();t.add(pq.group);for(const k of pq.colliders)Et(k);A.push(...pq.shelters);const kq=zm();t.add(kq.group);for(const k of kq.colliders)Et(k);A.push(...kq.shelters);for(const k of A){const _=qa(k.w*.99,k.d*.94,.105);_.name="Soft reflected-light loss under shelter",_.position.set(k.x,.019,k.z-.06),t.add(_)}t.traverse(k=>{k instanceof ie&&k.userData.playerOccluder&&q.push(k),k instanceof ie&&k.userData.rainSurface&&n.push(k)});const Oq=Gm(t);let Bq={rain:1,wetness:1,cloud:1};function iq(k){const _=rq=>ve.clamp(Number.isFinite(rq)?rq:0,0,1);Bq={rain:_(k.rain),wetness:_(k.wetness),cloud:_(k.cloud)},Oq.update(Bq),E.setWeather(Bq.wetness,Bq.rain),a.color.copy(M).lerp(f,Bq.cloud),a.roughness=.36-.07*Bq.rain,h.value=Bq.rain,Mq.opacity=.13+.07*Bq.cloud}return{group:t,occluders:q,walkSurfaces:e,teaPoint:l,shelters:A,rainMeshes:n,residents:kq.residents,setWeather:iq,update(k,_){c.value=k,E.update(k),pq.update(k),kq.update(k),U.position.y=-.24+Math.sin(k*.55)*.012,U.rotation.z=Math.sin(k*.41)*.006;for(let rq=0;rq<O.length;rq++)O[rq].update(k+rq*1.3,Bq.rain);for(let rq=0;rq<24;rq++){const K=(k*.13+rq/8)%1,T=sq[rq];Q[rq*3]=T.x+Math.sin(K*3.4+rq)*K*.09,Q[rq*3+1]=T.y+K*.7,Q[rq*3+2]=T.z+K*.1}y.attributes.position.needsUpdate=!0}}}const Dm="./assets/market-792308b859c7.mp3",bm="./assets/birds-9d8613b7814c.mp3",nA=(t,q,e)=>Math.max(q,Math.min(e,Number.isFinite(t)?t:q));function Hm(){let t=null,q=null,e=null,A=null,n=null,i=null,s=null,r=null,o=null,a=null,c=!1,h=!1,M=!1,f=!1,u=0,E=0,x=0,l=1.4,p=28,z=6.5,j=null,R=1,v=1,B=0,C=!1,m=0,d=0,G=0,O=45872;const D=[],F=new Map,U={rain:0,canopy:0,water:0,wind:0},H=()=>typeof document<"u"&&document.hidden,y=()=>c&&!M&&t?.state==="running";function Q(){return O=Math.imul(O,1664525)+1013904223>>>0,O/4294967296}function sq(){!t||!q||q.gain.setTargetAtTime(y()&&!h&&!H()?.59:0,t.currentTime,.15)}function Mq(I){return a??=(async()=>{try{const X=bm.match(/^data:audio\/[\w.+-]+;base64,(.+)$/)?.[1];if(!X)throw new Error("鸟鸣录音数据不完整");const cq=Uint8Array.from(atob(X),qq=>qq.charCodeAt(0)),J=await I.decodeAudioData(cq.buffer);if(!Number.isFinite(J.duration)||J.duration<1)throw new Error("鸟鸣录音过短");!M&&t===I&&(o=J)}catch(X){!M&&t===I&&(f=!0,console.warn("鸟鸣录音未能解码；其余环境声音仍可播放。",X))}})()}function aq(){for(const I of[...F.keys()]){try{I.stop()}catch{}Bq(I)}}function pq(){H()?(E=0,aq()):c&&T(!0),sq()}function kq(){M||!t||(t.state!=="running"?(E=0,aq()):c&&T(!0),sq())}function Oq(I,X,cq,J=2){const qq=I.createBuffer(J,Math.ceil(I.sampleRate*X),I.sampleRate);let xq=cq;for(let nq=0;nq<J;nq++){const gq=qq.getChannelData(nq);let Uq=0,Nq=0;for(let g=0;g<gq.length;g++){xq=Math.imul(xq,1664525)+1013904223>>>0;const Z=xq/4294967295*2-1;Uq=Uq*.66+Z*.34,Nq=Nq*.985+Z*.015,gq[g]=Uq*.82+Nq*.5}const S=Math.min(4096,Math.floor(gq.length/4));for(let g=0;g<S;g++){const Z=g/S,lq=gq.length-S+g;gq[lq]=gq[lq]*(1-Z)+gq[g]*Z}}return qq}function Bq(I){const X=F.get(I);X&&(F.delete(I),I.onended=null,I.disconnect(),X.forEach(cq=>cq.disconnect()))}function iq(I,X){F.set(I,X),I.onended=()=>Bq(I)}function k(I,X,cq){if(!t||!q||!r)return;const J=t,qq=J.currentTime,xq=J.createBufferSource();xq.buffer=r;const nq=J.createBiquadFilter();nq.type="lowpass",nq.frequency.value=x%2?790:930,nq.Q.value=.4;const gq=J.createGain();gq.gain.setValueAtTime(0,qq),gq.gain.linearRampToValueAtTime(.031+nA(I,0,3)*.006,qq+.008),gq.gain.exponentialRampToValueAtTime(1e-4,qq+.12),xq.connect(nq).connect(gq).connect(q),iq(xq,[nq,gq]),xq.start(qq,x*.731%(r.duration-.2),.14);const Uq=cq*(X?.12:1);if(Uq>.025){const Nq=J.createBufferSource();Nq.buffer=r;const S=J.createBiquadFilter();S.type="bandpass",S.frequency.value=1420,S.Q.value=.42;const g=J.createGain();g.gain.setValueAtTime(0,qq),g.gain.linearRampToValueAtTime(.019*Uq,qq+.025),g.gain.exponentialRampToValueAtTime(1e-4,qq+.19),Nq.connect(S).connect(g).connect(q),iq(Nq,[S,g]),Nq.start(qq,(x*.483+2)%(r.duration-.25),.2),m++}x++}function _(I,X){if(!t||!q||!r||X<=.025)return;const cq=t,J=cq.currentTime,qq=cq.createBufferSource();qq.buffer=r;const xq=cq.createBiquadFilter();xq.type="bandpass",xq.frequency.value=620+Q()*1050,xq.Q.value=1.1;const nq=cq.createGain();nq.gain.setValueAtTime(0,J),nq.gain.linearRampToValueAtTime((I?.027:.009)*Math.sqrt(X),J+.004),nq.gain.exponentialRampToValueAtTime(1e-4,J+.075+Q()*.035);const gq=cq.createStereoPanner();gq.pan.value=(Q()-.5)*1.25,qq.connect(xq).connect(nq).connect(gq).connect(q),iq(qq,[xq,nq,gq]),qq.start(J,Q()*(r.duration-.15),.14),d++}function rq(I){if(!t||!q||!o||I<=.05)return;const X=t,cq=X.currentTime,J=X.createBufferSource(),qq=X.createGain(),xq=X.createStereoPanner(),nq=Math.min(o.duration,2.6+Q()*1.2),gq=Q()*Math.max(0,o.duration-nq),Uq=.18*I*(C?.55:1);J.buffer=o,J.playbackRate.value=1,qq.gain.setValueAtTime(0,cq),qq.gain.linearRampToValueAtTime(Uq,cq+.12),qq.gain.setValueAtTime(Uq,cq+Math.max(.12,nq-.4)),qq.gain.linearRampToValueAtTime(0,cq+nq),xq.pan.value=(Q()-.5)*1.4,J.connect(qq).connect(xq).connect(q),iq(J,[qq,xq]),J.start(cq,gq,nq),G++}function K(){if(!t||!q)return;const I=t,X=I.currentTime;[1,2.73].forEach((cq,J)=>{const qq=I.createOscillator();qq.type="sine",qq.frequency.value=488*cq;const xq=I.createGain(),nq=3.2-J*.65;xq.gain.setValueAtTime(0,X),xq.gain.linearRampToValueAtTime(.0045/(J+1),X+.04),xq.gain.exponentialRampToValueAtTime(1e-5,X+nq),qq.connect(xq).connect(q),iq(qq,[xq]),qq.start(X),qq.stop(X+nq+.05)})}function T(I=!1){if(!t)return;const X=t.currentTime,cq=Math.pow(R,.9),J=Math.max(0,1-R*3);U.rain=(C?.082:.131)*cq*(1+.035*Math.sin(u*.16)+.024*Math.sin(u*.39)),U.canopy=(C?.092:.026)*cq*(1+.08*Math.sin(u*.77)),U.water=(.013+B*.065)*(1+.07*Math.sin(u*.59)),U.wind=(C?.006:.011)*(1+.5*J)*(1+.12*Math.sin(u*.23));const qq=(xq,nq,gq)=>{I?(xq.cancelScheduledValues(X),xq.setValueAtTime(nq,X)):xq.setTargetAtTime(nq,X,gq)};qq(e.gain,U.rain,.65),s.frequency.setTargetAtTime((C?1780:2350)+85*Math.sin(u*.13),X,1.4),qq(A.gain,U.canopy,.65),qq(n.gain,U.water,1.1),qq(i.gain,U.wind,1.2)}function hq(I){q=I.createGain(),q.gain.value=0;const X=I.createDynamicsCompressor();X.threshold.value=-20,X.knee.value=20,X.ratio.value=3,X.attack.value=.008,X.release.value=.35,q.connect(X).connect(I.destination),r=Oq(I,9,718243);const cq=(qq,xq,nq,gq)=>{const Uq=I.createGain();Uq.gain.value=0;const Nq=I.createBiquadFilter();Nq.type="lowpass",Nq.frequency.value=nq,Nq.Q.value=.32;const S=I.createBiquadFilter();S.type="highpass",S.frequency.value=gq,S.Q.value=.35;const g=I.createBufferSource();return g.buffer=Oq(I,qq,xq),g.loop=!0,g.loopStart=4096/I.sampleRate,g.loopEnd=g.buffer.duration,g.connect(S).connect(Nq).connect(Uq).connect(q),g.start(0,1+xq%3),D.push(g),{gain:Uq,filter:Nq}},J=cq(11,984727,2350,190);e=J.gain,s=J.filter,A=cq(13,38291,1450,310).gain,n=cq(17,15683,1300,140).gain,i=cq(19,490711,420,75).gain,document.addEventListener("visibilitychange",pq),I.addEventListener("statechange",kq)}return{async start(){if(M)return!1;if(!t){if(navigator.userActivation&&!navigator.userActivation.isActive)throw new DOMException("请点击声音按钮开启环境声音。","NotAllowedError");const X=window.AudioContext||window.webkitAudioContext;if(!X)throw new Error("此浏览器暂不支持 Web Audio。");t=new X({latencyHint:"interactive"}),hq(t)}const I=t;return await Promise.all([I.resume(),Mq(I)]),M||t!==I?!1:I.state!=="running"?(sq(),!1):(c=!0,T(!0),sq(),!0)},setMuted(I){h=I,E=0,I?aq():c&&T(!0),sq()},update(I,X,cq,J=!1,qq=1,xq=qq,nq){R=nA(qq,0,1),v=nA(xq,0,1),B=nA(X,0,1),C=J;const gq=Number.isFinite(nq)&&nq>=0;let Uq=0;if(gq){const Z=Math.floor(nq);j!==null&&(Uq=Math.max(0,Z-j)),j=Z,E=0}else j=null;if(!t||!y()||h||H())return;const Nq=nA(I,0,.1),S=nA(Math.abs(cq),0,6);u+=Nq,T(),gq?Uq>0&&S>.12&&k(S,J,v):S>.12?(E+=Nq*nA(S/.83,.7,3.3),E>=1&&(E%=1,k(S,J,v))):E=0;const g=v*(.18+.82*R);u>=l&&(_(J,g),l=u+((J?.45:1.5)+Q()*(J?.8:2.6))/Math.max(.12,g)),u>=z&&(rq(Math.max(0,1-R*3)),z=u+12+Q()*14),J&&u>=p&&(K(),p=u+28+Q()*17)},debug(){return{rain:R,wetness:v,targets:{...U},steps:x,wetSteps:m,roofDrops:d,birdPhrases:G,birdRecordingLoaded:o!==null,birdRecordingFailed:f,activeOneShots:F.size,started:c,running:y(),contextState:t?.state??"uninitialized",muted:h,disposed:M}},dispose(){M||(M=!0,typeof document<"u"&&document.removeEventListener("visibilitychange",pq),t?.removeEventListener("statechange",kq),D.forEach(I=>{try{I.stop()}catch{}I.disconnect()}),aq(),t&&t.state!=="closed"&&t.close(),t=null,q=e=A=n=i=null,s=null,r=o=null)}}}const eh={version:"built-in-daily-life-v1",lineSeconds:4.8,pauseSeconds:24,conversations:[{id:"river-tea",kind:"daily-life",lines:[{speaker:"老街坊",text:"那船家今天怎么划得这么慢？"},{speaker:"掌柜",text:"顺水呢。急什么。"},{speaker:"老街坊",text:"也是，茶还烫着。"}]},{id:"cat-cloth",kind:"daily-life",lines:[{speaker:"老街坊",text:"你家猫又睡到绸庄的布上了。"},{speaker:"掌柜",text:"它眼光倒好，回回挑最软的。"},{speaker:"老街坊",text:"人家给留了块边角，它还不肯走。"}]}]};function ws(t){return t!==null&&typeof t=="object"&&!Array.isArray(t)?t:null}function th(t){const q=ws(t);if(!q||!Array.isArray(q.conversations))return null;const e=[],A=new Set;for(const n of q.conversations){const i=ws(n);if(!i||i.enabled===!1||typeof i.id!="string"||A.has(i.id)||!Array.isArray(i.lines))continue;const s=i.kind==="news"||i.kind==="historical-news"?i.kind:"daily-life",r=[],o=new Set;for(const a of i.lines.slice(0,4)){const c=ws(a);if(!c||typeof c.speaker!="string"||typeof c.text!="string")continue;const h=c.text.trim(),M=c.speaker.trim();if(!h||h.length>150||!M||M.length>24||o.has(h))continue;const f=ws(c.source);let u;if(f&&typeof f.title=="string"&&typeof f.url=="string"&&typeof f.date=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(f.date))try{const E=new URL(f.url);E.protocol==="https:"&&(u={title:f.title.slice(0,160),url:E.href,date:f.date})}catch{}r.push({speaker:M,text:h,...u?{source:u}:{},...c.fictionalReaction===!0?{fictionalReaction:!0}:{}}),o.add(h)}s!=="daily-life"&&(!r.some(a=>a.source)||r.some(a=>!a.source&&!a.fictionalReaction))||r.length>=2&&(A.add(i.id),e.push({id:i.id,kind:s,lines:r}))}return e.length?{version:typeof q.version=="string"?q.version.slice(0,100):"local-snapshot",lineSeconds:nA(Number(q.lineSeconds)||4.8,4,8),pauseSeconds:nA(Number(q.pauseSeconds)||24,20,90),conversations:e}:null}class Um{snapshot=eh;current=null;lineIndex=0;lineElapsed=0;clock=0;entering=0;leaving=0;inside=!1;cooldown=1.1;cursor=0;lastPlayed=new Map;get activeVersion(){return this.snapshot.version}async load(q="./tea-talk.json"){let e=null;const A=typeof document<"u"?document.getElementById("tea-talk-data"):null;if(A?.textContent?.trim())try{e=th(JSON.parse(A.textContent))}catch{}if(!e&&typeof fetch<"u"){const n=new AbortController,i=setTimeout(()=>n.abort(),3500);try{const s=await fetch(q,{signal:n.signal,cache:"no-cache"});s.ok&&(e=th(await s.json()))}catch{}finally{clearTimeout(i)}}this.snapshot=e??eh,this.reset()}reset(){this.current=null,this.lineIndex=this.lineElapsed=this.clock=this.entering=this.leaving=this.cursor=0,this.inside=!1,this.cooldown=1.1,this.lastPlayed.clear()}update(q,e){const A=nA(q,0,.25);if(this.clock+=A,this.cooldown=Math.max(0,this.cooldown-A),e?(this.leaving=0,this.entering+=A,this.entering>=.65&&(this.inside=!0)):(this.entering=0,this.leaving+=A,this.leaving>=.55&&(this.inside&&(this.current=null,this.cooldown=Math.max(this.cooldown,8)),this.inside=!1)),!this.inside)return null;if(this.current)return this.lineElapsed+=A,this.lineElapsed>=this.snapshot.lineSeconds&&(this.lineElapsed=0,this.lineIndex++,this.lineIndex>=this.current.lines.length)?(this.current=null,this.cooldown=this.snapshot.pauseSeconds,null):this.current.lines[this.lineIndex];if(this.cooldown>0)return null;const n=this.snapshot.conversations;for(let i=0;i<n.length;i++){const s=(this.cursor+i)%n.length,r=n[s],o=this.lastPlayed.get(r.id);if(!(o!==void 0&&this.clock-o<180))return this.current=r,this.cursor=(s+1)%n.length,this.lineIndex=0,this.lineElapsed=0,this.lastPlayed.set(r.id,this.clock),r.lines[0]}return null}}const Wi=["map","bumpMap","roughnessMap"];function Ah(t){let q=0;return t.traverseVisible(e=>{const A=e;A.isMesh&&(Array.isArray(A.material)?q+=A.geometry.groups.filter(n=>A.material instanceof Array&&A.material[n.materialIndex??0]?.visible).length:A.material.visible&&q++)}),q}function Nm(t,q,e){let A=t;for(;A;){if(!A.visible||A.userData.dynamic===!0||A.userData.keep===!0||A.userData.playerOccluder===!0||A.userData.rainSurface||e.has(A))return!0;if(A===q)break;A=A.parent}return!1}function Fm(t,q){let e=t.parent;for(;e;){if(e.isGroup)return e.renderOrder;if(e===q)break;e=e.parent}return 0}function ym(t){const q=t;if(!q.isMeshStandardMaterial||q.isMeshPhysicalMaterial||!t.visible||t.transparent||t.opacity!==1||t.alphaTest!==0||t.alphaHash||t.alphaToCoverage||t.blending!==hn&&t.blending!==IA||t.clippingPlanes?.length||t.stencilWrite||q.wireframe||t.onBeforeCompile!==aA.prototype.onBeforeCompile||t.onBeforeRender!==aA.prototype.onBeforeRender||t.customProgramCacheKey!==aA.prototype.customProgramCacheKey)return!1;for(const[e,A]of Object.entries(t)){if(!A||typeof A!="object"||!A.isTexture)continue;if(!Wi.includes(e))return!1;const n=A;if(n.mapping!==ra||n.channel!==0||n.isRenderTargetTexture||n.isVideoTexture||n.isCubeTexture||n.isData3DTexture||n.isDataArrayTexture||n.isCompressedArrayTexture||![...n.matrix.elements,n.offset.x,n.offset.y,n.repeat.x,n.repeat.y,n.center.x,n.center.y,n.rotation].every(Number.isFinite))return!1}return!0}function Qm(t,q,e,A){const n=t;if(!n.isMesh||n.isInstancedMesh||n.isSkinnedMesh||n.isBatchedMesh||Nm(t,q,e)||t.children.length>0||Array.isArray(n.material)||A.has(n.material)||!ym(n.material)||n.customDepthMaterial||n.customDistanceMaterial||n.onBeforeRender!==pe.prototype.onBeforeRender||n.onAfterRender!==pe.prototype.onAfterRender||n.onBeforeShadow!==pe.prototype.onBeforeShadow||n.onAfterShadow!==pe.prototype.onAfterShadow)return!1;const i=n.geometry,s=i.getAttribute("position");if(!s||s.itemSize!==3||s.count===0||Object.values(i.morphAttributes).some(a=>a?.length))return!1;const r=i.index?.count??s.count;if(r%3!==0||i.drawRange.start!==0||Number.isFinite(i.drawRange.count)&&i.drawRange.count<r)return!1;const o=i.getAttribute("color");if(n.material.vertexColors&&o&&(o.itemSize!==3||o.count!==s.count))return!1;if(Wi.some(a=>n.material[a])){const a=i.getAttribute("uv");if(!a||a.itemSize!==2||a.count!==s.count)return!1}return Math.abs(n.matrixWorld.determinant())>1e-12}function km(t,q){const e=t.material,A=Wi.flatMap(s=>e[s]?[e[s]]:[]),n={geometries:{},materials:{},textures:{},images:Object.fromEntries(A.map(s=>[s.source.uuid,{uuid:s.source.uuid,url:""}])),shapes:{},skeletons:{},animations:{},nodes:{}},i=e.toJSON(n);for(const s of["metadata","uuid","name","color","emissive","vertexColors","userData"])delete i[s];return i.emissiveLinear=[e.emissive.r,e.emissive.g,e.emissive.b],i.precision=e.precision,i.defines=e.defines,i.shadowSide=e.shadowSide,i.forceSinglePass=e.forceSinglePass,i.surfaceTextures=Wi.map(s=>{const r=e[s];return r?{slot:s,id:r.id,mapping:r.mapping,channel:r.channel,matrix:r.matrix.elements,matrixAutoUpdate:r.matrixAutoUpdate,offset:r.offset.toArray(),repeat:r.repeat.toArray(),center:r.center.toArray(),rotation:r.rotation,wrapS:r.wrapS,wrapT:r.wrapT,minFilter:r.minFilter,magFilter:r.magFilter,anisotropy:r.anisotropy,flipY:r.flipY,colorSpace:r.colorSpace,format:r.format,type:r.type,internalFormat:r.internalFormat,generateMipmaps:r.generateMipmaps,premultiplyAlpha:r.premultiplyAlpha,unpackAlignment:r.unpackAlignment}:null}),JSON.stringify({material:i,castShadow:t.castShadow,receiveShadow:t.receiveShadow,layers:t.layers.mask,renderOrder:t.renderOrder,groupOrder:q,frustumCulled:t.frustumCulled})}function Tm(t){const q=t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();q.getAttribute("normal")||q.computeVertexNormals(),q.applyMatrix4(t.matrixWorld);const e=q.getAttribute("position"),A=q.getAttribute("normal"),n=t.material.vertexColors?q.getAttribute("color"):void 0,i=new Float32Array(e.count*3),s=new Float32Array(e.count*3),r=new Float32Array(e.count*3),o=Wi.some(f=>t.material[f])?q.getAttribute("uv"):void 0,a=o?new Float32Array(e.count*2):void 0,c=t.material.color;let h=A!==void 0&&A.count===e.count;for(let f=0;f<e.count&&h;f++){const u=f*3;i[u]=e.getX(f),i[u+1]=e.getY(f),i[u+2]=e.getZ(f),s[u]=A.getX(f),s[u+1]=A.getY(f),s[u+2]=A.getZ(f),r[u]=c.r*(n?n.getX(f):1),r[u+1]=c.g*(n?n.getY(f):1),r[u+2]=c.b*(n?n.getZ(f):1),a&&o&&(a[f*2]=o.getX(f),a[f*2+1]=o.getY(f),(!Number.isFinite(a[f*2])||!Number.isFinite(a[f*2+1]))&&(h=!1));for(let E=u;E<u+3;E++)(!Number.isFinite(i[E])||!Number.isFinite(s[E])||!Number.isFinite(r[E]))&&(h=!1)}if(q.dispose(),!h)return null;if(t.matrixWorld.determinant()<0){const f=[{values:i,size:3},{values:s,size:3},{values:r,size:3}];a&&f.push({values:a,size:2});for(const{values:u,size:E}of f)for(let x=0;x<u.length;x+=E*3)for(let l=0;l<E;l++){const p=x+E+l,z=x+E*2+l,j=u[p];u[p]=u[z],u[z]=j}}const M=new Ee;return M.setAttribute("position",new _e(i,3)),M.setAttribute("normal",new _e(s,3)),M.setAttribute("color",new _e(r,3)),a&&M.setAttribute("uv",new _e(a,2)),M}function Km(t,q){t.updateWorldMatrix(!0,!0);const e=Ah(t),A=new Set,n=o=>o.traverse(a=>{const c=a;if(c.isMesh)for(const h of Array.isArray(c.material)?c.material:[c.material])A.add(h)});q.forEach(n),t.traverse(o=>{(o.userData.playerOccluder===!0||o.userData.rainSurface)&&n(o)});const i=new Map;t.traverse(o=>{if(!Qm(o,t,q,A))return;const a=Fm(o,t),c=km(o,a);let h=i.get(c);h||(h={meshes:[],material:o.material,castShadow:o.castShadow,receiveShadow:o.receiveShadow,layers:o.layers.mask,renderOrder:o.renderOrder,groupOrder:a,frustumCulled:o.frustumCulled},i.set(c,h)),h.meshes.push(o)});const s=new xe;s.name="optimized-static-architecture",s.userData.keep=!0;let r=0;for(const o of i.values()){if(o.meshes.length<2)continue;const a=[],c=[];for(const E of o.meshes){const x=Tm(E);x&&(a.push(x),c.push(E))}if(a.length<2){a.forEach(E=>E.dispose());continue}const h=Sa(a,!1);if(a.forEach(E=>E.dispose()),!h)continue;h.computeBoundingBox(),h.computeBoundingSphere();const M=o.material.clone();M.color.setRGB(1,1,1),M.vertexColors=!0,M.name="static-batch-material";const f=new ie(h,M);f.name=`static-batch-${c.length}-parts`,f.castShadow=o.castShadow,f.receiveShadow=o.receiveShadow,f.layers.mask=o.layers,f.renderOrder=o.renderOrder,f.frustumCulled=o.frustumCulled,f.userData.keep=!0;const u=new xe;u.name=`static-group-order-${o.groupOrder}`,u.renderOrder=o.groupOrder,u.add(f),s.add(u);for(const E of c)E.removeFromParent();r+=c.length}return s.children.length&&t.add(s),{before:e,after:Ah(t),merged:r}}const be=(t,q)=>Math.hypot(t.x-q.x,t.z-q.z),Jm=t=>Number.isFinite(t.x)&&Number.isFinite(t.z);function Wm(t,q){if(!q.stages.length||q.stages.some(_=>!Jm(_)))throw new Error(`Resident ${q.id} needs finite activity places.`);let e=[...q.id].reduce((_,rq)=>Math.imul(_^rq.charCodeAt(0),16777619),2166136261)>>>0;const A=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),n=_=>Math.max(0,_.duration+(A()*2-1)*(_.durationVariation??0));let i=0,s=0,r=n(q.stages[0]),o=[],a=null,c=0,h=0,M="working",f=0,u=0,E=0,x=!1,l=0,p=0,z=0,j=0,R=null,v=0,B=!1,C=0,m=!0,d=null;const G=new Set,O=new Map,D={transitions:0,completedCycles:0,serviceStarts:0,blockedSeconds:0,rainInterruptions:0,rainResumptions:0,detours:0,invalidStepAttempts:0,longestBlockedWait:0},F=Math.max(.18,Math.min(1.05,q.pace??.45));function U(_){M=_,t.state=_}function H(){return q.stages[i]}function y(){o=[],a=null,c=0,h=0}function Q(){i=(i+1)%q.stages.length,i===0&&D.completedCycles++,s=0,f=0,r=n(H()),x=!1,l=0,D.transitions++,y()}function sq(_){return o=vi(t.position,_,t.radius).map(K=>({...K})),a={..._},c=1.1,o.length>0}function Mq(_,rq){const K=(T,hq)=>{const I=be(_,T),X=be(t.position,T);return I>=hq||I>X+1e-6};if(!K(rq.player,t.radius+.29))return{...rq.player,radius:.29,player:!0};for(const T of rq.peers)if(T.id!==t.id&&!K(T.position,t.radius+T.radius+.035))return{...T.position,radius:T.radius+.035,player:!1};for(const T of rq.obstacles)if(!K(T,t.radius+T.radius))return{...T,player:!1};return null}function aq(_,rq,K,T){const hq=Math.max(1,Math.ceil(be(_,rq)/.12));for(let I=1;I<=hq;I++){const X={x:_.x+(rq.x-_.x)*I/hq,z:_.z+(rq.z-_.z)*I/hq};if(!Ot(X,t.radius))return!1;for(const cq of K.peers)if(cq.id!==t.id&&be(X,cq.position)<t.radius+cq.radius+.04)return!1;if(be(X,K.player)<t.radius+.3)return!1;for(const cq of K.obstacles)if(be(X,cq)<t.radius+cq.radius)return!1}return!0}function pq(_,rq,K){const T=Math.max(.001,be(t.position,rq)),hq=(rq.x-t.position.x)/T,I=(rq.z-t.position.z)/T,X=t.radius+_.radius+.19;for(const cq of[1,-1]){const J={x:_.x-hq*X-I*X*cq,z:_.z-I*X+hq*X*cq},qq={x:_.x+hq*X-I*X*cq,z:_.z+I*X+hq*X*cq};if(!aq(t.position,J,K)||!aq(J,qq,K))continue;const xq=vi(qq,rq,t.radius);if(!xq.length)continue;let nq=qq,gq=!0;for(const Uq of xq){const Nq=Math.max(1,Math.ceil(be(nq,Uq)/.12));for(let S=1;S<=Nq;S++){const g={x:nq.x+(Uq.x-nq.x)*S/Nq,z:nq.z+(Uq.z-nq.z)*S/Nq};be(g,_)<t.radius+_.radius+.06&&(gq=!1)}nq=Uq}if(gq)return o=[J,qq,...xq],D.detours++,!0}return!1}function kq(_,rq){const hq=Math.floor((Math.min(t.position.x,_.x)-3)/.32)*.32,I=Math.floor((Math.min(t.position.z,_.z)-3)/.32)*.32,X=Math.ceil((Math.max(t.position.x,_.x)+3-hq)/.32)+1,cq=Math.ceil((Math.max(t.position.z,_.z)+3-I)/.32)+1;if(X*cq>7500)return[];const J=mq=>({x:hq+mq%X*.32,z:I+Math.floor(mq/X)*.32}),qq=mq=>Math.round((mq.x-hq)/.32)+Math.round((mq.z-I)/.32)*X,xq=new Map;function nq(mq){if(xq.has(mq))return xq.get(mq);const Yq=J(mq),$q=Ot(Yq,t.radius)&&be(Yq,rq.player)>t.radius+.31&&rq.peers.every(Hq=>Hq.id===t.id||be(Yq,Hq.position)>t.radius+Hq.radius+.06)&&rq.obstacles.every(Hq=>be(Yq,Hq)>t.radius+Hq.radius+.025);return xq.set(mq,$q),$q}function gq(mq){const Yq=qq(mq),$q=Yq%X,Hq=Math.floor(Yq/X);let Sq=-1,Vq=1/0;for(let N=-2;N<=2;N++)for(let oq=-2;oq<=2;oq++){const Gq=$q+oq,b=Hq+N,eq=Gq+b*X;if(Gq<0||Gq>=X||b<0||b>=cq||!nq(eq))continue;const $=J(eq),jq=be($,mq);jq<Vq&&aq(mq,$,rq)&&(Sq=eq,Vq=jq)}return Sq}const Uq=gq(t.position),Nq=gq(_);if(Uq<0||Nq<0)return[];const S=new Set([Uq]),g=new Set,Z=new Map,lq=new Map([[Uq,0]]),zq=new Map([[Uq,be(J(Uq),_)]]);let fq=!1;for(let mq=0;S.size&&mq<6500;mq++){let Yq=-1,$q=1/0;for(const N of S){const oq=zq.get(N)??1/0;oq<$q&&($q=oq,Yq=N)}if(Yq===Nq){fq=!0;break}S.delete(Yq),g.add(Yq);const Hq=J(Yq),Sq=Yq%X,Vq=Math.floor(Yq/X);for(let N=-1;N<=1;N++)for(let oq=-1;oq<=1;oq++){if(!oq&&!N)continue;const Gq=Sq+oq,b=Vq+N,eq=Gq+b*X;if(Gq<0||Gq>=X||b<0||b>=cq||g.has(eq)||!nq(eq))continue;const $=J(eq);if(!aq(Hq,$,rq))continue;const jq=(lq.get(Yq)??0)+.32*Math.hypot(oq,N);jq<(lq.get(eq)??1/0)&&(Z.set(eq,Yq),lq.set(eq,jq),zq.set(eq,jq+be($,_)),S.add(eq))}}if(!fq)return[];const yq=[_];let wq=Nq;for(;wq!==Uq;){yq.push(J(wq));const mq=Z.get(wq);if(mq===void 0)return[];wq=mq}yq.push(J(Uq),{...t.position}),yq.reverse();const Qq=[];let Tq=0;for(;Tq<yq.length-1;){let mq=Tq+1;for(let Yq=mq+1;Yq<yq.length&&aq(yq[Tq],yq[Yq],rq);Yq++)mq=Yq;Qq.push(yq[mq]),Tq=mq}return Qq}function Oq(_,rq,K,T=!1){if(be(t.position,_)<.025)return t.speed=0,!0;for(c-=rq,(!a||be(a,_)>.02||!o.length&&c<=0)&&sq(_);o.length&&be(t.position,o[0])<.025;)o.shift();if(!o.length)return U("waiting-way"),t.pose="idle",t.speed=0,h+=rq,D.blockedSeconds+=rq,D.longestBlockedWait=Math.max(D.longestBlockedWait,h),!1;const hq=o[0],I=be(t.position,hq),X=F*(q.rainResponse==="brief-outdoor-work"&&(K.weather?.intensity??0)>.75?1.13:1),cq=Math.min(I,X*rq),J=cq/Math.max(1e-5,I),qq={x:t.position.x+(hq.x-t.position.x)*J,z:t.position.z+(hq.z-t.position.z)*J},xq=Mq(qq,K);if(!Ot(qq,t.radius)||xq){if(Ot(qq,t.radius)||D.invalidStepAttempts++,h+=rq,D.blockedSeconds+=rq,D.longestBlockedWait=Math.max(D.longestBlockedWait,h),t.speed=0,t.pose="idle",U("waiting-way"),d=xq??hq,h>1&&c<=0){if(xq&&!xq.player){if(!pq(xq,_,K)){const nq=kq(_,K);nq.length&&(o=nq,D.detours++)}}else xq||sq(_);c=1.35}return!1}return t.position.x=qq.x,t.position.z=qq.z,t.speed=cq/Math.max(.001,rq),E+=cq,h=0,t.pose=q.umbrella&&(t.umbrellaOpen??1)>.62?"umbrella":"walk",U(T?"seeking-shelter":"travelling"),d=hq,be(t.position,_)<.025}function Bq(_){const rq=_.weather;if(!rq){m=!1,C=0;return}const K={...t.position,y:_.floorHeight(t.position)+1.06*(q.scale??1)},T=rq.shelters.some(X=>Math.abs(K.x-X.x)<X.w/2&&Math.abs(K.z-X.z)<X.d/2&&X.y>K.y),hq=rq.exposureAt?rq.exposureAt(K):T?0:1;C=Math.max(0,Math.min(1,hq))*Math.max(0,Math.min(1,rq.intensity));const I=!!q.umbrella&&(t.umbrellaOpen??1)>.82;I&&!rq.exposureAt&&(C*=.12),m=T||I}function iq(_){const rq=q.shelterStage===void 0?null:q.stages[q.shelterStage],K=rq?[{x:rq.x,z:rq.z}]:[];for(const hq of _.weather?.shelters??[])for(const I of[-.3,0,.3])for(const X of[-.28,.28])K.push({x:hq.x+hq.w*I,z:hq.z+hq.d*X});const T=K.filter(hq=>!Ot(hq,t.radius)||be(hq,t.position)>7||_.peers.some(X=>X.id!==t.id&&be(hq,X.position)<t.radius+X.radius+.16)||_.peers.some(X=>X.id!==t.id&&X.shelterTarget&&be(hq,X.shelterTarget)<t.radius+X.radius+.2)||!_.weather?.shelters.some(X=>Math.abs(hq.x-X.x)<X.w/2-.05&&Math.abs(hq.z-X.z)<X.d/2-.05)?!1:vi(t.position,hq,t.radius).length>0).sort((hq,I)=>be(hq,t.position)-be(I,t.position));for(const hq of T){let I=t.position;const X=vi(t.position,hq,t.radius),cq=X.every(J=>{const qq=aq(I,J,_);return I=J,qq});if(X.length&&cq||kq(hq,_).length)return hq}return null}function k(_,rq){const K=Math.max(0,Math.min(.08,Number.isFinite(_)?_:0));t.speed=0,d=null,u+=K,f+=K,j=Math.max(0,j-K),Bq(rq),t.activity=H().key;const T=rq.weather,hq=q.rainResponse==="seek-cover",I=(T?.intensity??0)>(hq?.8:.94);if(hq&&!B&&j===0&&I&&C>.45?p+=K:B||(p=Math.max(0,p-K*.5)),!B&&hq&&p>=3.2&&(R=iq(rq),p=0,R?(B=!0,t.shelterTarget=R,v=0,z=0,D.rainInterruptions++,y()):j=9),B&&R){if((T?.intensity??0)<.69?z+=K:z=0,z>4&&M!=="sheltering"){B=!1,R=null,t.shelterTarget=null,j=18,D.rainResumptions++,y();return}Oq(R,K,rq,!0)&&(U("sheltering"),t.pose="idle",v+=K,d={x:t.position.x,z:t.position.z+2.5},v>3&&z>4&&(B=!1,R=null,t.shelterTarget=null,j=18,D.rainResumptions++,y()));return}const X=H();if(!Oq(X,K,rq))return;G.has(X.key)||G.add(X.key),(M==="travelling"||M==="waiting-way"||f<=K*1.01)&&O.set(X.key,(O.get(X.key)??0)+1);const cq=X.partnerId?rq.peers.find(J=>J.id===X.partnerId):null;if(X.partnerId){const J=!!cq&&be(t.position,cq.position)<=(X.partnerRange??2.35)&&cq.speed<.08,qq=J&&(!X.partnerActivities?.length||X.partnerActivities.includes(cq.activity??""));if(!x&&qq&&(x=!0,D.serviceStarts++),J?l=0:l+=K,d=cq?.position??X,!x||l>1){U("waiting-partner"),t.pose="idle";return}}if(U("working"),t.pose=X.pose,s+=K,!d){const J=q.stages[(i+1)%q.stages.length];d=be(J,t.position)>.1?J:{x:t.position.x,z:t.position.z+1}}s>=r&&Q()}return{update:k,get lookTarget(){return d},get state(){return M},get activity(){return H().key},get exposure(){return C},get sheltered(){return m},get plan(){return q},debug:()=>({id:q.id,job:q.job,activity:H().label,activityKey:H().key,intention:B?"等雨势缓下来，再回到中断的事情":q.stages[(i+1)%q.stages.length].label,state:M,stageIndex:i,elapsed:s,duration:r,totalActive:u,totalTravel:E,sheltered:m,exposure:C,interrupted:B,refuge:R,pathPoints:o.length,blockedFor:h,visited:[...G],arrivals:Object.fromEntries(O),...D})}}const _s=Math.PI*2,rf=new P(0,1,0),zi=ve.clamp,Dt=(t,q=.9)=>new Le({color:t,roughness:q,flatShading:!0}),TA=Dt(6771520),Tt=Dt(10191195),bi=Dt(4406578),Lm=Dt(12626552),of=Dt(7372662),Oa=Dt(12958368),Zm=Dt(10304560,.36),Xm=Dt(6453598),Vm=Dt(8754284),_m=Dt(4541509,.6),af=Dt(11896145),cf=Dt(14009761);function Ke(t,q,e){const A=new ie(t,q);return A.castShadow=!0,A.receiveShadow=!0,e.add(A),A}function Xt(t,q,e,A){const n=Ke(new pt(...q),A,t);return n.position.set(...e),n}function vA(t,q,e,A,n,i=7){const s=new P(...q),r=new P(...e),o=r.clone().sub(s),a=Ke(new ye(A,A*1.04,o.length(),i),n,t);return a.position.copy(s).add(r).multiplyScalar(.5),a.quaternion.setFromUnitVectors(rf,o.normalize()),a}function $n(t){t.updateMatrixWorld(!0);const q=new Map;for(const e of t.children)if(e instanceof ie&&!Array.isArray(e.material)){const A=q.get(e.material)??[];A.push(e),q.set(e.material,A)}for(const[e,A]of q){if(A.length<2)continue;const n=A.map(s=>{s.updateMatrix();const r=s.geometry.clone().applyMatrix4(s.matrix);return r.index?r.toNonIndexed():r}),i=Sa(n,!1);for(const s of n)s.dispose();if(i){for(const s of A)t.remove(s),s.geometry.dispose();Ke(i,e,t)}}}function $m(t){const q=new xe;q.name="Oil-paper umbrella";const e=new xe;e.name="Folding oil-paper canopy",q.add(e);const A=[],n=[],i=new _q(t),s=new P(0,.24,0);for(let o=0;o<12;o++){const a=o/12*_s,c=(o+1)/12*_s,h=(a+c)/2,M=new P(Math.sin(a)*.66,0,Math.cos(a)*.66),f=new P(Math.sin(c)*.66,0,Math.cos(c)*.66),u=new P(Math.sin(h)*.37,.15,Math.cos(h)*.37);for(const E of[[s,M,u],[s,u,f],[u,M,f]]){const x=i.clone().multiplyScalar(o%2?.94:1.04);for(const l of E)A.push(l.x,l.y,l.z),n.push(x.r,x.g,x.b)}vA(e,[0,.225,0],[M.x,-.012,M.z],.009,Tt,5)}const r=new Ee;return r.setAttribute("position",new te(A,3)),r.setAttribute("color",new te(n,3)),r.computeVertexNormals(),Ke(r,new Le({color:16777215,vertexColors:!0,roughness:.84,side:me,flatShading:!0}),e),vA(q,[0,-.96,0],[0,.3,0],.018,bi),$n(e),q.position.set(.23,1.77,.31),q.rotation.z=-.045,q}function ea(t=5){const q=new xe;vA(q,[0,0,0],[0,.12+t*.065,0],.008,Tt,5);for(let e=0;e<t;e++){const A=Ke(new qA(.039,7,5),Zm,q);A.position.y=.145+e*.064}return $n(q),q}function qj(){const t=new xe;t.name="Sugar hawthorn stall",t.position.set(1.5,.015,0);for(const f of[-1.04,1.04])for(const u of[-.66,.66])vA(t,[f,0,u],[f,2.31,u],.038,bi),vA(t,[f,1.83,u],[f>0?.7:-.7,2.26,u],.025,Tt);for(const f of[-.78,.78])vA(t,[-1.2,2.26,f],[1.2,2.26,f],.037,bi);const q=[],e=[],A=12,n=4,i=(f,u)=>{const E=-1.24+f/A*2.48,x=-.94+u/n*2.25,l=Math.sin(f/A*Math.PI)*.025;return[E,2.39-Math.abs(x)*.13-l+Math.sin(f*1.7)*.008,x]};for(let f=0;f<A;f++)for(let u=0;u<n;u++){const E=i(f,u),x=i(f+1,u),l=i(f+1,u+1),p=i(f,u+1);for(const z of[[E,l,x],[E,p,l]])for(const j of z){q.push(...j);const R=new _q(f%3===0?9408368:10920324);e.push(R.r,R.g,R.b)}}const s=new Ee;s.setAttribute("position",new te(q,3)),s.setAttribute("color",new te(e,3)),s.computeVertexNormals();const r=Ke(s,new Le({vertexColors:!0,color:16777215,roughness:1,side:me}),t);r.userData.rainSurface="awning",r.name="Sugar hawthorn rain canopy";for(let f=0;f<12;f++){const u=Xt(t,[.204,.13+f%3*.012,.025],[-1.12+f*.204,2.19,1.31],f%3===0?of:Oa);u.rotation.z=Math.sin(f*1.7)*.025}Xt(t,[1.64,.1,.63],[0,.73,.1],Tt);for(const f of[-.69,.69])for(const u of[-.15,.35])Xt(t,[.065,.71,.065],[f,.35,u],TA);Xt(t,[1.53,.42,.04],[0,.47,.38],TA),Ke(new ye(.14,.19,.66,9),Lm,t).position.set(-.42,1.08,.05);for(const f of[.85,1.17]){const u=Ke(new ut(.168,.012,4,12),TA,t);u.rotation.x=Math.PI/2,u.position.set(-.42,f,.05)}for(let f=0;f<11;f++){const u=f*2.399,E=f<3?.04:.16,x=ea(f%3===0?5:4);x.position.set(-.42+Math.cos(u)*E,1.29-f%3*.045,.05+Math.sin(u)*E),x.rotation.z=Math.cos(u)*.19,x.rotation.x=Math.sin(u)*.19,t.add(x)}Xt(t,[.59,.055,.38],[.42,.81,.11],bi);for(let f=0;f<4;f++){const u=ea(4);u.rotation.z=Math.PI/2,u.rotation.x=-.04,u.position.set(.64,.86,-.02+f*.082),t.add(u)}const a=document.createElement("canvas");a.width=128,a.height=384;const c=a.getContext("2d");c&&(c.fillStyle="#c8b894",c.fillRect(0,0,128,384),c.fillStyle="#654a37",c.font='64px "Noto Serif CJK SC", "Songti SC", serif',c.textAlign="center",c.textBaseline="middle",["糖","葫","芦"].forEach((f,u)=>c.fillText(f,64,76+u*109)));const h=new SA(a);h.colorSpace=We;const M=Ke(new Yt(.26,.78),new Le({map:h,roughness:1,side:me}),t);return M.position.set(1.1,1.68,.72),M.rotation.z=-.045,$n(t),t}function ta(t,q,e,A,n){Ke(new ye(n,n*.77,n*.76,10),Tt,t).position.set(q,e,A);for(let s=0;s<3;s++){const r=Ke(new ut(n*(.84+s*.07),.013,4,10),TA,t);r.rotation.x=Math.PI/2,r.position.set(q,e-n*.28+s*n*.28,A)}}function mA(t,q){const e=t.person.group.getObjectByName("Right hand anchor");if(!e)throw new Error("A market customer needs a printed hand socket.");const A=new xe;if(A.name=`Hand-held ${q}`,q==="bowl"){const n=Dt(8427659,.65);n.side=me;const i=Ke(new qA(.135,12,7,0,_s,Math.PI/2,Math.PI/2),n,A);i.scale.y=.6;const s=Ke(new ut(.132,.012,5,16),Tt,A);s.rotation.x=Math.PI/2;const r=Ke(new qA(.08,8,5),cf,A);r.position.y=.015,r.scale.y=.65,A.position.set(.055,.025,.04)}else if(q==="cloth")Xt(A,[.27,.1,.19],[.04,-.025,.025],of),Xt(A,[.25,.06,.18],[.04,.045,.025],Oa),A.rotation.z=-.12;else{ta(A,0,-.19,0,.16);const n=Ke(new ut(.13,.012,5,16,Math.PI),Tt,A);n.position.y=-.11;for(const i of[-.06,.05])Ke(new qA(.055,7,5),af,A).position.set(i,-.12,.015);A.position.set(0,-.035,.035)}return $n(A),e.add(A),A}function ej(){const t=new xe;t.name="Moving vegetable handcart";const q=new xe;t.add(q),Xt(q,[1.02,.12,1.2],[0,.7,.1],TA);for(const s of[-.47,.47]){for(const r of[.84,1.02])Xt(q,[.045,.075,1.2],[s,r,.1],Tt);for(const r of[-.46,.64])Xt(q,[.055,.45,.055],[s,.87,r],TA)}for(const s of[-.46,.64])Xt(q,[1,.075,.04],[0,.92,s],Tt);vA(q,[-.77,.41,.04],[.77,.41,.04],.055,bi);const e=new ye(1,1,1,7),A=[-1,1].map(s=>{const r=Ke(e,TA,t);r.name=s<0?"Cart shaft to left paper hand":"Cart shaft to right paper hand";const o=Ke(e,Tt,t);return o.name=s<0?"Left paper hand grip":"Right paper hand grip",{side:s,shaft:r,grip:o}});ta(q,-.22,.87,.3,.27),ta(q,.25,.87,-.15,.23);for(let s=0;s<7;s++){const r=s*2.4,o=s===0?0:.15,a=Ke(new ii(.11+s%2*.015,1),s%2?Xm:Vm,q);a.position.set(-.22+Math.sin(r)*o,1.02+(s===0?.08:0),.3+Math.cos(r)*o),a.scale.set(1,.82,.9)}for(let s=0;s<5;s++){const r=Ke(new qA(.09,7,5),s%2?af:cf,q);r.position.set(.25+Math.sin(s*2.4)*.11,1+(s===0?.06:0),-.15+Math.cos(s*2.4)*.11),r.scale.set(.85,1.1,.85)}const n=Ke(new qA(.22,7,5),Oa,q);n.position.set(.27,.91,.36),n.scale.set(.82,.73,1.15),$n(q);const i=[];for(const s of[-1,1]){const r=new xe;r.position.set(s*.62,.41,.04),t.add(r),i.push(r);const o=Ke(new ut(.365,.042,5,20),TA,r);o.rotation.y=Math.PI/2;const a=Ke(new ut(.394,.016,4,20),_m,r);a.rotation.y=Math.PI/2,vA(r,[-.08,0,0],[.08,0,0],.078,Tt);for(let c=0;c<10;c++){const h=c/10*_s;vA(r,[0,0,0],[0,Math.cos(h)*.35,Math.sin(h)*.35],.019,Tt,5)}$n(r)}return{group:t,wheels:i,handles:A}}function tj(){const t=document.createElement("canvas");t.width=t.height=64;const q=t.getContext("2d");if(q){const A=q.createRadialGradient(32,32,3,32,32,31);A.addColorStop(0,"rgba(30,40,35,.31)"),A.addColorStop(.45,"rgba(30,40,35,.18)"),A.addColorStop(1,"rgba(30,40,35,0)"),q.fillStyle=A,q.fillRect(0,0,64,64)}const e=new SA(t);return new ZA({map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})}function nh(t,q,e,A="idle"){let n=0;for(let s=0;s<t.length;s++){const r=t[s],o=t[(s+1)%t.length];n+=(r.pause??0)+Math.hypot(o.x-r.x,o.z-r.z)/q}let i=(e%n+n)%n;for(let s=0;s<t.length;s++){const r=t[s],o=t[(s+1)%t.length],a=Math.atan2(o.x-r.x,o.z-r.z);if(i<(r.pause??0))return{...r,yaw:a,pose:A,moving:!1,duration:n};i-=r.pause??0;const c=Math.hypot(o.x-r.x,o.z-r.z)/q;if(i<=c){const h=i/Math.max(1e-4,c);return{x:ve.lerp(r.x,o.x,h),z:ve.lerp(r.z,o.z,h),yaw:a,pose:"walk",moving:!0,duration:n}}i-=c}return{...t[0],yaw:0,pose:A,moving:!1,duration:n}}function Aj(t){const q=new xe;q.name="Sunny and rainy market life",q.userData.dynamic=!0;let e=!1;const A=[],n=tj();function i(w,Aq,dq,uq,Iq,vq,Eq={}){const bq=$h({accent:Eq.child?11901032:11115901,scale:Eq.scale??1,hat:Eq.hat,child:Eq.child,variant:A.length+1,role:Eq.role});bq.group.name=w,bq.group.position.set(Aq,t.groundHeight({x:Aq,z:dq}),dq),bq.group.rotation.y=Iq,q.add(bq.group);const Wq=Eq.scale??1,le=new ie(new Yt(.55*Wq,.22*Wq),n);le.rotation.x=-Math.PI/2,le.position.set(Aq,bq.group.position.y+.017,dq),le.renderOrder=1,q.add(le);const re={name:w,person:bq,shadow:le,radius:Eq.child?.2:.29,phase:Eq.phase??A.length*.61,clock:Eq.phase??0,speed:0,pose:vq,speaking:0,umbrellaOpen:0,umbrellaWanted:!1,umbrellaWeatherTimer:0,id:w.toLowerCase().replace(/[^a-z0-9]+/g,"-"),job:"街坊",activity:"停留",intention:"观察身边的人",state:"working",transitions:0,exposed:0,sheltered:!1};if(Eq.umbrella){const Y=bq.group.getObjectByName("Right hand anchor");if(!Y)throw new Error("A paper umbrella carrier needs a right-hand print socket.");re.umbrellaGrip=new xe,re.umbrellaGrip.name="Umbrella held at printed hand",Y.add(re.umbrellaGrip),re.umbrella=$m(Eq.umbrella),re.umbrellaCanopy=re.umbrella.getObjectByName("Folding oil-paper canopy"),re.umbrella.position.set(0,.96,0),re.umbrella.rotation.set(0,0,0),re.umbrellaGrip.add(re.umbrella)}return A.push(re),re}const s=t.teaPoint.x,r=t.teaPoint.z,o=i("Tea guest telling a story",s,r-.702,9598044,0,"sit",{scale:.9}),a=i("Tea guest listening",s,r+.702,7174260,Math.PI,"sit",{scale:.89,phase:3.1}),c=i("Tea server under the eaves",s-1.48,r-.68,9209962,.6,"work",{phase:2.5}),h=qj();q.add(h);const M=i("Sugar hawthorn seller",1.5,-.51,9597016,0,"work",{scale:.99}),f=i("Customer waiting under the canopy edge",2.8,.72,7702137,-2.1,"talk",{scale:.98,phase:2}),u=[i("Child with a sugar hawthorn",.55,1.08,10710616,1.2,"talk",{child:!0,scale:.64,phase:0}),i("Child chasing a friend",2.7,1.95,7831192,-1.8,"walk",{child:!0,role:"childAlt",scale:.6,phase:3.1}),i("Child skipping between the awnings",-.35,1.97,10196587,.8,"walk",{child:!0,scale:.67,phase:6.4})],E=ea(3);E.position.set(0,0,.02),E.rotation.x=-.15;const x=u[0].person.group.getObjectByName("Right hand anchor");if(!x)throw new Error("The child needs a surviving right-hand prop socket.");x.add(E),u[0].heldSweet=E;const l=i("Vegetable cart pusher",-8.2,3.15,7305314,Math.PI/2,"push",{hat:!0,scale:1.02}),p=ej();q.add(p.group);const z=["Left hand anchor","Right hand anchor"].map(w=>{const Aq=l.person.group.getObjectByName(w);if(!Aq)throw new Error("The paper cart pusher needs both printed hand sockets.");return Aq}),j=[new P,new P],R=new P,v=new P,B=new P;function C(){l.person.group.updateWorldMatrix(!0,!0),p.group.updateWorldMatrix(!0,!1),z.forEach((Aq,dq)=>{Aq.getWorldPosition(j[dq]),p.group.worldToLocal(j[dq])});const w=[...j].sort((Aq,dq)=>Aq.x-dq.x);for(let Aq=0;Aq<p.handles.length;Aq++){const{side:dq,shaft:uq,grip:Iq}=p.handles[Aq],vq=w[Aq];R.set(dq*.235,.7,-.28),v.copy(vq).sub(R);const Eq=Math.max(.001,v.length());v.divideScalar(Eq),uq.position.copy(R).add(vq).multiplyScalar(.5),uq.quaternion.setFromUnitVectors(rf,v),uq.scale.set(.036,Eq,.036),B.copy(vq).addScaledVector(v,-.18),Iq.position.copy(B).add(vq).multiplyScalar(.5),Iq.quaternion.copy(uq.quaternion),Iq.scale.set(.042,.18,.042),uq.userData.handTarget=Aq}}const m=i("Umbrella strolling beside the canal",-5.8,3.72,8752514,Math.PI/2,"umbrella",{umbrella:12889209,phase:7.2}),d=i("Umbrella crossing the little bridge",6.2,5.5,8746360,0,"umbrella",{umbrella:9137246,scale:.96,phase:4.5}),G=i("Neighbour sheltering by the tea awning",-7.05,-.42,8551010,1.45,"talk",{scale:.98,phase:4}),O=i("Neighbour answering from under the eaves",-6.05,-.64,6520704,-1.65,"idle",{scale:.96,phase:5.8}),D=i("West steamer cook lifting the morning batch",-9.1,-.96,10587504,0,"work",{role:"cook",scale:.98,phase:1.1});mA(D,"bowl");const F=i("Customer waiting for a warm bowl",-10,.95,8746091,-.3,"idle",{role:"elder",scale:.92,phase:1.7});mA(F,"bowl");const U=i("Baker working by the hot griddle",3.95,-.96,10324332,0,"work",{role:"cook",scale:1.03,phase:5.2});mA(U,"bowl");const H=i("Neighbour collecting a hot flatbread",4.85,.72,7961714,-.7,"talk",{role:"woman",scale:.95,phase:6.4});mA(H,"bowl");const y=i("Fruit seller sorting the bridge-side baskets",9.6,2.15,10188132,0,"work",{role:"fruitSeller",scale:.98,phase:2.4});mA(y,"fruit");const Q=i("Customer choosing pears beneath the fruit awning",8.25,2.15,7307649,Math.PI,"talk",{role:"woman",scale:.94,phase:3.4});mA(Q,"fruit");const sq=i("Porter carrying a sack to the rice shop",7,1.9,8549980,Math.PI,"walk",{role:"porter",scale:1.03,phase:0}),Mq=i("Rice clerk receiving the next sack",6.65,-1.5,8156e3,0,"work",{role:"man",scale:.96,phase:4.7}),aq=i("Cloth keeper showing a folded length",-10.15,-1.05,8221563,0,"work",{role:"woman",scale:.96,phase:4.2});mA(aq,"cloth");const pq=i("Shopper comparing cloth while waiting out the rain",-11.15,-.35,9732709,.6,"idle",{role:"man",scale:.94,phase:0}),kq=i("Basket carrier returning across the little bridge",5.35,11.9,8357739,Math.PI,"walk",{role:"porter",scale:.94,phase:0}),Oq=i("Old neighbour resting by the opposite-bank bench",8.7,12.5,8549979,Math.PI,"sit",{role:"elder",scale:.96,phase:5.1}),Bq=[{actor:F,route:[{x:-10,z:.95,pause:6.5},{x:-10.65,z:1.4,pause:3.2}],pace:.34,pausePose:"idle",target:D},{actor:sq,route:[{x:7,z:1.9,pause:2.8},{x:6.55,z:.7},{x:6.55,z:-.4,pause:5.8}],pace:.5,pausePose:"work",target:Mq},{actor:pq,route:[{x:-11.15,z:-.35,pause:7.2},{x:-11.15,z:.85,pause:3.7}],pace:.31,pausePose:"idle",target:aq},{actor:kq,route:[{x:5.35,z:11.9,pause:4.6},{x:5.35,z:3.9,pause:3.4}],pace:.43,pausePose:"idle",target:Oq}],iq=new Map,k=new Map,_=w=>{let Aq=k.get(w);return Aq||(Aq={id:w.id,radius:w.radius,position:w.person.group.position,get speed(){return w.speed},set speed(dq){w.speed=dq},get pose(){return w.pose},set pose(dq){w.pose=dq},get activity(){return w.activity},set activity(dq){w.activity=dq??""},get state(){return w.state},set state(dq){w.state=dq??""},get umbrellaOpen(){return w.umbrellaOpen}},k.set(w,Aq)),Aq},rq=(w,Aq,dq,uq,Iq,vq,Eq,bq)=>({key:w,label:Aq,x:dq,z:uq,pose:Iq,duration:vq,partnerId:Eq,partnerActivities:bq}),K=(w,Aq,dq,uq,Iq,vq,Eq)=>rq(Aq,dq,w.person.group.position.x,w.person.group.position.z,uq,Iq,vq,Eq);function T(w,Aq,dq,uq,Iq={}){w.id=Aq,w.job=dq;const vq={id:Aq,name:w.name,job:dq,role:w.person.group.userData.paperRole,scale:w.person.group.scale.x,pace:.42,rainResponse:"sheltered-work",stages:uq,...Iq};iq.set(w,Wm(_(w),vq))}T(o,"tea-guest-a","讲故事的茶客",[K(o,"tell","慢慢讲刚听来的见闻","sit",5,"tea-guest-b",["listen"]),K(o,"listen","等同桌的人说完","sit",6,"tea-guest-b",["reply"]),K(o,"sip","停下来抿一口茶","sit",4)]),T(a,"tea-guest-b","同桌听故事的茶客",[K(a,"listen","听同桌讲见闻","sit",5,"tea-guest-a",["tell"]),K(a,"reply","接着同桌的话说两句","sit",6,"tea-guest-a",["listen"]),K(a,"sip","看着檐外捧一会儿茶","sit",4)]),mA(c,"bowl"),T(c,"tea-server","照看茶客的伙计",[K(c,"prepare","收拾茶碗和下一壶热茶","work",6),K(c,"serve-a","看茶客的碗是否需要添茶","work",4,"tea-guest-a"),K(c,"serve-b","招呼另一位茶客","talk",3,"tea-guest-b"),K(c,"watch-door","在檐下看看新来的客人","idle",5)]),T(M,"sweet-seller","糖葫芦摊主",[K(M,"prepare","把糖葫芦摆好","work",5),K(M,"invite","招呼等在棚边的客人","talk",2,"sweet-customer",["wait"]),K(M,"serve","把选好的糖葫芦交给客人","work",3,"sweet-customer",["receive"]),K(M,"tidy","整理糖葫芦托盘","work",4)]),T(f,"sweet-customer","买糖葫芦的街坊",[K(f,"wait","等摊主收拾完托盘","idle",2,"sweet-seller",["invite"]),K(f,"receive","接过选好的糖葫芦","talk",3,"sweet-seller",["serve"]),K(f,"watch-children","给旁边的孩子让出一点位置","idle",8)],{rainResponse:"seek-cover"}),T(G,"rain-neighbour-a","檐下等雨的街坊",[K(G,"tell","说起早市里刚发生的小事","talk",4.5,"rain-neighbour-b",["listen"]),K(G,"listen","等街坊接话","idle",4.4,"rain-neighbour-b",["reply"]),K(G,"watch-street","停一停看檐外来往的人","idle",2.6)]),T(O,"rain-neighbour-b","陪熟人等雨的街坊",[K(O,"listen","听熟人讲早市的事","idle",4.5,"rain-neighbour-a",["tell"]),K(O,"reply","接过话头说两句","talk",4.4,"rain-neighbour-a",["listen"]),K(O,"watch-street","一起看看街上经过的人","idle",2.6)]),T(D,"bun-cook","蒸笼摊厨子",[K(D,"prepare","看火候并摆好热包子","work",6),K(D,"invite","招呼已经等到摊前的客人","talk",2,"bun-buyer",["wait"]),K(D,"serve","把热食交给端碗的客人","work",3,"bun-buyer",["receive"]),K(D,"reset","重新理好蒸笼旁的碗碟","work",4.5)]),T(F,"bun-buyer","来吃热食的老人",[K(F,"wait","在蒸笼边等厨子招呼","idle",2,"bun-cook",["invite"]),K(F,"receive","端稳刚接来的热碗","talk",3,"bun-cook",["serve"]),rq("eat","退到旁边慢慢吃",-10.65,1.4,"idle",8),K(F,"return","把碗带回摊边","idle",1)],{pace:.34,rainResponse:"seek-cover"}),T(U,"bread-cook","炊饼铺厨子",[K(U,"prepare","在案板前照看刚烙好的饼","work",7.3),K(U,"invite","问邻居要带几个热饼","talk",2,"bread-buyer",["wait"]),K(U,"serve","把热饼交给等候的邻居","work",3,"bread-buyer",["receive"]),K(U,"reset","收拾案板再备下一份","work",5)]),T(H,"bread-buyer","给家里带饼的邻居",[K(H,"wait","等摊主把这一锅烙好","idle",2,"bread-cook",["invite"]),K(H,"receive","接稳包好的炊饼","talk",3,"bread-cook",["serve"]),rq("check","退开一点包好热饼",5.75,.72,"idle",7),K(H,"return","回摊边等同行的人","idle",3)],{pace:.34,rainResponse:"seek-cover"}),T(y,"fruit-seller","桥头果贩",[K(y,"sort","把果筐里大的小的分开","work",5.6),K(y,"invite","招呼提着篮子来的客人","talk",2,"fruit-buyer",["wait"]),K(y,"serve","给客人挑好这一篮水果","work",3,"fruit-buyer",["receive"]),K(y,"reset","重新摆好筐边的水果","work",5)]),T(Q,"fruit-buyer","来买水果的街坊",[K(Q,"wait","在果筐前等摊主挑好","idle",2,"fruit-seller",["invite"]),K(Q,"receive","接过挑好的水果","talk",3,"fruit-seller",["serve"]),rq("inspect","退到路边查看篮中的水果",8.25,3.35,"idle",7),K(Q,"return","回来再问问下一筐","idle",2)],{pace:.35,rainResponse:"seek-cover"}),T(sq,"rice-porter","给米行搬货的挑夫",[rq("pickup","在桥头把这一包货背稳",7,1.9,"work",3),rq("approach","沿米行侧边绕开案台",6.55,.7,"idle",0),rq("deliver","等伙计接稳并点清货物",6.55,-.4,"work",4,"rice-clerk",["receive"]),rq("return","回桥头整理下一趟的包裹",7,1.9,"work",4)],{pace:.5,rainResponse:"brief-outdoor-work"}),T(Mq,"rice-clerk","米行收货伙计",[K(Mq,"check","先核对手边的货签","work",5),K(Mq,"await-delivery","等挑夫走到交货位置","idle",.15,"rice-porter",["deliver"]),K(Mq,"receive","接住挑夫刚送到的货包","work",4,"rice-porter",["deliver"]),K(Mq,"stack","把已经点清的包裹理好","work",5)]),T(aq,"cloth-keeper","布庄柜员",[K(aq,"fold","先把展示的布叠整齐","work",6),K(aq,"invite","把合适的布拿给客人看","talk",2,"cloth-buyer",["wait"]),K(aq,"serve","等客人看清布面与颜色","work",4,"cloth-buyer",["choose"]),K(aq,"reset","重新收好展开的布料","work",5)]),T(pq,"cloth-buyer","来挑布的顾客",[K(pq,"wait","等柜员取好布料","idle",2,"cloth-keeper",["invite"]),K(pq,"choose","比较柜员拿出的两块布","talk",4,"cloth-keeper",["serve"]),rq("look-street","站开一点看看街上的动静",-11.15,.85,"idle",6),K(pq,"return","回柜前再问一句","idle",2)],{pace:.31,rainResponse:"seek-cover"}),T(kq,"bridge-carrier","过桥往返的送货人",[rq("check-load","在河埠整理随身包裹",5.35,11.9,"work",4.6),rq("deliver","把随身包裹送到桥头",5.35,3.9,"work",4),rq("return","回到河埠核对下一趟",5.35,11.9,"idle",3)],{pace:.43,rainResponse:"brief-outdoor-work"}),T(Oq,"landing-elder","河埠歇脚的老街坊",[K(Oq,"watch","坐着看桥上往来的人","sit",7),{...K(Oq,"greet","向经过河埠的送货人打招呼","sit",4,"bridge-carrier",["check-load","return"]),partnerRange:3.65},K(Oq,"rest","收回目光安静歇一会儿","sit",8)]);const hq=[];for(const w of t.residents??[]){if(!w.stages.length)continue;const Aq=w.stages[0],dq=i(w.name,Aq.x,Aq.z,9209973,0,Aq.pose,{role:w.role,scale:w.scale,hat:w.hat,child:w.role==="child"||w.role==="childAlt",umbrella:w.umbrella});w.prop&&mA(dq,w.prop),T(dq,w.id,w.job,w.stages,w),hq.push(dq)}const I=[...u,l,m,d],X=["sweet-child","chasing-child","skipping-child","vegetable-pusher","canal-umbrella","bridge-umbrella"],cq=["拿糖葫芦的孩子","追着伙伴的孩子","爱看热闹的孩子","往街口送菜的推车人","沿河来往的伞客","往返过桥的伞客"];I.forEach((w,Aq)=>{w.id=X[Aq],w.job=cq[Aq],w.activity="准备自己的下一件事",w.intention=Aq<3?"等伙伴都到齐":Aq===3?"把菜筐送到铺前":"走到另一头再停一停",_(w)});const J=A.map(_);function qq(w,Aq,dq,uq,Iq,vq){w.activity!==dq&&w.transitions++,w.job=Aq,w.activity=dq,w.intention=Iq,w.state=vq,w.person.group.userData.activityLabel=uq}function xq(w,Aq,dq){const uq={player:Aq,peers:J,obstacles:[{x:p.group.position.x,z:p.group.position.z,radius:.68}],weather:dq,floorHeight:t.groundHeight};for(const[Iq,vq]of iq){vq.update(w,uq),Iq.clock+=w;const Eq=vq.debug();Iq.job=Eq.job,Iq.intention=Eq.intention,Iq.transitions=Eq.transitions,Iq.exposed=Eq.exposure,Iq.sheltered=Eq.sheltered,Iq.person.group.userData.activityLabel=Eq.activity,Iq.person.group.userData.residentTalking=Iq.pose==="talk"||["tell","reply","greet"].includes(vq.activity)&&vq.state==="working",vq.lookTarget&&Rq(Iq,vq.lookTarget,w,Iq.speed>.02?8:5)}for(const Iq of[F,H]){const vq=Iq.person.group.getObjectByName("Hand-held bowl");vq&&(vq.visible=!["wait"].includes(iq.get(Iq).activity))}}const nq=[{x:.58,z:1.1},{x:1.19,z:1.24},{x:1.82,z:1.08},{x:1.92,z:1.65},{x:1.35,z:2.02},{x:.3,z:2.05},{x:-.38,z:1.71},{x:-.3,z:1.23}],gq=nq.map((w,Aq)=>{const dq=nq[(Aq+1)%nq.length];return Math.hypot(dq.x-w.x,dq.z-w.z)}),Uq=gq.reduce((w,Aq)=>w+Aq,0);function Nq(w){let Aq=(w%Uq+Uq)%Uq;for(let dq=0;dq<nq.length;dq++){if(Aq<=gq[dq]){const uq=nq[dq],Iq=nq[(dq+1)%nq.length],vq=Aq/gq[dq];return{x:ve.lerp(uq.x,Iq.x,vq),z:ve.lerp(uq.z,Iq.z,vq),yaw:Math.atan2(Iq.x-uq.x,Iq.z-uq.z),target:dq}}Aq-=gq[dq]}return{...nq[0],yaw:-1.2,target:0}}const S=[{x:-10.35,z:3.72,pause:2.7},{x:4.35,z:3.72,pause:4.2}],g=[{x:6.2,z:3.58,pause:1.4},{x:6.2,z:12.25,pause:4.2}];let Z=9,lq=0,zq=-8.7;const fq=.59,yq=-8.7,wq=3.85,Qq=(wq-yq)/fq,Tq=4.8,mq=4.6,Yq=2*(Qq+Tq+mq),$q=[0,gq[0],gq[0]+gq[1]],Hq=u.map((w,Aq)=>({progress:$q[Aq],stop:$q[Aq],target:Aq,wait:8.5,laps:0}));let Sq=!0,Vq=0,N=!1,oq=!1,Gq=!1,b=0,eq=0;function $(w){let Aq=w%Yq;if(Aq<Qq)return{x:yq+Aq*fq,yaw:Math.PI/2,moving:!0,task:"deliver"};if(Aq-=Qq,Aq<Tq)return{x:wq,yaw:Math.PI/2,moving:!1,task:"unload"};if(Aq-=Tq,Aq<mq){const Iq=Aq/mq,vq=Iq*Iq*(3-2*Iq);return{x:wq,yaw:Math.PI/2-vq*Math.PI,moving:!1,task:"turn"}}if(Aq-=mq,Aq<Qq)return{x:wq-Aq*fq,yaw:-Math.PI/2,moving:!0,task:"return"};if(Aq-=Qq,Aq<Tq)return{x:yq,yaw:-Math.PI/2,moving:!1,task:"load"};Aq-=Tq;const dq=Aq/mq,uq=dq*dq*(3-2*dq);return{x:yq,yaw:-Math.PI/2+uq*Math.PI,moving:!1,task:"turn"}}function jq(w,Aq,dq){const uq=w.person.group.position,Iq=w.person.group.rotation.y,vq=w.person.group.scale.x,Eq=Math.cos(Iq),bq=Math.sin(Iq);return(t.groundHeight({x:uq.x+(Aq*Eq+dq*bq)*vq,z:uq.z+(-Aq*bq+dq*Eq)*vq})-uq.y)/vq}function Rq(w,Aq,dq,uq=5){const Iq=w.person.group.position,vq=Math.atan2(Aq.x-Iq.x,Aq.z-Iq.z);w.person.group.rotation.y+=Math.atan2(Math.sin(vq-w.person.group.rotation.y),Math.cos(vq-w.person.group.rotation.y))*(1-Math.exp(-dq*uq))}function Kq(w,Aq,dq){const uq=w.person.group.position;uq.y=t.groundHeight(uq),w.person.update(Aq+w.phase,w.speed,dq,w.pose,(vq,Eq)=>jq(w,vq,Eq)),w.shadow.position.set(uq.x,uq.y+.017,uq.z);const Iq=new P(-(t.groundHeight({x:uq.x+.08,z:uq.z})-t.groundHeight({x:uq.x-.08,z:uq.z}))/.16,1,-(t.groundHeight({x:uq.x,z:uq.z+.08})-t.groundHeight({x:uq.x,z:uq.z-.08}))/.16).normalize();if(w.shadow.quaternion.setFromUnitVectors(new P(0,0,1),Iq),w.umbrellaGrip&&w.umbrellaCanopy&&w.umbrella){const vq=w.umbrellaOpen,Eq=1-vq,bq=1+Eq*3.05;w.umbrellaCanopy.scale.set(.075+vq*.925,bq,.075+vq*.925),w.umbrellaCanopy.position.y=.24*(1-bq),w.umbrellaGrip.rotation.z=-.025-Eq*.23+Math.sin(Aq*1.7+w.phase)*.008,w.umbrellaGrip.rotation.x=.015+Eq*.055+Math.sin(Aq*1.1+w.phase)*.006,w.umbrella.userData.openness=vq,w.umbrella.userData.weatherAction=Math.abs(vq-Number(w.umbrellaWanted))>.001?w.umbrellaWanted?"opening":"closing":vq>.99?"open":"carried-folded"}}function Lq(w,Aq,dq,uq,Iq,vq,Eq){const bq=nh(Aq,dq,w.clock+Iq,Eq),Wq=w.person.group.position;let le=Ot(bq,w.radius)&&Math.hypot(bq.x-vq.x,bq.z-vq.z)>w.radius+.31;for(const re of A)if(re!==w&&re!==l){const Y=re.person.group.position,L=Math.hypot(bq.x-Y.x,bq.z-Y.z),W=Math.hypot(Wq.x-Y.x,Wq.z-Y.z);L<w.radius+re.radius+.035&&L<W+1e-6&&(le=!1)}if(w===m||w===d)for(const re of u){const Y=re.person.group.position;Math.hypot(bq.x-Y.x,bq.z-Y.z)<.5&&(le=!1)}if(le){const re=bq.x-Wq.x,Y=bq.z-Wq.z;w.speed=Math.hypot(re,Y)/Math.max(Iq,.001),Wq.x=bq.x,Wq.z=bq.z,w.clock+=Iq;const L=bq.moving?bq.yaw:w===u[0]?Math.atan2(1.5-Wq.x,-.51-Wq.z):bq.yaw;Wq.y=t.groundHeight(Wq),w.person.group.rotation.y+=Math.atan2(Math.sin(L-w.person.group.rotation.y),Math.cos(L-w.person.group.rotation.y))*(1-Math.exp(-Iq*9)),w.pose=w.umbrella&&w.umbrellaOpen>.62?"umbrella":bq.pose}else w.speed=0,w.pose=w.umbrella&&w.umbrellaOpen>.62?"umbrella":"idle"}function Pe(w,Aq,dq=0){if(dq>.84?N=!0:dq<.76&&(N=!1),Sq){Vq=Math.min(8.5,Vq+w);const uq=Vq>2.3&&Vq<5.6;if(u.forEach((Iq,vq)=>{const Eq=uq?vq===0?u[1].person.group.position:u[0].person.group.position:M.person.group.position;Rq(Iq,Eq,w),Iq.pose=uq?vq===0?"talk":"idle":vq===1?"talk":"idle",Hq[vq].wait=Math.max(N?1:0,8.5-Vq)}),Vq>=8.5&&!N){Sq=!1;for(const Iq of Hq)Iq.stop=Iq.progress+Uq,Iq.wait=0}return}u.forEach((uq,Iq)=>{const vq=Hq[Iq],Eq=uq.person.group.position;if(vq.progress>=vq.stop-1e-5){uq.pose="idle",Rq(uq,M.person.group.position,w);return}let bq=[1.04,1.09,1.07][Iq]*w;for(let le=0;le<Hq.length;le++)if(le!==Iq){const re=((Hq[le].progress-vq.progress)%Uq+Uq)%Uq;bq=Math.min(bq,Math.max(0,re-.57))}bq=Math.min(bq,vq.stop-vq.progress);const Wq=Nq(vq.progress+bq);if(Math.hypot(Wq.x-Aq.x,Wq.z-Aq.z)<.52||bq<1e-6){uq.pose="idle",Rq(uq,u[(Iq+1)%u.length].person.group.position,w);return}uq.speed=Math.hypot(Wq.x-Eq.x,Wq.z-Eq.z)/Math.max(w,.001),Eq.x=Wq.x,Eq.z=Wq.z,vq.progress+=bq,vq.target=Wq.target,uq.person.group.rotation.y+=Math.atan2(Math.sin(Wq.yaw-uq.person.group.rotation.y),Math.cos(Wq.yaw-uq.person.group.rotation.y))*(1-Math.exp(-w*10)),uq.pose="walk",vq.progress>=vq.stop-1e-5&&vq.laps++}),Hq.every(uq=>uq.progress>=uq.stop-1e-5)&&(Sq=!0,Vq=0)}function Ze(w,Aq,dq,uq,Iq,vq){const Eq=m.person.group.position,bq=Math.min(uq,Iq),Wq=Math.max(uq,Iq);if(!oq&&!Gq&&vq&&Eq.x>bq-1.25&&Eq.x<Wq+1.25&&(oq=!0,b=.42,eq++),oq&&(Eq.x<bq-1.48||Eq.x>Wq+1.48)&&(oq=!1,Gq=!0),oq||Gq){const le=oq?4.2:3.72;b=Math.max(0,b-w);const re=zi(le-Eq.z,-.72*w,.72*w);b===0&&Math.hypot(Eq.x-dq.x,Eq.z+re-dq.z)>.61&&(Eq.z+=re,m.speed=Math.abs(re)/Math.max(w,.001)),m.pose=m.umbrellaOpen>.62?"umbrella":m.speed>.02?"walk":"idle",Rq(m,oq?{x:Iq,z:3.15}:{x:Eq.x,z:3.1},w),Gq&&Math.abs(Eq.z-le)<.005&&(Gq=!1);return}Lq(m,S,.49,Aq,w,dq,"idle")}const vt=[{id:"bun-west",kind:"bun",actor:D,available:()=>!0},{id:"bun-east",kind:"bun",actor:U,available:()=>!0},{id:"tanghulu",kind:"tanghulu",actor:M,available:()=>!0},{id:"fruit-east",kind:"fruit",actor:y,available:()=>!0},{id:"tea-house",kind:"tea",actor:c,available:()=>!0},{id:"cloth-west",kind:"cloth",actor:aq,available:()=>!0},{id:"rice-porter",kind:"porter",actor:sq,available:()=>!0},{id:"vegetable-cart",kind:"porter",actor:l,available:()=>!0},{id:"children",kind:"children",actor:u[0],available:()=>!0},{id:"tea-talk",kind:"conversation",actor:o,available:()=>o.activity==="tell"&&o.state==="working"},{id:"rain-neighbours",kind:"conversation",actor:G,available:()=>G.activity==="tell"&&G.state==="working"}];for(const w of hq){const Aq=iq.get(w).plan;Aq.soundKind&&vt.push({id:Aq.id,kind:Aq.soundKind,actor:w,available:()=>Aq.soundKind==="porter"||w.state==="working"&&w.speed<.08})}function qt(w,Aq,dq,uq){const Iq=zi(Number.isFinite(Aq)?Aq:.016666666666666666,0,.08),vq=zi(Number.isFinite(uq?.intensity)?uq.intensity:0,0,1);for(const W of A){if(W.speed=0,W.speaking=Math.max(0,W.speaking-Iq),!W.umbrella)continue;e||(W.umbrellaWanted=vq>.16,W.umbrellaOpen=Number(W.umbrellaWanted));const tq=vq>.16?!0:vq<.035?!1:W.umbrellaWanted;if(tq!==W.umbrellaWanted){W.umbrellaWeatherTimer+=Iq;const Cq=tq?.3+W.phase%.45:2.5+W.phase%.85;W.umbrellaWeatherTimer>=Cq&&(W.umbrellaWanted=tq,W.umbrellaWeatherTimer=0)}else W.umbrellaWeatherTimer=0;const V=(W.umbrellaWanted?.65:.5)*Iq;W.umbrellaOpen+=zi(Number(W.umbrellaWanted)-W.umbrellaOpen,-V,V)}e=!0,Pe(Iq,dq,vq);const Eq=$(Z+Iq),bq=l.person.group.position.clone(),Wq=Eq.x-Math.sin(Eq.yaw)*1.88,le=3.15-Math.cos(Eq.yaw)*1.88;Ze(Iq,w,dq,Eq.x,Wq,Eq.moving),Lq(d,g,.48,w,Iq,dq,"idle"),xq(Iq,dq,uq),Sq&&Vq<2.3&&M.activity==="prepare"&&(M.pose="talk",Rq(M,u[1].person.group.position,Iq),M.person.group.userData.residentTalking=!0),u.forEach((W,tq)=>{const V=Sq&&N&&Vq>=8.5,Cq=V?"shelter":Sq?Vq>2.3&&Vq<5.6?"share":"ask":W.speed>.02?"play":"wait-friend",Fq={shelter:"在糖葫芦棚下等雨小些",share:tq===0?"把糖葫芦举给伙伴看":"凑近看看伙伴的糖葫芦",ask:tq===1?"问摊主下一串是什么味道":"等摊主和伙伴说完",play:tq===0?"带着伙伴绕一小圈":"跟着伙伴绕一小圈","wait-friend":"停一停等前面的伙伴"};qq(W,["拿糖葫芦的孩子","追着伙伴的孩子","爱看热闹的孩子"][tq],Cq,Fq[Cq],V?"雨小后再一起绕一圈":Sq?"等伙伴都准备好再出发":"回到棚下找伙伴",V?"sheltering":W.speed>.02?"travelling":"working"),W.person.group.userData.residentTalking=W.pose==="talk"}),qq(m,"沿河来往的伞客",oq?"yield":Gq?"resume":m.speed>.02?"walk":"pause",oq?"靠河边站一下让推车过去":Gq?"回到原来的行走位置":m.speed>.02?"沿着河岸慢慢走":"在街口等一会儿同行人",oq?"等车过去继续走":"走到另一头再停一停",oq?"yielding":m.speed>.02?"travelling":"working"),qq(d,"往返过桥的伞客",d.speed>.02?"cross":"pause",d.speed>.02?d.umbrellaOpen>.62?"撑着伞过桥":"提着收好的伞过桥":"在桥头歇一会儿看河",d.speed>.02?"到桥头再停下来":"沿桥走回去",d.speed>.02?"travelling":"working");let Y=(!oq||m.person.group.position.z>=4.08&&b===0)&&Math.hypot(Eq.x-dq.x,3.15-dq.z)>.94&&Math.hypot(Wq-dq.x,le-dq.z)>.7;for(const W of A)if(W!==l&&W!==m){const tq=W.person.group.position,V=Math.hypot(Wq-tq.x,le-tq.z),Cq=Math.hypot(bq.x-tq.x,bq.z-tq.z),Fq=Math.hypot(Eq.x-tq.x,3.15-tq.z),Xq=Math.hypot(p.group.position.x-tq.x,p.group.position.z-tq.z);V<l.radius+W.radius+.045&&V<=Cq+1e-6&&(Y=!1),Fq<.68+W.radius&&Fq<=Xq+1e-6&&(Y=!1)}if(Y){Z+=Iq,lq+=Math.abs(Eq.x-zq)/.4,zq=Eq.x,p.group.position.set(Eq.x,t.groundHeight({x:Eq.x,z:3.15}),3.15),p.group.rotation.y=Eq.yaw,l.person.group.position.set(Wq,t.groundHeight({x:Wq,z:le}),le),l.person.group.rotation.y=Eq.yaw,l.speed=Math.hypot(Wq-bq.x,le-bq.z)/Math.max(Iq,.001);for(const W of p.wheels)W.rotation.x=lq}l.pose=l.speed>.025?"push":Eq.task==="load"||Eq.task==="unload"?"work":"idle";const L=!Y;qq(l,"往街口送菜的推车人",L?"yield":Eq.task,L?"扶稳车把等路人走过":Eq.task==="load"?"理好下一趟要送的菜筐":Eq.task==="unload"?"在铺前检查并卸下菜筐":Eq.task==="turn"?"扶着车慢慢转过方向":Eq.task==="deliver"?"把菜推到铺前":"推车回去接下一趟",L?"路空出来后继续原来的这一趟":Eq.task==="deliver"?"到铺前停下来交货":"回街口准备下一趟",L?"yielding":l.speed>.025?"travelling":"working");for(const W of A){if(!iq.has(W)){const tq=W.person.group.position,V=uq?.shelters.some(Xq=>Math.abs(tq.x-Xq.x)<Xq.w/2&&Math.abs(tq.z-Xq.z)<Xq.d/2),Cq=uq?.exposureAt?.({x:tq.x,y:tq.y+1.05*W.person.group.scale.x,z:tq.z})??(V?0:1),Fq=!!W.umbrella&&W.umbrellaOpen>.82;W.exposed=vq*Cq*(uq?.exposureAt?1:Fq?.12:1),W.sheltered=!!V||Fq}W.person.group.userData.marketSpeaking=W.speaking,W.speaking>0&&W.speed<.05&&!["sit","push","umbrella"].includes(W.pose)&&(W.pose="talk"),Kq(W,w,Iq)}C(),q.userData.clock=w}for(const[w,Aq]of u.entries()){const dq=Nq(Hq[w].progress);Hq[w].target=dq.target,Aq.person.group.position.set(dq.x,t.groundHeight(dq),dq.z),Aq.person.group.rotation.y=dq.yaw}for(const[w,Aq,dq]of[[m,S,.49],[d,g,.48]]){const uq=nh(Aq,dq,w.clock,"umbrella");w.person.group.position.set(uq.x,t.groundHeight(uq),uq.z),w.person.group.rotation.y=uq.yaw}const Be=$(Z);zq=Be.x,p.group.position.set(Be.x,t.groundHeight({x:Be.x,z:3.15}),3.15),p.group.rotation.y=Be.yaw,l.person.group.position.set(Be.x-Math.sin(Be.yaw)*1.88,.015,3.15-Math.cos(Be.yaw)*1.88),l.person.group.rotation.y=Be.yaw;for(let w=0;w<24;w++)for(const Aq of A)Kq(Aq,0,1/60);C();const Dq=[{x:1.5,z:.185,w:2.48,d:2.25,y:2.405}],Pq=[];return h.traverse(w=>{w.userData.rainSurface&&Pq.push(w)}),{group:q,update:qt,rainShelters:Dq,rainMeshes:()=>Pq,people:()=>A.map(w=>({id:w.id,person:w.person,umbrella:w.umbrella,umbrellaOpen:w.umbrellaOpen,sheltered:w.sheltered,exposure:w.exposed})),soundSources:()=>vt.map(w=>({id:w.id,kind:w.kind,x:w.actor.person.group.position.x,z:w.actor.person.group.position.z,y:w.actor.person.group.position.y+1.18*w.actor.person.group.scale.y*(w.actor.pose==="sit"?.77:1),active:w.available(),motion:w.actor.speed})),cue(w,Aq){const dq=vt.find(uq=>uq.id===w);!dq||!Number.isFinite(Aq)||Aq<=0||(dq.actor.speaking=zi(Aq,.2,15),dq.actor.person.group.userData.marketSpeaking=dq.actor.speaking)},rainCovers:()=>A.filter(w=>w.umbrella&&w.umbrellaOpen>.62).map(w=>{const Aq=w.umbrellaCanopy;Aq.updateWorldMatrix(!0,!1);const dq=Aq.localToWorld(new P(0,.24,0)),uq=Aq.localToWorld(new P(0,0,0)),Iq=new P(0,1,0).applyMatrix3(new Me().getNormalMatrix(Aq.matrixWorld)).normalize();return{id:w.id+"-umbrella",kind:"umbrella",x:dq.x,z:dq.z,r:.66*w.person.group.scale.x*(.075+w.umbrellaOpen*.925),y:dq.y,rimY:uq.y,normal:Iq}}),blockers:()=>[...A.map(w=>({x:w.person.group.position.x,z:w.person.group.position.z,radius:w.radius})),{x:p.group.position.x,z:p.group.position.z,radius:.66}],debug:()=>({actors:A.map(w=>({id:w.id,name:w.name,x:w.person.group.position.x,y:w.person.group.position.y,z:w.person.group.position.z,speed:w.speed,radius:w.radius,pose:w.pose,role:w.person.group.userData.paperRole,speaking:w.speaking,umbrellaOpen:w.umbrella?w.umbrellaOpen:null,umbrellaAction:w.umbrella?.userData.weatherAction??null,job:w.job,activity:w.person.group.userData.activityLabel??w.activity,activityKey:w.activity,intention:w.intention,state:w.state,transitions:w.transitions,sheltered:w.sheltered,exposure:w.exposed,behaviour:iq.get(w)?.debug()??null})),cart:{x:p.group.position.x,z:p.group.position.z,yaw:p.group.rotation.y,wheelAngle:lq},children:Hq.map((w,Aq)=>({name:u[Aq].name,target:w.target,wait:w.wait,laps:w.laps})),scenes:{children:Sq?N?"waiting-for-rain-to-ease":"sharing-the-sweet":"one-lap-together",umbrella:oq?"letting-cart-pass":Gq?"returning-to-path":"strolling",cartCourtesyStops:eq,errands:Bq.map(({actor:w})=>({name:w.name,clock:w.clock,pose:w.pose,state:w.state,activity:w.activity})),shops:7+(hq.length?6:0),extensionResidents:hq.length}})}}const nj=new Set(["bun","tanghulu","fruit","tea","cloth","porter","children","conversation"]),Xr=13.5,ih=7,ij=1.3,Fn=(t,q,e)=>Math.max(q,Math.min(e,Number.isFinite(t)?t:q)),Vr=(t,q)=>Math.pow(Math.max(0,1-t/q),.82),FA=(t,q)=>Math.hypot(t.x-q.x,t.z-q.z);function pi(t){let q=2166136261;for(const e of t)q=Math.imul(q^e.charCodeAt(0),16777619);return q>>>0}function sj(t={}){let q=null,e=null,A=null,n=null,i=!1,s=!0,r=!1,o=!1,a=!1,c=!1,h=1,M=null,f=0,u=0,E=1.1,x=0,l=0,p=0,z=0,j=0,R=0,v="",B={rain:1,wetness:1},C={x:0,z:0},m=[];const d=new Set,G=new Set,O=new Map,D={x:Fe.offset[2]/Math.hypot(Fe.offset[0],Fe.offset[2]),z:-6/Math.hypot(Fe.offset[0],Fe.offset[2])},F=()=>typeof document<"u"&&document.hidden,U=()=>i&&!r&&!o&&q?.state==="running",H=()=>U()&&!s&&h>0&&!F();function y(){const T=o?"blocked":i?a?"loading":c?"error":"ready":"waiting",hq={state:T,ambientAvailable:U(),recordedBedLoaded:!!n,activeBeds:d.size,message:T==="blocked"?"请再点一次声音，开启街上的环境声。":T==="error"?"远处市集环境声未能读取；近处的经营动静仍可播放。":T==="loading"?"正在准备街上的环境声…":T==="waiting"?"点击声音，听听街上的动静。":"环境声音已开启。"},I=JSON.stringify(hq);I!==v&&(v=I,t.onStatus?.(hq))}function Q(){q&&e&&e.gain.setTargetAtTime(H()?.62*h:0,q.currentTime,.07)}function sq(T){T.done||(T.done=!0,T.source.onended=null,T.source.disconnect(),T.nodes.forEach(hq=>hq.disconnect()),G.delete(T),d.delete(T)&&y())}function Mq(T){if(!T.done){try{T.source.stop()}catch{}sq(T)}}function aq(){for(const T of[...d])p++,Mq(T)}function pq(){for(const T of[...G])Mq(T)}function kq(){F()?(aq(),pq()):q&&(u=q.currentTime+.8),Q()}function Oq(){!q||r||(o=i&&q.state!=="running",q.state!=="running"?(aq(),pq()):u=q.currentTime+.8,Q(),y())}function Bq(T){e=T.createGain(),e.gain.value=0;const hq=T.createDynamicsCompressor();hq.threshold.value=-20,hq.knee.value=20,hq.ratio.value=2.4,hq.attack.value=.008,hq.release.value=.3,e.connect(hq).connect(T.destination),A=T.createBuffer(1,T.sampleRate*2,T.sampleRate);const I=A.getChannelData(0);let X=729177,cq=0;for(let J=0;J<I.length;J++)X=Math.imul(X,1664525)+1013904223>>>0,cq=cq*.36+(X/4294967295*2-1)*.64,I[J]=cq;T.addEventListener("statechange",Oq)}async function iq(){if(!q||!t.bedDataUrl)return;a=!0,y();const T=q;try{const hq=/^data:audio\/[^;,]+(?:;[^,]*)?;base64,([A-Za-z0-9+/=\s]+)$/.exec(t.bedDataUrl);if(!hq)throw Error("The field recording must be embedded audio data.");const I=atob(hq[1]),X=new Uint8Array(I.length);for(let J=0;J<I.length;J++)X[J]=I.charCodeAt(J);const cq=await T.decodeAudioData(X.buffer);if(!Number.isFinite(cq.duration)||cq.duration<3||cq.duration>180)throw Error("Invalid field-recording duration.");r||(n=cq)}catch{r||(j++,c=!0)}finally{a=!1,r||y()}}function k(){const T=m.filter(J=>J.active&&FA(J,C)<Xr);if(!T.length)return null;let hq=0,I=0,X=0;for(const J of T){const qq=Vr(FA(J,C),Xr);hq+=J.x*qq,I+=J.z*qq,X+=qq}if(X<.015)return null;const cq=Math.min(...T.map(J=>FA(J,C)));return{x:hq/X,z:I/X,amount:Vr(cq,Xr)*Math.min(1,.35+T.length*.13),count:T.length}}function _(T,hq){if(!q)return;const I=q.currentTime;T.gain.gain.setTargetAtTime(.12*hq.amount*(1-B.rain*.28),I,.45);const X=(hq.x-C.x)*D.x+(hq.z-C.z)*D.z;T.pan.pan.setTargetAtTime(Fn(X/12,-.55,.55),I,.6),T.filter.frequency.setTargetAtTime(780+hq.amount*220-B.rain*140,I,.6)}function rq(T){if(!q||!e||!n||!H()||d.size>=2)return;const hq=q,I=hq.currentTime,X=n,cq=Math.min(X.duration-.04,8.5+pi("window"+l)%31/10),J=Math.min(ij,cq*.27),qq=pi("offset"+l)/4294967295*Math.max(0,X.duration-cq-.025),xq=hq.createBufferSource();xq.buffer=X;const nq=hq.createBiquadFilter();nq.type="highpass",nq.frequency.value=190,nq.Q.value=.35;const gq=hq.createBiquadFilter();gq.type="lowpass",gq.Q.value=.45;const Uq=hq.createGain(),Nq=hq.createGain(),S=hq.createStereoPanner();Nq.gain.value=0,Uq.gain.setValueAtTime(0,I),Uq.gain.linearRampToValueAtTime(1,I+J),Uq.gain.setValueAtTime(1,I+cq-J),Uq.gain.linearRampToValueAtTime(0,I+cq),xq.connect(nq).connect(gq).connect(Uq).connect(Nq).connect(S).connect(e);const g={source:xq,nodes:[nq,gq,Uq,Nq,S],done:!1,gain:Nq,pan:S,filter:gq,endAt:I+cq};d.add(g),xq.onended=()=>sq(g),_(g,T),xq.start(I,qq,cq),xq.stop(I+cq+.02),l++,R=Math.max(R,d.size),u=I+cq-J,y()}function K(T){if(!q||!e||!A||!H())return;const hq=q,I=hq.currentTime,X=Vr(FA(T,C),ih),cq=Math.abs(T.motion??0)>.08;if(X<.07||(T.kind==="porter"||T.kind==="children")&&!cq||f<(O.get(T.id)??0))return;const J=T.kind==="bun",qq=T.kind==="tea"||T.kind==="conversation",xq=T.kind==="porter"&&/cart/i.test(T.id),nq=J?.52:qq?.38:xq?.45:T.kind==="cloth"?.3:.15,gq=hq.createStereoPanner(),Uq=hq.createGain(),Nq=hq.createBiquadFilter();gq.pan.value=Fn(((T.x-C.x)*D.x+(T.z-C.z)*D.z)/7,-.8,.8),Uq.gain.setValueAtTime(1e-4,I),Uq.gain.exponentialRampToValueAtTime((J?.05:xq?.042:.035)*X,I+(J?.09:.006)),xq&&(Uq.gain.exponentialRampToValueAtTime(.004*X,I+.11),Uq.gain.linearRampToValueAtTime(.031*X,I+.16)),Uq.gain.exponentialRampToValueAtTime(1e-4,I+nq),Nq.type=xq?"lowpass":"bandpass",Nq.frequency.value=J?1650:qq?2200:xq?590:T.kind==="porter"?650:T.kind==="cloth"?1250:920,Nq.Q.value=qq?7:.8;let S;if(qq){const Z=hq.createOscillator();Z.type="sine",Z.frequency.setValueAtTime(1850+pi(T.id)%340,I),S=Z}else{const Z=hq.createBufferSource();Z.buffer=A,S=Z}const g={source:S,nodes:[Nq,Uq,gq],sourceId:T.id,kind:T.kind,done:!1};S.connect(Nq).connect(Uq).connect(gq).connect(e),G.add(g),S.onended=()=>sq(g),qq?S.start(I):S.start(I,pi(T.id+z)%1500/1e3,nq),S.stop(I+nq+.03),z++,O.set(T.id,f+(xq?1.2:J?3.8:2.1))}return typeof document<"u"&&document.addEventListener("visibilitychange",kq),{async start(){if(r)return!1;try{if(!q){const hq=typeof window>"u"?void 0:window.AudioContext||window.webkitAudioContext;if(!hq)throw Error("Web Audio unavailable.");q=new hq({latencyHint:"interactive"}),Bq(q)}const T=q;return s=!1,o=!1,i=!0,Q(),M||(M=iq()),await T.resume(),await M,r?!1:(o=T.state!=="running",u=T.currentTime+.8,Q(),y(),!o)}catch{return r||(o=!0,aq(),pq(),Q(),y()),!1}},setMuted(T){s=T,T?(aq(),pq()):q&&(u=q.currentTime+.8),Q()},setVolume(T){h=Fn(T,0,1),h===0&&(aq(),pq()),Q()},update(T,hq,I,X){if(X&&(B={rain:Fn(X.rain,0,1),wetness:Fn(X.wetness,0,1)}),Number.isFinite(hq.x)&&Number.isFinite(hq.z)&&(C={x:hq.x,z:hq.z}),m=I.filter(J=>J.id&&nj.has(J.kind)&&[J.x,J.y,J.z].every(Number.isFinite)),!H())return;f+=Fn(T,0,.1);const cq=k();if(!cq)aq();else{for(const J of[...d])q.currentTime>=J.endAt+.05?sq(J):_(J,cq);q.currentTime>=u&&rq(cq)}for(const J of[...G]){const qq=m.find(xq=>xq.id===J.sourceId);(!qq||!qq.active||FA(qq,C)>ih+.5||(J.kind==="porter"||J.kind==="children")&&Math.abs(qq.motion??0)<=.08)&&Mq(J)}if(f>=E){const J=m.filter(qq=>qq.active&&FA(qq,C)<6.2).sort((qq,xq)=>FA(qq,C)-FA(xq,C)).slice(0,5);J.length&&K(J[x++%J.length]),E=f+1.05+pi(String(z))%13/10}},debug(){return{started:i,running:U(),contextState:q?.state??"uninitialized",muted:s,volume:h,disposed:r,blocked:o,weather:{...B},recordedBedLoaded:!!n,recordedDuration:n?.duration??0,decodeErrors:j,activeBeds:d.size,bedsStarted:l,bedsStopped:p,maxConcurrentBeds:R,bedTargets:[...d].map(T=>({gain:T.gain.gain.value,pan:T.pan.pan.value,lowpass:T.filter.frequency.value})),activeFoley:G.size,foleyPlayed:z,clock:f,queuedFutureCalls:0,status:v?JSON.parse(v):null}},dispose(){r||(r=!0,aq(),pq(),typeof document<"u"&&document.removeEventListener("visibilitychange",kq),q?.removeEventListener("statechange",Oq),q&&q.state!=="closed"&&q.close(),q=null,e=null,A=null,n=null,O.clear())}}}function rj(t,q,e){const n=[],i=new Map,s=new Map,r=[],o=[],a=new Set,c=new P,h=new ge,M=new ge;let f=0,u=0,E=0;const x=(C,m)=>Math.floor(C/1)+","+Math.floor(m/1);function l(C,m,d){const G=C.map(F=>F.x-m*F.y),O=C.map(F=>F.z-d*F.y),D=(O[1]-O[2])*(G[0]-G[2])+(G[2]-G[1])*(O[0]-O[2]);return{u:G,v:O,inverse:Math.abs(D)>1e-12?1/D:0,minU:Math.min(...G),maxU:Math.max(...G),minV:Math.min(...O),maxV:Math.max(...O)}}function p(C,m,d){if(m.inverse)for(let G=Math.floor(m.minV/1);G<=Math.floor(m.maxV/1);G++)for(let O=Math.floor(m.minU/1);O<=Math.floor(m.maxU/1);O++){const D=O+","+G,F=d.get(D)??[];F.push(C),d.set(D,F)}}function z(C,m,d){return c.fromBufferAttribute(C,m).applyMatrix4(d),{x:c.x,y:c.y,z:c.z}}const j=C=>Math.round(C.x*1e4)+","+Math.round(C.y*1e4)+","+Math.round(C.z*1e4);function R(C,m){const d=C.geometry.getAttribute("position");if(!d)return;const G=C.geometry.getIndex(),O=G?G.count:d.count,D=C.userData.rainSurface==="awning"?"awning":"roof",F=C.name||C.parent?.name||"roof surface",U=new Map,H={minX:1/0,maxX:-1/0,minZ:1/0,maxZ:-1/0,minY:1/0,maxY:-1/0};for(let y=0;y+2<O;y+=3){const Q=[0,1,2].map(Oq=>z(d,G?G.getX(y+Oq):y+Oq,m));if(!Q.every(Oq=>[Oq.x,Oq.y,Oq.z].every(Number.isFinite)))continue;const sq=new P(Q[1].x-Q[0].x,Q[1].y-Q[0].y,Q[1].z-Q[0].z),Mq=new P(Q[2].x-Q[0].x,Q[2].y-Q[0].y,Q[2].z-Q[0].z),aq=sq.cross(Mq);if(aq.lengthSq()<1e-14)continue;aq.normalize(),aq.y<0&&aq.negate();for(const Oq of Q)H.minX=Math.min(H.minX,Oq.x),H.maxX=Math.max(H.maxX,Oq.x),H.minZ=Math.min(H.minZ,Oq.z),H.maxZ=Math.max(H.maxZ,Oq.z),H.minY=Math.min(H.minY,Oq.y),H.maxY=Math.max(H.maxY,Oq.y);if(aq.y<.025)continue;const pq={p:Q,normal:{x:aq.x,y:aq.y,z:aq.z},kind:D,meshName:F,surfaceId:C.uuid,vertical:l(Q,0,0),slanted:l(Q,q,e)},kq=n.length;n.push(pq),p(kq,pq.vertical,i),p(kq,pq.slanted,s);for(let Oq=0;Oq<3;Oq++){const Bq=Q[Oq],iq=Q[(Oq+1)%3],k=j(Bq),_=j(iq),rq=k<_?k+"|"+_:_+"|"+k,K=U.get(rq);K?K.count++:U.set(rq,{a:Bq,b:iq,count:1})}}if(Number.isFinite(H.minY)){o.push(H),f=Math.max(f,H.maxY);for(const y of U.values()){if(y.count!==1)continue;const Q=(y.a.y+y.b.y)*.5,sq=(y.a.z+y.b.z)*.5,Mq=D==="awning"||H.maxY-H.minY<.12||Q<H.maxY-.12,aq=sq>(H.minZ+H.maxZ)*.5+.02;Mq&&aq&&r.push({a:y.a,b:y.b,kind:D,meshName:F})}}}for(const C of t)C.updateWorldMatrix(!0,!0),C.traverse(m=>{if(!(a.has(m)||!(m instanceof ie)))if(a.add(m),m instanceof hA)for(let d=0;d<m.count;d++)m.getMatrixAt(d,M),h.multiplyMatrices(m.matrixWorld,M),R(m,h);else R(m,m.matrixWorld)});function v(C,m,d=!0,G=1/0){u++;const O=(d?s:i).get(x(C,m));if(!O)return null;let D=null,F=-1/0;for(const U of O){const H=n[U],y=d?H.slanted:H.vertical;if(C<y.minU-1e-7||C>y.maxU+1e-7||m<y.minV-1e-7||m>y.maxV+1e-7)continue;E++;const Q=((y.v[1]-y.v[2])*(C-y.u[2])+(y.u[2]-y.u[1])*(m-y.v[2]))*y.inverse,sq=((y.v[2]-y.v[0])*(C-y.u[2])+(y.u[0]-y.u[2])*(m-y.v[2]))*y.inverse,Mq=1-Q-sq;if(Q<-1e-5||sq<-1e-5||Mq<-1e-5)continue;const aq=H.p[0].y*Q+H.p[1].y*sq+H.p[2].y*Mq;aq>G+1e-5||aq<=F||(F=aq,D={x:d?C+q*aq:C,y:aq,z:d?m+e*aq:m,normal:H.normal,kind:H.kind,meshName:H.meshName,surfaceId:H.surfaceId})}return D}function B(C){return o.some(m=>{const d=Math.max(0,Math.min(C.x+C.w/2,m.maxX)-Math.max(C.x-C.w/2,m.minX)),G=Math.max(0,Math.min(C.z+C.d/2,m.maxZ)-Math.max(C.z-C.d/2,m.minZ));return d*G>Math.min(C.w*C.d,(m.maxX-m.minX)*(m.maxZ-m.minZ))*.26&&Math.abs(C.y-m.maxY)<1.65})}return{cast:v,edges:r,bounds:o,maxY:f,represents:B,stats:()=>({meshes:a.size,triangles:n.length,bins:i.size+s.size,queries:u,triangleTests:E})}}function oj(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const tA=(t,q)=>(t%q+q)%q,sn=ve.clamp,Gi=t=>[t.x,t.y,t.z].every(Number.isFinite),sh=t=>{let q=2166136261;for(const e of t)q=Math.imul(q^e.charCodeAt(0),16777619);return(q>>>0)/4294967296};function aj(t){const q=new xe;q.name="雨 · 接触 · 汇水",q.userData.dynamic=!0;const e=oj(56231),A=new pe,n=new P(0,1,0),i=new P,s=.043,r=-.018,o=rj(t.roofMeshes??[],s,r),a=Math.max(11,o.maxY+4.5),c=new P(s,1,r).normalize(),h=new eA().setFromUnitVectors(n,c),f=t.shelters.filter(b=>b.w>0&&b.d>0&&Number.isFinite(b.y)).filter(b=>!o.represents(b));let u=[],E=t.initialFocus??{x:(t.bounds.minX+t.bounds.maxX)/2,z:3};const x=17,l=12;let p=0,z=0,j=0,R=1/0,v=1/0,B=0,C=0,m=0;function d(b){return t.surfaceKind?.(b)??(b.z>=t.water.minZ&&b.z<=t.water.maxZ&&Math.abs(b.y-t.water.y)<.045?"water":"stone")}function G(b,eq,$=!0,jq=1/0){let Rq=o.cast(b,eq,$,jq);for(const Kq of f){if(Kq.y>jq+.001||Rq&&Rq.y>=Kq.y)continue;const Lq=b+($?s*Kq.y:0),Pe=eq+($?r*Kq.y:0);Math.abs(Lq-Kq.x)<=Kq.w*.5+.02&&Math.abs(Pe-Kq.z)<=Kq.d*.5+.02&&(Rq={x:Lq,y:Kq.y,z:Pe,normal:{x:0,y:1,z:0},kind:"awning",meshName:"legacy shelter"})}return Rq}function O(b,eq,$=!0){let jq=t.groundHeight({x:b,z:eq});if($)for(let Rq=0;Rq<2;Rq++)jq=t.groundHeight({x:b+s*jq,z:eq+r*jq});return{x:b+($?s*jq:0),y:jq,z:eq+($?r*jq:0)}}function D(b,eq,$){const jq=Math.hypot(b.axis?.x??1,b.axis?.z??0)||1,Rq=(b.axis?.x??1)/jq,Kq=(b.axis?.z??0)/jq,Lq=Math.cos(eq)*b.r*$,Pe=Math.sin(eq)*(b.radiusZ??b.r)*$,Ze=Lq*Rq-Pe*Kq,vt=Lq*Kq+Pe*Rq,qt=Math.max(0,b.y-(b.rimY??b.y)),Be=b.normal&&Math.abs(b.normal.y)>.2?-(b.normal.x*Ze+b.normal.z*vt)/b.normal.y:0,Dq=b.kind==="umbrella"?$<.56?$*.67:.375+($-.56)*1.42:$;return{x:b.x+Ze,y:b.y-qt*sn(Dq,0,1)+Be,z:b.z+vt}}function F(b,eq,$,jq){let Rq=b.y;const Kq=Math.hypot(b.axis?.x??1,b.axis?.z??0)||1,Lq=(b.axis?.x??1)/Kq,Pe=(b.axis?.z??0)/Kq,Ze=Math.max(.008,b.radiusZ??b.r);for(let Be=0;Be<5;Be++){const Dq=eq+(jq?s*Rq:0)-b.x,Pq=$+(jq?r*Rq:0)-b.z,w=(Dq*Lq+Pq*Pe)/b.r,Aq=(-Dq*Pe+Pq*Lq)/Ze,dq=Math.hypot(w,Aq);if(dq>1.08)return-1/0;Rq=D(b,Math.atan2(Aq,w),Math.min(1,dq)).y}const vt=eq+(jq?s*Rq:0)-b.x,qt=$+(jq?r*Rq:0)-b.z;return Math.hypot((vt*Lq+qt*Pe)/b.r,(-vt*Pe+qt*Lq)/Ze)<=1.0001?Rq:-1/0}function U(b,eq,$=!0,jq){let Rq=-1/0;for(const Kq of u){if(Kq.id===jq&&jq!==void 0)continue;const Lq=Math.max(Kq.r,Kq.radiusZ??Kq.r)+.12;Math.abs(b+($?s*Kq.y:0)-Kq.x)>Lq||Math.abs(eq+($?r*Kq.y:0)-Kq.z)>Lq||(Rq=Math.max(Rq,F(Kq,b,eq,$)))}return Rq}function H(b,eq){if(!Gi(b))return 0;const $=b.x-s*b.y,jq=b.z-r*b.y,Rq=G($,jq);return Rq&&Rq.y>b.y+.018||U($,jq,!0,eq)>b.y+.018?0:1}const y=b=>sn(1-(Math.hypot((b.x-E.x)/1.2,b.z-E.z)-14)/7,0,1),Q=(b,eq)=>new ZA({color:b,transparent:!0,opacity:eq,depthWrite:!1,side:me});function sq(b,eq,$,jq,Rq){const Kq=new hA(b,Q(jq,Rq),Math.max(1,eq));return Kq.count=eq,Kq.name=$,Kq.frustumCulled=!1,Kq.renderOrder=6,q.add(Kq),Kq}const Mq=new qA(1,5,3),aq=new Ar(.955,1,24);aq.rotateX(-Math.PI/2);const pq=new Jn(1,8);pq.rotateX(-Math.PI/2);const kq=new ye(1,1,1,4,1,!0);function Oq(b){b.ground=O(b.x,b.z),b.roof=G(b.x,b.z),b.end=Math.max(b.ground.y,b.roof?.y??-1/0)}const Bq=[650,1060],iq=Bq.map((b,eq)=>{const $=sq(kq,b,eq?"近处雨丝":"细雨",eq?12965070:12044736,eq?.2:.1);$.renderOrder=8;const jq=Array.from({length:b},()=>{const Rq=!!eq,Kq=Rq?E.x+(e()-.5)*x*2:ve.lerp(t.bounds.minX,t.bounds.maxX,e()),Lq=Rq?E.z+(e()-.5)*l*2:ve.lerp(t.bounds.minZ,t.bounds.maxZ,e()),Pe={x:Kq,z:Lq,end:0,ground:{x:Kq,y:0,z:Lq},roof:null,phase:e(),speed:6.8+e()*2.2,length:.095+e()*(eq?.16:.1),width:(eq?.0042:.0026)+e()*.0014,near:Rq};return Oq(Pe),Pe});return{mesh:$,data:jq}}),k=[...iq[1].data,...iq[0].data].filter(b=>!b.roof&&!G(b.ground.x,b.ground.z,!1)&&Math.abs(b.ground.y-t.groundHeight(b.ground))<.001).filter((b,eq)=>eq%3===0).slice(0,380),_=k.map(()=>({cycle:-1/0,x:1/0,z:1/0,allowed:!1})),rq=[...iq[1].data,...iq[0].data.filter((b,eq)=>eq%3===0)],K=sq(aq,k.length,"河面雨圈",10402737,.24),T=sq(aq,k.length,"河面次级细波",10336688,.12),hq=sq(aq,k.length,"水洼细圈",11058612,.2),I=sq(pq,k.length,"石板雨点",11781563,.16),X=sq(Mq,k.length*2,"落点短促碎溅",12964810,.31),cq=sq(pq,rq.length,"瓦与棚面触雨",11781563,.16),J=sq(kq,Math.ceil(rq.length/4),"沿瓦坡汇流",10532269,.17),qq=new _q;function xq(b,eq,$,jq,Rq,Kq,Lq){A.position.set($.x,$.y,$.z),A.quaternion.identity(),Lq&&(i.set(Lq.x,Lq.y,Lq.z).normalize(),A.quaternion.setFromUnitVectors(n,i)),A.scale.set(jq,Rq,Kq),A.updateMatrix(),b.setMatrixAt(eq,A.matrix),jq>0&&Rq>0&&Kq>0&&B++}function nq(b,eq,$){xq(b,eq,$,0,0,0)}function gq(b){b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0)}function Uq(b,eq){const $=Math.max(.1,a-b.end-b.length);return tA(eq*b.speed-b.phase*$,$)/b.speed}function Nq(b){return!b.roof&&Math.abs(b.ground.y-t.groundHeight(b.ground))<.001&&U(b.x,b.z)<b.ground.y+.02&&y(b.ground)>0}const S=[],g=new Set;function Z(b,eq){const $=Math.round(b.x/.72)+","+Math.round(b.y/.4)+","+Math.round(b.z/.72);if(g.has($))return;g.add($);const jq=O(b.x,b.z,!1),Rq=G(b.x,b.z,!1,b.y-.05),Kq=Rq&&Rq.y>jq.y?Rq:jq,Lq=Math.sqrt(Math.max(0,b.y-Kq.y)/4.9);Lq<.08||S.push({origin:b,bottom:Kq,kind:Rq&&Rq.y>jq.y?"roof":d(Kq),phase:e(),period:Lq+.45+e()*.9,fallTime:Lq,meshName:eq})}for(const b of o.edges){const eq=Math.hypot(b.b.x-b.a.x,b.b.y-b.a.y,b.b.z-b.a.z);if(eq<.06)continue;const $=Math.max(1,Math.ceil(eq/.76));for(let jq=0;jq<$;jq++){const Rq=(jq+.5)/$;Z({x:ve.lerp(b.a.x,b.b.x,Rq),y:ve.lerp(b.a.y,b.b.y,Rq)-.008,z:ve.lerp(b.a.z,b.b.z,Rq)},b.meshName)}}for(const b of f){const eq=Math.max(2,Math.min(7,Math.round(b.w*.65)));for(let $=0;$<eq;$++)Z({x:b.x+($/(eq-1)-.5)*b.w*.82,y:Math.min(b.y,b.eaveY??b.y)-.018,z:b.z+b.d*.5+.035},"legacy shelter eave")}const lq=Math.max(1,...S.map(b=>b.period+.6)),zq=S.map(()=>({cycle:-1/0,intercepted:!1})),fq=sq(Mq,S.length,"屋檐积滴",12702407,.42),yq=sq(aq,S.length,"檐滴水面落圈",11651003,.25),wq=sq(Mq,S.length*2,"檐滴石面碎溅",12833480,.27),Qq=96,Tq=sq(pq,Qq*4,"伞帽表面触雨",12438979,.23),mq=sq(kq,Qq*4,"伞帽接触前落滴",12177091,.16),Yq=sq(Mq,Qq*2,"伞帽边缘积滴",12833737,.42),$q=sq(Mq,384,"衣料吸水微点",9414816,.13),Hq=sq(kq,384,"衣料接触前细雨",10467501,.1),Sq=new Map;let Vq={covers:[],cloth:[],released:[]},N={water:0,puddle:0,stone:0,roof:0,cover:0,cloth:0,edgeDrops:0};const oq={x:0,y:0,z:0};function Gq(b,eq,$=[],jq=[],Rq,Kq=1){b=Number.isFinite(b)?b:p;const Lq=sn(Number.isFinite(eq)?eq:0,0,.08);p=b,z=sn(Number.isFinite(Kq)?Kq:1,0,1),Rq&&[Rq.x,Rq.z].every(Number.isFinite)&&(E=Rq),u=$.filter(Dq=>Dq.r>0&&Gi(Dq)&&Number.isFinite(Dq.r)).slice(0,Qq),N={water:0,puddle:0,stone:0,roof:0,cover:0,cloth:0,edgeDrops:0},Vq={covers:[],cloth:[],released:[]},B=0,z>0?(R=0,j=Math.min(1,j+Lq*z*.7)):(R+=Lq,j=Math.max(0,j-Lq/8)),v=j>0?0:v+Lq;const Pe=new Set(u.map((Dq,Pq)=>Dq.id??"cover-"+Pq));for(const[Dq,Pq]of Sq)Pe.has(Dq)||(Pq.wetness*=Math.exp(-Lq/5),Pq.wetness<.12&&(Pq.wetness=0),Pq.wetness===0&&!Pq.drops.some(w=>w?.active)&&Sq.delete(Dq));const Ze=[...Sq.values()].some(Dq=>Dq.wetness>0||Dq.drops.some(Pq=>Pq?.active));if(z===0&&j===0&&R>1.7&&v>lq&&!Ze){q.visible=!1,m++;return}C++;for(const Dq of iq){for(let Pq=0;Pq<Dq.data.length;Pq++){const w=Dq.data[Pq];if(w.near&&Rq){const Wq=E.x+tA(w.x-E.x+x,x*2)-x,le=E.z+tA(w.z-E.z+l,l*2)-l;(Math.abs(Wq-w.x)>.01||Math.abs(le-w.z)>.01)&&(w.x=Wq,w.z=le,Oq(w))}const Aq=Math.max(.1,a-w.end-w.length),dq=w.end+w.length*.5+tA(w.phase*Aq-b*w.speed,Aq),uq=dq+w.length*.5*c.y,Iq=Math.max(dq-w.length*.5*c.y,U(w.x,w.z)),vq=uq>Iq+.001,Eq=vq?(uq+Iq)*.5:dq,bq=vq?(uq-Iq)/c.y:0;A.position.set(w.x+s*Eq,Eq,w.z+r*Eq),A.quaternion.copy(h),A.scale.set(w.width,bq,w.width),!vq||w.phase>=z?A.scale.setScalar(0):B++,A.updateMatrix(),Dq.mesh.setMatrixAt(Pq,A.matrix)}gq(Dq.mesh),Dq.mesh.material.opacity=(Dq===iq[1]?.2:.1)*(.62+.38*z)}for(let Dq=0;Dq<k.length;Dq++){const Pq=k[Dq],w={...Pq.ground,y:Pq.ground.y+.012},Aq=Uq(Pq,b),dq=d(Pq.ground),uq=Math.max(.1,a-Pq.end-Pq.length),Iq=Math.floor((b*Pq.speed-Pq.phase*uq)/uq),vq=_[Dq];(Iq!==vq.cycle||vq.x!==Pq.x||vq.z!==Pq.z)&&(vq.cycle=Iq,vq.x=Pq.x,vq.z=Pq.z,vq.allowed=Nq(Pq)&&Pq.phase<=z);const Eq=vq.allowed&&y(w)>0,bq=.1+Dq%9*.016;if(Eq&&dq==="water"&&Aq<.86){const Wq=.018+Aq*bq*.95;xq(K,Dq,w,Wq,1,Wq),N.water++,qq.setRGB(.5+(1-Aq)*.15,.64+(1-Aq)*.13,.58+(1-Aq)*.13),K.setColorAt(Dq,qq)}else nq(K,Dq,w);if(Eq&&dq==="water"&&Aq>.09&&Aq<.7){const Wq=.012+(Aq-.09)*bq*.8;xq(T,Dq,w,Wq,1,Wq)}else nq(T,Dq,w);if(Eq&&dq==="puddle"&&Aq<.58){const Wq=.012+Aq*.18;xq(hq,Dq,w,Wq,1,Wq),N.puddle++}else nq(hq,Dq,w);if(Eq&&dq==="stone"&&Aq<.105){const Wq=.012+Aq*.15;xq(I,Dq,w,Wq,1,Wq),N.stone++}else nq(I,Dq,w);for(let Wq=0;Wq<2;Wq++){const le=dq==="water"?.12:.18,re=Aq,Y=Eq&&re<le,L=dq==="water"?.58:.87,W=dq==="water"?.17:.28,tq={x:w.x+(Wq?1:-1)*re*W,y:w.y+Math.max(0,L*re-4.9*re*re),z:w.z+(Wq?.07:-.1)*re};Y?xq(X,Dq*2+Wq,tq,.005,.01,.005):nq(X,Dq*2+Wq,w)}}for(const Dq of[K,T,hq,I,X])gq(Dq);for(let Dq=0;Dq<rq.length;Dq++){const Pq=rq[Dq],w=Pq.roof,Aq=Uq(Pq,b),dq=!!w&&Pq.phase<=z&&y(w)>0&&U(Pq.x,Pq.z)<w.y+.02;if(w&&dq&&Aq<.11){const uq=.012+Aq*.13;xq(cq,Dq,{x:w.x+w.normal.x*.008,y:w.y+w.normal.y*.008,z:w.z+w.normal.z*.008},uq,1,uq,w.normal),N.roof++}else nq(cq,Dq,w??oq);if(Dq%4===0){const uq=Dq/4;if(w&&dq&&Aq>.06&&Aq<.46&&w.normal.y<.993){i.set(w.normal.x,-(1-w.normal.y*w.normal.y)/Math.max(.05,w.normal.y),w.normal.z).normalize();const Iq=(Aq-.06)*.34,vq=w.x+i.x*Iq,Eq=w.z+i.z*Iq,bq=o.cast(vq,Eq,!1,w.y+.08);bq&&bq.surfaceId===w.surfaceId?(A.position.set(bq.x+bq.normal.x*.006,bq.y+bq.normal.y*.006,bq.z+bq.normal.z*.006),A.quaternion.setFromUnitVectors(n,i),A.scale.set(.004,.035,.004),A.updateMatrix(),J.setMatrixAt(uq,A.matrix),B++):nq(J,uq,w)}else nq(J,uq,w??oq)}}gq(cq),gq(J);for(let Dq=0;Dq<S.length;Dq++){const Pq=S[Dq],w=tA(b/Pq.period+Pq.phase,1)*Pq.period,Aq=w<Pq.fallTime,dq=Math.floor(b/Pq.period+Pq.phase),uq=zq[Dq];dq!==uq.cycle&&(uq.cycle=dq,uq.intercepted=Pq.phase>=j);const Iq=Pq.origin.y-4.9*w*w;Aq&&U(Pq.origin.x,Pq.origin.z,!1)>Iq+.015&&(uq.intercepted=!0);const vq=uq.intercepted||y(Pq.origin)===0;Aq&&!vq?xq(fq,Dq,{x:Pq.origin.x,y:Iq,z:Pq.origin.z},.006,.014+w*.035,.006):nq(fq,Dq,Pq.origin);const Eq=w-Pq.fallTime,bq={x:Pq.bottom.x,y:Pq.bottom.y+.012,z:Pq.bottom.z},Wq=Eq>=0&&!vq&&U(bq.x,bq.z,!1)<bq.y+.02&&y(bq)>0,le=Pq.kind==="roof"?"roof":d(Pq.bottom);if(Wq&&(le==="water"||le==="puddle")&&Eq<.5){const re=.014+Eq*.18;xq(yq,Dq,bq,re,1,re)}else nq(yq,Dq,bq);for(let re=0;re<2;re++)Wq&&(le==="stone"||le==="roof")&&Eq<.17?xq(wq,Dq*2+re,{x:bq.x+(re?1:-1)*Eq*.3,y:bq.y+Math.max(0,.9*Eq-4.9*Eq*Eq),z:bq.z+Eq*.08},.005,.012,.005):nq(wq,Dq*2+re,bq)}gq(fq),gq(yq),gq(wq);for(let Dq=0;Dq<Qq;Dq++){const Pq=u[Dq];if(!Pq){for(let Eq=0;Eq<4;Eq++)nq(Tq,Dq*4+Eq,oq),nq(mq,Dq*4+Eq,oq);continue}const w=Pq.id??"cover-"+Dq,Aq=sh(w),uq=Sq.get(w)??{x:Pq.x,z:Pq.z,wetness:0,lastCycles:[-1/0,-1/0],drops:[]};Sq.set(w,uq);const Iq=H({x:Pq.x,y:Pq.y+.04,z:Pq.z},w);uq.wetness=Iq&&z>0?Math.min(1,uq.wetness+Lq*1.5*z):uq.wetness*Math.exp(-Lq/5),(z===0||!Iq)&&uq.wetness<.12&&(uq.wetness=0);const vq={x:sn((Pq.x-uq.x)/Math.max(.001,Lq),-2.5,2.5),z:sn((Pq.z-uq.z)/Math.max(.001,Lq),-2.5,2.5)};uq.x=Pq.x,uq.z=Pq.z;for(let Eq=0;Eq<4;Eq++){const bq=.62+Aq*.4,Wq=tA(b/bq+Aq+Eq*.233,1),le=(Aq+Eq*.381)*Math.PI*2,re=.25+Eq%3*.23,Y=D(Pq,le,re),L=tA(Aq+Eq*.319,1)<z&&Iq>0&&y(Y)>0;Wq<.14&&L?(xq(Tq,Dq*4+Eq,{x:Y.x,y:Y.y+.006,z:Y.z},Pq.kind==="hat"?.009:.014,1,Pq.kind==="hat"?.009:.014,Pq.normal),Vq.covers.push({id:w,point:Y,kind:Pq.kind??"umbrella"}),N.cover++):nq(Tq,Dq*4+Eq,Y);const tq=(1-Wq)*bq;L&&tq<.047?(A.position.set(Y.x+s*tq*7,Y.y+tq*7+.027,Y.z+r*tq*7),A.quaternion.copy(h),A.scale.set(.0024,.055,.0024),A.updateMatrix(),mq.setMatrixAt(Dq*4+Eq,A.matrix),B++):nq(mq,Dq*4+Eq,Y)}for(let Eq=0;Eq<2;Eq++){const bq=(Pq.kind==="hat"?1.12:.78)+Aq*.58,Wq=Math.floor(b/bq+Aq+Eq*.47),le=tA(b/bq+Aq+Eq*.47,1)*bq;if(Wq!==uq.lastCycles[Eq]&&(uq.lastCycles[Eq]=Wq,uq.wetness>.12)){const re=(Aq+Eq*.49+.04)*Math.PI*2,Y=D(Pq,re,1);uq.drops[Eq]={birth:b-le,origin:Y,velocity:{x:vq.x*.4+s*.35,z:vq.z*.4+r*.35},coverId:w,active:!0}}}}gq(Tq),gq(mq);let qt=0;for(const[Dq,Pq]of Sq)for(const w of Pq.drops){if(!w?.active||qt>=Qq*2)continue;const Aq=b-w.birth,dq={x:w.origin.x+w.velocity.x*Aq,y:w.origin.y-4.9*Aq*Aq,z:w.origin.z+w.velocity.z*Aq},uq=O(dq.x,dq.z,!1),Iq=G(dq.x,dq.z,!1,w.origin.y-.04),vq=U(dq.x,dq.z,!1,Dq),Eq=Math.max(uq.y,Iq?.y??-1/0,vq);if(Aq<0||Aq>2||dq.y<Eq+.01){w.active=!1;continue}y(dq)>0&&(xq(Yq,qt++,dq,.0045,.012+Aq*.025,.0045),Vq.released.push({id:Dq,origin:w.origin,point:dq,age:Aq}),N.edgeDrops++)}for(;qt<Qq*2;)nq(Yq,qt++,oq);gq(Yq);let Be=0;for(const Dq of jq){const Pq=sh(Dq.id),w=sn(Dq.exposure??1,0,1);for(let Aq=0;Aq<Dq.points.length&&Be<384;Aq++,Be++){const dq=1.7+Pq*.8,uq=Dq.points[Aq],Iq=tA(b/dq+Pq+Aq*.27,1),vq=Gi(uq)&&w>.1&&tA(Pq+Aq*.427,1)<z&&H(uq)>0&&y(uq)>0;if(vq&&Iq<.055){const Wq=Dq.normal??{x:0,y:0,z:1},le={x:uq.x+Wq.x*.004,y:uq.y+Wq.y*.004,z:uq.z+Wq.z*.004};xq($q,Be,le,.006,.009,.004),Vq.cloth.push({id:Dq.id,point:uq}),N.cloth++}else nq($q,Be,Gi(uq)?uq:oq);const bq=(1-Iq)*dq;vq&&bq<.035?(A.position.set(uq.x+s*bq*7,uq.y+bq*7+.02,uq.z+r*bq*7),A.quaternion.copy(h),A.scale.set(.0016,.038,.0016),A.updateMatrix(),Hq.setMatrixAt(Be,A.matrix),B++):nq(Hq,Be,Gi(uq)?uq:oq)}}for(;Be<384;)nq($q,Be,oq),nq(Hq,Be++,oq);gq($q),gq(Hq),q.visible=B>0}return Gq(0,0,[],[],t.initialFocus,0),q.userData.rainStats={streaks:Bq.reduce((b,eq)=>b+eq,0),waterRings:k.length,stoneRings:0,stoneImpacts:k.length,eaveDrops:S.length,roofTriangles:o.stats().triangles,drawCalls:q.children.length,surfaceResponses:["water-capillary-rings","puddle-thin-rings","stone-ballistic-splash","roof-normal-hit-and-runoff","mesh-edge-eave-drips","moving-brim-beads","cloth-absorption-contact"],exactMeshRoofContacts:o.stats().triangles>0},{group:q,update:Gq,exposureAt:H,sampleSurface:(b,eq,$=!1)=>G(b,eq,$)??{...O(b,eq,$),normal:{x:0,y:1,z:0},kind:"ground",meshName:""},debug:()=>({focus:{...E},intensity:z,counts:{...N},visible:q.visible,visibleInstances:B,heavyUpdates:C,idleUpdates:m,roofWetness:j,drySeconds:R,index:o.stats(),fallbackShelters:f.length,eaves:S.map(b=>({origin:b.origin,bottom:b.bottom,kind:b.kind==="roof"?"roof":d(b.bottom),meshName:b.meshName})),contacts:Vq,receivers:k.map(b=>({point:b.ground,kind:d(b.ground),roofed:!!b.roof,age:Uq(b,p),period:Math.max(.1,a-b.end-b.length)/b.speed})),covers:[...Sq].map(([b,eq])=>({id:b,wetness:eq.wetness}))})}}const Aa=t=>Math.max(0,Math.min(1,Number.isFinite(t)?t:0)),_r=t=>{const q=Aa(t);return q*q*(3-2*q)},rh=(t,q,e)=>t+(q-t)*e;function cj(t="rainy"){const q=t==="rainy"?1:0,e={targetMode:t,cloud:q,rain:q,wetness:q,changing:!1};let A=q,n=q,i=12;function s(o){o!=="sunny"&&o!=="rainy"||o!==e.targetMode&&(A=e.cloud,n=e.rain,i=0,e.targetMode=o,e.changing=!0)}function r(o){const a=Math.max(0,Math.min(.1,Number.isFinite(o)?o:0));i=Math.min(12,i+a);const c=e.targetMode==="rainy"?1:0;e.cloud=rh(A,c,_r(i/12));const h=_r(c?(i-2)/8:i/7);return e.rain=rh(n,c,h),i>=12&&(e.cloud=c,e.rain=c),e.rain>.015?e.wetness=Aa(e.wetness+a*e.rain/23):e.wetness=Aa(e.wetness-a/52),e.changing=i<12,e}return{state:e,select:s,update:r}}function hj(t){return t.changing?t.targetMode==="rainy"?"云来，雨将至":"雨歇，天渐明":t.targetMode==="rainy"?"柳溪 · 一街听雨":t.wetness>.08?"柳溪 · 雨后初晴":"柳溪 · 晴光入巷"}function fj(t,q,e,A){const n={sky:[new _q(12897212),new _q(10464682)],fog:[new _q(13752265),new _q(10728624)],heaven:[new _q(15791600),new _q(14148576)],ground:[new _q(10918531),new _q(7044982)],sun:[new _q(16773074),new _q(14477548)],fill:[new _q(11785172),new _q(12769493)]},i=ve.lerp;return{apply(s){const r=ve.clamp(Number.isFinite(s.cloud)?s.cloud:1,0,1);t.background.copy(n.sky[0]).lerp(n.sky[1],r);const o=t.fog;return o.color.copy(n.fog[0]).lerp(n.fog[1],r),o.near=i(48,32,r),o.far=i(108,76,r),q.color.copy(n.heaven[0]).lerp(n.heaven[1],r),q.groundColor.copy(n.ground[0]).lerp(n.ground[1],r),q.intensity=i(1.38,1.24,r),e.color.copy(n.sun[0]).lerp(n.sun[1],r),e.intensity=i(2.05,.65,r),e.shadow.intensity=i(.78,.38,r),A.color.copy(n.fill[0]).lerp(n.fill[1],r),A.intensity=i(.37,.29,r),{exposure:i(1,1.08,r),vignette:i(.26,.42,r)}}}}
function installLiuxiHorizon(scene) {
  // The silhouette lives on a fixed, virtual riverbank. Its parallax comes from
  // the actual camera position, even though the whole view costs one draw call.
  const width = 4096, height = 512, shoreY = 403;
  let seed = 121164;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function between(a, b) { return a + (b - a) * random(); }
  function canvas(w, h) {
    const surface = document.createElement("canvas");
    surface.width = w;
    surface.height = h;
    return surface;
  }
  function panorama(surface) {
    const tex = new SA(surface);
    tex.colorSpace = We;
    tex.wrapS = 1000;
    return tex;
  }
  const land = canvas(width,height), ctx = land.getContext("2d");
  function ridge(x, level) {
    const a = x / width * 2 * Math.PI;
    return shoreY - level * ( .46 + .22 * Math.sin(3*a+.3) +
      .13 * Math.cos(5*a+1.2) + .09 * Math.sin(8*a-.6) +
      .035 * Math.cos(17*a+.8) + .019 * Math.sin(29*a));
  }
  function hillBand(level, topColor, bottomColor, shift) {
    const wash = ctx.createLinearGradient(0, shoreY-level, 0, shoreY+14);
    wash.addColorStop(0,topColor);
    wash.addColorStop(1,bottomColor);
    ctx.fillStyle = wash;
    ctx.beginPath();
    ctx.moveTo(0,height);
    for (let x=0; x<=width; x+=4) ctx.lineTo(x,ridge(x+shift,level));
    ctx.lineTo(width,height); ctx.closePath(); ctx.fill();
  }
  hillBand(12,"#b8c9c3","#dad4bd",285);
  hillBand(8,"#a5b8ad","#ced0b6",94);
  hillBand(4,"#a9b5a1","#c0c2a7",2740);

  function polygon(points,fill) {
    ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(...points[0]);
    for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);
    ctx.closePath();ctx.fill();
  }
  function tree(x, ground, h, willow) {
    const w=h*between(.26,.54);
    const lean=between(-.12,.12)*h;
    ctx.strokeStyle="#7c856c";
    ctx.lineWidth=Math.max(.9,h*.038); ctx.beginPath();
    ctx.moveTo(x,ground);ctx.quadraticCurveTo(x+lean*.72,ground-h*.48,x+lean,ground-h*.88);ctx.stroke();
    for(let j=0;j<12;j++){
      const t=j/11,branch=(j%2?-1:1)*w*(.25+.55*random())*(.55+.6*Math.sin(t*Math.PI));
      const top=ground-h*(.42+.5*t), end=x+lean+branch;
      ctx.strokeStyle="#899077";ctx.lineWidth=.85;
      ctx.beginPath();ctx.moveTo(x+lean*.65,top+h*.16);ctx.quadraticCurveTo(end,top+h*.05,end,top);ctx.stroke();
      ctx.fillStyle=["#829178","#8b987d","#97a28a","#879680","#9aa386"][j%5];
      ctx.beginPath();
      ctx.ellipse(end,top,w*between(.25,.49),h*between(.075,.14),between(-.5,.5),0,Math.PI*2);ctx.fill();
      if(willow){
        ctx.strokeStyle=j%2?"#899779":"#94a180";
        for(let d=0;d<4;d++){
          const off=between(-.4,.4)*w;
          ctx.lineWidth=between(.8,1.6);ctx.beginPath();ctx.moveTo(end+off,top);
          ctx.bezierCurveTo(end+off+2,top+h*.14,end+off+3,top+h*.24,end+off+.8,top+h*between(.24,.44));ctx.stroke();
        }
      }
    }
  }
  function roof(x, wallTop, w, h, fill) {
    const left=x-w/2, right=x+w/2, rise=Math.max(3,h*.32);
    ctx.fillStyle=fill;ctx.beginPath();
    ctx.moveTo(left-3,wallTop-rise*.62);
    ctx.quadraticCurveTo(x-w*.29,wallTop+.6,x-w*.16,wallTop-h);
    ctx.lineTo(x+w*.18,wallTop-h);
    ctx.quadraticCurveTo(x+w*.3,wallTop-.1,right+3,wallTop-rise*.82);
    ctx.quadraticCurveTo(right+1,wallTop+.9,right-1,wallTop+1.7);
    ctx.quadraticCurveTo(x,wallTop+3,left,wallTop+1.5);ctx.closePath();ctx.fill();
    ctx.strokeStyle="#a5ab92";ctx.lineWidth=.85;ctx.beginPath();
    ctx.moveTo(x-w*.17,wallTop-h-.5);ctx.lineTo(x+w*.18,wallTop-h-.5);ctx.stroke();
  }
  function house(x, base, w, h, style) {
    const top=base-h, offset=w*between(.10,.23);
    ctx.fillStyle=["#c6c0a2","#d1c8aa","#bdb7a0","#b6b79d"][style%4];
    ctx.fillRect(x-w/2+3,top,w-6,h);
    polygon([[x+w/2-offset,top],[x+w/2-2,top-1],[x+w/2-2,base],[x+w/2-offset,base]],"#a9aa93");
    const bright=style%6===1;
    const cols=Math.max(2,Math.floor(w/12));
    for(let i=0;i<cols;i++){
      const u=(i+.55)/cols, xx=x-w*.41+w*.82*u;
      ctx.fillStyle=bright&&i%3===0?"#d3b283":"#8b927f";
      ctx.fillRect(xx-1,top+h*.27,Math.max(1.7,w/cols*.4),h*.29);
      if(h>17){ctx.fillStyle="#a1987e";ctx.fillRect(xx-.8,top+1,1,h);}
    }
    if(style%5===0&&w>34){
      ctx.strokeStyle="#b4b298";ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(x-w*.44,top+h*.65);ctx.lineTo(x+w*.44,top+h*.65);ctx.stroke();
    }
    roof(x,top,w,Math.max(4,w*between(.13,.22)),["#7a8980","#829086","#818f81","#768680"][style%4]);
  }
  // Shallow, irregular clearings separate the river hamlets; tiers overlap
  // naturally and the single pavilion reads as a landmark through the haze.
  function wrapped(x, draw, params) {
    const before=seed;
    draw(x,...params);
    const after=seed;
    if(x<96){seed=before;draw(x+width,...params);}
    if(x>width-96){seed=before;draw(x-width,...params);}
    seed=after;
  }
  for(let i=0;i<305;i++){
    const x=between(0,width), y=shoreY-between(11,25);
    wrapped(x,tree,[y,between(10,28),i%5===0]);
  }
  for(let tier=0;tier<2;tier++){
    let x=between(0,20), i=0;
    while(x<width){
      const a=x/width*Math.PI*2;
      const inlet=Math.sin(a*5-.7)+.68*Math.cos(a*9+.7);
      if(inlet>-.90){
        const w=between(tier?20:14,tier?62:39), h=between(7,tier?20:15);
        wrapped(x,house,[shoreY-(tier?4:14)-between(0,6),w,h,i+3*tier]);
        x+=w*between(.63,1.15);
      }else x+=between(13,34);
      i++;
    }
  }
  function pavilion(x,ground,scale) {
    ctx.save();ctx.translate(x,ground);ctx.scale(scale,scale);
    polygon([[-15,0],[15,0],[13,-6],[-13,-6]],"#a6a994");
    for(const dx of [-10,-4,4,10]){
      ctx.fillStyle="#8a826c";ctx.fillRect(dx,-19,1.6,14);
    }
    roof(0,-18,35,8,"#718478");
    ctx.fillStyle="#b8af91";ctx.fillRect(-6.5,-34,13,10);
    roof(0,-33,25,10,"#73867b");
    ctx.strokeStyle="#859181";ctx.lineWidth=1.4;
    ctx.beginPath();ctx.moveTo(0,-42);ctx.lineTo(0,-47);ctx.stroke();ctx.restore();
  }
  pavilion(width*.515,shoreY-7,1.17);
  pavilion(width*.25,shoreY-8,.74);
  for(let i=0;i<101;i++){
    const x=between(0,width);
    wrapped(x,tree,[shoreY+between(-3,1),between(14,39),i%3===0]);
  }
  const bank=ctx.createLinearGradient(0,shoreY-2,0,shoreY+15);
  bank.addColorStop(0,"#a3ab94");bank.addColorStop(1,"#c0c2aa");
  ctx.fillStyle=bank;
  ctx.beginPath();ctx.moveTo(0,height);
  for(let x=0;x<=width;x+=12)ctx.lineTo(x,shoreY+1.4*Math.sin(x/width*Math.PI*20));
  ctx.lineTo(width,height);ctx.closePath();ctx.fill();
  const clouds=canvas(512,128), cloudCtx=clouds.getContext("2d");
  const noiseLayers=[[7,3],[15,6],[34,12],[81,21]].map(([nx,ny])=>({
    nx,ny,values:Float32Array.from({length:nx*(ny+1)},()=>random())
  }));
  function smooth(t){return t*t*(3-2*t);}
  function noise(l,u,v) {
    const x=u*l.nx, y=v*l.ny, ix=Math.floor(x), iy=Math.min(Math.floor(y),l.ny-1);
    const a=smooth(x-ix),b=smooth(y-iy),k=iy*l.nx;
    const left=(ix%l.nx+l.nx)%l.nx, right=(left+1)%l.nx;
    const lower=l.values[k+left]*(1-a)+l.values[k+right]*a;
    const upper=l.values[k+l.nx+left]*(1-a)+l.values[k+l.nx+right]*a;
    return lower*(1-b)+upper*b;
  }
  const cloudPixels=cloudCtx.createImageData(clouds.width,clouds.height);
  for(let y=0;y<clouds.height;y++)for(let x=0;x<clouds.width;x++){
    const u=x/clouds.width,v=y/(clouds.height-1);
    let n=0;
    for(let k=0;k<noiseLayers.length;k++){
      const layer=noiseLayers[k];
      n+=noise(layer,u+.032*Math.sin(v*11+k*.4),v)*[.51,.27,.15,.07][k];
    }
    const i=(y*clouds.width+x)*4, value=Math.round(n*255);
    cloudPixels.data[i]=value;cloudPixels.data[i+1]=value;
    cloudPixels.data[i+2]=value;cloudPixels.data[i+3]=255;
  }
  cloudCtx.putImageData(cloudPixels,0,0);
  const vapor=new SA(clouds);vapor.wrapS=1000;
  const shore=panorama(land);
  const uniforms={
    shore:{value:shore}, vapor:{value:vapor}, observer:{value:new P()},
    fogTone:{value:new _q(0xb8c2ad)},cloudiness:{value:0}, windClock:{value:0},
    fairZenith:{value:new _q(0x79aabe)},rainZenith:{value:new _q(0x899c9d)},
    fairRim:{value:new _q(0xc5dbde)},rainRim:{value:new _q(0xc1ccce)}
  };
  const material=new RA({uniforms,side:me,depthTest:true,depthWrite:false,
    vertexShader:`
      varying vec3 eyeRay;
      void main() {
        eyeRay=position;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }`,
    fragmentShader:`
      varying vec3 eyeRay;
      uniform sampler2D shore,vapor;
      uniform vec3 observer,fogTone,fairZenith,rainZenith,fairRim,rainRim;
      uniform float cloudiness,windClock;
      const float INV_TAU=0.1591549431;
      void main() {
        vec3 rd=normalize(eyeRay);
        float az=atan(rd.z,rd.x)*INV_TAU+.5;
        float alt=max(0.,rd.y);
        float weather=clamp(cloudiness,0.,1.);
        vec3 zen=mix(fairZenith,rainZenith,weather);
        vec3 rim=mix(fairRim,rainRim,weather);
        vec3 atm=mix(mix(rim,fogTone,.13+weather*.18),zen,smoothstep(0.,.58,pow(alt,.84)));
        float sunward=max(0.,dot(normalize(rd.xz+vec2(.0001)),normalize(vec2(-.48,.42))));
        atm+=vec3(.105,.054,.016)*pow(sunward,3.)*exp(-abs(rd.y-.05)*4.)*(1.-weather);
        float solar=clamp(dot(rd,normalize(vec3(-.48,.71,.42))),0.,1.);
        atm+=vec3(.11,.073,.036)*pow(solar,6.)*(1.-weather*.8);
        vec2 cloudUV=vec2(az+windClock*.00022,clamp(.97-alt*1.25,0.,1.));
        float mass=texture2D(vapor,cloudUV).r;
        float veil=smoothstep(.42,.70,mass)*smoothstep(.005,.11,alt);
        atm=mix(atm,mix(vec3(.90,.87,.74),vec3(.57,.62,.60),weather),veil*(.44+.12*weather));
        atm*=1.-weather*smoothstep(.57,.80,1.-mass)*.11;
        vec2 h=rd.xz;
        vec2 origin=vec2(13.*sin(observer.x*.016),observer.z*.35-5.);
        float aa=max(dot(h,h),.0001),bb=dot(origin,h);
        float distanceAlong=(-bb+sqrt(max(0.,bb*bb+aa*(84.*84.-dot(origin,origin)))))/aa;
        vec2 hit=origin+h*distanceAlong;
        float u=atan(hit.y,hit.x)*INV_TAU+.5;
        float pixels=403.-(observer.y+rd.y*distanceAlong)*8.35;
        vec4 landSample=texture2D(shore,vec2(u,1.-clamp(pixels/512.,0.,1.)));
        float visible=smoothstep(0.,3.,pixels)*landSample.a;
        vec3 town=landSample.rgb;
        float distanceHaze=clamp((distanceAlong-41.)/108.,0.,1.);
        town=mix(town,mix(rim,fogTone,.65),.15+.17*distanceHaze+.25*weather);
        town=mix(town,fogTone,smoothstep(410.,482.,pixels)*.80);
        gl_FragColor=vec4(mix(atm,town,visible),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const sky=new ie(new qA(1,20,14),material);
  sky.name="柳溪 · 远汀云树";sky.frustumCulled=false;
  sky.renderOrder=10000;
  sky.raycast=()=>{};
  scene.add(sky);
  return {update(weatherState,camera,time){
    if(camera) uniforms.observer.value.copy(camera.position);
    if(scene.fog) uniforms.fogTone.value.copy(scene.fog.color);
    uniforms.cloudiness.value=weatherState?.cloud??weatherState?.rain??0;
    uniforms.windClock.value=time||0;
  }};
}

/* Cut banks, a worn road and hand-drawn trees tying together the six regions. */
function scrollRoadZ(x){return 1.5+2.5*Math.sin(x*.041)+1.4*Math.sin(x*.103)}
function scrollRiverZ(x){return scrollRoadZ(x)+7.5+.025*Math.max(0,44-x)**2+.025*Math.max(0,x-132)**2}
function scrollGround(x,z){
  if(Math.abs(x-108)<=2.1){
    const u=(z-scrollRiverZ(108)+6.6)/13.2;
    if(u>=0&&u<=1)return .08+2.7*Math.sin(Math.PI*u)
  }
  return .08;
}
function installScrollTerrain(ctx){
  const pos=[],col=[],uvs=[],layers=new Map(),road=ctx.roadZ,river=ctx.riverZ;
  let seed=73291;
  const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  const rgb=c=>new _q(c);
  function makeSurface(points,colors,uv,mat){
    const g=new Ee();g.setAttribute('position',new te(points,3));g.setAttribute('color',new te(colors,3));
    if(uv?.length)g.setAttribute('uv',new te(uv,2));
    g.computeVertexNormals();const m=new ie(g,mat);m.receiveShadow=true;ctx.scene.add(m);return m;
  }
  function quad(a,b,c,d,tint,draw=pos,colors=col,uv=uvs){
    const ink=rgb(tint);
    for(const p of [a,d,b,d,c,b]){draw.push(...p);colors.push(ink.r,ink.g,ink.b);if(uv)uv.push(p[0]/7,p[2]/7)}
  }
  function texture(){
    const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
    // Periodic washes blend across tile seams. The grain remains fine at walking distance.
    const grids=[4,12,38].map(n=>({n,values:Float32Array.from({length:n*n},()=>rnd()-.5)}));
    function noise(grid,x,y){
      const xx=x*grid.n/512,yy=y*grid.n/512,ix=Math.floor(xx),iy=Math.floor(yy);
      const read=(a,b)=>grid.values[(a%grid.n)+(b%grid.n)*grid.n];
      const smooth=t=>t*t*(3-2*t),u=smooth(xx-ix),v=smooth(yy-iy);
      return (read(ix,iy)*(1-u)+read(ix+1,iy)*u)*(1-v)+(read(ix,iy+1)*(1-u)+read(ix+1,iy+1)*u)*v;
    }
    const img=g.createImageData(512,512);
    for(let y=0;y<512;y++)for(let x=0;x<512;x++){
      const k=(x+y*512)*4,n=noise(grids[0],x,y)*17+noise(grids[1],x,y)*13+noise(grids[2],x,y)*10+(rnd()-.5)*12;
      img.data[k]=234+n;img.data[k+1]=232+n;img.data[k+2]=219+n;img.data[k+3]=255
    }
    g.putImageData(img,0,0);
    for(let j=0;j<2100;j++){
      const x=rnd()*512,y=rnd()*512,len=.4+rnd()*2.8;
      g.fillStyle=j%4?'rgba(88,77,56,.2)':'rgba(255,253,230,.52)';g.fillRect(x,y,len,.5+rnd()*1.35)
    }
    const t=new SA(c);t.wrapS=t.wrapT=1000;t.colorSpace=We;t.anisotropy=4;return t;
  }
  const groundMat=new Le({map:texture(),vertexColors:true,side:me,roughness:1});
  for(let x=-80;x<320;x+=2){
    const a=river(x),b=river(x+2);
    for(const side of [-1,1]){
      const e=(u,v)=>[u,.025,v];
      const z=a+side*5.1,zz=b+side*5.1;
      quad([x,-.51,z-side*.22],e(x,z+.15*side),e(x+2,zz+.15*side),[x+2,-.51,zz-side*.22],0x8c7954);
      quad(e(x,z+.14*side),e(x,z+4*side),e(x+2,zz+4*side),e(x+2,zz+.14*side),0x9a9b78);
      quad(e(x,z+3.99*side),e(x,side>0?1600:-260),e(x+2,side>0?1600:-260),e(x+2,zz+3.99*side),0xb5af92);
    }
  }
  makeSurface(pos,col,uvs,groundMat);
  // The towpath has two wheel marks; the city roadway broadens into fine cobbled aprons.
  const p=[],c=[],uv=[];function width(x){return x<40?2.7+x*.013:x<128?3.35:x<158?3.8:4.25}
  for(let x=-9;x<241;x++){
    const a=road(x),b=road(x+1),w=width(x),ww=width(x+1);
    const edge=u=>.12*Math.sin(u*1.9)+.14*Math.sin(u*.69);
    const P0=(xx,z,y=.062)=>[xx,y,z];
    quad(P0(x,a-w+edge(x)),P0(x,a+w+edge(x+2)),P0(x+1,b+ww+edge(x+3)),P0(x+1,b-ww+edge(x+1)),x<155?0xbab098:0xb1a99c,p,c,uv);
    for(const n of [-1,1]){
      const a1=a+n*(.75+.16*Math.sin(x*.26)),b1=b+n*(.75+.16*Math.sin((x+1)*.26));
      quad(P0(x,a1,.069),P0(x,a1+.074,.069),P0(x+1,b1+.074,.069),P0(x+1,b1,.069),0xa0977e,p,c,uv)
    }
  }
  makeSurface(p,c,uv,groundMat);
  const details=[],hues=[];
  function tri(a,b,c,shade){const tint=rgb(shade);for(const p of[a,b,c]){details.push(...p);hues.push(tint.r,tint.g,tint.b)}}
  // Ploughed plots and sparse grasses of the opening, several hand-placed copses.
  const boundary=[];
  for(let i=0;i<38;i++){
    const x=-15+(i%10)*8.3+((i/10)|0)*.78,z=-10-((i/10)|0)*7.8;
    const w=5.7+rnd()*1.9,d=4.9+rnd()*1.5;
    const t=[0xa69d69,0xa8aa78,0xb8ae77,0xb3a16d,0xbdb289][i%5];
    quad([x,.043,z],[x,.043,z-d],[x+w,.043,z-d+.35],[x+w,.043,z+.35],t,details,hues,null);
    for(let k=1;k<8;k++){const u=w*k/9;const col=i%2?0x95885e:0x969464;quad([x+u,.049,z],[x+u,.049,z-d],[x+u+.045,.049,z-d],[x+u+.053,.049,z],col,details,hues,null);}
  }
  for(let i=0;i<6500;i++){
    const x=-14+rnd()*270,sgn=rnd()<.5?-1:1;
    const z=i%3===0?river(x)+sgn*(5.18+rnd()*.74):road(x)+sgn*(3.55+rnd()*(x<58?15:4));
    const y=.04,h=.05+rnd()*(i%3===0?.32:.13),w=h*.17;
    if(Math.abs(z-river(x))<5.13)continue;
    tri([x-w,y,z],[x+w,y,z],[x+.08,y+h,z+.04],i%3===0?0x797d51:0x92915e)
  }
  // Short eroded edges and scattered pebbles mark where feet, wheels and handcarts
  // have worn a passage. Near the city, paving is concentrated at shop thresholds.
  for(let i=0;i<1850;i++){
    const x=-7+rnd()*246,side=rnd()<.5?-1:1,w=width(x),z=road(x)+side*(w-.44+rnd()*.83);
    if(Math.abs(z-river(x))<5.17)continue;
    const a=.035+rnd()*.29,d=.018+rnd()*.07,height=.075;
    const shade=[0x99977d,0xa49e85,0xb5ab91,0xc7bea1,0xa5a283][i%5];
    quad([x,height,z],[x+.10*a,height,z+d],[x+a,height,z+d*.61],[x+a*.85,height,z-d*.31],shade,details,hues,null);
    if(i%5===0&&x<155){
      for(let k=0;k<4;k++){const u=x+rnd()*.14,v=z+rnd()*.10,h=.05+rnd()*.07;
        tri([u-.012,.07,v],[u+.014,.07,v+.01],[u+(rnd()-.5)*.075,.07+h,v+.024],0x868b68)}
    }
  }
  for(let x=157;x<236;x+=.47)for(const side of [-1,1]){
    for(let row=0;row<4;row++){
      const wear=Math.sin(x*.29+side)*.5+.5;
      if(rnd()<.23+wear*.21+row*.038)continue;
      const u=x+(row%2)*.22+(rnd()-.5)*.06,v=road(u)+side*(2.65+row*.29),w=.32+rnd()*.14,d=side*(.16+rnd()*.08);
      const t=[0xbab3a4,0xa9a598,0xb8ad98,0xb2b0a3,0xa4a394][Math.floor(rnd()*5)];
      quad([u,.074,v],[u-.02,.074,v+d],[u+w,.074,v+d*.92],[u+w+.02,.074,v+.018],t,details,hues,null);
    }
  }
  // Rows of leafy greens and new shoots form small kitchen gardens outside the village.
  // Leave gaps near the paths so the furrows keep their shape at street level.
  for(const [gx,gz,rows,count] of [[7,-11,8,14],[24,-13,6,17],[42,-11,6,15],[14,-20,9,12]]){
    for(let r=0;r<rows;r++)for(let j=0;j<count;j++){
      if(rnd()<.14)continue;
      const x=gx+r*.34+(rnd()-.5)*.11,z=gz-j*.29+(rnd()-.5)*.10;
      for(let l=0;l<5;l++){
        const a=l*1.32+rnd()*.61,d=.075+rnd()*.09,h=.07+rnd()*.11;
        const dx=Math.cos(a),dz=Math.sin(a),tint=[0x607e55,0x809950,0x859f68,0x92a664][(r+j+l)%4];
        tri([x,.057,z],[x+dx*d*.64-dz*.037,.063+h*.85,z+dz*d*.64+dx*.037],[x+dx*d,.061+h,z+dz*d],tint);
        tri([x,.057,z],[x+dx*d,.061+h,z+dz*d],[x+dx*d*.65+dz*.032,.058+h*.69,z+dz*d*.65-dx*.032],tint);
      }
    }
  }
  makeSurface(details,hues,null,new Le({vertexColors:true,roughness:1,side:me}));
  // Branches and leaves are merged once. The bare boughs near the scroll head
  // are deliberately visible against the sky; river willows carry hanging sprays.
  const bark=[],barkColor=[],leaves=[],leafColor=[];
  function limb(a,b,r1,r2,shade){
    const axis=new P(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),t=new P(0,0,1).cross(axis);
    if(t.lengthSq()<.001)t.set(1,0,0);t.normalize();const v=axis.clone().cross(t);const tint=rgb(shade);
    const ring=(a,r,k)=>[a[0]+r*(Math.cos(k)*t.x+Math.sin(k)*v.x),a[1]+r*(Math.cos(k)*t.y+Math.sin(k)*v.y),a[2]+r*(Math.cos(k)*t.z+Math.sin(k)*v.z)];
    for(let k=0;k<6;k++){const l=Math.PI*k/3,h=Math.PI*(k+1)/3;for(const pp of[ring(a,r1,l),ring(a,r1,h),ring(b,r2,h),ring(a,r1,l),ring(b,r2,h),ring(b,r2,l)]){bark.push(...pp);barkColor.push(tint.r,tint.g,tint.b)}}
  }
  function tree(x,z,size,willow){
    const bend=Math.sin(x*.92+z)*.33,base=[x,.05,z],waist=[x+bend*size,1.45*size,z+.07],node=[x+(bend+.23)*size,2.77*size,z+.32*size];
    limb(base,waist,.24*size,.18*size,0x625847);limb(waist,node,.18*size,.12*size,0x685b49);
    function leaf(x,y,z,len,angle){
      const t=rgb([0x80915e,0x8d9a64,0x71815b,0xa6a571][Math.floor(rnd()*4)]);
      const dx=Math.cos(angle)*len*.23,dz=Math.sin(angle)*len*.23;
      for(const a of[[x,y,z],[x+dx+.035,y-len*.53,z+dz],[x+dx*2,y-len,z+dz*2]]){leaves.push(...a);leafColor.push(t.r,t.g,t.b)}
    }
    if(willow){
      const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
      const vector=(a,ang,span,rise)=>[a[0]+Math.cos(ang)*span*size,a[1]+rise*size,a[2]+Math.sin(ang)*span*size];
      function spray(start,angle,length){
        const reach=.10+rnd()*.22;
        const knee=vector(start,angle,reach,-length*.35),end=vector(knee,angle,reach*.55,-length*.65);
        limb(start,knee,.012*size,.008*size,0x837e62);
        limb(knee,end,.008*size,.003*size,0x8b876a);
        for(let j=0;j<14;j++){
          const f=(j+rnd()*.7)/14,p=f<.35?lerp(start,knee,f/.35):lerp(knee,end,(f-.35)/.65);
          leaf(...p,(.14+rnd()*.18)*size,angle+(j%2?2:-2)+rnd()*.8)
        }
      }
      const offset=rnd()*6.28;
      for(let k=0;k<7;k++){
        const a=offset+k*2.4+rnd()*.65,h=.12+rnd()*.86,origin=lerp(waist,node,h);
        const spread=.88+rnd()*1.38;
        const elbow=vector(origin,a,spread*.47,.64+rnd()*.52);
        const crown=vector(elbow,a+.22,spread*.52,.35+rnd()*.49);
        limb(origin,elbow,(.12-.034*h)*size,.064*size,0x675d4a);
        limb(elbow,crown,.065*size,.032*size,0x716a52);
        for(let j=0;j<3;j++){
          const turn=a+(j-1)*(.43+rnd()*.23),out=.40+rnd()*.53;
          const fork=lerp(elbow,crown,.25+j*.26),tip=vector(fork,turn,out,-.09-rnd()*.21);
          limb(fork,tip,.028*size,.01*size,0x777356);
          for(let n=0;n<4;n++){
            const f=(n+.4+rnd()*.4)/4,at=lerp(fork,tip,f);
            spray(at,turn+(n%2?.4:-.4),.51+rnd()*.99+f*.26)
          }
        }
      }
      return;
    }
    for(let k=0;k<8;k++){
      const angle=(k+rnd()*.65)*.88,ds=(.97+rnd()*1.25)*size;
      const mid=[node[0]+Math.cos(angle)*ds*.68,node[1]+(.4+rnd()*.7)*size,node[2]+Math.sin(angle)*ds*.68];
      const tip=[node[0]+Math.cos(angle)*ds*1.5,node[1]+(.7+rnd()*1.15)*size,node[2]+Math.sin(angle)*ds*1.5];
      const takeoff=k%3?node:[(waist[0]+node[0])*.5,(waist[1]+node[1])*.5,(waist[2]+node[2])*.5];
      limb(takeoff,mid,.085*size,.053*size,0x645945);limb(mid,tip,.054*size,.019*size,0x6c614d);
      for(let j=0;j<8;j++){
        const u=.22+.77*j/8, a=[mid[0]+(tip[0]-mid[0])*u,mid[1]+(tip[1]-mid[1])*u,mid[2]+(tip[2]-mid[2])*u];
        const side=angle+(j%2===0?1:-1)*(.45+rnd());const spread=(.22+rnd()*.46)*size;
        const b=[a[0]+Math.cos(side)*spread,a[1]+(willow?.04:.28)*size,a[2]+Math.sin(side)*spread];
        limb(a,b,.018*size,.009*size,0x746b51);
        if(willow || rnd()>.74){
          const length=(willow?.65+rnd()*.9:.24+rnd()*.3)*size;
          const end=[b[0]+.12*size,b[1]-length,b[2]+.07*size];limb(b,end,.0085*size,.003,0x7f8059);
          for(let j=0;j<12;j++){const f=j/12;leaf(b[0]+(end[0]-b[0])*f,b[1]-length*f,b[2]+(end[2]-b[2])*f,(.18+rnd()*.2)*size,side+j*2)}
        }
      }
    }
  }
  for(const [x,side,d,scale,w] of [[-4,-1,6,1.05,0],[2,1,4.5,1.28,0],[6,-1,5.4,1.23,0],[12,1,5.2,.95,1],[20,1,6.2,1.2,1],[27,-1,9,1.05,0],[32,1,4.9,1.13,1],[42,-1,8,.95,0],[47,1,2.85,.8,1],[61,1,2.5,.82,1],[78,-1,8,1.05,0],[92,1,2.55,.82,1],[131,1,3.3,.78,1],[143,-1,8.5,1.08,0],[151,1,5.5,1.07,1],[177,-1,9.5,.98,1],[194,1,11,1.17,1],[221,-1,9,.95,0],[234,1,9,1.12,1]])tree(x,road(x)+side*d,scale,!!w);
  for(let i=0;i<26;i++){const x=-4+i*6.3;tree(x,river(x)+5.65+rnd()*5,.68+rnd()*.56,i%4!==0)}
  // Individual fruit trees punctuate the leaf-green river willows. Petals grow
  // around each branch tip rather than forming uniform spherical crowns.
  function floweringTree(x,z,size){
    const height=2.1*size,base=[x,.05,z],knee=[x-.2*size,.94*size,z+.17*size];
    limb(base,knee,.20*size,.13*size,0x665044);
    const tip=[x+.14*size,height,z+.08*size];
    limb(knee,tip,.132*size,.07*size,0x775b4b);
    const tones=[0xe5c8b3,0xf1ddd0,0xe7bdad,0xf0ddc4,0xcd9f91].map(rgb);
    function petal(cx,cy,cz,angle,rad,t){
      const ax=Math.cos(angle),az=Math.sin(angle),dx=ax*rad,dz=az*rad;
      for(const pt of [[cx,cy,cz],[cx+dx*.65-az*rad*.37,cy+rad*.65,cz+dz*.65+ax*rad*.37],
        [cx+dx,cy+rad*.78,cz+dz],[cx,cy,cz],[cx+dx,cy+rad*.78,cz+dz],
        [cx+dx*.67+az*rad*.38,cy+rad*.39,cz+dz*.67-ax*rad*.38]]){
        leaves.push(...pt);leafColor.push(t.r,t.g,t.b);
      }
    }
    for(let b=0;b<8;b++){
      const a=b*2.4+rnd()*.5,reach=(1+rnd()*.8)*size,ax=Math.cos(a),az=Math.sin(a);
      const start=b%3===1?knee:tip;
      const joint=[x+ax*reach*.65,height+(.12+rnd()*.42)*size,z+az*reach*.65];
      const top=[x+ax*reach,height+(.51+rnd()*.58)*size,z+az*reach];
      limb(start,joint,.09*size,.052*size,0x755b4c);limb(joint,top,.055*size,.021*size,0x816557);
      for(let j=0;j<8;j++){
        const u=(j+.3)/8,here=joint.map((v,k)=>v+(top[k]-v)*u),side=a+(j%2?1:-1)*(.65+rnd()*.5),d=(.23+rnd()*.40)*size;
        const twig=[here[0]+Math.cos(side)*d,here[1]+(.10+rnd()*.29)*size,here[2]+Math.sin(side)*d];
        limb(here,twig,.019*size,.006*size,0x89715d);
        for(let n=0;n<9;n++){
          const v=(n+rnd())/9,px=here[0]+(twig[0]-here[0])*v+(rnd()-.5)*.12*size,py=here[1]+(twig[1]-here[1])*v,pz=here[2]+(twig[2]-here[2])*v+(rnd()-.5)*.13*size;
          const r=(.047+rnd()*.042)*size;for(let k=0;k<5;k++)petal(px,py,pz,k*1.257+side,r,tones[(n+j+k)%5]);
        }
      }
    }
  }
  floweringTree(15,road(15)-5.1,1.24);floweringTree(34,road(34)+5.4,1.25);
  floweringTree(184,road(184)-11.7,1.35);floweringTree(217,road(217)+10.8,1.4);
  makeSurface(bark,barkColor,null,new Le({vertexColors:true,roughness:1,side:me})).castShadow=true;
  makeSurface(leaves,leafColor,null,new Le({vertexColors:true,roughness:1,side:me})).castShadow=true;
  const dry=new _q(0xffffff),wet=new _q(0xb9bfc1);
  return {wetness(amount){groundMat.color.copy(dry).lerp(wet,amount);groundMat.roughness=1-.25*amount}};
}

/* Rain collecting in the cart ruts and on worn paving near the eaves. */
function installScrollRainwater(ctx) {
  const positions=[], texcoords=[];
  let randomState=3703;
  const random=()=>((randomState=(Math.imul(randomState,1664525)+1013904223)>>>0)/4294967296);
  for(let x=1.5;x<231;x+=1.2+random()*1.65){
    const z=ctx.roadZ(x)+(random()<.50?-1:1)*(.68+random()*(x<56?1.05:2.85));
    if(Math.abs(ctx.riverZ(x)-z)<5.4||Math.abs(x-108)<2.5)continue;
    const length=.38+random()*1.05,width=.14+random()*.38;
    const bend=Math.atan((ctx.roadZ(x+.25)-ctx.roadZ(x-.25))/.5)+(random()-.5)*.46;
    const c=Math.cos(bend),s=Math.sin(bend);
    for(const [u,v] of [[-1,-1],[-1,1],[1,1],[-1,-1],[1,1],[1,-1]]){
      positions.push(x+u*length*c-v*width*s,.078,z+u*length*s+v*width*c);
      texcoords.push(u,v);
    }
  }
  const g=new Ee();g.setAttribute('position',new te(positions,3));g.setAttribute('uv',new te(texcoords,2));
  const uniforms={wet:{value:0},clock:{value:0}};
  const material=new RA({uniforms,side:me,transparent:true,depthWrite:false,
    vertexShader:`
      varying vec2 pool; varying vec3 place;
      void main(){pool=uv;place=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,
    fragmentShader:`
      varying vec2 pool; varying vec3 place;
      uniform float wet,clock;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      void main(){
        float outline=length(pool)+.072*sin(pool.x*11.+place.z*3.)+.041*sin(pool.y*17.+place.x);
        float water=1.-smoothstep(.63,1.,outline+(1.-wet)*.75);
        if(water<.015)discard;
        vec2 tile=place.xz*2.7;
        vec2 cell=floor(tile);
        vec2 center=vec2(hash(cell+.3),hash(cell+.8))*.46+.27;
        float cycle=fract(clock*.88+hash(cell));
        float d=length(fract(tile)-center);
        float ripple=(1.-smoothstep(.015,.055,abs(d-cycle*.48)))*(1.-cycle)*smoothstep(0.,.14,cycle);
        vec3 sight=normalize(cameraPosition-place);
        float sky=clamp(1.-sight.y,.0,1.);
        vec3 ink=mix(vec3(.18,.20,.17),vec3(.46,.52,.52),sky*sky);
        gl_FragColor=vec4(ink+vec3(.08,.105,.11)*ripple,water*wet*(.38+.33*sky));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});
  const mesh=new ie(g,material);mesh.name='Puddles in cart ruts and at the eaves';mesh.visible=false;mesh.renderOrder=1;
  ctx.scene.add(mesh);
  return (wet,t)=>{mesh.visible=wet>.11;uniforms.wet.value=wet;uniforms.clock.value=t};
}

function installScrollTown(ctx){
  const district=new xe(); district.name="郊野、汴河市肆、城门与酒楼街";ctx.scene.add(district);
  const colors={ink:0x4d4033,timber:0x78553e,bark:0x68533c,red:0x935542,ochre:0xc2935d,earth:0xc3a574,chalk:0xdccbab,white:0xe3d6b9,stone:0xa29a83,straw:0xb39d6b,slate:0x74776a,tile:0x69736a,reed:0x9f935e,indigo:0x697f80,paper:0xe0c894,olive:0x7d8868};
  let seed=0x74383565;
  function jitter(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  function texture(kind) {
    const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
    g.fillStyle='#e9e5d5';g.fillRect(0,0,256,256);
    if(kind==='roof'){
      for(let row=-1;row<8;row++)for(let col=-1;col<8;col++){
        const x=col*36.6+(row%2)*18.3,y=row*36.6,l=g.createLinearGradient(x,0,x+37,0);
        l.addColorStop(0,'#a3a799');l.addColorStop(.18,'#c4c6b6');l.addColorStop(.44,'#efe9d6');l.addColorStop(1,'#adb0a1');
        g.fillStyle=l;g.fillRect(x,y,37,37);g.strokeStyle='rgba(75,79,70,.38)';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y+34.7);g.quadraticCurveTo(x+18,y+38.9,x+36,y+33.6);g.stroke();
      }
    }else if(kind==='thatch'||kind==='wood'){
      for(let i=0;i<(kind==='wood'?330:1470);i++){const x=jitter()*271-7,y=jitter()*280-12,length=kind==='wood'?25+jitter()*127:10+jitter()*31;
        g.strokeStyle=i%3?'rgba(109,94,65,.23)':'rgba(255,242,197,.54)';g.lineWidth=.5+jitter()*1.5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+2,y+length*.5,x+(jitter()-.5)*5,y+length);g.stroke();}
    }else if(kind==='earth'||kind==='wall'){
      for(let i=0;i<110;i++){const x=jitter()*266-5,y=jitter()*266-5,r=4+jitter()*35,l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,i%3?'rgba(118,110,90,.17)':'rgba(255,249,225,.39)');l.addColorStop(1,'rgba(179,166,129,0)');g.fillStyle=l;g.fillRect(x-r,y-r,r*2,r*2);}
      if(kind==='earth')for(let i=0;i<12;i++){const y=i*21.35+1;g.strokeStyle='rgba(114,91,65,.29)';g.beginPath();g.moveTo(0,y);g.bezierCurveTo(60,y+2,190,y-2,257,y+.4);g.stroke();}
    }else if(kind==='paper'){
      g.fillStyle='#decbaa';g.fillRect(0,0,256,256);g.strokeStyle='#8b7658';g.lineWidth=2.8;
      for(let i=-1;i<7;i++)for(let j=-1;j<8;j++){const x=i*52,y=j*44;g.beginPath();g.moveTo(x,y-12);g.lineTo(x+15,y);g.lineTo(x,y+12);g.lineTo(x-15,y);g.closePath();g.moveTo(x+15,y);g.lineTo(x+37,y);g.moveTo(x,y+12);g.lineTo(x,y+32);g.stroke();}
    }
    for(let i=0;i<1900;i++){g.fillStyle=i%2?'rgba(87,71,46,.12)':'rgba(255,249,228,.23)';g.fillRect(jitter()*256,jitter()*256,.6+.8*jitter(),.6+.9*jitter());}
    const t=new SA(c);t.colorSpace=We;t.wrapS=t.wrapT=1000;t.anisotropy=4;return t;
  }
  const mats={};for(const kind of ['earth','wall','wood','roof','thatch','cloth','paper'])mats[kind]=new Le({map:texture(kind),color:0xffffff,side:me,roughness:kind==='roof'?.84:.98});
  mats.plain=new Le({color:0xffffff,side:me,roughness:.97});
  const shape={box:new pt(1,1,1),tube:new ye(1,1,1,8),cone:new ye(.08,1,1,10),round:new ii(1,1)};
  const parts=new Map(),faces=new Map(),transform=new pe(),colorCache=new Map();
  const C=(v)=>{if(!colorCache.has(v))colorCache.set(v,new _q(v));return colorCache.get(v)};
  function part(geo,kind,color,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,q=null) {
    const key=Math.floor(x/22)+'/'+geo+'/'+kind;let b=parts.get(key);
    if(!b){b={geo:shape[geo],mat:mats[kind],matrix:[],colors:[]};parts.set(key,b)}
    transform.position.set(x,y,z);transform.scale.set(sx,sy,sz);
    if(q)transform.quaternion.copy(q);else transform.rotation.set(rx,ry,rz);
    transform.updateMatrix();b.matrix.push(transform.matrix.clone());b.colors.push(C(color));
  }
  function poly(kind,color,pts,uv=null){const key=Math.floor(pts[0][0]/22)+'/'+kind;let b=faces.get(key);
    if(!b){b={kind,vertices:[],colors:[],uv:[]};faces.set(key,b)}const c=C(color),def=[[0,0],[1,0],[1,1],[0,1]];
    for(const i of pts.length===3?[0,1,2]:[0,1,2,0,2,3]){b.vertices.push(...pts[i]);b.colors.push(c.r,c.g,c.b);b.uv.push(...(uv||def)[i]);}
  }
  const up=new P(0,1,0),vA=new P(),vB=new P(),qA=new eA();
  function pole(a,b,r,color=colors.timber,round=true){vA.set(...a);vB.set(...b).sub(vA);const len=vB.length();if(len<.01)return;qA.setFromUnitVectors(up,vB.normalize());part(round?'tube':'box','wood',color,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,len,r,0,0,0,qA);}
  const ground=(x,z)=>Number(ctx.ground(x,z))||0;
  function site(x,z,angle=0){const co=Math.cos(angle),si=Math.sin(angle),base=ground(x,z),p=(a,y,b)=>[x+co*a+si*b,base+y,z-si*a+co*b];
    return {x,z,base,angle,p,box(mat,color,a,y,b,w,h,d,tilt=0){part('box',mat,color,...p(a,y,b),w,h,d,0,angle,tilt)},
      cylinder(color,a,y,b,r,h,kind='wood'){part('tube',kind,color,...p(a,y,b),r,h,r)},
      fruit(color,a,y,b,rx,ry,rz){part('round','plain',color,...p(a,y,b),rx,ry,rz)},
      rod(a,b,r,color,round=true){pole(p(...a),p(...b),r,color,round)},
      solid(w,d,a=0,b=0,h=4){const pt=p(a,0,b);ctx.registerSolid(pt[0],pt[2],Math.abs(w*co)+Math.abs(d*si),Math.abs(w*si)+Math.abs(d*co),h);}
    };
  }
  const road=ctx.roadZ,river=ctx.riverZ,roadside=(x,side,dist,a=0)=>site(x,road(x)+side*dist,(side>0?Math.PI:0)+a);
  function roof(s,w,d,h,rise,style='hip',shade=colors.slate){
    const kind=style==='thatch'?'thatch':'roof',hip=style==='hip'||style==='deep',hw=w/2,hd=d/2,ridge=hip?Math.max(.3,hw-hd*.58):hw;
    const wood=style==='thatch'?colors.earth:colors.ink;
    function at(face,u,v){const span=ridge+(hw-ridge)*v,lift=hip?Math.pow(Math.abs(u),3)*Math.pow(v,3)*Math.min(.28,d*.04):0,y=h+rise*Math.pow(1-v,style==='thatch'?1:1.39)+lift;return face<2?s.p(u*span,y,(face?1:-1)*hd*v):s.p((face===2?1:-1)*span,y,u*hd*v);}
    for(let f=0;f<(hip?4:2);f++)for(let i=0;i<8;i++)for(let j=0;j<4;j++){const u=i/4-1,U=(i+1)/4-1,v=j/4,V=(j+1)/4,uv=(a,b)=>[(a+1)*(f<2?ridge+(hw-ridge)*b:hd*b)*.95,b*(hd+.3*rise)*1.13];
      const points=[at(f,u,v),at(f,U,v),at(f,U,V),at(f,u,V)],coords=[uv(u,v),uv(U,v),uv(U,V),uv(u,V)];if(f===1||f===3){points.reverse();coords.reverse();}poly(kind,shade,points,coords);
      if(j===3){const a=at(f,u,1),b=at(f,U,1),drop=style==='thatch'?.18:.13;poly('wood',wood,[a,b,[b[0],b[1]-drop,b[2]],[a[0],a[1]-drop,a[2]]]);}}
    if(!hip)for(const k of [-1,1])poly('wall',style==='thatch'?colors.straw:colors.chalk,[s.p(k*(hw-.22),h,-hd+.18),s.p(k*(hw-.22),h+rise-.05,0),s.p(k*(hw-.22),h,hd-.18)]);
    s.rod([-ridge,h+rise+.02,0],[ridge,h+rise+.02,0],style==='thatch'?.14:.085,wood);
    if(hip)for(const sgn of [-1,1])for(const f of [-1,1]){
      const a=[sgn*ridge,h+rise+.05,0],b=[sgn*(ridge+(hw-ridge)*.5),h+rise*.39,f*hd*.5],c=[sgn*(hw-.02),h+Math.min(.28,d*.04),f*hd];s.rod(a,b,.058,wood);s.rod(b,c,.058,wood);}
  }

  const signNames=['茶','酒','脚店','食店','正店','孙羊正店','赵太丞家','刘家上色沉檀','饮子','车作','香药','药','解','肉','旅邸','茶汤','香','门','绢帛'];
  const atlas=document.createElement('canvas');atlas.width=1024;atlas.height=1024;const ac=atlas.getContext('2d'),signRects={};
  signNames.forEach((label,k)=>{for(const vert of [false,true]){const slot=k*2+(vert?1:0),x=slot%8*128,y=Math.floor(slot/8)*192,w=128,h=192,dark=label.length>3&&!vert,fg=dark?'#ead5ae':'#4b3d2b';
    ac.fillStyle=dark?'#584739':k%2?'#d6bd92':'#dfcca3';ac.fillRect(x,y,w,h);ac.fillStyle='rgba(248,236,214,.18)';for(let i=0;i<320;i++)ac.fillRect(x+jitter()*w,y+jitter()*h,1+jitter()*1.3,1);
    ac.strokeStyle=fg;ac.globalAlpha=.57;ac.strokeRect(x+5,y+7,w-10,h-14);ac.globalAlpha=1;ac.fillStyle=fg;ac.textAlign='center';ac.textBaseline='middle';
    if(vert){const chars=Array.from(label),step=Math.min(115,(h-22)/chars.length);ac.font='600 '+Math.min(81,step*.88)+'px "KaiTi","STKaiti","SimSun",serif';chars.forEach((c,i)=>ac.fillText(c,x+w/2,y+h/2+(i-(chars.length-1)/2)*step,w*.83));}
    else {ac.save();ac.translate(x+w*.5,y+h*.5);ac.scale(1,3.2);ac.font='600 '+Math.min(52,(w-16)/label.length)+'px "KaiTi","STKaiti","SimSun",serif';ac.fillText(label,0,2,w-14);ac.restore();}
    signRects[label+(vert?'v':'h')]=[(x+1)/1024,1-(y+h-1)/1024,(x+w-1)/1024,1-(y+1)/1024];
  }});
  const st=new SA(atlas);st.colorSpace=We;st.anisotropy=8;mats.sign=new Le({map:st,side:me,color:0xffffff,roughness:.98});
  function placard(s,name,x,y,z,w,h,vertical=false,edge=false){
    const r=signRects[name+(vertical?'v':'h')];if(!r)return;
    const p=(a,b)=>edge?s.p(x,y+b,z+a):s.p(x+a,y+b,z);
    poly('sign',0xffffff,[p(-w/2,-h/2),p(w/2,-h/2),p(w/2,h/2),p(-w/2,h/2)],[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]]);
    pole(p(-w*.54,h*.52),p(w*.54,h*.52),.028,colors.ink);
  }
  function table(s,x,z,w=1.4,d=.61,h=.75){s.box('wood',colors.timber,x,h,z,w,.09,d);for(const a of [-1,1])for(const b of [-1,1])s.box('wood',colors.ink,x+a*w*.41,h*.5,z+b*d*.35,.065,h,.06);}
  function barrel(s,x,z,r,h,color=colors.reed,y=.01){s.cylinder(color,x,y+h*.5,z,r,h);for(const f of [.12,.70,.91])s.cylinder(colors.ink,x,y+h*f,z,r*1.026,.034,'plain');}
  function cabinet(s,x,z,w){s.box('wood',colors.ink,x,.60,z,w,1.18,.48);for(let j=0;j<3;j++)for(let i=0;i<5;i++){
    const cx=x+(i-2)*w*.185,y=.22+j*.34;s.box('wood',j%2?0x966e48:0x846246,cx,y,z+.26,w*.175,.285,.045);s.box('plain',colors.paper,cx,y+.045,z+.285,.082,.043,.012);s.fruit(colors.ink,cx,y-.058,z+.295,.024,.024,.022);}}
  function pergola(s,x,z,w,d,h,color,posts=true,fringe=true){
    for(let i=0;i<12;i++)for(let j=0;j<3;j++){
      const u=i/12,U=(i+1)/12,v=j/3,V=(j+1)/3,p=(a,b)=>s.p(x+(a-.5)*w,h-b*.27-.082*Math.sin(a*Math.PI)*Math.sin(b*Math.PI)-.02*Math.cos(a*30),z+b*d);
      poly('cloth',color,[p(u,v),p(u,V),p(U,V),p(U,v)]);if(j===2&&fringe){const a=p(u,1),b=p(U,1);poly('cloth',color,[a,b,[b[0],b[1]-.14-(i%3)*.022,b[2]],[a[0],a[1]-.16,a[2]]]);}}
    if(posts)for(const k of [-1,1]){s.cylinder(colors.bark,x+k*(w/2-.05),(h-.27)/2,z+d,.045,h-.27);s.rod([x+k*(w/2-.05),h,z],[x+k*(w/2-.05),h-.27,z+d],.04,colors.timber);}
    s.box('wood',colors.timber,x,h-.27,z+d,w+.06,.055,.067);
  }
  function parasol(s,x,z,r,top,color){
    for(let i=0;i<12;i++){const a=i*Math.PI/6,b=(i+1)*Math.PI/6,p=s.p(x,top,z),at=(n,y,sc=1)=>s.p(x+Math.cos(n)*r*sc,y,z+Math.sin(n)*r*sc),q=at(a,top-.43),v=at(b,top-.43),m=at((a+b)/2,top-.48,1.01);poly('cloth',color,[p,q,m]);poly('cloth',color,[p,m,v]);pole(p,q,.014,colors.timber);}
    s.cylinder(colors.timber,x,top/2,z,.037,top);s.fruit(colors.ink,x,top+.035,z,.05,.065,.05);
  }
  function windowPane(s,x,y,z,w,h,type=0){s.box('wood',colors.ink,x,y,z,w+.1,h+.1,.09);s.box(type===2?'plain':'paper',type===2?0x4a4031:0xead1a4,x,y,z+.056,w,h,.045);
    const n=type===1?5:3;for(let k=0;k<n;k++)s.box('wood',colors.timber,x+((k+.5)/n-.5)*w,y,z+.087,.033,h,.043);s.box('wood',colors.ink,x,y-.21*h,z+.095,w,.041,.046);s.box('wood',colors.timber,x,y-.54*h,z+.08,w+.18,.071,.14);}
  function within(s,x,z,turn=0){
    const at=s.p(x,0,z);
    return site(at[0],at[2],s.angle+turn);
  }
  function timberBay(s,x,height,z,shade=colors.timber,r=.09){
    s.cylinder(0x998974,x,.14,z,r*1.72,.28,'earth');
    s.cylinder(shade,x,(height+.22)*.5,z,r,height-.22);
    s.box('wood',colors.ink,x,height-.20,z,r*3.5,.12,r*2.65);
    s.box('wood',shade,x,height-.085,z,r*5,.13,r*3.6);
  }
  function openFloor(s,w,d,h,front,shade=0x71543f){
    const back=front-d;
    s.box('earth',0xb59873,0,.13,(back+front)*.5,w,.26,d);
    s.box('wall',0xb59c76,0,h*.5,back,w,h,.2);
    s.solid(w,.22,0,back,h);
    for(const end of [-1,1]){
      const x=end*(w/2-.09);
      s.box('wall',0xc4b18e,x,h*.50,back+d*.24,.18,h,d*.46);
      s.solid(.20,d*.46,x,back+d*.24,h);
      for(const z of [back+.09,front-.10]){
        timberBay(s,x,h,z,shade,.097);
        s.rod([x,h-.10,z],[x-end*.47,h-.50,z],.103,shade,false);
      }
      s.box('wood',shade,x,h-.06,front-d*.50,.16,.20,d+.13);
      s.solid(.25,.25,x,front-.10,h);
    }
    s.box('wood',shade,0,h,front,w+.32,.24,.23);
    s.box('wood',colors.ink,0,h-.16,back,w-.12,.13,.16);
  }
  function shutter(s,x,y,z,w,h,opening){
    const dx=Math.cos(opening)*w,dz=Math.sin(opening)*w;
    const p=(u,v)=>s.p(x+u*dx,y+v*h,z+u*dz);
    poly('wood',0x9f7d51,[p(0,0),p(1,0),p(1,1),p(0,1)]);
    for(let i=0;i<=5;i++)pole(p(i/5,.018),p(i/5,.984),.018,0x796045,false);
    for(const v of [.11,.84])pole(p(0,v),p(1,v),.055,colors.timber,false);
  }
  function rail(s,x,y,z,w){
    s.box('wood',0x795840,x,y+.60,z,w+.04,.09,.10);
    s.box('wood',colors.timber,x,y+.14,z,w,.091,.073);
    const n=Math.ceil(w/.58);
    for(let i=0;i<=n;i++)s.box('wood',0x8e684b,x-w*.5+w*i/n,y+.34,z,.062,.56,.066);
    for(let i=0;i<n;i++){
      const a=x-w*.5+w*i/n,b=a+w/n;
      s.rod([a+.05,y+.18,z],[(a+b)/2,y+.48,z],.04,colors.timber,false);
      s.rod([(a+b)/2,y+.48,z],[b-.05,y+.18,z],.04,colors.timber,false);
    }
  }
  function bambooBlind(s,x,top,z,w,len,roll=false){
    s.rod([x-w/2-.05,top,z],[x+w/2+.05,top,z],.047,colors.bark);
    const p=(u,v)=>s.p(x+(u-.5)*w,top-len*v,z+.045*Math.sin(v*Math.PI));
    poly('thatch',0xc2a676,[p(0,0),p(1,0),p(1,1),p(0,1)],[[0,0],[w,0],[w,len],[0,len]]);
    for(let j=1;j<=Math.floor(len/.069);j++)pole(p(0,j*.069/len),p(1,j*.069/len),.011,0x987648);
    for(const u of [.13,.87])pole(p(u,0),p(u,1),.012,colors.ink);
    if(roll)s.rod([x-w*.5,top-len,z+.012],[x+w*.5,top-len,z+.012],.063,colors.reed);
  }
  function lamp(s,x,top,z,r=.21){
    s.rod([x,top,z],[x,top-.16,z],.015,colors.ink);
    const mid=top-.16-r*1.15;
    for(const [span,hw,y] of [[.62,.85,-.73],[.91,.91,-.46],[1,1,.01],[.91,.91,.47],[.62,.85,.74]]){
      s.cylinder(0xd4b77e,x,mid+y*r,z,r*span,r*hw*.63,'cloth');
    }
    for(const y of [-.94,.92])s.cylinder(0x6e503d,x,mid+y*r,z,r*.57,.046,'wood');
    for(let i=0;i<8;i++){const a=i*Math.PI/4,dx=Math.cos(a),dz=Math.sin(a);
      for(const side of [-1,1])s.rod([x+dx*r*.97,mid,z+dz*r*.97],[x+dx*r*.58,mid+side*r*.91,z+dz*r*.58],.011,0xac8757);
    }
    s.rod([x,mid-r,z],[x-.018,mid-r-.15,z],.014,0x996b42);
  }
  function eaveEnds(s,w,z,h,depth=.66){
    const n=Math.ceil(w/.28);
    for(let i=0;i<n;i++){
      const x=(i/(n-1)-.5)*w;
      s.rod([x,h-.05,z-depth],[x,h-.13,z],.039,0x877452);
      s.fruit(0x697164,x,h+.004,z+.018,.045,.045,.053);
    }
  }
  function shedRoof(s,x,z,w,d,high,low,kind,tone){
    const near=z+d/2,far=z-d/2;
    poly(kind,tone,[s.p(x-w/2,high,far),s.p(x-w/2,low,near),s.p(x+w/2,low,near),s.p(x+w/2,high,far)],[[0,0],[0,d],[w,d],[w,0]]);
    s.box('wood',colors.ink,x,low-.057,near,w+.06,.12,.14);
    for(const end of [-1,1])s.rod([x+end*w/2,high-.03,far],[x+end*w/2,low-.03,near],.096,colors.timber,false);
    const n=Math.ceil(w/.31);
    for(let i=0;i<n;i++){const a=x+(i/(n-1)-.5)*w;
      s.rod([a,high-.10,far],[a,low-.10,near+.055],.043,0x836645);}
  }
  function gableLattice(s,w,d,h,rise,shade){
    for(const side of [-1,1]){
      const x=side*(w/2-.19);
      s.rod([x,h,-d/2+.18],[x,h+rise,0],.082,shade,false);
      s.rod([x,h+rise,0],[x,h,d/2-.18],.082,shade,false);
      s.box('wood',shade,x,h+.045,0,.13,.14,d-.31);
      for(let j=-3;j<=3;j++){const z=j*d*.10,hi=rise*(1-Math.abs(z)/(d*.5))-.12;
        if(hi>.1)s.box('wood',shade,x,h+.10+hi*.50,z,.13,hi,.055);}
    }
  }
  function yardGallery(s,w=6,d=4,label='脚店',paint=0x795440){
    const f=d*.5,deck=2.35,top=4.46,rear=within(s,-.3,-d*.29);
    openFloor(s,w,d,deck,f,paint);
    s.box('wood',colors.timber,0,deck+.045,f-.43,w+.48,.22,2.12);
    s.box('wall',0xc7b38b,-.30,(deck+top)*.5,-d*.29,w-.71,top-deck,d*.63);
    for(let j=0;j<4;j++)windowPane(s,-.30+(j-1.5)*(w-.9)/4,3.50,.06,(w-.9)*.18,1.18,j===0?2:1);
    for(let j=0;j<4;j++){
      const x=(j/3-.5)*(w-.12);timberBay(s,x,deck-.10,f+.36,paint,.105);
      s.box('wood',paint,x,(deck+top)*.5,f+.36,.12,top-deck,.12);
      s.rod([x-.31,top-.31,f+.36],[x,top-.06,f+.36],.067,paint,false);
      s.rod([x,top-.06,f+.36],[x+.31,top-.31,f+.36],.067,paint,false);
      if(j<3)rail(s,x+(w-.12)/6,deck+.16,f+.46,(w-.12)/3-.08);
    }
    roof(rear,w+.53,d*.92,top+.05,1.12,'hip',0x5b695d);
    shedRoof(s,0,f-.22,w+.70,2.29,top+.02,top-.22,'roof',0x727567);
    bambooBlind(s,-w*.27,top-.28,f+.84,w*.28,.52,true);
    const signZ=f+.48;
    s.box('wood',paint,w*.23,deck-.12,signZ+.35,.09,.12,.83);
    placard(s,label,w*.23,deck-.65,signZ+.64,.46,.97,true,true);
    lamp(s,-w*.48,deck-.24,signZ,.21);
    table(s,-w*.20,.14,1.46,.74,.77);table(s,w*.23,-.06,1.02,.68,.71);
    for(const x of [-w*.29,-w*.12,w*.23])s.cylinder(0xb9b99c,x,.88,.12,.106,.095,'plain');
    for(const e of [-1,1]){s.box('wood',colors.timber,-w*.2,.45,.14+e*.56,1.50,.095,.20);s.box('earth',0x988365,-w*.2,.23,.14+e*.56,.58,.42,.16);}
    s.solid(1.63,1.77,-w*.2,.14,.92);
  }
  const shopPennants=[];
  function shopFlag(s,label,x,z,height,reach,scheme){
    const top=height,tip=z+reach;
    timberBay(s,x,height-.10,z,colors.bark,.077);
    s.rod([x,top-.04,z-.22],[x,top+.29,tip+.15],.052,colors.bark);
    s.rod([x,top-.83,z],[x,top+.11,z+reach*.66],.054,colors.bark);
    const c=document.createElement('canvas');c.width=192;c.height=384;const paint=c.getContext('2d');
    paint.fillStyle=scheme[0];paint.fillRect(0,0,192,384);
    for(let j=0;j<300;j++){
      paint.fillStyle=j%2?'rgba(67,52,35,.08)':'rgba(247,230,187,.09)';
      paint.fillRect(jitter()*192,jitter()*384,1.2,jitter()*28);
    }
    paint.strokeStyle=scheme[1];paint.lineWidth=4;paint.strokeRect(8,6,176,370);paint.lineWidth=1.4;paint.strokeRect(15,13,162,356);
    paint.fillStyle=scheme[1];paint.textAlign='center';paint.textBaseline='middle';
    const chars=Array.from(label);paint.font='700 '+(chars.length===1?131:94)+'px KaiTi, STKaiti, SimSun, serif';
    chars.forEach((ch,j)=>paint.fillText(ch,96,192+(j-(chars.length-1)/2)*102,143));
    const tex=new SA(c);tex.colorSpace=We;tex.anisotropy=4;
    const mat=new Le({map:tex,color:0xffffff,side:me,roughness:.98}),geo=new Ee(),NX=6,NY=9;
    const pos=new Float32Array((NX+1)*(NY+1)*3),uv=[],idx=[],rest=[];
    for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){
      const u=i/NX,v=j/NY,y=top+.18+u*.11-v*(1.49+(i===0||i===NX?.14:0));
      const p=s.p(x,y,tip-.91+.91*u);rest.push(...p);uv.push(u,1-v);
      if(i<NX&&j<NY){const a=j*(NX+1)+i;idx.push(a,a+1,a+NX+2,a,a+NX+2,a+NX+1);}
    }
    pos.set(rest);const attribute=new _e(pos,3);geo.setAttribute('position',attribute);geo.setAttribute('uv',new te(uv,2));geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere();
    const mesh=new ie(geo,mat);mesh.castShadow=true;mesh.receiveShadow=true;district.add(mesh);
    shopPennants.push({attribute,pos,rest,NX,NY,x:s.x,nx:Math.cos(s.angle),nz:-Math.sin(s.angle),seed:jitter()*6});
    s.solid(.19,.19,x,z,height);
  }
  let lift=null;
  function grainLoft(s,w,d,hoist=false){
    const f=d*.5,base=2.04,top=3.92,side=-.58,ww=w*.67,depth=d+1.08;
    openFloor(s,w,d,base,f);
    s.box('wood',0x85643f,side,base+.05,.0,ww+.18,.22,depth-.35);
    s.box('wood',0x9e7e4e,side,(base+top)*.5,0,ww,top-base,d+.18);
    const end=f+.115,entry=side+.32;
    for(let j=0;j<=15;j++){
      const x=side+(j/15-.5)*ww;
      if(Math.abs(x-entry)>.57)s.box('wood',j%3?0xac8959:0x896944,x,(base+top)*.5,end,.10,top-base-.12,.08);
    }
    s.box('plain',0x463d30,entry,base+.84,end+.05,1.02,1.52,.065);
    shutter(s,entry-.48,base+.13,end+.095,.48,1.38,2.44);
    shutter(s,entry+.48,base+.13,end+.095,.48,1.38,.76);
    for(const z of [-d*.47,d*.47])for(const e of [-1,1]){
      const x=side+e*ww*.47;s.box('wood',colors.ink,x,(top+base)*.5,z,.13,top-base,.13);
    }
    const high=within(s,side,0,Math.PI/2);
    roof(high,depth,ww+.68,top,.98,'gable',0x717463);gableLattice(high,depth,ww+.68,top,.98,0x71533d);
    shedRoof(s,w*.37,.10,w*.34+.42,d+.75,base+.84,base+.26,'thatch',0xb19c69);
    for(let i=0;i<4;i++){
      const x=side+(i-1.5)*.42;
      s.fruit(0xb4a075,x,.48,-.38,.35,.32,.29);
      if(i%3===0)s.fruit(0xc3ae81,x+.09,.94,-.36,.31,.21,.26);
    }
    rail(s,side-.52,base+.11,f+.43,1.18);
    if(!hoist)return;
    const y=4.06,z=f+1.26,ax=entry+.43;
    s.box('wood',0x6c5138,ax,y-.035,f+.29,.125,.16,2.24);
    s.rod([ax,y-.86,f-.14],[ax,y-.08,z-.20],.10,0x795d3e,false);
    s.box('wood',0x75543c,ax,y-.16,z,.15,.22,.19);
    s.fruit(0x544a3b,ax,y-.25,z,.08,.12,.12);
    s.rod([ax,y-.25,z-.08],[ax,1.13,f-.15],.018,0x907857);
    const pos=s.p(ax,0,z),pivot=new xe();pivot.position.set(...pos);district.add(pivot);
    const sack=new xe();pivot.add(sack);
    const bagMat=new Le({color:0xab9167,roughness:1});
    const bag=new ie(shape.round,bagMat);bag.scale.set(.27,.34,.225);bag.position.y=-.35;sack.add(bag);
    const collar=new ie(shape.tube,new Le({color:0x746044,roughness:1}));collar.scale.set(.087,.07,.087);collar.position.y=-.09;sack.add(collar);
    for(const e of [-1,1]){
      const sling=new ie(shape.tube,new Le({color:0x876f4c,roughness:1}));sling.scale.set(.013,.41,.013);sling.rotation.z=e*.59;sling.position.set(e*.117,-.21,0);sack.add(sling);
    }
    const rope=new ie(shape.tube,new Le({color:0x7a694c,roughness:1}));rope.scale.set(.017,1,.017);pivot.add(rope);
    lift={sack,rope,top:y-.26,x:pos[0],z:pos[2],time:0};
  }
  function spiceHouse(s,w,d,label){
    const f=d*.5,top=3.24,upper=within(s,w*.21,-d*.20,.0);
    openFloor(s,w,d,top,f,0x76503a);
    const xx=-w*.28,zz=f-.74;
    s.box('wood',0x6d4b35,xx,1.04,zz,w*.35,1.97,.40);
    for(let k=0;k<4;k++){
      s.box('wood',0xad885b,xx,.37+k*.43,zz+.22,w*.36,.073,.42);
      for(let j=0;j<4;j++)pot(s,xx+(j-1.5)*w*.080,.414+k*.43,zz+.24,.115+(j%2)*.018,.19+(j%2)*.05,j%2?0x909e84:0xab956d,j%2?1:0);
    }
    roof(s,w+.73,d+.75,top+.08,1.17,'hip',0x657169);
    s.box('wall',0xc5ad85,w*.21,3.86,-d*.20,w*.43,1.71,d*.66);
    s.box('wood',0x6c503d,w*.21,4.31,-d*.20+d*.34,w*.43,.61,.055);
    for(let j=0;j<9;j++)s.box('wood',0x997955,w*.21+(j-4)*w*.043,4.32,-d*.20+d*.35,.052,.59,.07);
    roof(upper,w*.43+.58,d*.66+.69,4.68,.87,'gable',0x5c655e);
    gableLattice(upper,w*.43+.58,d*.66+.69,4.68,.87,0x79573e);
    const canopyW=w*.61;
    pergola(s,-w*.13,f+.09,canopyW,1.29,2.68,0xab755b,true,false);
    const strip=(i,y)=>{const x=-w*.13+(i/12-.5)*canopyW; return s.p(x,y,f+1.39);};
    for(let j=0;j<12;j++)poly('cloth',j%2?0xa96c52:0xb78664,[strip(j,2.39),strip(j+1,2.39),strip(j+1,2.18),strip(j+.54,2.08)]);
    eaveEnds(s,w*.78,f+.375,top+.05,.45);
    placard(s,label,.06,top-.34,f+.13,w*.61,.52);
    lamp(s,w*.42,top-.12,f+.28,.27);
    for(let j=0;j<7;j++){
      const x=w*.16+(j%4)*.21,z=.40+Math.floor(j/4)*.26;
      s.rod([x-.11,.47,z],[x+.15,.49,z+.31],.056,j%2?0x7a563b:0x8b6946);
    }
    table(s,w*.24,.5,1.88,.79,.39);s.solid(1.9,.79,w*.24,.5,.68);
  }
  function medicineHall(s,w,d,label){
    const f=d*.5,top=3.52;
    openFloor(s,w,d,top,f,0x694b36);
    const drawers=within(s,-.64,-.32);
    for(const [x,y] of [[-.83,0],[.84,0],[-.83,1.10],[.84,1.10]]){
      drawers.box('wood',colors.ink,x,y+.54,0,1.66,1.08,.41);
      for(let j=0;j<3;j++)for(let i=0;i<5;i++){const a=x+(i-2)*.32,b=y+.19+j*.32;
        drawers.box('wood',(j+i)%3?0x99724e:0x876449,a,b,.221,.293,.293,.054);
        drawers.box('paper',0xd4c79b,a,b+.046,.253,.112,.065,.014);
        drawers.fruit(0x554739,a,b-.063,.27,.027,.028,.016);}
    }
    const z=f-.54;
    for(const e of [-1,1]){shutter(s,e*(w*.48),.42,z,.81,2.02,e<0?.91:2.29);s.box('wood',colors.ink,e*w*.48,2.69,z,.16,.17,.27);}
    roof(within(s,-w*.105,-.42),w*.83,d+.64,top+.02,1.05,'hip',0x616f67);
    const cross=within(s,w*.335,.12,Math.PI/2);
    roof(cross,d+1.18,w*.38+.88,top+.44,.96,'gable',0x6b7267);gableLattice(cross,d+1.18,w*.38+.88,top+.44,.96,colors.timber);
    s.box('wall',0xcdb993,w*.335,top+.12,.12,w*.38,.54,d+.08);
    s.box('wood',0x896a48,-w*.13,2.83,f-.12,w*.53,.75,.14);
    placard(s,label,-w*.13,2.82,f-.035,w*.50,.62);
    bambooBlind(s,-w*.34,2.39,f+.10,w*.19,.59,true);
    lamp(s,w*.30,2.77,f+.32,.22);
    table(s,.17,.79,1.66,.56,.78);s.solid(1.72,.59,.17,.79,.97);
    for(let j=0;j<3;j++)pot(s,-.34+j*.51,.84,.81,.12,.18,j%2?0xa4ab8d:0x8e9b88,2);
  }
  let citySteam=null;
  function cookHouse(s,w,d,label){
    const f=d*.5;
    openFloor(s,w,d,2.80,f,0x785b42);
    const back=within(s,-.72,-.44);
    roof(back,w*.81+.62,d+.58,2.90,1.25,'gable',0x707464);
    gableLattice(back,w*.81+.62,d+.58,2.90,1.25,colors.timber);
    shedRoof(s,w*.33,.20,w*.42+.73,d+1.01,3.07,2.66,'roof',0x626e62);
    const sx=w*.26,sz=.40;
    s.box('earth',0xaa8763,sx,.50,sz,1.69,.99,1.32);
    s.box('plain',0x514736,sx,.47,sz+.68,.76,.48,.047);
    s.box('earth',0xb49469,sx,.75,sz+.69,.84,.10,.12);
    for(const e of [-1,1]){
      s.box('earth',0xb18c63,sx+e*.46,.48,sz+.69,.13,.53,.10);
      s.rod([sx+e*.23,.25,sz+.88],[sx+e*.03,.36,sz+.50],.049,colors.bark);
    }
    vessel(s,sx,.97,sz,[[0,.32],[.07,.46],[.18,.52],[.22,.52]],0x575c50,0x767966);
    s.cylinder(0xb09b6c,sx,1.15,sz,.438,.029,'earth');
    for(let j=0;j<5;j++)s.fruit(0xab815b,sx+Math.sin(j*2)*.26,1.181,sz+Math.cos(j*2)*.24,.069,.026,.094);
    s.rod([sx-.13,1.21,sz-.14],[sx+.46,1.55,sz-.26],.032,colors.bark);
    citySteam=s.p(sx,1.22,sz);
    s.solid(1.71,1.39,sx,sz,1.20);
    const chimney=within(s,sx+.21,-1.08);
    chimney.box('earth',0xa48c6c,0,2.13,0,.66,4.13,.63);
    chimney.box('earth',0x85775e,0,4.19,0,.70,.17,.68);
    for(const y of [3.59,3.80,4.01])chimney.box('earth',0x8d7a60,0,y,0,.68,.039,.65);
    chimney.box('plain',0x514b3c,0,4.29,0,.46,.02,.39);
    const screen=-w*.31;
    for(let j=0;j<3;j++)bambooBlind(s,screen+j*.48,2.70,f+.15,.44,.66+(j%2)*.22,true);
    pergola(s,.05,f+.02,w*.77,.98,2.52,0xaf845c,true,false);
    placard(s,label,.71,2.16,f+.18,1.20,.42);
    for(let j=0;j<4;j++)pot(s,-.66+(j%2)*.42,.27,-.16+Math.floor(j/2)*.42,.19,.29,j%2?0x9ca68c:0x976f50,1);
    s.box('wood',colors.timber,-.48,.21,.05,1.12,.14,.98);
    lamp(s,-w*.46,2.68,f+.13,.19);
  }
  function store(s,opt={}){
    const {w=4.7,d=3.4,h=3,label='',style='gable',color=colors.white,roofTone=colors.slate,open=false,upper=false,kind='',awning=0,edge=false,plain=false}=opt;
    const f=d/2,low=upper?Math.max(2,h*.53):h*.76,trim=kind==='inn'?0x795741:colors.ink;
    s.box('earth',colors.stone,0,.16,0,w+.17,.32,d+.16);
    if(open){s.box('wall',color,0,h*.52,-.43,w,h-.14,d-.96);s.box('wall',0x756345,0,low*.52,f-.90,w-.18,low-.08,.12);
      for(const k of [-1,1])s.box('wall',color,k*(w/2-.10),h*.51,-.074,.2,h-.16,d-.14);
      if(upper)s.box('wall',color,0,(low+h)/2,.01,w,h-low,d);s.box('wood',colors.timber,0,.31,f-.38,w-.12,.19,.77);
    }else s.box('wall',color,0,h*.51,0,w,h-.17,d);
    const n=Math.max(2,Math.floor(w/1.43));
    for(let i=0;i<=n;i++){const a=(i/n-.5)*w;s.box('wood',trim,a,h*.5,f+.06,.13,h,.15);if(i===n)break;const cx=a+w/n*.5;
      if(upper)windowPane(s,cx,(low+h)*.5,f+.08,w/n*.7,(h-low)*.60,i%3);else if(!open&&!plain)windowPane(s,cx,h*.60,f+.08,w/n*.61,h*.34,i%3);}
    s.box('wood',trim,0,h-.1,f+.073,w+.2,.16,.19);s.box('wood',colors.timber,0,upper?low+.01:.57,f+.06,w+.11,.11,.14);
    for(const k of [-1,1]){const end=k*(w/2+.04);s.box('wood',trim,end,h*.5,-f+.13,.13,h,.14);s.box('wood',colors.timber,end,h-.14,0,.12,.15,d+.10);
      if(!plain){s.box('wood',trim,end,h*.5,-.27,.11,h*.81,.12);s.box('wood',trim,end,h*.55,d*.19,.12,h*.31,.74);s.box('paper',0xd2b58e,end+k*.07,h*.55,d*.19,.035,h*.28,.64);}}
    if(upper&&open){s.box('wood',colors.timber,0,low-.09,f+.39,w+.34,.16,.88);for(let i=0;i<n*3;i++)s.box('wood',trim,(i/(n*3-1)-.5)*w,low+.14,f+.77,.044,.44,.052);s.box('wood',trim,0,low+.38,f+.77,w+.04,.056,.066);}
    roof(s,w+.85,d+.86,h+.03,style==='thatch'?.81:style==='deep'?1.49:1.04,style,roofTone);
    if(label){const y=upper?low-.30:h-.36;if(edge){s.box('wood',trim,-w*.36,y+.21,f+.46,.08,.08,.93);placard(s,label,-w*.36,y-.32,f+.76,.40,1.02,true,true);}else placard(s,label,0,y,f+.17,Math.min(2.38,w*.56),.43);}
    if(awning)pergola(s,0,f+.1,w*.86,1.20,Math.min(2.64,low+.44),awning);
    if(kind==='pharmacy')cabinet(s,.42,f-.16,2.05);
    if(kind==='inn'){table(s,-w*.24,f+.40,1.35,.66,.72);for(const k of [-1,1]){s.box('wood',colors.ink,-w*.24+k*.57,.33,f+.88,.58,.08,.24);s.cylinder(0xb5b599,-w*.24+k*.32,.84,f+.40,.103,.11,'plain');}}
    s.solid(w,d,0,0,h);if(awning)for(const k of [-1,1])s.solid(.16,.2,k*w*.43,f+1.3,2.5);
  }
  function rural(s,{w=4,d=3.1,h=2.01,lean=false,white=false}={}){
    const front=d/2;
    s.box('earth',0xa38d66,0,.13,0,w+.14,.26,d+.17);
    s.box('wall',white?0xd4c4a2:0xb6a177,0,h*.50,0,w,h-.05,d);
    for(const x of [-w/2+.08,-w*.12,w/2-.08])s.box('wood',colors.bark,x,h*.5,front+.045,.095,h,.115);
    s.box('wood',colors.ink,-w*.16,.84,front+.065,.72,1.69,.13);
    s.box('plain',0x413c2b,-w*.16,.79,front+.14,.57,1.52,.015);
    windowPane(s,w*.26,h*.60,front+.05,.65,.54,2);
    roof(s,w+.75,d+.78,h+.01,.85,'thatch',white?0xb9ac7a:0xb9a473);
    if(lean)pergola(s,-w*.27,front-.17,2.23,1.11,2.08,0xaeab82,true,false);
    for(const sign of [-1,1])s.rod([sign*(w/2-.14),h-.02,front],[sign*(w/2-.49),h-.35,front],.054,colors.bark);
    s.solid(w,d,0,0,h);
  }
  function reedFence(x,z,heading,length) {
    const f=site(x,z,heading),steps=Math.ceil(length/.62);
    for(let i=0;i<=steps;i++){
      const dx=(i/steps-.5)*length,h=.75+.14*Math.sin(i*1.26);
      f.rod([dx-.04,.02,0],[dx+.045,h,0],.034,colors.reed);
    }
    for(const h of [.27,.58])f.rod([-length*.50,h,0],[length*.50,h-.045,0],.033,colors.timber);
  }
  function grainStack(s,x,z,r,h) {
    part('tube','thatch',0xb7a06b,...s.p(x,h*.29,z),r*.85,h*.58,r*.85);
    part('cone','thatch',0xb5a06e,...s.p(x,h*.76,z),r,h*.57,r);
    s.cylinder(colors.reed,x,h*.43,z,r*.86,.038);
    s.cylinder(colors.bark,x,h+.08,z,.03,.25);
  }
  function localTree(x,z,scale,seed) {
    const s=site(x,z);const off=.15*Math.sin(seed),m=scale;
    const trunk=[[0,0,0],[.06*m,1.03*m,.04*m],[-.1*m,1.76*m,-.05*m],[off*m,2.38*m,.13*m]];
    for(let i=0;i<3;i++)s.rod(trunk[i],trunk[i+1],(.19-i*.041)*m,colors.bark);
    for(let i=0;i<7;i++){
      const yaw=seed+i*2.3999,a=.58+i%3*.17,dir=[Math.cos(yaw),Math.sin(yaw)];
      const p=[(.05+dir[0]*a)*m,(2.53+i%3*.2)*m,dir[1]*a*m],q=[dir[0]*(a+.59)*m,(2.62+i%3*.21)*m,dir[1]*(a+.59)*m];
      s.rod([-.08*m,(1.67+i%3*.10)*m,.01*m],p,.066*m,colors.bark);
      s.rod(p,q,.036*m,colors.bark);
      for(let j=0;j<5;j++){
        const angle=yaw+(j-2)*.39,drop=(.68+.3*Math.sin(seed+j*.69+i))*m,rad=.24*m;
        const base=s.p(q[0]+Math.cos(angle)*rad,q[1]+.08*m,q[2]+Math.sin(angle)*rad);
        const mid=[base[0]+Math.cos(angle)*.22*m,base[1]-.46*drop,base[2]+Math.sin(angle)*.22*m];
        const tip=[mid[0]+Math.cos(angle)*.06*m,base[1]-drop,mid[2]+Math.sin(angle)*.06*m];
        const green=[0x8f9870,0x788663,0x9da27b][(i+j)%3];
        const leg=(a,b,wide)=>{const side=[Math.sin(angle)*wide,0,-Math.cos(angle)*wide];poly('plain',green,[[a[0]-side[0]*.5,a[1],a[2]-side[2]*.5],[a[0]+side[0]*.5,a[1]+.025*m,a[2]+side[2]*.5],[b[0]+side[0]*.22,b[1],b[2]+side[2]*.22],[b[0]-side[0]*.22,b[1],b[2]-side[2]*.22]]);};
        leg(base,mid,.23*m);leg(mid,tip,.13*m);
      }
    }
  }
  // Low field enclosures and broken groups of thatched homes leave open space between farmsteads.
  const huts=[
    [2,-1,9.1,-.43,3.6,2.5],[7.5,-1,13.1,.27,4.2,3.0],[14,1,9.4,-.40,3.45,2.5],
    [22,-1,7.7,.10,4.5,3.2],[26.8,-1,11.9,-.22,3.35,2.8],[33,1,12.8,.06,4.4,3.0],
    [40,-1,8.45,-.12,4.12,3.1]
  ];
  huts.forEach(([x,side,dist,angle,w,d],i)=>rural(roadside(x,side,dist,angle),{w,d,h:1.89+i%3*.11,lean:i===2||i===3,white:i===5}));
  const home=roadside(8,-1,7.74);grainStack(home,-1.1,.3,.78,1.62);grainStack(home,.62,.55,.68,1.38);
  const farm=roadside(22,-1,5.2);barrel(farm,1.67,-.33,.29,.64);table(farm,-1.4,-.28,.78,.50,.57);
  reedFence(6,road(6)-5.22,-.1,4.55);reedFence(14,road(14)+6.05,.20,2.9);
  reedFence(23.4,road(23.4)-5.15,-.025,2.7);reedFence(28.5,road(28.5)-6.65,-.26,4.3);
  for(const [x,z,scale,seed] of [[4,road(4)+6.4,1.1,2],[15.4,road(15.4)-5.3,1.55,5],[31.9,road(31.9)-6.2,1.1,8],[60,river(60)+5.9,1.5,2],[119,river(119)+6.1,1.64,5],[175,road(175)-8.9,1.34,8]])localTree(x,z,scale,seed);
  // Rural road begins to collect visitors at the tea shelter, then broadens into canal trade.
  const tea=roadside(40.6,-1,4.95);
  for(const side of [-1,1])for(const end of [-1,1])tea.cylinder(colors.timber,side*1.56,1.16,end*.67,.059,2.32);
  roof(tea,3.82,2.11,2.30,.41,'thatch',0xb5a679);
  table(tea,-.8,.20,.93,.59,.66);table(tea,.58,.17,1.12,.60,.66);
  for(const x of [-1.15,-.56,.46,.80])tea.cylinder(0xabaa8b,x,.762,.19,.083,.09,'plain');
  placard(tea,'茶',-1.54,1.65,.84,.41,.83,true,true);
  for(const x of [-1.26,.46])tea.box('wood',colors.ink,x,.37,1.01,.9,.08,.26);
  tea.solid(3.1,1.28,0,-.1,2.32);
  const inn=roadside(49,-1,6.05,.02);
  store(inn,{w:5.65,d:3.66,h:2.85,label:'脚店',kind:'inn',open:true,awning:0xbea778});
  barrel(inn,1.98,2.23,.31,.72);barrel(inn,1.36,2.26,.22,.55);
  store(roadside(59.7,-1,7.25,-.12),{w:4.5,d:3.7,h:2.5,style:'thatch',roofTone:colors.straw,open:false,color:colors.earth});
  // Distinct traders have their own silhouettes, tools and storage.
  function wheel(s,x,y,z,r) {
    const pts=[];for(let i=0;i<16;i++){const a=i/16*Math.PI*2;pts.push([x+r*Math.cos(a),y+r*Math.sin(a),z]);}
    for(let i=0;i<16;i++)s.rod(pts[i],pts[(i+1)%16],.043,colors.ink);
    for(let i=0;i<8;i++)s.rod([x,y,z],pts[i*2],.026,colors.timber);
    s.fruit(colors.bark,x,y,z,.087,.087,.105);
  }
  const yard=roadside(68.6,-1,6.45,.07);
  store(yard,{w:4.95,d:3.52,h:2.74,label:'车作',open:true,edge:true,color:colors.earth});
  wheel(yard,-1.4,.62,2.45,.59);wheel(yard,.10,.55,2.17,.52);
  yard.box('wood',colors.timber,1.18,.47,2.54,1.12,.11,.7);
  for(const dx of [-1,1])yard.rod([.73,.43,2.54+dx*.23],[2.02,.72,2.54+dx*.23],.041,colors.timber);
  for(let j=0;j<4;j++)yard.box('wood',colors.timber,-1.2+j*.29,.16,1.98,.16,.18,1.01);
  const port=roadside(81.3,-1,6.65,-.055);
  grainLoft(port,6.2,4.25,true);
  for(const [x,z,r,h] of [[-1.95,2.45,.39,.65],[-1.15,2.41,.35,.68],[.9,2.44,.46,.84],[1.79,2.42,.4,.69]]){
    barrel(port,x,z,r,h);port.fruit(0xb5a77a,x,h+.04,z,r*.91,.10,r*.9);
  }
  const shop=roadside(91.4,-1,6.12,.03);
  store(shop,{w:4.8,d:3.51,h:3.06,label:'食店',kind:'inn',open:true,awning:0xbd9b77});
  store(roadside(98.7,-1,7.72,-.055),{w:5.4,d:3.72,h:3.56,label:'酒',edge:true,open:true,upper:true,roofTone:0x677368,style:'hip'});
  for(const [x,dist,label,col] of [[77,4.01,'茶汤',0xb6a686],[95.2,4.42,'饮子',0xb68568],[117.9,4.39,'茶',0x8b9e91],[128.9,4.39,'肉',0xbb9d7b]]){
    const stand=roadside(x,-1,dist);parasol(stand,-.19,.0,1.08,2.56,col);table(stand,.14,.13,1.42,.58,.77);
    for(const dx of [-.49,-.15,.21,.44])stand.cylinder(colors.reed,dx,.96,.10,.103,.2,'earth');
    placard(stand,label,.40,1.63,.01,.37,.65,true);stand.solid(1.5,.72,.09,.09,.96);
  }
  function across(x,offset,heading=0){return site(x,river(x)+5.5+offset,Math.PI+heading);}
  for(const [i,[x,w,d,h,offset]] of [[47,4.5,3.2,2.36,3.5],[55.5,5.3,3.6,2.67,4.1],[66.1,4.4,4.0,3.19,4.7],[76.7,5.45,3.81,3.39,3.6],[87.8,4.61,3.54,2.82,4.2],[96.7,5.6,4.1,3.45,3.5],[118.6,5.1,3.9,2.75,3.5],[126.3,5.2,3.74,3.08,3.95]].entries()){
    const s=across(x,offset,i%2?.055:-.10);
    if(i===3)grainLoft(s,w,d);else if(i===5)yardGallery(s,w,d,'脚店');else store(s,{w,d,h,open:i%3!==0,upper:i===3||i===5,style:i<2?'thatch':i%2?'hip':'gable',roofTone:i<2?colors.straw:i%2?colors.tile:colors.slate,label:i===5?'脚店':'',color:i%3?colors.white:colors.earth,plain:i===0});
  }
  // The bank clears at the bridge and again at the approach to the city gate.
  yardGallery(roadside(121.6,-1,6.7,.055),5.8,3.85,'茶汤',0x73593f);
  store(roadside(130.8,-1,7.08,-.09),{w:5.12,d:3.86,h:2.8,open:true,awning:0xa39a7c,color:colors.chalk});
  store(roadside(141.2,-1,7.23,.04),{w:4.72,d:3.64,h:2.83,label:'旅邸',open:true,edge:true,roofTone:0x756e60});
  store(roadside(150.4,-1,8.33,-.18),{w:4.39,d:3.20,h:2.28,style:'thatch',roofTone:colors.straw,plain:true});

  // Timber-trussed passage through the earth platform, with a stair run up its flank.
  const gate=site(ctx.gateX,road(ctx.gateX),-Math.PI/2);
  const baseWidth=7.06,upperWidth=5.85,inner=2.66,depth=3.17,rampH=6.02;
  for(const side of [-1,1]) {
    const xBase=side*baseWidth,xTop=side*upperWidth,inside=side*inner;
    for(const front of [-1,1]){
      const pts=[gate.p(inside,.04,front*depth),gate.p(xBase,.04,front*depth),gate.p(xTop,rampH,front*(depth-.77)),gate.p(inside,rampH,front*(depth-.77))];
      poly('earth',0xb59c74,pts,[[0,0],[2.4,0],[2.1,1.9],[0,1.9]]);
      gate.rod([inside,.1,front*(depth-.04)],[inside,rampH-.23,front*(depth-.76)],.13,0x81664d,false);
    }
    poly('earth',0xaa916b,[gate.p(xBase,0,-depth),gate.p(xBase,0,depth),gate.p(xTop,rampH,depth-.77),gate.p(xTop,rampH,-depth+.77)],[[0,0],[2.2,0],[2.2,2],[0,2]]);
    poly('wall',0x89775c,[gate.p(inside,0,-depth),gate.p(inside,0,depth),gate.p(inside,rampH,depth-.77),gate.p(inside,rampH,-depth+.77)]);
    gate.box('earth',0xb49a72,side*(inner+(upperWidth-inner)*.5),rampH-.11,0,upperWidth-inner,.24,depth*2-1.46);
    gate.solid(baseWidth-inner,depth*2,side*(baseWidth+inner)/2,0,6);
    // The gatehouse retains its two square-headed hinged door leaves against the jambs.
    gate.box('wood',0x695542,side*(inner-.09),2.01,-.98,.14,3.97,2.19);
    for(let j=0;j<7;j++)gate.box('wood',colors.ink,side*(inner-.178),2.0,-1.88+j*.29,.028,3.87,.027);
  }
  for(const zz of [-2.48,-1.33,0,1.33,2.48]){
    for(const sign of [-1,1]){
      gate.box('wood',0x76523a,sign*(inner-.16),2.02,zz,.21,4.06,.25);
      gate.rod([sign*(inner-.16),3.96,zz],[sign*(inner-.74),4.71,zz],.255,0x73523a,false);
    }
    gate.box('wood',0x72563b,0,4.70,zz,(inner-.65)*2,.23,.25);
  }
  for(const front of [-1,1]){
    const z=front*2.45;
    const p=[gate.p(-inner,4.04,z),gate.p(-inner+.66,4.82,z),gate.p(inner-.66,4.82,z),gate.p(inner,4.04,z)];
    poly('earth',0xb89b70,[p[0],gate.p(-inner,6.0,z),gate.p(-inner+.66,6.0,z),p[1]]);
    poly('earth',0xb89b70,[p[1],gate.p(-inner+.66,6.0,z),gate.p(inner-.66,6.0,z),p[2]]);
    poly('earth',0xb89b70,[p[2],gate.p(inner-.66,6.0,z),gate.p(inner,6.0,z),p[3]]);
    gate.box('wood',colors.timber,0,4.86,z+.05,4.25,.16,.15);
    placard(gate,'门',0,5.32,z+front*.06,.74,.36);
  }
  gate.box('wood',colors.ink,0,5.92,0,upperWidth*2+.28,.27,4.97);
  gate.box('earth',colors.ochre,0,6.10,0,upperWidth*2+.28,.18,4.98);
  for(const sign of [-1,1]){
    gate.box('wood',colors.timber,0,6.74,sign*2.53,upperWidth*2+.16,.08,.10);
    for(let j=0;j<25;j++)gate.box('wood',colors.timber,(j/24-.5)*(upperWidth*2+.06),6.42,sign*2.53,.076,.56,.073);
  }
  // The enclosed upper room is surrounded by a walkable-looking timber gallery and brackets.
  gate.box('wood',0x846247,0,7.33,-.02,7.35,2.29,3.14);
  for(const front of [-1,1]){
    for(let j=0;j<5;j++){
      const x=(j-2)*1.43;gate.box('paper',0xd5b78b,x,7.47,front*1.61,1.22,1.08,.042);
      for(let k=0;k<5;k++)gate.box('wood',colors.ink,x+(k-2)*.219,7.47,front*1.65,.034,1.08,.045);
    }
    for(let j=0;j<7;j++){
      const x=(j-3)*1.68;gate.cylinder(0x86644a,x,7.37,front*2.03,.108,2.42);
      gate.box('wood',colors.ink,x,8.43,front*2.03,.49,.15,.28);gate.box('wood',colors.timber,x,8.56,front*2.06,.73,.14,.53);
      gate.box('wood',0x987754,x,8.69,front*2.23,.92,.14,.24);
    }
    gate.box('wood',colors.ink,0,8.74,front*2.16,10.98,.18,.37);
    for(let j=0;j<35;j++)gate.box('wood',0x96795b,(j/34-.5)*10.62,8.87,front*2.36,.071,.083,.82);
  }
  roof(gate,12.23,6.31,8.93,2.03,'deep',0x686b5e);
  const stairStart=-upperWidth-.2,run=8.2,steps=25;
  for(let i=0;i<steps;i++){const h=rampH*(i+1)/steps,dx=stairStart-run+(i+.5)*run/steps;
    gate.box('earth',0xac9270,dx,h*.5,0,run/steps+.035,h,2.19);
    gate.box('wood',0xb99d74,dx,h+.012,0,run/steps+.035,.055,2.26);
  }
  for(const ss of [-1,1]){gate.rod([stairStart-run,.37,ss*1.15],[stairStart,rampH+.35,ss*1.15],.07,colors.timber);}
  gate.solid(run,2.18,stairStart-run*.5,0,5.9);
  for(const [side,len] of [[-1,15.8],[1,16.9]]){
    const edge=side*(baseWidth-.7),end=edge+side*len,h=2.92;
    for(const k of [-1,1])poly('earth',0xb49d78,[gate.p(edge,.01,k*1.46),gate.p(end,.01,k*1.46),gate.p(end,h,k*.87),gate.p(edge,h,k*.87)],[[0,0],[5.66,0],[5.66,1.62],[0,1.62]]);
    gate.box('earth',0xbba786,(end+edge)/2,h,0,len,.19,1.88);
    gate.solid(len,2.83,(end+edge)/2,0,h);
  }
  // Inside the gate the road edges give way to a wider street, medicine, aromatic woods and stabling.
  const city=[
    [176,-1,6.15,4.6,3.6,3.06,'香药','spice','gable',0,-.07],
    [183.1,-1,6.55,6.45,3.76,3.77,'刘家上色沉檀','spice','hip',0,.025],
    [192.3,-1,7.23,4.97,4.37,3.56,'绢帛','cloth','gable',0,-.09],
    [202.7,-1,7.85,7.58,5.17,4.66,'孙羊正店','wine','deep',0,.045],
    [213.2,-1,7.13,5.2,4.38,3.41,'食店','inn','hip',0xb59471,-.04],
    [222.3,-1,6.47,6.12,3.86,3.74,'赵太丞家','pharmacy','gable',0,.045],
    [228.5,-1,7.37,4.25,3.9,3.15,'药','physic','gable',0,.06],
    [175.7,1,6.4,4.51,3.28,2.89,'饮子','inn','thatch',0,-.045],
    [184.3,1,7.1,5.73,4.01,3.39,'车作','wheel','gable',0,.035],
    [195.2,1,7.0,6.8,4.0,3.89,'脚店','inn','hip',0,-.06],
    [206.4,1,8.35,5.95,4.49,3.59,'肉','butcher','gable',0xab8770,.098],
    [215.2,1,6.9,5.55,3.8,3.16,'香','spice','gable',0xaa9d77,-.055],
    [225.3,1,7.13,5.61,4.01,3.54,'正店','inn','hip',0,.07]
  ];
  for(const [i,[x,side,dist,w,d,h,label,kind,style,awning,a]] of city.entries()){
    const s=roadside(x,side,dist,a),f=d*.5;
    if(x===183.1)spiceHouse(s,w,d,label);
    else if(kind==='pharmacy')medicineHall(s,w,d,label);
    else if(x===213.2)cookHouse(s,w,d,label);
    else if(x===195.2)yardGallery(s,w,d,label,0x8c6045);
    else store(s,{w,d,h,label,kind,style,awning,upper:h>3.35,open:true,edge:label.length<=2&&i%2===0,color:i%3?colors.chalk:colors.white,roofTone:style==='thatch'?colors.straw:[0x687263,0x747468,0x817665][i%3]});
    if(kind==='spice'){table(s,w*.14,f+.66,1.46,.58,.76);for(let j=0;j<4;j++){
      const x=w*.14+(j-1.5)*.32;s.cylinder(colors.reed,x,.87,f+.63,.143,.15);s.fruit([0xb2794a,0x977c46,0x8f8d64,0xb38657][j],x,.97,f+.63,.125,.062,.122);}
      for(let j=0;j<6;j++)s.rod([-w*.32+j*.12,.41,f+.41],[-w*.32+j*.12+.1,.41,f+.97],.054,colors.bark);
    }else if(kind==='wheel'){wheel(s,-1.75,.61,f+.53,.57);wheel(s,-.56,.55,f+.46,.51);table(s,1.14,f+.37,1.57,.58,.75);}
    else if(kind==='butcher'){s.box('wood',colors.ink,0,2.41,f+.30,2.76,.081,.10);
      for(let j=0;j<4;j++){const x=(j-1.5)*.48;s.rod([x,2.39,f+.31],[x,2.13,f+.31],.019,colors.ink);s.fruit(0xa57660,x,1.97,f+.31,.103,.24,.073);}
    }else if(kind==='pharmacy'){table(s,-1.8,f+.38,1.22,.59,.72);for(let j=0;j<5;j++){
      const x=-1.8+(j-2)*.18;s.cylinder(0x908e73,x,.90,f+.40,.075,.24,'plain');s.cylinder(colors.ink,x,1.039,f+.40,.057,.043);}}
    else if(kind==='wine'){
      const front=f+1.88,W=w*.86;
      // Two stacked ornamental fronts. The lower vestibule projects toward the street;
      // its painted borders rise at the outer tips and its pierced crest stays open to light.
      for(const k of [-1,1]){
        s.box('wood',0x816041,k*W*.49,1.65,front,.14,3.27,.14);
        s.box('wood',colors.red,k*W*.30,1.51,front+.42,.135,3.0,.135);
        s.box('wood',0x74563c,k*W*.49,2.09,front-.71,.135,4.10,.135);
        s.box('wood',colors.ochre,k*W*.49,.28,front,.25,.42,.25);
        for(const y of [.65,2.48,2.74])s.box('wood',colors.ochre,k*W*.30,y,front+.43,.175,.075,.18);
        placard(s,k<0?'正店':'酒',k*W*.47,1.87,front+.12,.43,.86,true);
        s.solid(.23,.23,k*W*.49,front,3.65);s.solid(.2,.2,k*W*.30,front+.42,3.25);
      }
      const outline=[
        [-.52,.24,-.03],[-.46,.035,.035],[-.32,0,.04],[-.26,-.10,.45],[-.18,-.19,.50],[.18,-.19,.50],[.26,-.10,.45],[.32,0,.04],[.46,.035,.035],[.52,.24,-.03]
      ];
      function fascia(items,y,z,scale){
        const pts=items.map(([u,v,o])=>[u*W*scale,y+v*scale,z+o*scale]);
        const shades=[0xae8e58,0x986149,0xc3aa6e,0x788778];
        for(let j=0;j<pts.length-1;j++){
          const a=pts[j],b=pts[j+1],length=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(2,Math.ceil(length/.13));
          let dy=0;for(const [i,hh] of [.067,.052,.061,.05].entries()){
            poly('cloth',shades[i],[s.p(a[0],a[1]-dy,a[2]),s.p(b[0],b[1]-dy,b[2]),s.p(b[0],b[1]-dy-hh,b[2]),s.p(a[0],a[1]-dy-hh,a[2])]);dy+=hh;
          }
          s.rod([a[0],a[1]+.028,a[2]],[b[0],b[1]+.028,b[2]],.031,colors.ochre);
          for(let k=0;k<n;k++){const p=(k+.12)/n,q=(k+.9)/n,at=(v,d)=>s.p(a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v-d,a[2]+(b[2]-a[2])*v);
            poly('cloth',shades[(k+j)%4],[at(p,dy),at(q,dy),at(q,dy+.08),at((p+q)/2,dy+.145)]);}
        }
      }
      fascia(outline,2.93,front,1);fascia(outline,3.98,front-.61,1.015);
      for(const y of [2.98,4.04]){
        const z=y>4?front-.62:front;
        for(let i=-4;i<=4;i++){
          const xx=i*W*.106,h=(i%2===0?.52:.35);
          s.rod([xx,y+.02,z],[xx,y+.16+h,z],.028,colors.ochre);
          for(let j=0;j<8;j++){
            const ang=j*Math.PI/4,r=(i%2===0?.16:.12);
            s.fruit(j%2?0xb09456:0x9c684b,xx+Math.cos(ang)*r,y+.22+Math.sin(ang)*r,z,.063,.071,.038);
          }
          s.fruit(0xbca66a,xx,y+.23,z+.025,.076,.075,.042);
          s.rod([xx-.115,y+.18+h*.41,z],[xx,y+h+.13,z],.024,colors.red);s.rod([xx,y+h+.13,z],[xx+.115,y+.18+h*.41,z],.024,colors.red);
          if(i<4){s.rod([xx+.07,y+.11,z],[xx+W*.106*.55,y+.40,z],.029,colors.timber);s.rod([xx+W*.106*.55,y+.40,z],[xx+W*.106-.07,y+.11,z],.029,colors.timber);}
        }
      }
      for(const side of [-1,1]){
        const a=side*W*.49;s.rod([a,2.87,front],[a,3.98,front-.67],.041,colors.timber);
        for(let j=0;j<4;j++)s.rod([a,3.02+j*.20,front-.17*j],[a,3.19+j*.20,front-.17*j-.15],.04,colors.ochre);
      }
    }
  }
  for(const [x,side,col] of [[179.7,-1,0xc1ae82],[189.5,1,0xa59d7b],[198.1,-1,0xbfa77c],[209.4,1,0x9a8b70],[218.8,-1,0xb39070]]){
    const s=roadside(x,side,4.17);parasol(s,0,0,.90,2.41,col);table(s,.10,.20,1.19,.48,.66);
    for(let j=0;j<5;j++)s.fruit(j%2?0xb59b69:0xad8d54,(j-2)*.17,.77,.22,.084,.055,.082);s.solid(1.30,.62,.09,.17,.8);
  }
  // Roof layers behind the first shopfronts follow side lanes, with pockets of sky and breaks between yards.
  const rear=[[54,-1,14.8],[73,-1,15.5],[87,-1,13.9],[103,-1,16.2],[129,-1,16.3],[179,-1,14.8],[187,-1,14.35],[198,-1,16.4],[209,-1,16.0],[223,-1,15.5],[183,1,15.8],[196,1,16.1],[211,1,16.5],[226,1,15.3]];
  rear.forEach(([x,side,dist],i)=>store(roadside(x,side,dist,(i%3-1)*.23),{w:4.6+i%4*.55,d:3.7+i%3*.23,h:2.8+i%4*.43,upper:i%3===2,style:i%3===1?'hip':'gable',plain:true,roofTone:[0x776f61,0x707969,0x807b6b][i%3]}));
  // Functional wares from the inn kitchen, wheelwright's handcart, cloth rack and pottery row.
  // Each object uses the same village material batches as the architecture.
  function vessel(s,x,y,z,profile,tone,lip=0xa69879) {
    const N=16,ring=(j,i)=>{const [h,r]=profile[j],a=i/N*Math.PI*2;return s.p(x+r*Math.cos(a),y+h,z+r*Math.sin(a));};
    for(let j=0;j<profile.length-1;j++)for(let k=0;k<N;k++) {
      const a=ring(j,k),b=ring(j,k+1),c=ring(j+1,k+1),d=ring(j+1,k);
      poly('plain',j===profile.length-2?lip:tone,[a,d,c,b]);
    }
    const [h,r]=profile[profile.length-1],center=s.p(x,y+h-.08,z);
    for(let k=0;k<N;k++){
      const a=k/N*Math.PI*2,b=(k+1)/N*Math.PI*2;
      const outA=ring(profile.length-1,k),outB=ring(profile.length-1,k+1),
        ia=s.p(x+Math.cos(a)*r*.82,y+h-.017,z+Math.sin(a)*r*.82),ib=s.p(x+Math.cos(b)*r*.82,y+h-.017,z+Math.sin(b)*r*.82);
      poly('plain',lip,[outA,outB,ib,ia]);poly('plain',0x554d3d,[ia,ib,center]);
    }
  }
  function pot(s,x,y,z,r,h,tone,kind=0) {
    const paths=[
      [[0,.55],[.09,.67],[.40,.96],[.65,1],[.80,.77],[.9,.43],[.96,.45],[1,.52]],
      [[0,.56],[.15,.72],[.64,1],[.83,.84],[.90,.86],[1,.94]],
      [[0,.42],[.15,.5],[.40,.72],[.85,.98],[1,1]]
    ];
    vessel(s,x,y,z,paths[kind].map(([v,rr])=>[v*h,rr*r]),tone,kind===2?0xd0c5a5:0x978366);
  }
  function slatCrate(s,x,y,z,w,d,h) {
    s.box('wood',0x937652,x,y+.044,z,w,.075,d);
    for(const k of [-1,1])for(const e of [-1,1])s.box('wood',colors.timber,x+k*(w*.5-.035),y+h/2,z+e*(d*.5-.03),.065,h,.065);
    for(let j=0;j<3;j++)for(const k of [-1,1]){
      s.box('wood',0xad8b5e,x,y+.08+j*h*.31,z+k*(d/2),w+.038,h*.18,.035);
      s.box('wood',0xa8875d,x+k*(w/2),y+.08+j*h*.31,z,.035,h*.18,d+.04);
    }
  }
  function discTray(s,x,y,z,r,h=.08){
    s.cylinder(0xa48b5e,x,y+h/2,z,r,h,'earth');s.cylinder(0xc2a878,x,y+h-.015,z,r*1.03,.029,'wood');
  }
  function leafyBasket(s,x,y,z,r,h){
    vessel(s,x,y,z,[[0,r*.70],[h*.32,r*.88],[h*.92,r],[h,r]],0xb49662,0x927446);
    for(let k=0;k<9;k++){
      const a=k*2.39996,rr=r*.62*Math.sqrt(k/9),xx=x+Math.cos(a)*rr,zz=z+Math.sin(a)*rr;
      for(let q=0;q<3;q++){const theta=a+q*2,dx=Math.cos(theta)*.13,dz=Math.sin(theta)*.13;
        poly('plain',[0x839063,0x9caa76,0x6f805b][q],[s.p(xx,y+h-.02,zz),s.p(xx+dx-dz*.4,y+h+.13,zz+dz+dx*.4),s.p(xx+dx*.75,y+h+.20,zz+dz*.75),s.p(xx+dx+dz*.43,y+h+.13,zz+dz-dx*.43)]);}
    }
  }
  const kitchen=roadside(128.9,-1,4.39);
  kitchen.cylinder(0x9b7854,-1.12,.34,-.2,.405,.68,'earth');
  kitchen.box('plain',0x4f4234,-1.12,.23,.200,.24,.19,.033);
  kitchen.box('wood',0x805839,-1.12,.135,.27,.19,.048,.27);
  vessel(kitchen,-1.12,.61,-.2,[[0,.285],[.15,.345],[.30,.36],[.355,.37]],0x56594c,0x5e5e50);
  for(let i=0;i<3;i++){kitchen.cylinder(i%2?0xbf9e6a:0xb79965,-1.12,1.00+i*.106,-.2,.316,.113,'wood');kitchen.cylinder(colors.reed,-1.12,1.05+i*.106,-.2,.323,.029,'plain');}
  for(let i=0;i<6;i++){const a=i*2.4; kitchen.fruit(0xd5c390,-1.12+Math.cos(a)*.185,1.291+(i%2)*.013,-.2+Math.sin(a)*.185,.091,.069,.091);}
  kitchen.rod([-.60,1.24,-.37],[-.58,.78,-.34],.027,colors.timber);
  const lid=[[.0,.27],[.085,.26],[.1,.09]];vessel(kitchen,-.51,.79,-.37,lid,0xb19663,0xa5875c);
  leafyBasket(kitchen,-1.78,.03,.19,.27,.245);
  discTray(kitchen,.25,.85,.27,.25,.08);
  for(let i=0;i<7;i++){const a=i*2.4;kitchen.fruit(0xb0925e,.25+Math.cos(a)*.158,.962,.27+Math.sin(a)*.12,.059,.041,.068);}
  for(let i=0;i<3;i++)pot(kitchen,.76,.038+i*.078,-.24,.204,.14,0xb8bb94,2);
  kitchen.solid(.85,.86,-1.12,-.20,1.23);
  const carts=roadside(183.35,1,4.46,-.075);
  for(const k of [-1,1])wheel(carts,-.26,.515,k*.54,.48);
  carts.box('wood',colors.timber,-.21,.515,0,.18,.15,1.26);
  for(let j=0;j<6;j++)carts.box('wood',j%2?0xa18355:0xa98a60,-.23,.61,(j-2.5)*.165,1.72,.095,.151);
  for(const k of [-1,1]){
    carts.box('wood',colors.timber,-.24,.79,k*.465,1.67,.24,.075);
    carts.rod([.40,.50,k*.355],[1.67,.90,k*.42],.05,colors.timber);
    carts.rod([.86,.60,k*.35],[.86,.03,k*.35],.046,colors.bark);
  }
  slatCrate(carts,-.62,.66,-.02,.64,.59,.37);slatCrate(carts,.06,.66,.04,.55,.49,.32);
  carts.fruit(0xb3a17d,-.54,1.04,-.03,.22,.15,.23);
  slatCrate(carts,-1.78,.027,-.01,.66,.65,.36);
  for(let i=0;i<4;i++){const z=(i-1.5)*.103;carts.rod([-2.01,.34,z],[-1.67,.34,z+.04],.026,colors.timber);carts.box('plain',0x60635a,-1.65,.36,z+.03,.085,.055,.079);}
  carts.box('cloth',0xa7a183,-1.88,.021,.71,1.3,.019,.48);
  for(let i=0;i<4;i++){carts.rod([-2.36+i*.23,.052,.55],[-2.33+i*.23,.052,.80],.024,colors.bark);carts.box('plain',0x727365,-2.34+i*.23,.06,.83,.12,.037,.076);}
  carts.solid(1.81,1.15,-.25,0,1.21);carts.solid(.72,.71,-1.78,-.01,.44);

  const dyer=roadside(194.35,-1,4.68,.085);
  for(const k of [-1,1]){
    dyer.cylinder(colors.timber,k*1.57,1.17,-.21,.057,2.33);
    dyer.rod([k*1.57,.06,-.55],[k*1.57,.64,-.21],.045,colors.wood||colors.bark);
    dyer.box('wood',colors.bark,k*1.57,.078,-.21,.26,.14,.78);
  }
  dyer.rod([-1.68,2.32,-.2],[1.68,2.32,-.2],.051,colors.reed);
  const tones=[0x647d81,0xb16f55,0xc6a365,0x7c8a66,0x9c7a79,0x829a98];
  for(let i=0;i<6;i++){
    const bx=(i-2.5)*.495,w=.40,h=1.09+(i%3)*.16;
    const p=(u,v,off=0)=>dyer.p(bx+(u-.5)*w,2.30-v*h-.04*Math.sin(u*3.14)*v,
      -.18+v*.111+.027*Math.sin(u*12.56+i)*(.35+v*.65)+.046*Math.sin(v*3.14+i)*v+off);
    for(let k=0;k<8;k++)for(let j=0;j<6;j++){
      const u=k/8,U=(k+1)/8,v=j/6,V=(j+1)/6;poly('cloth',tones[i],[p(u,v),p(U,v),p(U,V),p(u,V)]);
    }
    for(const y of [.82,.86])for(let u=0;u<8;u++)poly('cloth',i%2?0xe1ca96:0xcabf91,[p(u/8,y,.002),p((u+1)/8,y,.002),p((u+1)/8,y+.016,.002),p(u/8,y+.016,.002)]);
    if(i===0||i===5)for(let j=1;j<4;j++)for(let k=0;k<2;k++){
      const u=.29+k*.4,v=.17*j;
      poly('cloth',0xc5c6b0,[p(u-.06,v,.003),p(u,v-.025,.003),p(u+.06,v,.003),p(u,v+.025,.003)]);
    }
    dyer.box('wood',colors.bark,bx,2.32,-.17,.031,.086,.052);
  }
  table(dyer,.28,.40,2.24,.62,.54);
  for(let i=0;i<5;i++){const x=-.62+(i%3)*.55,z=.33+Math.floor(i/3)*.28,sz=.08+(i%2)*.018;
    dyer.rod([x-.21,.66,z],[x+.25,.66,z],sz,tones[i]);dyer.fruit(colors.reed,x+.27,.66,z,.039,.037,.038);
    for(let k=0;k<2;k++)dyer.box('cloth',tones[(i+k+2)%6],x,.60+k*.043,.56,.36-.023*k,.04,.20);}
  dyer.solid(3.19,.29,0,-.20,2.38);dyer.solid(2.24,.62,.28,.40,.62);
  const potter=roadside(200.9,1,4.68,-.12);
  const glazes=[0x829688,0xb4ac8d,0xb08265,0x81938d,0x9a8b70,0x728479];
  for(const [x,h,w] of [[-.7,.56,1.49],[.77,.85,1.42]])table(potter,x,-.12,w,.68,h);
  for(const [x,z,r,h,t,k] of [[-1.19,-.14,.15,.35,2,0],[-.78,-.19,.20,.41,0,0],[-.29,-.12,.14,.27,3,1],
    [.29,-.09,.15,.31,4,0],[.72,-.19,.17,.40,3,0],[1.19,-.17,.19,.30,1,1]]){
    pot(potter,x,x<0?.621:.910,z,r,h,glazes[t],k);
  }
  for(const [x,z,r,h,t] of [[-1.62,.51,.28,.47,2],[-.94,.48,.29,.52,3],[-.30,.52,.235,.39,1],[.39,.49,.23,.36,2]]){
    pot(potter,x,.024,z,r,h,glazes[t],1);
  }
  for(let i=0;i<4;i++)pot(potter,1.17,.041+i*.061,.43,.23,.14,glazes[0],2);
  potter.solid(3.19,1.06,-.12,.036,1.27);
  // A shopkeeper's low table at the final bend gives the last corner a human scale.
  const herb=roadside(224.1,-1,4.11);
  table(herb,.12,.04,1.55,.6,.61);
  for(let j=0;j<3;j++){discTray(herb,-.36+j*.48,.68,.04,.19);
    for(let k=0;k<8;k++){const ang=k*2.4;herb.fruit([0xa58048,0xb58f59,0x8a9862][j],-.36+j*.48+Math.cos(ang)*.12,.771,.04+Math.sin(ang)*.10,.037,.026,.034);}}
  herb.solid(1.57,.62,.12,.04,.8);
  const vaporSites=[kitchen.p(-1.12,1.28,-.20),inn.p(-1.03,.92,1.95),citySteam],steamPoints=36;
  const vapGeom=new Ee(),vapPos=new Float32Array(steamPoints*3),vapRGBA=new Float32Array(steamPoints*4),
    vapP=new _e(vapPos,3),vapC=new _e(vapRGBA,4);
  vapGeom.setAttribute('position',vapP);vapGeom.setAttribute('color',vapC);
  const vapor=new o3(vapGeom,new Nh({color:0xffe8c5,map:Om(),size:.48,vertexColors:true,opacity:.72,transparent:true,depthWrite:false}));
  vapor.name='沿街蒸笼热气';vapor.frustumCulled=false;district.add(vapor);
  let vapLast=-1;
  function update(t){
    if(Math.abs(t-vapLast)<.075)return;
    const dt=vapLast<0?0:Math.min(.23,Math.max(0,t-vapLast));vapLast=t;
    for(const f of shopPennants){
      if(Math.abs(ctx.player.position.x-f.x)>48)continue;
      for(let j=0;j<=f.NY;j++)for(let i=0;i<=f.NX;i++){
        const k=(j*(f.NX+1)+i)*3,u=i/f.NX,v=j/f.NY,wave=v*(.11*Math.sin(t*1.32-u*4.7-v*3.2+f.seed)+.053*Math.sin(t*2.34-v*1.3-u*5));
        f.pos[k]=f.rest[k]+wave*f.nx;f.pos[k+1]=f.rest[k+1]+wave*v*.19;f.pos[k+2]=f.rest[k+2]+wave*f.nz;
      }
      f.attribute.needsUpdate=true;
    }

    if(lift){
      // The loader begins a cycle when someone approaches the quay. The empty road is quiet.
      const dist=Math.hypot(ctx.player.position.x-lift.x,ctx.player.position.z-lift.z);
      if(dist<14||lift.time>0)lift.time=(lift.time+dt)%11.2;
      if(dist>=14&&lift.time<dt+.0001)lift.time=0;
      const q=lift.time,progress=q<1.15?0:q<4.82?(q-1.15)/3.67:q<6.55?1:q<10.3?(10.3-q)/3.75:0;
      const eased=progress*progress*(3-2*progress),h=.77+2.35*eased,length=lift.top-h;
      lift.sack.position.y=h;lift.sack.rotation.z=.032*Math.sin(q*2.5)*eased;
      lift.rope.position.y=(lift.top+h)/2;lift.rope.scale.y=length;
    }
    for(let i=0;i<steamPoints;i++){const j=i%12,p=vaporSites[(i-j)/12],a=j*2.3999,v=(j/12+t*.29)%1;
      vapPos[i*3]=p[0]+Math.cos(a+v*2)*(.03+v*.085)+v*v*.24;
      vapPos[i*3+1]=p[1]+v*.94;vapPos[i*3+2]=p[2]+Math.sin(a+v*2.1)*(.03+v*.07);
      vapRGBA[i*4]=.98;vapRGBA[i*4+1]=.96;vapRGBA[i*4+2]=.91;vapRGBA[i*4+3]=.48*Math.sin(v*Math.PI)**2;}
    vapP.needsUpdate=true;vapC.needsUpdate=true;
  }
  update(0);
  // A farmyard is formed by the house, an open-sided work bay and its drying fence.
  const thresh=roadside(18.8,1,9.65,.43);
  for(const x of [-1.96,0,1.96])for(const z of [-1.35,1.25]){
    timberBay(thresh,x,2.48,z,0x795c3e,.092);
    if(x)thresh.rod([x,2.38,z],[x-Math.sign(x)*.42,2.04,z],.072,0x896c47,false);
  }
  roof(thresh,4.83,3.58,2.49,1.04,'thatch',0xb5a16b);
  for(const side of [-1,1])for(let i=0;i<13;i++){
    const x=(i/12-.5)*4.55;
    thresh.rod([x,3.50,.02],[x+.024*Math.sin(i),2.44,side*1.82],.025,0x9a895b);
  }
  for(let row=0;row<2;row++)for(let i=0;i<7-row*2;i++){
    const x=-1.6+i*.49+row*.26,dx=.13*Math.cos(i*5);
    thresh.rod([x-.16,.12+row*.36,-.65],[x+.105+dx,.78+row*.27,-.39],.128,0x9b8756);
    thresh.rod([x+.11,.09+row*.36,-.70],[x-.027+dx,.75+row*.27,-.44],.104,0xb29b62);
  }
  const railFarm=within(thresh,-2.65,.35,Math.PI/2);
  for(const x of [-1.27,1.27])railFarm.rod([x,.01,0],[x,1.40,0],.063,colors.bark);
  for(const y of [.34,.71,1.13])railFarm.rod([-1.28,y,0],[1.28,y+.035,0],.046,colors.reed);
  for(let i=0;i<11;i++){
    const x=(i-5)*.218;
    railFarm.rod([x-.079,.29,-.11],[x+.09,1.26,.046],.061,i%3?0xba9f69:0xa89056);
    railFarm.rod([x+.02,.36,.20],[x+.1,1.26,.046],.064,i%2?0xa99465:0xb8a06a);
  }
  thresh.solid(4.12,1.04,0,-.53,1.16);
  // The country inn offers a shallow timber porch around the bend to the gate.
  const host=roadside(141.2,-1,7.23,.04),hostWing=within(host,-2.09,-.53,Math.PI/2);
  hostWing.box('earth',colors.stone,0,.20,0,4.64,.40,2.42);
  hostWing.box('wall',0xbdab88,0,1.76,0,4.57,2.99,2.38);
  for(const e of [-1,1]){
    hostWing.box('wood',colors.ink,e*2.21,1.77,1.21,.12,3.13,.13);
    hostWing.box('wood',colors.ink,e*2.28,1.82,-.03,.13,3.16,.14);
  }
  hostWing.box('wood',colors.timber,0,3.13,1.24,4.69,.14,.14);
  roof(hostWing,5.3,3.00,3.29,.98,'gable',0x787764);
  gableLattice(hostWing,5.30,3,3.29,.98,colors.timber);hostWing.solid(4.56,2.41);
  for(const x of [-1.44,.18,1.62])windowPane(hostWing,x,1.79,1.23,.90,.88,x===.18?2:0);
  for(const x of [-.89,1.67])timberBay(host,x,2.43,2.21,0x80603f,.073);
  shedRoof(host,.39,1.64,3.41,1.78,2.8,2.4,'thatch',0xb39e69);
  host.solid(.16,.18,-.89,2.21,2.43);host.solid(.16,.18,1.67,2.21,2.43);
  bambooBlind(host,.13,2.32,2.52,.71,.48,true);
  for(const x of [-.66,.89]){host.box('wood',colors.bark,x,.40,1.65,1.02,.10,.36);host.box('earth',0xad9c7c,x,.21,1.65,.41,.37,.28);}
  // Sheltered porter stop near the gate: split bamboo screen, tether rail, water trough and saddle.
  const relay=roadside(153.35,1,7.26,-.12);
  const corner=within(relay,1.18,-.45,.18);
  openFloor(corner,3.44,2.65,2.25,1.32,0x7c6347);
  shedRoof(corner,0,.01,4.1,3.35,2.88,2.22,'thatch',0xb0a072);
  for(let j=0;j<11;j++){
    const x=-1.58+j*.16;
    corner.rod([x,.33,-.49],[x+.04,2.09,-.47],.031,0x9a8158);
  }
  for(const x of [-3.03,-.84]){
    relay.cylinder(0x725a43,x,.60,.88,.083,1.20);
    relay.rod([x-.20,.12,1.06],[x,.73,.88],.049,colors.bark);
  }
  relay.rod([-3.14,.97,.88],[-.74,1.00,.88],.064,0x8d7051);
  relay.solid(2.39,.21,-1.94,.88,1.20);
  const yoke=[[-.56,.86],[-.39,1.14],[-.20,1.24],[.0,1.13],[.20,1.24],[.39,1.14],[.56,.86]];
  for(let i=0;i<yoke.length-1;i++)relay.rod([-1.82+yoke[i][0],yoke[i][1],.94],[-1.82+yoke[i+1][0],yoke[i+1][1],.94],.078,0x76543d);
  for(const e of [-1,1]){relay.box('earth',0x9b937c,-2.08,.38,1.55+e*.25,1.42,.31,.10);relay.box('earth',0x9b937c,-2.08+e*.66,.38,1.55,.11,.31,.5);}
  relay.box('plain',0x879488,-2.08,.405,1.55,1.25,.028,.39);
  for(const x of [-2.56,-1.61])relay.box('earth',0x8d826a,x,.17,1.55,.34,.34,.49);
  // A set-back hall rises above the wine house; the attached side stair can be read in profile.
  const wine=roadside(202.7,-1,7.85,.045),wineHall=within(wine,1.15,-2.18);
  wineHall.box('earth',0x9f8c71,0,2.02,0,5.36,4.03,3.55);
  wineHall.box('wood',0x815d42,0,4.02,0,5.64,.27,3.81);
  wineHall.box('wall',0xc7b08a,0,5.10,-.27,4.58,2.05,2.65);
  for(let j=0;j<5;j++)windowPane(wineHall,(j-2)*.92,5.09,1.07,.75,1.04,j===0?2:1);
  for(const side of [-1,1]){
    for(const z of [-1.53,1.48])wineHall.box('wood',0x865b3e,side*2.56,5.13,z,.17,2.12,.17);
    wineHall.box('wood',colors.ink,side*2.53,6.08,-.07,.22,.2,3.29);
  }
  roof(wineHall,6.44,4.11,6.17,1.23,'deep',0x5d6c61);
  for(const x of [-2.02,-.89,.25,1.39,2.20])wineHall.box('wood',0x906445,x,5.14,1.50,.11,2.10,.12);
  rail(wineHall,0,4.17,1.49,5.06);eaveEnds(wineHall,5.89,2.03,6.12,.51);
  wineHall.solid(5.38,3.56);
  const stair=within(wine,-3.78,.06);
  for(let i=0;i<12;i++){
    const y=.16+i*.155,z=1.49-i*.243;stair.box('wood',i%2?0x9d7b54:0x94734e,0,y,z,.92,.13,.27);
  }
  for(const x of [-.37,.37]){
    stair.rod([x,.03,1.69],[x,1.80,-1.26],.095,colors.timber,false);
    stair.rod([x,.72,1.57],[x,2.47,-1.26],.052,colors.timber);
    for(const i of [0,5,11]){const z=1.49-i*.243,y=.16+i*.155;stair.box('wood',colors.bark,x,y+.30,z,.05,.70,.05);}
  }
  stair.solid(.9,2.95,0,.1,2);
  // A stacked wine-jar yard sits in the gap beyond the arcade; its canopy leaves the street open.
  const cellar=roadside(211.65,1,7.30,.17);
  shedRoof(cellar,0,.01,2.58,2.34,2.34,2.01,'thatch',0xb5a277);
  for(const x of [-1.09,1.09])for(const z of [-.94,.93])timberBay(cellar,x,2.06+(z<0?.23:0),z,colors.bark,.056);
  for(const [x,z,r,h] of [[-.69,.52,.33,.69],[.1,.46,.38,.79],[.78,.17,.29,.59],[-.54,-.36,.43,.93],[.35,-.41,.40,.88]]){
    pot(cellar,x,.04,z,r,h,0x826d53);cellar.cylinder(0xb99a73,x,h+.045,z,r*.5,.048,'thatch');
    cellar.cylinder(0x986640,x,h+.027,z,r*.58,.033,'cloth');
  }
  cellar.solid(2.21,1.82,0,-.02,1.06);

  const outerCloth=roadside(137.5,-1,5.42,-.14);
  shopFlag(outerCloth,'旅邸',0,-.17,3.16,.93,['#bfac81','#514539']);
  const wineCorner=within(wine,-2.70,2.85);
  shopFlag(wineCorner,'酒',0,-.04,5.02,1.02,['#a45a44','#ead8a5']);
  const finalInn=site(237,road(230)+5.2,-1.15);
  yardGallery(finalInn,7.5,4.35,'正店',0x795342);
  const dyeShop=roadside(192.3,-1,7.23,-.09);
  const loom=within(dyeShop,2.20,.31,-.055);
  shedRoof(loom,.32,-.04,2.37,3.49,3.31,2.69,'thatch',0xad9e74);
  for(const end of [-1,1])timberBay(loom,.32+end*.98,2.61,1.46,colors.timber,.072);
  for(let j=0;j<6;j++){
    const x=.32+(j-2.5)*.287;
    loom.box('wood',colors.ink,x,.82,-.29,.061,.84,1.26);
    loom.rod([x-.108,1.08,-.85],[x+.08,1.33,.34],.017,0xcaaf81);
  }
  for(const z of [-.91,.38])loom.rod([-.57,1.18,z],[1.21,1.18,z],.065,colors.bark);
  for(const end of [-1,1]){loom.rod([.32+end*.83,.12,.63],[.32+end*.83,1.49,-.42],.067,colors.timber);loom.rod([.32+end*.83,.10,-.92],[.32+end*.83,1.49,-.42],.067,colors.timber);}
  const fabric=(x,v)=>loom.p(x,1.14-v*.55,-.29+.88*v+.08*Math.sin(v*Math.PI));
  for(let j=0;j<9;j++)for(let i=0;i<12;i++){
    const x=-.43+i*.12,X=x+.12,v=j/9,V=(j+1)/9;
    poly('cloth',[0x778a81,0x788b82,0x869583,0x586f72][i%4],[fabric(x,v),fabric(x,V),fabric(X,V),fabric(X,v)]);
  }
  loom.solid(1.78,1.71,.32,-.15,1.37);
  // Split plank doors, stacked purlins and a half-built wheel shape the blacksmith's neighbour.
  const cityWheel=roadside(184.3,1,7.1,.035),bench=within(cityWheel,-1.52,.45,.03);
  for(const x of [-.63,.63])for(const z of [-.23,.23])bench.box('wood',colors.bark,x,.42,z,.12,.76,.12);
  bench.box('wood',0xaa8558,0,.82,0,1.65,.17,.63);
  for(let j=0;j<5;j++){const x=(j-2)*.24;bench.rod([x-.06,.94,-.20],[x+.14,.94,.20],.033,0x775939);bench.box('plain',0x707166,x+.16,.94,.23,.106,.048,.105);}
  wheel(bench,-.34,1.59,-.39,.68);bench.solid(1.69,.69,0,0,1.15);
  const cityLane=roadside(232.2,1,8.1,.17);
  shopFlag(cityLane,'正店',0,-.13,4.62,.99,['#656f69','#edddb2']);

  // The scroll's final shops dissolve into more urban lanes behind the field of play.
  // Offset corner buildings leave a visible side street rather than a view into empty fields.

  store(site(239.3,road(230)-3.0,-1.39),{w:4.9,d:4.1,h:3.12,open:true,style:'gable',roofTone:0x7c7867});
  store(site(246.7,road(230)-7.3,-1.23),{w:6.5,d:4.82,h:3.94,upper:true,style:'gable',plain:true,roofTone:0x737668});
  store(site(248.7,road(230)+5.7,-1.37),{w:6.65,d:4.61,h:4.67,upper:true,style:'hip',plain:true,roofTone:0x687266});
  localTree(235,road(230)-6.8,1.58,9.4);

  for(const b of parts.values()){
    const mesh=new hA(b.geo,b.mat,b.matrix.length);
    b.matrix.forEach((m,i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,b.colors[i]);});
    mesh.castShadow=true;mesh.receiveShadow=true;mesh.computeBoundingSphere();district.add(mesh);
  }
  const faceMats=new Map();
  for(const b of faces.values()){
    let material=faceMats.get(b.kind);if(!material){material=mats[b.kind].clone();material.vertexColors=true;faceMats.set(b.kind,material);}
    const g=new Ee();g.setAttribute('position',new te(b.vertices,3));g.setAttribute('color',new te(b.colors,3));g.setAttribute('uv',new te(b.uv,2));
    g.computeVertexNormals();g.computeBoundingSphere();const m=new ie(g,material);m.castShadow=true;m.receiveShadow=true;district.add(m);
  }
  return {group:district,update};
}


/* The rural continuation of the north bank, visible from the crown of Hongqiao. */
function installScrollBackdrop(ctx) {
  const root=new xe();root.name="North-bank hamlets, lanes and irrigation fields";ctx.scene.add(root);
  let seed=142137;const rnd=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
  const span=(a,b)=>a+(b-a)*rnd(),tau=Math.PI*2;
  const river=x=>ctx.riverZ(Math.max(43,Math.min(133,x)));
  const fieldZ=(x,d)=>river(x)+d;
  const P=(x,d,h)=>[x,h,fieldZ(x,d)];
  const colorMap=new Map();function rgb(c){if(!colorMap.has(c))colorMap.set(c,new _q(c));return colorMap.get(c);}
  const positions=[],colors=[],indices=[];
  function vertex(p,c,mul=1){const v=rgb(c);positions.push(...p);colors.push(v.r*mul,v.g*mul,v.b*mul);return colors.length/3-1;}
  function quad(a,b,c,d,color,mod=1){const n=vertex(a,color,mod);vertex(b,color,mod);vertex(c,color,mod);vertex(d,color,mod);indices.push(n,n+1,n+2,n,n+2,n+3);}
  function tri(a,b,c,color){const n=vertex(a,color);vertex(b,color);vertex(c,color);indices.push(n,n+1,n+2);}
  function lerp(a,b,t){return a.map((v,i)=>v+(b[i]-v)*t);}
  function ribbon(points,w,color){
    for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],dx=b[0]-a[0],dz=b[2]-a[2],n=Math.hypot(dx,dz)||1;
      const ex=-dz/n*w/2,ez=dx/n*w/2;
      quad([a[0]+ex,a[1],a[2]+ez],[b[0]+ex,b[1],b[2]+ez],[b[0]-ex,b[1],b[2]-ez],[a[0]-ex,a[1],a[2]-ez],color);
    }
  }
  function rail(a,b,r,colour){
    const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],n=Math.hypot(dx,dz);
    const side=n>.001?[dz/n*r,0,-dx/n*r]:[r,0,0],len=Math.hypot(dx,dy,dz)||1;
    const normal=[(dy*side[2]-dz*side[1])/len,(dz*side[0]-dx*side[2])/len,(dx*side[1]-dy*side[0])/len];
    const v=(p,s,t)=>p.map((u,i)=>u+side[i]*s+normal[i]*t);
    for(const [s,t,ss,tt] of [[1,0,0,1],[0,1,-1,0],[-1,0,0,-1],[0,-1,1,0]])
      quad(v(a,s,t),v(b,s,t),v(b,ss,tt),v(a,ss,tt),colour);
  }
  const parcels=[0xacaa78,0xb6af7b,0xa4a174,0xbfb281,0xaaa779,0x999d70,0xb8b083,0xa9ae7c];
  // Near beds are irregular quads fitted to the turning bank, not a seamless repeating texture.
  for(let row=0;row<4;row++){
    let x=21-row*4;
    while(x<187){
      const w=span(7.3,15),inset=.43+span(.05,.3),a=x+inset,b=x+w-.36;
      const h0=24.0+row*8.9+1.15*Math.sin(a*.176+row)+span(-.3,.3)+Math.sin(a*.055)*3;
      const h1=24.0+row*8.9+1.15*Math.sin(b*.176+row)+Math.sin(b*.055)*3;
      const depth=span(6.7,8.4),skew=span(-1.15,1.15);
      const lowA=P(a,h0,.055),lowB=P(b,h1,.055),upA=P(a+skew,h0+depth,.055),upB=P(b+skew*.8,h1+depth*.95,.055);
      const hue=parcels[Math.floor(rnd()*parcels.length)];
      quad(lowA,upA,upB,lowB,hue);
      const n=Math.floor(w*(row%2?1.6:1.23));
      for(let j=1;j<n;j++){
        const s=j/n,t=s+span(-.025,.025),left=lerp(lowA,lowB,s),right=lerp(upA,upB,t);
        left[1]=right[1]=.063;
        ribbon([left,lerp(left,right,.48).map((v,k)=>k===0?v+.095:v),right],
          span(.045,.112),row%3===0?0x918d66:0x81916a);
      }
      let boundary=[...lowA],end=[...upA];boundary[1]=end[1]=.065;
      ribbon([boundary,end],.16,0xb7a780);
      x+=w;
    }
  }
  // A shallow irrigation canal turns inland; a line of wet shine and a bank of sedges mark its edge.
  const ditch=[],nearLip=[];
  for(let x=27;x<=166;x+=2.6){
    const d=22.6+2*Math.sin(x*.093+.8)+1.4*Math.sin(x*.21);
    ditch.push(P(x,d,.073));nearLip.push(P(x,d-.52,.074));
  }
  ribbon(ditch,1.17,0x9d9e79);ribbon(ditch.map(p=>[p[0],p[1]+.006,p[2]]),.77,0xaab59b);ribbon(nearLip,.12,0x91916b);
  for(let i=0;i<100;i++){
    const x=span(35,154),d=22.6+2*Math.sin(x*.093+.8)+1.4*Math.sin(x*.21);
    const a=P(x,d+span(-.18,.16),.083),b=[a[0]+span(.2,1.26),a[1],a[2]+span(-.08,.08)];ribbon([a,b],.044,0xc5c4a6);
  }
  const lane=[];for(let d=6.0;d<=52;d+=1.2){
    const x=108+2.9*Math.sin((d-6)*.12)-.04*(d-6)+.83*Math.sin((d-6)*.24);
    lane.push(P(x,d,.09));
  }
  ribbon(lane,2.08,0xb7a27d);ribbon(lane.map(p=>[p[0],p[1]+.009,p[2]]),1.72,0xc4b28c);
  const trace=lane.map(p=>[p[0]-.34,p[1]+.017,p[2]]);ribbon(trace,.075,0xbca780);
  function site(x,d,ang){
    const z=fieldZ(x,d),co=Math.cos(ang),si=Math.sin(ang);
    return (xx,y,zz)=>[x+xx*co+zz*si,y,z-xx*si+zz*co];
  }
  const chalks=[0xbdb39a,0xcac0a1,0xb5af93,0xccbe9c,0xc5b69c],roofs=[0x797b68,0x727365,0x8a826e,0x757769,0x89816f];
  function house(x,d,w,dep,h,turn,style,detail){
    const p=site(x,d,turn),wall=chalks[Math.floor(rnd()*chalks.length)],roof=roofs[Math.floor(rnd()*roofs.length)];
    const brown=detail?0x716650:0x8a826a,beam=detail?0x81725b:0x968a72,dark=detail?0x6e6e5d:0x878775;
    const a=w/2,b=dep/2,rise=style==="hall"?1.25:style==="granary"?1.35:.74+span(.02,.45);
    for(const k of [-1,1]){
      quad(p(-a,.08,k*b),p(a,.08,k*b),p(a,h,k*b),p(-a,h,k*b),wall);
      quad(p(k*a,.08,-b),p(k*a,.08,b),p(k*a,h,b),p(k*a,h,-b),wall,.97);
      tri(p(k*a,h,-b),p(k*a,h+rise*.94,0),p(k*a,h,b),detail?0xb3a78e:wall);
      if(detail){
        const gableFace=k*(a+.034);
        quad(p(gableFace,.10,-b),p(gableFace,.10,b),p(gableFace,.35,b),p(gableFace,.35,-b),0xa69c82);
        const ventZ=b*.34,ventW=Math.min(.55,dep*.14),eye=h*.70;
        quad(p(gableFace,eye,ventZ-ventW),p(gableFace,eye,ventZ+ventW),p(gableFace,eye+.40,ventZ+ventW),p(gableFace,eye+.40,ventZ-ventW),dark);
        for(const sx of [-.47,0,.47])rail(p(k*(a+.043),eye,ventZ+sx*ventW),p(k*(a+.043),eye+.4,ventZ+sx*ventW),.018,beam);
        rail(p(k*(a+.03),h*.85,-b),p(k*(a+.03),h*.85,b),.037,beam);
        const cols=w>5?5:3;
        for(let j=0;j<cols;j++){const lx=(j/(cols-1)-.5)*w*.95;
          rail(p(lx,.10,k*(b+.018)),p(lx,h,k*(b+.018)),.041,beam);
          if(j<cols-1){const center=lx+w/(cols-1)*.47;const windowW=(w/(cols-1))*.45;
            const lower=j===1?.09:h*.40;
            quad(p(center-windowW/2,lower,k*(b+.035)),p(center+windowW/2,lower,k*(b+.035)),p(center+windowW/2,h*.80,k*(b+.035)),p(center-windowW/2,h*.80,k*(b+.035)),dark);
            if(j!==1)rail(p(center,lower,k*(b+.045)),p(center,h*.8,k*(b+.045)),.023,beam);
          }
        }
      }
    }
    const aw=a+.32,bw=b+.37,hip=style==="hall"||style==="granary",ridge=hip?Math.max(.75,a-b*.49):aw;
    const roofPt=(side,u,v)=>{
      const xx=u*(ridge+(aw-ridge)*v),zz=side*bw*v;
      return p(xx,h+rise*(1-Math.pow(v,.90))+.125*Math.pow(Math.abs(u),4)*v*v,zz);
    };
    for(const side of [-1,1]){
      for(let i=0;i<5;i++)for(let j=0;j<3;j++){
        const u=i*.4-1,uu=u+.4,v=j/3,vv=(j+1)/3;
        quad(roofPt(side,u,v),roofPt(side,uu,v),roofPt(side,uu,vv),roofPt(side,u,vv),roof,1+(j%2)*.023);
      }
      rail(roofPt(side,-1,1),roofPt(side,1,1),detail?.077:.055,brown);
      if(detail){
        for(let j=0;j<15;j++)rail(roofPt(side,j/7-1,.065),roofPt(side,j/7-1,.98),.013,0x73705d);
      }
    }
    for(const side of [-1,1])if(hip){
      const apex=p(side*ridge,h+rise,0),pa=p(side*aw,h+.125,-bw),pb=p(side*aw,h+.125,bw);
      tri(apex,pa,pb,roof);rail(apex,pa,.05,brown);rail(apex,pb,.05,brown);
    }
    rail(p(-ridge-.10,h+rise+.035,0),p(ridge+.10,h+rise+.035,0),detail?.079:.052,brown);
    for(const k of [-1,1])rail(p(k*ridge,h+rise+.02,0),p(k*(ridge+.18),h+rise+.21,0),.048,brown);
  }
  function yard(x,d,angle,length,stone){
    const p=site(x,d,angle),bark=0x8c785b;
    if(stone){
      const h=1.13;quad(p(-length/2,.08,0),p(length/2,.08,0),p(length/2,h,0),p(-length/2,h,0),0xc2b79a);
      rail(p(-length/2,h,0),p(length/2,h,0),.077,0x8a8771);
    }else{
      const n=Math.ceil(length/.60);
      for(let j=0;j<=n;j++){const xx=(j/n-.5)*length;rail(p(xx,.07,0),p(xx+span(-.045,.045),.84+span(-.1,.11),.04),.039,bark);}
      for(const y of [.25,.56])rail(p(-length/2,y,0),p(length/2,y,.02),.045,bark);
    }
  }
  // Leave the front-row openings and the landing free, then turn the street between two yards.
  house(99.3,16.9,5.44,3.42,2.94,.20,"hall",true);
  house(102.8,21.1,3.69,3.09,2.41,-.88,"cottage",true);
  yard(102.5,15.9,-.24,4.43,true);
  house(114.9,17.55,4.71,3.52,2.61,-.43,"cottage",true);
  house(120.4,22.3,5.22,3.9,3.26,-.10,"granary",true);
  yard(113.8,14.3,.18,4.26,false);
  const villages=[[51,23.4],[68,19.9],[82.7,26.6],[91.1,18.7],[93,42],[109.5,36.5],[125.6,41.3],[134,25.5],[149,29.7],[63,49],[80.4,47.2],[142,53.3]];
  for(const [center,dist] of villages){
    const n=dist>35?3:4;
    for(let j=0;j<n;j++){
      const x=center+(j%2)*5.2+span(-1.5,1.5),depth=dist+Math.floor(j/2)*4.4+span(-1.3,1.4);
      if(x>104&&x<113.1&&depth<40)continue;
      house(x,depth,span(3.9,6.5),span(2.7,4.3),span(2.36,3.82),span(-.65,.65),j===0||j===3?"hall":"cottage",depth<46);
    }
  }

  // Leaf washes are assembled from tiny pigment marks. Transparent gaps leave the branch
  // structure visible; layered crowns pick up the scene's atmospheric perspective.
  const atlasCanvas=document.createElement("canvas");atlasCanvas.width=768;atlasCanvas.height=256;
  const g=atlasCanvas.getContext("2d");
  for(let tile=0;tile<3;tile++){
    const left=tile*256;
    g.save();g.beginPath();g.rect(left+4,4,248,248);g.clip();
    const sprays=[];
    for(let j=0;j<31;j++){
      const direction=rnd()*tau,rad=Math.sqrt(rnd()),rx=tile===2?72:89,ry=tile===0?66:83;
      const x=128+Math.cos(direction)*rad*rx,y=126+Math.sin(direction)*rad*ry;
      sprays.push({x,y,sz:span(13.2,31)*(1.17-.27*rad)});
    }
    // Loosely wet washes form the interior shapes; the broken margins are clusters of small leaves.
    for(const a of sprays){
      g.save();g.translate(left+a.x,a.y);g.rotate(span(-.36,.36));g.fillStyle="rgba(220,224,207,.27)";
      g.beginPath();g.ellipse(0,0,a.sz*.89,a.sz*.69,0,0,tau);g.fill();g.restore();
    }
    for(const a of sprays)for(let i=0;i<76;i++){
      const angle=rnd()*tau,r=Math.sqrt(rnd())*a.sz;
      const x=left+a.x+Math.cos(angle)*r,y=a.y+Math.sin(angle)*r*.83;
      const value=Math.floor(span(165,247));
      g.fillStyle="rgba("+value+","+(value+2)+","+Math.max(0,value-11)+","+span(.27,.77)+")";
      g.beginPath();g.ellipse(x,y,span(1.35,4.25),span(.68,2.32),span(-.84,.64),0,tau);g.fill();
    }
    g.restore();
  }
  const map=new SA(atlasCanvas);map.colorSpace=We;map.anisotropy=4;map.needsUpdate=true;
  const leafP=[],leafC=[],leafUv=[],leafI=[];
  const greens=[0x727e5f,0x889276,0x929780,0x7b8668,0x919679,0x9aa084,0x697d64];
  function frond(x,y,z,width,height,angle,hue,slot){
    const dx=Math.cos(angle)*width*.5,dz=Math.sin(angle)*width*.5,n=leafP.length/3;
    leafP.push(x-dx,y-height/2,z-dz,x+dx,y-height/2,z+dz,x+dx,y+height/2,z+dz,x-dx,y+height/2,z-dz);
    const left=(slot+.012)/3,right=(slot+.988)/3;
    leafUv.push(left,.015,right,.015,right,.985,left,.985);
    const c=rgb(hue);for(let j=0;j<4;j++)leafC.push(c.r,c.g,c.b);leafI.push(n,n+1,n+2,n,n+2,n+3);
  }
  function elm(x,dist,h,bushy){
    const z=fieldZ(x,dist),base=[x,.08,z],stem=[x+span(-.22,.22),h*.45,z+span(-.27,.26)],head=[stem[0]+span(-.32,.32),h*.84,stem[2]+span(-.2,.2)];
    const bark=dist>34?0x8d8972:0x7b765d;
    rail(base,stem,h*.022,bark);rail(stem,head,h*.015,bark);
    const branches=bushy?8:6;
    for(let j=0;j<branches;j++){
      const theta=j*tau/branches+span(-.33,.33),u=(j+.5)/branches,spread=h*(bushy?.31:.235)*span(.72,1.14);
      const fork=[x+(head[0]-x)*u,h*(.38+u*.38),z+(head[2]-z)*u];
      const end=[fork[0]+Math.cos(theta)*spread,h*(.68+u*.20)+span(-.3,.3),fork[2]+Math.sin(theta)*spread];
      const mid=lerp(fork,end,.57);mid[1]-=.26;
      rail(fork,mid,h*.0115,bark);rail(mid,end,h*.0068,bark);
      const hue=greens[Math.floor(rnd()*greens.length)],sz=h*span(.33,.51);
      frond(end[0],end[1]+sz*.12,end[2],sz*1.64,sz*1.18,theta*.32+span(-.32,.32),hue,Math.floor(rnd()*3));
      if(j%2===0)frond(end[0],end[1]+sz*.18,end[2],sz*1.36,sz*1.35,theta+.93,hue,(j+1)%3);
    }
    frond(head[0],h*.91,head[2],h*(bushy?.70:.53),h*.39,span(-.3,.3),greens[Math.floor(rnd()*greens.length)],1);
  }
  for(const [x,d,h] of [[86,19,5.3],[92.8,17.2,5.9],[96,19,5.1],[104.6,19.7,4.25],[113,21.9,4.85],[117,19.55,5.55],[125.7,17.9,5.1],[129,19.35,5.4]]){
    elm(x,d,h,true);
  }
  const groves=[[39,26],[55,26],[68,32],[77,18],[85,35],[95,31],[102,32],[121,32],[133,37],[145,23],[151,34],[54,53],[72,49],[87,56],[107,58],[127,55],[141,51],[161,52]];
  for(const [x,d] of groves){
    for(let k=0;k<4+Math.floor(rnd()*3);k++)elm(x+span(-4.2,4.2),d+span(-2.1,2.5),span(3.6,7.5),rnd()>.4);
  }
  // Low reed clumps interrupt the ditch banks; their small cross sections read edge-on.
  for(let i=0;i<180;i++){
    const x=span(43,152),d=22.6+2*Math.sin(x*.093+.8)+1.4*Math.sin(x*.21);
    const b=P(x,d+(i%2?.58:-.64),.075);
    for(let j=0;j<4;j++){const dx=span(-.15,.15),dz=span(-.12,.12);
      tri([b[0]-.038,b[1],b[2]],[b[0]+.038,b[1],b[2]],[b[0]+dx,span(.24,.53),b[2]+dz],0x8c9168);
    }
  }
  const geo=new Ee();geo.setAttribute("position",new te(positions,3));geo.setAttribute("color",new te(colors,3));geo.setIndex(indices);geo.computeVertexNormals();geo.computeBoundingSphere();
  const farm=new ie(geo,new Le({vertexColors:true,roughness:1,side:me}));farm.name="Beyond Hongqiao: field banks, yard walls and hamlet roofs";root.add(farm);
  const lg=new Ee();lg.setAttribute("position",new te(leafP,3));lg.setAttribute("color",new te(leafC,3));lg.setAttribute("uv",new te(leafUv,2));lg.setIndex(leafI);lg.computeBoundingSphere();
  const leaves=new ie(lg,new ZA({map,vertexColors:true,side:me,alphaTest:.29,depthWrite:true}));leaves.name="Mulberry and elm pigment washes";root.add(leaves);
  return {group:root};
}

/* Bian River, the woven timber Rainbow Bridge, and the barge lowering her mast.
   The museum's handscroll shows a pierless timber crossing and the crew working a grain boat. */
function installScrollCanal(ctx) {
  const scene=ctx.scene, waterLevel=-.37, halfWidth=5.1, bridgeX=108, bridgeZ=ctx.riverZ(bridgeX), pi=Math.PI, tau=2*pi;
  const V=(x,y,z)=>[x,y,z], mix=(a,b,v)=>a+(b-a)*v;
  function unit(x){return Math.max(0,Math.min(1,x));}
  function soft(t){t=unit(t);return t*t*(3-2*t);}
  function mod(t,n){return ((t%n)+n)%n;}
  const root=new xe();root.name="汴河 · 上土桥与漕船";scene.add(root);
  const wood=0x866644,cut=0xb39566,oak=0x624c35,dark=0x443d30,bamboo=0xb59c65,cord=0x76674a;
  const ochre=0xae9566, straw=0xb9ad80, linen=0xcdc3a3,indigo=0x6b796e;
  let seed=97031;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  const colors=new Map();function rgb(hex){if(!colors.has(hex)){const c=new _q(hex);colors.set(hex,[c.r,c.g,c.b]);}return colors.get(hex);}
  const inkMat=new Le({vertexColors:true,side:me,roughness:.96,metalness:0});
  function pen(){
    const ps=[],cs=[],ix=[];
    function point(p,h,k=1){const c=rgb(h);ps.push(p[0],p[1],p[2]);cs.push(c[0]*k,c[1]*k,c[2]*k);return ps.length/3-1;}
    function face(a,b,c,d,h,k=1){const first=point(a,h,k);point(b,h,k);point(c,h,k);if(d){point(d,h,k);ix.push(first,first+1,first+2,first,first+2,first+3);}else ix.push(first,first+1,first+2);}
    function rod(a,b,rad,col,n=7,tip=rad,ends=true){
      const axis=new P(b[0]-a[0],b[1]-a[1],b[2]-a[2]);if(axis.lengthSq()<1e-8)return;axis.normalize();
      const t=new P(Math.abs(axis.y)>.91?1:0,Math.abs(axis.y)>.91?0:1,0).cross(axis).normalize(),s=axis.clone().cross(t),ringA=[],ringB=[];
      for(let i=0;i<n;i++){const da=Math.cos(i*tau/n),db=Math.sin(i*tau/n),cx=t.x*da+s.x*db,cy=t.y*da+s.y*db,cz=t.z*da+s.z*db;
        ringA.push(V(a[0]+rad*cx,a[1]+rad*cy,a[2]+rad*cz));ringB.push(V(b[0]+tip*cx,b[1]+tip*cy,b[2]+tip*cz));}
      for(let i=0;i<n;i++){const j=(i+1)%n;face(ringA[i],ringA[j],ringB[j],ringB[i],col,.90+.15*(.5+.5*Math.cos(i*3/n)));
        if(ends){face(a,ringA[j],ringA[i],null,col===wood||col===oak?cut:col,.94);face(b,ringB[i],ringB[j],null,col===wood||col===oak?cut:col,1.04);}}
    }
    function box(x,y,z,w,h,d,col){
      const a=x-w/2,b=x+w/2,l=y-h/2,u=y+h/2,f=z-d/2,g=z+d/2;
      face(V(a,l,g),V(b,l,g),V(b,u,g),V(a,u,g),col);face(V(b,l,f),V(a,l,f),V(a,u,f),V(b,u,f),col,.95);
      face(V(a,u,g),V(b,u,g),V(b,u,f),V(a,u,f),col,1.03);face(V(a,l,f),V(b,l,f),V(b,l,g),V(a,l,g),col,.87);
      face(V(b,l,g),V(b,l,f),V(b,u,f),V(b,u,g),col,.91);face(V(a,l,f),V(a,l,g),V(a,u,g),V(a,u,f),col,.96);
    }
    function mesh(name,parent=root){
      const g=new Ee();g.setAttribute("position",new te(ps,3));g.setAttribute("color",new te(cs,3));g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();
      const m=new ie(g,inkMat);m.name=name;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
    }
    return {face,rod,box,mesh};
  }
  const waterGeometry=new Ee(),waterPositions=[],flow=[],waterIndex=[],waterLines=9;
  for(let x=-82;x<=322;x+=1){
    const z=ctx.riverZ(x);
    for(let i=0;i<waterLines;i++){const d=(i/(waterLines-1)*2-1)*(halfWidth+.035);
      waterPositions.push(x,waterLevel,z+d);flow.push(d);}
  }
  for(let i=0;i<waterPositions.length/3/waterLines-1;i++)for(let j=0;j<waterLines-1;j++){
    const a=i*waterLines+j,b=a+waterLines;waterIndex.push(a,a+1,b+1,a,b+1,b);}
  waterGeometry.setAttribute("position",new te(waterPositions,3));waterGeometry.setAttribute("aCanalEdge",new te(flow,1));
  waterGeometry.setIndex(waterIndex);waterGeometry.computeVertexNormals();waterGeometry.computeBoundingSphere();
  const clockU={value:0},bargeU={value:new ee(100,0)},towU={value:new ee(65,0)};
  const waterMat=new Le({color:0x88a9a6,roughness:.55,metalness:.035,side:me});
  waterMat.onBeforeCompile=s=>{
    s.uniforms.uCanalTime=clockU;s.uniforms.uCanalBarge=bargeU;s.uniforms.uCanalTow=towU;
    s.vertexShader="attribute float aCanalEdge; varying float vCanalEdge; varying vec2 vCanalWorld;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvCanalEdge=aCanalEdge;vCanalWorld=position.xz;");
    s.fragmentShader="uniform float uCanalTime; uniform vec2 uCanalBarge; uniform vec2 uCanalTow; varying float vCanalEdge; varying vec2 vCanalWorld;\n"+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=vCanalWorld; float t=uCanalTime;
      float depth=abs(vCanalEdge);
      float shore=smoothstep(2.8,5.12,depth+.15*sin(p.x*.61)+.075*sin(p.x*1.7));
      float glintPhase=vCanalEdge*11.6+.95*sin(p.x*.64+t*.23)+.46*sin(p.x*1.4)-t*.67;
      float brokenSky=pow(max(0.,cos(glintPhase)),19.)*smoothstep(.27,.87,sin(p.x*1.68+.73*sin(vCanalEdge*3.2)+t*.37));
      float reedShadow=smoothstep(3.5,4.95,depth)*(.5+.5*sin(p.x*2.1+sin(vCanalEdge*5.6+p.x*.7)-t*.35));
      float ink=sin(p.x*1.22+vCanalEdge*8.0+1.35*sin(p.x*.52+t*.29)-t*.98);
      float lap=pow(max(0.,ink),13.)*smoothstep(-.07,.81,sin(p.x*2.06-vCanalEdge*.54+t*.31));
      float silkWave=.5+.5*cos(vCanalEdge*2.15+sin(p.x*.36-t*.22));
      float under=exp(-pow((p.x-108.)/2.8,2.))*exp(-pow(vCanalEdge/5.4,4.));
      vec2 hull=(p-uCanalBarge)/vec2(4.5,1.3);vec2 tug=(p-uCanalTow)/vec2(2.5,.83);
      float contact=max(exp(-dot(hull,hull)*.89),exp(-dot(tug,tug)*1.03));
      diffuseColor.rgb*=mix(vec3(.67,.95,1.12),vec3(1.55,1.08,.78),shore);
      diffuseColor.rgb*=.95+.07*silkWave-.23*under-.25*contact-.08*reedShadow;
      diffuseColor.rgb+=lap*vec3(.051,.078,.074)*(1.-.48*shore);
      diffuseColor.rgb+=brokenSky*vec3(.085,.097,.088)*(.88-.43*shore)*(1.-.7*contact);
    `);
  };
  const water=new ie(waterGeometry,waterMat);water.name="汴河水面 · 细波与桥影";water.receiveShadow=true;root.add(water);
  function elevation(z){return .08+2.7*Math.sin(pi*unit((z+6.6)/13.2));}
  const bridge=pen();
  function B(x,y,z){return V(bridgeX+x,y,bridgeZ+z);}
  // Four woven longitudinal timber ribs. The abutments carry the thrust at the banks.
  for(const x of [-1.66,-.56,.56,1.66]){
    for(const side of [-1,1]){
      const d1=x>0?.08:-.08,a=B(x,.005,side*6.08),b=B(x,1.57,side*3.55),c=B(x+.14*d1,2.24,side*.49);
      bridge.rod(a,b,.183,oak,8,.174);bridge.rod(b,c,.178,wood,8,.157);
      bridge.rod(B(x+d1,.55,side*5.47),B(x+d1,2.14,side*2.04),.142,wood,8);
      bridge.rod(B(x-d1,1.42,side*3.87),B(x-d1,2.43,-side*.89),.128,oak,8);
      bridge.rod(B(x+d1,2.18,side*2.15),B(x+d1,2.43,-side*.92),.142,wood,8);
    }
  }
  for(const side of [-1,1]){
    const z=side*5.82;
    for(let i=0;i<3;i++)bridge.box(bridgeX,-.41+i*.23,bridgeZ+z,4.45-i*.12,.25,1.18,[0x787968,0x969780,0xb2ae95][i]);
    for(let i=0;i<4;i++)bridge.rod(B(-2.16,-.02+i*.135,z),B(2.16,-.02+i*.135,z),.096,oak,8);
  }
  const crossZ=[-5.46,-4.56,-3.54,-2.54,-1.41,0,1.41,2.54,3.54,4.56,5.46];
  for(const z of crossZ){
    const y=elevation(z)-.26;
    bridge.rod(B(-2.26,y,z),B(2.26,y,z),.115,wood,9);
    for(const x of [-1.69,1.69]){
      for(const dz of [-.055,0,.055])
        bridge.rod(B(x-.18,y+.075,z+dz),B(x+.18,y-.16,z+dz+.03),.017,cord,5);
      bridge.rod(B(x-.03,y-.22,z),B(x-.03,y+.14,z),.027,dark,6);
    }
  }
  const boardColors=[0xb79868,0xa78860,0xb79b70,0xbaa176,0xad9066];
  for(let i=0;i<76;i++){
    const a=-6.6+13.2*i/76,b=-6.6+13.2*(i+1)/76,ya=elevation(a),yb=elevation(b);
    bridge.face(B(-2.105,ya,a),B(-2.105,yb,b),B(2.105,yb,b),B(2.105,ya,a),boardColors[i%5]);
    for(const side of [-1,1])bridge.face(B(side*2.105,ya,a),B(side*2.105,yb,b),B(side*2.105,yb-.095,b),B(side*2.105,ya-.095,a),oak);
    if(i%2===0)bridge.rod(B(-2.09,ya+.002,a),B(2.09,ya+.002,a),.009,dark,4,.009,false);
  }
  for(const side of [-1,1]){
    const x=side*2.055;
    for(let n=0;n<14;n++){
      const z=-6.5+n,zz=z+1,y=elevation(z),yy=elevation(Math.min(zz,6.5));
      bridge.rod(B(x,y-.11,z),B(x,y+.68,z),.061,oak,6,.050);
      bridge.rod(B(x,y+.67,z),B(x,y+.73,z),.073,cut,6);
      if(n<13){for(const h of [.27,.59])bridge.rod(B(x,y+h,z),B(x,yy+h,zz),h>.4?.043:.027,wood,6);}
    }
  }
  for(const x of [-2.20,2.20])for(const z of [-6.03,6.03]){
    const y=elevation(z)-.12;
    bridge.rod(B(x,y,z),B(x,y+3.57,z),.073,0x9b7954,8,.041);
    for(let j=0;j<8;j++)bridge.rod(B(x,y+.52+j*.36,z),B(x,y+.70+j*.36,z),.061-j*.002,j%2?0xbab49c:0x8a6046,8);
    bridge.rod(B(x-.27,y+3.39,z),B(x+.27,y+3.39,z),.026,oak,6);
    bridge.rod(B(x,y+3.43,z),B(x,y+3.74,z),.071,0x97886a,8,.023);
    bridge.face(B(x-.11,y+3.34,z),B(x-.31,y+3.27,z+.05),B(x-.35,y+2.87,z+.10),B(x-.17,y+3.09,z+.02),linen);
  }
  function parasol(p,x,y,z,r,c){
    p.rod(V(x,y,z),V(x,y+1.73,z),.025,bamboo,6);
    const top=V(x,y+1.92,z),rim=[];
    for(let j=0;j<14;j++){const a=tau*j/14;rim.push(V(x+r*Math.cos(a),y+1.57+.025*Math.cos(a*7),z+r*Math.sin(a)));}
    for(let j=0;j<14;j++){const n=(j+1)%14;p.face(top,rim[j],rim[n],null,c,.88+.12*(j%4)/3);p.rod(top,rim[j],.009,bamboo,4,.007,false);}
  }
  // A pair of hawkers tuck under the outer rails: the bridge crown stays clear for travellers.
  for(const [x,z,shade] of [[-1.72,-4.13,0xae936a],[1.72,4.04,0xa29679]]){
    const y=elevation(z);
    bridge.box(bridgeX+x,y+.25,bridgeZ+z,.48,.12,.64,wood);
    for(const dx of [-.16,.16])for(const dz of [-.24,.24])bridge.box(bridgeX+x+dx,y+.105,bridgeZ+z+dz,.052,.21,.052,oak);
    parasol(bridge,bridgeX+x+Math.sign(x)*.24,y,bridgeZ+z+.20,.78,shade);
    for(const dz of [-.17,0,.17])bridge.rod(B(x,y+.32,z+dz),B(x,y+.43,z+dz),.09,straw,9,.108);
  }
  bridge.mesh("虹桥 · 编木拱肋、桥板和栏栅");
  function addMooring(p,x,side,wide=false){
    const z=ctx.riverZ(x)+side*halfWidth, length=wide?4.45:2.55;
    for(let j=0;j<Math.ceil(length/.215);j++){
      const xx=x-length*.5+j*.215+.11;
      p.box(xx,-.02,z-side*.32,.205,.082,.85,j%4?wood:oak);
    }
    for(const dx of [-length*.45,length*.45])for(const dz of [-.02,.67])
      p.rod(V(x+dx,-.66,z-side*dz),V(x+dx,.44,z-side*dz),.073,oak,8,.069);
    for(const dx of [-length*.41,length*.41])for(let i=0;i<3;i++)
      p.rod(V(x+dx,.23+i*.033,z-side*.66),V(x+dx,.25+i*.033,z-side*.66),.091,cord,8);
  }
  const wharf=pen();
  for(const [x,d,w] of [[43,-1,false],[55,1,false],[87,-1,true],[96,1,false],[125,1,true],[143,-1,false]])
    addMooring(wharf,x,d,w);
  // Short timber aprons keep the towpath open. Gear is set down in working groups
  // at each particular berth (grain weighing, sail repair, fish and oil jars).
  function dockSpace(origin,side,paint=wharf){
    function point(p){const x=origin+p[0];return V(x,p[1],ctx.riverZ(x)+side*(halfWidth-p[2]));}
    return {point,
      face:(a,b,c,d,h,k=1)=>paint.face(point(a),point(b),point(c),d?point(d):null,h,k),
      rod:(a,b,r,h,n=7,rr=r)=>paint.rod(point(a),point(b),r,h,n,rr),
      box:(x,y,z,w,h,d,hue)=>{const c=point(V(x,y,z));paint.box(...c,w,h,d,hue);}};
  }
  function flatCoil(k,x,y,z,r,width=0.020,turns=3.4,hue=cord){
    const n=Math.ceil(turns*15),lim=tau*turns;
    const pt=i=>{const f=i/n,a=f*lim,rad=r*(.18+.82*f);return V(x+rad*Math.cos(a),y+.012*Math.sin(a*2),z+rad*.76*Math.sin(a));};
    for(let i=0;i<n;i++)k.rod(pt(i),pt(i+1),width,hue,5);
    const last=pt(n),tail=V(last[0]+r*.57,y,last[2]+r*.16);
    k.rod(last,tail,width,hue,5);k.rod(tail,V(tail[0]+r*.36,y,tail[2]-.10),width*.91,hue,5);
  }
  function roundWare(k,x,y,z,r,rows,hue,detail){
    const N=14;
    for(let j=0;j<rows.length-1;j++){
      const row=(n,i)=>V(x+r*rows[n][1]*Math.cos(i*tau/N),y+rows[n][0],z+r*rows[n][1]*Math.sin(i*tau/N));
      for(let i=0;i<N;i++)k.face(row(j,i),row(j,i+1),row(j+1,i+1),row(j+1,i),hue,.88+.18*Math.pow(.5+.5*Math.sin(i*tau/N+.7),2));
    }
    const cap=rows[rows.length-1],rr=r*cap[1];
    for(let i=0;i<N;i++){
      const a=i*tau/N,b=(i+1)*tau/N;
      k.face(V(x,y+cap[0]-.012,z),V(x+rr*Math.cos(a),y+cap[0],z+rr*Math.sin(a)),V(x+rr*Math.cos(b),y+cap[0],z+rr*Math.sin(b)),null,detail);
    }
  }
  function ring(k,x,y,z,r,thick,hue,sy=1){
    for(let i=0;i<15;i++){const a=i*tau/15,b=(i+1)*tau/15;k.rod(V(x+r*Math.cos(a),y,z+r*sy*Math.sin(a)),V(x+r*Math.cos(b),y,z+r*sy*Math.sin(b)),thick,hue,5);}
  }
  function hamper(k,x,y,z,r,h,lid){
    roundWare(k,x,y,z,r,[[0,.75],[h*.16,.84],[h*.76,1],[h,1.03]],0xb09158,lid?0xbba16e:0x4e4c39);
    for(let n=0;n<5;n++)ring(k,x,y+h*(.14+n*.19),z,r*(.80+n*.054),.011,n%2?wood:ochre);
    for(let i=0;i<12;i++){
      const a=i*tau/12,b=a+.26;
      k.rod(V(x+.78*r*Math.cos(a),y+.02,z+.78*r*Math.sin(a)),V(x+r*Math.cos(b),y+h,z+r*Math.sin(b)),.009,bamboo,4);
    }
    ring(k,x,y+h+.014,z,r*1.03,.026,oak);
    if(lid){for(let n=-2;n<=2;n++)k.rod(V(x-r*.66,y+h+.023,z+n*r*.23),V(x+r*.66,y+h+.023,z+n*r*.23),.009,bamboo,4);}
  }
  function jar(k,x,y,z,r,h,hue,closed=true){
    roundWare(k,x,y,z,r,[[0,.56],[h*.16,.79],[h*.42,1],[h*.64,.98],[h*.80,.81],[h*.90,.53],[h*.96,.45],[h,.49]],hue,closed?0xb6a17f:0x524a3c);
    ring(k,x,y+h,z,r*.49,.018,closed?cord:hue);
    if(closed){for(const a of [.3,2.4,4.5]){
      const aa=a+.46;k.face(V(x,y+h+.01,z),V(x+r*.51*Math.cos(a),y+h-.012,z+r*.51*Math.sin(a)),V(x+r*.59*Math.cos(aa),y+h-.085,z+r*.59*Math.sin(aa)),null,linen);}}
  }
  function apron(k,start,end,width){
    for(let dx=start;dx<end;dx+=.221){const w=Math.min(.212,end-dx),rr=.023*Math.sin(dx*14);
      k.face(V(dx,.085+rr,-.12),V(dx+w,.085,-.12),V(dx+w,.072,width),V(dx,.072+rr,width),[0x8d7857,0x9f8861,0xb19a71,0x93805f][Math.floor((dx-start)*4.4)%4]);}
    for(const inW of [.12,width-.12])k.rod(V(start,-.045,inW),V(end,-.045,inW),.088,oak,7);
    for(let dx=start+.22;dx<end;dx+=1.36){
      k.rod(V(dx,-.7,width-.10),V(dx,.16,width-.10),.078,oak,7);
      k.rod(V(dx+.46,-.63,width-.11),V(dx-.05,.004,width-.11),.042,wood,6);
    }
  }
  function foldedSail(k,x,y,z,l,w,color){
    for(let n=0;n<5;n++){const left=x-l*.5+n*.018,right=x+l*.5-n*.018,zz=z+n*.042,yy=y+n*.040;
      k.face(V(left,yy,zz-w*.43),V(right,yy+.014,zz-w*.43),V(right-.08,yy+.064,zz+w*.45),V(left+.05,yy+.059,zz+w*.45),color,.90+.04*(n%3));
      k.face(V(left+.05,yy+.059,zz+w*.45),V(right-.08,yy+.064,zz+w*.45),V(right-.15,yy+.025,zz+w*.57),V(left+.10,yy+.023,zz+w*.56),color,.84);}
    for(const a of [-.31,.34]){
      const dx=x+l*a;k.rod(V(dx,y+.034,z-w*.48),V(dx,y+.224,z+w*.28),.014,cord,5);
      k.rod(V(dx,y+.224,z+w*.28),V(dx+.03,y+.185,z+w*.64),.016,cord,5);}
  }
  function oilRack(k,x,y,z){
    k.box(x,y+.53,z,1.95,.083,.66,wood);
    for(const dx of [-.80,.80])for(const dz of [-.24,.24])k.box(x+dx,y+.25,z+dz,.09,.51,.09,oak);
    k.rod(V(x-.83,y+.16,z),V(x+.83,y+.16,z),.035,wood,6);
    for(const [dx,dz,r,h,c] of [[-.62,.01,.18,.34,0x827956],[-.12,.08,.22,.41,0x816249],[.42,-.05,.22,.44,0x716d52],[.68,.19,.13,.27,0xa07c55]])
      jar(k,x+dx,y+.576,z+dz,r,h,c);
  }
  const grainDock=dockSpace(66.8,-1);
  apron(grainDock,-3.0,4.0,1.57);
  // Tall timber weighing frame: the grain pan hangs over the apron on three cords.
  for(const [dx,dz] of [[-.32,.42],[.37,.43],[.06,1.37]])
    grainDock.rod(V(dx,.08,dz),V(0,2.60,.87),.083,oak,8,.061);
  grainDock.rod(V(-.88,2.53,.86),V(1.06,2.44,.86),.068,wood,8,.049);
  for(const x of [-.08,-.03,.02,.07])grainDock.rod(V(x,2.45,.78),V(x+.018,2.63,.94),.024,cord,5);
  grainDock.rod(V(.85,2.39,.86),V(.85,1.87,.86),.018,cord,5);
  roundWare(grainDock,.85,1.63,.86,.16,[[0,.48],[.04,.90],[.18,1],[.24,.39]],0x655e4e,oak);
  const panCenter=grainDock.point(V(-.67,.79,.84));
  const panInk=pen(),panK={face:panInk.face,rod:panInk.rod,box:panInk.box};
  hamper(panK,0,0,0,.39,.22,false);
  for(let n=0;n<13;n++){const a=n*2.40,r=.27*Math.sqrt(n/13),x=Math.cos(a)*r,z=Math.sin(a)*r;
    panInk.rod(V(x,.16,z),V(x+.011,.21+.07*(1-r/.31),z),.056,straw,6,.044);}
  const panGroup=new xe();root.add(panGroup);panInk.mesh("秤盘里的散粮",panGroup);
  const weighTop=grainDock.point(V(-.68,2.50,.86)),rigColor=new Le({color:cord,roughness:1}),lineShape=new ye(.012,.012,1,5);
  const weighRopes=Array.from({length:3},()=>{const r=new ie(lineShape,rigColor);root.add(r);return r;});
  const ropeAxis=new P(0,1,0),ropeVector=new P();
  function weighGrain(t){
    const a=t*.55,h=.074*Math.sin(a)+.026*Math.sin(t*1.12);
    panGroup.position.set(panCenter[0]+.055*Math.sin(a*.74),panCenter[1]+h,panCenter[2]+.034*Math.cos(a));
    panGroup.rotation.z=.038*Math.sin(a*.77);
    for(let i=0;i<3;i++){
      const angle=tau*i/3,ax=panGroup.position.x+.37*Math.cos(angle),ay=panGroup.position.y+.22,az=panGroup.position.z+.37*Math.sin(angle);
      ropeVector.set(weighTop[0]-ax,weighTop[1]-ay,weighTop[2]-az);const len=ropeVector.length(),r=weighRopes[i];
      r.position.set((ax+weighTop[0])/2,(ay+weighTop[1])/2,(az+weighTop[2])/2);
      r.scale.y=len;r.quaternion.setFromUnitVectors(ropeAxis,ropeVector.multiplyScalar(1/len));
    }
  }
  for(const [x,z,r,h,lid] of [[-2.48,.60,.34,.55,true],[-1.83,1.08,.29,.47,true],[-2.53,1.13,.21,.31,false],[2.67,.63,.35,.68,true],[3.16,1.13,.31,.52,false]])
    hamper(grainDock,x,.09,z,r,h,lid);
  foldedSail(grainDock,1.57,.095,.49,1.40,.52,0x78877a);
  flatCoil(grainDock,-1.6,.103,.32,.28,.02,3.5);
  for(const [x,z,b,h,c] of [[3.42,.51,.22,.51,0x806b49],[3.73,.90,.15,.37,0x927757]])
    jar(grainDock,x,.09,z,b,h,c);
  // Near the bridge a fisherman repairs his seine over a bar, beside tubs and a short scull.
  const fishDock=dockSpace(99.0,-1);
  apron(fishDock,-1.58,1.53,1.10);
  for(const x of [-1.07,.45])fishDock.rod(V(x,.08,.78),V(x,1.17,.78),.047,wood,7);
  fishDock.rod(V(-1.27,1.14,.78),V(.62,1.14,.78),.038,bamboo,7);
  const netPoint=(n,row)=>V(-1.06+n*.143+(row%2?.064:0),1.12-row*.113-.07*Math.sin(n*.29)*row/4,.78+.045*row);
  for(let j=0;j<4;j++)for(let n=0;n<10;n++){
    fishDock.rod(netPoint(n,j),netPoint(n,j+1),.007,0x827e61,4);
    fishDock.rod(netPoint(n,j),netPoint(n+1,j+1),.007,0x827e61,4);
  }
  hamper(fishDock,.78,.09,.47,.31,.31,false);hamper(fishDock,-1.18,.10,.24,.25,.26,false);
  for(let n=0;n<8;n++){const x=.60+.12*(n%3),z=.38+.09*Math.floor(n/3);
    fishDock.face(V(x-.096,.37,z),V(x+.036,.42,z+.039),V(x+.103,.39,z),V(x+.023,.37,z-.038),n%2?0xa6ae91:0x818c7a);
    fishDock.face(V(x-.077,.39,z),V(x-.135,.405,z+.04),V(x-.126,.38,z-.04),null,0x858e79);}
  flatCoil(fishDock,-.15,.105,.31,.22,.014,3.2);
  const sailDock=dockSpace(125.0,1);
  apron(sailDock,-2.35,2.72,1.16);oilRack(sailDock,.83,.10,.56);
  for(const [x,z,r,h,c] of [[-1.24,.34,.28,.59,0x735741],[-1.78,.83,.31,.67,0x9c7951],[-1.89,.30,.20,.41,0x777c63],[2.25,.53,.32,.63,0x887252]])
    jar(sailDock,x,.098,z,r,h,c);
  foldedSail(sailDock,-.39,.10,.61,1.15,.35,0xbbaa83);
  const oarDock=dockSpace(142.0,-1);
  apron(oarDock,-1.36,1.83,1.04);
  for(const x of [-.86,1.11]){oarDock.rod(V(x,.09,.23),V(x,.71,.55),.043,wood,6);oarDock.rod(V(x,.09,.83),V(x,.71,.43),.043,oak,6);}
  for(let n=0;n<4;n++){const z=.30+n*.12;
    oarDock.rod(V(-1.18,.67,z),V(1.47,.67,z+.10),.026,bamboo,6);
    oarDock.face(V(.92,.68,z+.07),V(1.47,.68,z+.01),V(1.56,.675,z+.13),V(1.09,.675,z+.16),wood);}
  flatCoil(oarDock,-.80,.105,.41,.25,.019,3.2);
  wharf.mesh("纤道外侧的系舟石埠与栈板");
  const wakeMaterial=new ZA({color:0xd4d5b6,transparent:true,opacity:.32,depthWrite:false,side:me});
  function wake(parent,length,width){
    const verts=[];
    for(const side of [-1,1])for(const band of [0,1])for(let k=0;k<12;k++){
      const mark=u=>V(-length*.47-u*(length*.43+band*.84),0,side*(width*.31+(width*.34+band*.41)*u+.12*Math.sin(u*4.1)));
      const a=mark(k/12),b=mark((k+1)/12),c=[...b],d=[...a];c[2]+=(1-(k+1)/12)*.035*side;d[2]+=(1-k/12)*.035*side;
      verts.push(...a,...b,...c,...a,...c,...d);
    }
    const g=new Ee();g.setAttribute("position",new te(verts,3));const m=new ie(g,wakeMaterial);m.position.y=.025;m.name="船尾波痕";parent.add(m);return m;
  }
  function sack(p,x,y,z,length,height,breadth,shade){
    const rows=[[-.5,.18,.19],[-.36,.82,.74],[0,1,1],[.36,.83,.74],[.5,.19,.16]],rings=[];
    for(const [r,w,h] of rows){
      const ring=[];for(let j=0;j<10;j++){const a=j*tau/10;ring.push(V(x+r*length,y+height*.48+Math.sin(a)*height*.48*h,z+Math.cos(a)*breadth*.5*w));}rings.push(ring);}
    for(let r=0;r<rings.length-1;r++)for(let j=0;j<10;j++)p.face(rings[r][j],rings[r+1][j],rings[r+1][(j+1)%10],rings[r][(j+1)%10],shade,.93+.11*((j+1)%5)/5);
    for(const dx of [-.2,.2])for(let j=0;j<10;j++){const a=j*tau/10,b=(j+1)*tau/10;
      p.rod(V(x+dx*length,y+height*.48+Math.sin(a)*height*.47,z+Math.cos(a)*breadth*.463),V(x+dx*length,y+height*.48+Math.sin(b)*height*.47,z+Math.cos(b)*breadth*.463),.011,cord,4,.011,false);}
  }
  function cover(p,x0,x1,width,base,h,color){
    const hoop=(x,t,r=1)=>V(x,base+h*Math.sin(t)*r,Math.cos(t)*width*r);
    for(let i=0;i<13;i++){
      const a=pi*i/13,b=pi*(i+1)/13;
      p.face(hoop(x0,a),hoop(x1,a),hoop(x1,b),hoop(x0,b),color,.93+.105*Math.sin(a));
      for(let n=0;n<7;n++){const x=mix(x0,x1,n/6);p.rod(hoop(x,a,1.015),hoop(x,b,1.015),n===0||n===6?.024:.012,n===0||n===6?wood:bamboo,4,.014,false);}
      if(i%3===0)p.rod(hoop(x0,a,1.01),hoop(x1,a,1.01),.01,cord,4,.01,false);
    }
    for(const z of [-width,width]){p.rod(V(x0,base-.11,z),V(x1,base-.11,z),.041,wood,7);}
  }
  function makeBoat(name,length,beam,style){
    const holder=new xe();holder.name=name;root.add(holder);
    const p=pen(),half=length/2,w=beam*.5;
    // Transom, turn of the bilge, sheer and bow differ by the vessel's work.
    const profiles={
      grain:{free:.48,sections:[[-1,.38,.38],[-.89,.79,.24],[-.63,.96,.10],[-.27,1,.03],[.32,1,0],[.66,.91,.10],[.87,.60,.28],[1,.10,.51]],strakes:[0x413e32,0x574c37,0x766044,0x927552,0xac8d61]},
      tow:{free:.39,sections:[[-1,.49,.18],[-.76,.81,.08],[-.35,1,0],[.41,.98,0],[.76,.74,.12],[1,.12,.31]],strakes:[0x494735,0x60604b,0x766949,0x9e8967,0xaf9b72]},
      trap:{free:.25,sections:[[-1,.08,.25],[-.74,.63,.08],[-.35,.95,0],[.12,1,.02],[.68,.78,.19],[1,.045,.62]],strakes:[0x343b32,0x434b3c,0x5a5a43,0x6d6649,0x867858]},
      silk:{free:.42,sections:[[-1,.55,.25],[-.76,.94,.09],[-.36,1,0],[.34,1,.015],[.75,.73,.16],[1,.073,.48]],strakes:[0x3d4138,0x4c5146,0x6b5842,0x80674e,0xa9936b]},
      skiff:{free:.23,sections:[[-1,.045,.52],[-.80,.49,.20],[-.28,.91,0],[.24,1,0],[.71,.63,.16],[1,.043,.64]],strakes:[0x47483b,0x686248,0x817451,0x9f8964,0xb5a377]},
      oil:{free:.47,sections:[[-1,.79,.21],[-.77,.98,.08],[-.29,1,0],[.54,1,.02],[.86,.90,.15],[1,.59,.34]],strakes:[0x403c37,0x51463d,0x68554c,0x815f50,0xa17c5e]},
      ferry:{free:.28,sections:[[-1,.92,0],[-.76,1,0],[-.33,1,0],[.50,1,.01],[.83,.87,.11],[1,.58,.20]],strakes:[0x494d42,0x59604f,0x697058,0x878466,0xa49a77]}
    };
    if(style==="raft"){
      // A timber float has individual log heads, raised cross-ties and a removable sail screen.
      for(let i=0;i<9;i++){
        const z=(i-4)*beam/9,shift=.061*Math.sin(i*2.31),l=half-.07*(i%3);
        p.rod(V(-l+shift,.088,z),V(l+shift,.089,z),.104, i%3?0x82745b:0x9f8b63,9,.092);
        for(const dx of [-.92,.84])p.rod(V(dx,.19,z-.106),V(dx+.055,.19,z+.101),.018,cord,5);
      }
      for(const dx of [-1.34,-.45,.74,1.52])p.rod(V(dx,.20,-w),V(dx,.20,w),.067,wood,7);
      for(let i=0;i<7;i++){const z=(i-3)*.117;p.rod(V(-1.66,.32,z),V(.28,.32,z),.054,bamboo,7,.044);}
      p.rod(V(-.03,.28,-.52),V(-.13,1.41,-.5),.035,bamboo,6);
      p.rod(V(-1.62,.24,-.5),V(-1.72,1.17,-.5),.035,bamboo,6);
      p.face(V(-1.74,1.15,-.51),V(-.13,1.41,-.51),V(-.15,.85,.12),V(-1.72,.64,.12),0x9a9b74);
      p.mesh("缚杉小排 · 杉头、竹篙与偏搭席棚",holder);
      return {group:holder,deck:.22,wake:null,style};
    }
    const shape=profiles[style]||profiles.grain,profile=shape.sections,free=shape.free;
    const sides=[-1,1];
    function frame(row,side,v){
      const [tx,sw,rise]=row;
      return V(tx*half+tx*.102*v,-.14+(free+.14+rise)*v,side*sw*w*(.63+.37*v));
    }
    for(const side of sides)for(let j=0;j<profile.length-1;j++){
      for(let n=0;n<5;n++){
        const lo=n/5,hi=(n+1)/5;
        p.face(frame(profile[j],side,lo),frame(profile[j+1],side,lo),frame(profile[j+1],side,hi),frame(profile[j],side,hi),
          shape.strakes[n],.91+.065*((j+1)%3));
        if(n===1||n===3)p.rod(frame(profile[j],side,lo),frame(profile[j+1],side,lo),n===3?.016:.012,oak,5,.014,false);
      }
      p.rod(frame(profile[j],side,1),frame(profile[j+1],side,1),style==="grain"?.054:.041,wood,7);
    }
    for(const row of [profile[0],profile[profile.length-1]])p.face(frame(row,-1,0),frame(row,1,0),frame(row,1,1),frame(row,-1,1),wood);
    const top=style==="grain"?.45:style==="trap"||style==="skiff"?.22:style==="ferry"?.25:style==="oil"?.39:.34;
    const boards=Math.floor(length/.26);
    for(let j=1;j<boards-1;j++){
      const x=mix(-half,half,(j+.5)/boards),r=Math.abs(x/half);
      p.box(x,top-.035,0,length/boards-.014,.063,beam*Math.max(.20,1-Math.pow(r,3)*.88)*.90,j%4===0?0x99805a:0xa68e67);
    }
    if(style==="grain"){
      cover(p,-2.63,-1.0,.75,top+.12,.93,ochre);
      cover(p,-.85,.37,.715,top+.13,.91,straw);
      for(let j=0;j<3;j++)for(const side of sides)
        sack(p,.84+j*.60,top,side*.37,.57,.29,.50,j%2?linen:straw);
      for(const x of [1.12,1.73])sack(p,x,top+.235,0,.61,.29,.47,0xc7b88d);
      p.rod(V(1.98,top+.15,-.73),V(3.0,top+.15,-.73),.063,bamboo,8);
      p.box(-3.17,top+.09,0,.4,.13,1.38,wood);
      for(const z of [-.72,.72])p.rod(V(3.00,top,z),V(3.00,top+.63,z),.059,oak,7);
      p.rod(V(3.00,top+.58,-.73),V(3.00,top+.58,.73),.043,wood,7);
      p.box(.57,top+.115,-.76,.46,.22,.19,oak);
      // Rolled reed shutters, prow fender and work platform leave the mast's port-side sweep free.
      for(let n=0;n<5;n++){p.rod(V(-2.66,.77+n*.073,.70),V(-1.72,.77+n*.073,.70),.024,bamboo,6);}
      for(const x of [-2.65,-1.74])p.rod(V(x,.73,.70),V(x,1.11,.70),.021,oak,6);
      for(const z of [-.68,.68])p.rod(V(-4.35,.64,z*.84),V(-2.90,.58,z),.055,oak,7);
      for(let i=0;i<4;i++)p.box(-4.17+i*.28,.56,0,.25,.068,1.07+i*.064,wood);
      for(let j=0;j<2;j++){const x=2.24+j*.34;p.box(x,.56,-.28,.29,.27,.34,0x997d52);p.box(x,.565,-.28,.041,.276,.35,cord);}
      const fender=V(3.66,.60,.68);
      for(let j=0;j<11;j++){const a=tau*j/11,b=tau*(j+1)/11;
        p.rod(V(fender[0]+.18*Math.cos(a),fender[1]+.18*Math.sin(a),fender[2]),
          V(fender[0]+.18*Math.cos(b),fender[1]+.18*Math.sin(b),fender[2]),.038,cord,5);}
      for(const x of [-3.25,2.62])for(const z of [-.82,.82])p.rod(V(x,top,z),V(x,top+.27,z),.061,dark,7);
    } else if(style==="tow"){
      for(const x of [-.78,-.17,.44])for(const z of [-.24,.24])sack(p,x,top,z,.55,.22,.37,straw);
      cover(p,-1.68,-1.08,.46,top+.06,.49,indigo);
      p.rod(V(1.32,top,-.35),V(1.32,top+.46,-.35),.052,oak,7);
      p.rod(V(1.18,top+.39,-.35),V(1.50,top+.39,-.35),.047,wood,7);
    } else if(style==="trap"){
      // Inside the fishing punt, hoop traps taper toward a narrow reed funnel.
      for(const [x,r] of [[-.86,.25],[-.36,.21]]){
        for(let i=0;i<7;i++){const f=i/6,rr=r*(1-f*.74);for(let j=0;j<12;j++){
          const a=tau*j/12,b=tau*(j+1)/12;
          p.rod(V(x-.31+f*.62,top+.22+rr*Math.sin(a),rr*Math.cos(a)),V(x-.31+f*.62,top+.22+rr*Math.sin(b),rr*Math.cos(b)),.012,bamboo,4);}}
        for(let j=0;j<10;j++){const a=tau*j/10;p.rod(V(x-.31,top+.22+r*Math.sin(a),r*Math.cos(a)),V(x+.31,top+.22+r*.26*Math.sin(a),r*.26*Math.cos(a)),.011,cord,4);}
      }
      for(const z of [-.32,.32])p.rod(V(.51,top+.06,z),V(1.78,top+.70,z*.40),.029,bamboo,6);
      p.box(.42,top+.02,0,.18,.055,beam*.72,wood);
    } else if(style==="silk"){
      // A passenger cabin's flat brow, open sliding lattice, cushioned seat and board ramp.
      for(const x of [-1.35,.45])for(const z of [-.54,.54])p.rod(V(x,top,z),V(x,1.45,z),.041,oak,7);
      for(const sg of [-1,1]){
        p.face(V(-1.63,1.47,sg*.75),V(.76,1.47,sg*.75),V(.59,1.69,0),V(-1.5,1.69,0),0x59665b);
        p.rod(V(-1.63,1.46,sg*.75),V(.76,1.46,sg*.75),.039,0x6c5848,6);
        for(let j=0;j<5;j++)p.box(-1.25+j*.115,.88,sg*.54,.03,.72,.03,wood);
        p.box(-.96,.95,sg*.54,.65,.037,.044,wood);
        p.face(V(-.02,1.43,sg*.547),V(.47,1.43,sg*.547),V(.42,1.02,sg*.547),V(.15,1.15,sg*.547),0x72847d);
        p.box(-.43,top+.19,sg*.39,1.10,.095,.27,0x9c7a5a);
      }
      p.rod(V(1.17,top,.45),V(1.17,top+.64,.45),.041,wood,7);
    } else if(style==="skiff"){
      for(const x of [-.68,.17])p.box(x,top-.015,0,.19,.055,beam*.76,oak);
      p.rod(V(-1.45,top+.13,.29),V(-.54,top+.08,.39),.026,bamboo,6);
      hamper(p,-.89,top,.02,.24,.25,false);
    } else if(style==="oil"){
      for(const [x,z,r,h,col] of [[-.68,-.33,.25,.52,0x86724f],[-.13,.29,.31,.70,0x725246],[.48,-.28,.30,.67,0x807851],[.94,.33,.20,.52,0x5d6659],[1.48,-.19,.24,.58,0x977854]]){
        jar(p,x,top,z,r,h,col);ring(p,x,top+h*.29,z,r*.96,.016,cord);
      }
      for(const z of [-.51,.51]){p.rod(V(-1.92,top,z),V(-1.92,1.29,z),.037,wood,6);p.rod(V(-.71,top,z),V(-.71,1.44,z),.037,wood,6);}
      p.face(V(-2.15,1.25,-.69),V(-.55,1.43,-.69),V(-.58,1.58,.62),V(-2.12,1.41,.67),0xa89773);
      for(const x of [-1.86,-.98])p.rod(V(x,1.29,-.66),V(x,1.46,.63),.022,bamboo,6);
    } else if(style==="ferry"){
      for(const x of [-.95,-.20,.57])p.box(x,top+.08,0,.24,.11,beam*.80,wood);
      for(const z of [-w*.88,w*.88]){
        for(const x of [-1.18,.36,1.08])p.rod(V(x,top,z),V(x,top+.44,z),.036,wood,6);
        p.rod(V(-1.18,top+.39,z),V(1.09,top+.39,z),.029,bamboo,6);
      }
      p.box(-1.52,top+.035,0,.66,.07,beam*.80,0x9c9476);
    }
    p.mesh("抹桐油的板壳、篷箬和舱货",holder);
    return {group:holder,deck:top,wake:style==="grain"||style==="tow"?wake(holder,length,beam):null};
  }
  const grain=makeBoat("放桅过虹桥的漕船",9.35,2.05,"grain"), tug=makeBoat("纤挽小货舟",4.74,1.30,"tow");
  const mast=new xe();mast.name="绕桅座向艉放下的桅杆";mast.position.set(.57,.75,-.76);grain.group.add(mast);
  const mPen=pen();mPen.rod(V(0,-.17,0),V(0,4.32,0),.074,wood,9,.043);
  mPen.rod(V(-.18,.01,0),V(.19,.01,0),.073,oak,7);
  mPen.rod(V(.01,.46,.02),V(.04,3.75,.01),.056,bamboo,6,.038);
  for(const y of [.43,.86,1.29,1.72,2.15,2.58,3.01,3.44,3.74])mPen.rod(V(.028,y,-.018),V(.028,y+.055,-.018),.085,cord,7,.083);
  mPen.face(V(0,4.02,0),V(-.49,3.96,.056),V(-.33,3.88,.095),V(-.005,3.91,-.001),0xa17b59);
  mPen.mesh("桅、箍绳与短旗",mast);
  const cleat=pen();cleat.box(-3.39,.78,-.77,.14,.47,.14,wood);cleat.mesh("横桅时的木托",grain.group);

  // Two low working poses are painted separately from the standing atlas. The feet,
  // bent knee and planted seat remain fixed while hands and fabric move between frames.
  const lowWorkerArt=new Map();
  function workPrint(job,frame){
    const key=job+frame;if(lowWorkerArt.has(key))return lowWorkerArt.get(key);
    const cv=document.createElement("canvas");cv.width=236;cv.height=216;
    const g=cv.getContext("2d"),pull=Math.sin(frame*tau/8),boatwright=job==="wright";
    g.lineJoin="round";g.lineCap="round";g.strokeStyle="#554936";
    function path(d,fill,stroke="#564b3c",w=1.55){
      const p=new Path2D(d);g.lineWidth=w;if(fill){g.fillStyle=fill;g.fill(p);}if(stroke){g.strokeStyle=stroke;g.stroke(p);}
    }
    if(boatwright){
      path("M45 172 Q66 171 91 173 L99 183 L40 184 Z","#8b7553");
      path("M49 181 L57 181 L54 204 L50 205 Z M87 181 L92 180 L97 201 L92 202 Z","#71573f");
      path("M76 130 Q106 127 134 141 Q148 150 145 164 L128 194 L116 193 L124 162 L80 158 Q62 156 62 147 Z","#635f58");
      path("M69 143 Q84 140 101 146 L122 156 Q125 159 122 165 L116 187 L131 194 Q134 199 128 202 L106 198 Q102 196 103 190 L104 168 Q75 168 63 162 Z","#817b66");
      path("M115 187 L121 189 L128 192 L136 194 Q139 199 132 201 L111 197 Z","#bfaa83");
      path("M125 192 L135 194 Q147 196 143 200 Q138 205 126 202 L119 199 Z","#524d3f");
    }else{
      path("M61 146 Q70 143 99 150 L126 173 Q132 180 129 187 L119 196 L87 198 L81 190 L104 182 L77 167 Z","#7d7761");
      path("M78 143 Q94 137 118 146 L145 165 Q151 170 147 178 L134 190 L108 198 L96 194 L120 181 L128 172 L93 167 L76 163 Z","#6e7569");
      path("M64 159 Q84 165 98 179 L76 190 L51 191 L42 184 L53 177 Z","#868672");
      path("M46 181 L59 189 L48 195 L32 195 Q23 194 23 191 L33 188 Z","#4a4a40");
      path("M105 190 L112 195 L98 202 L82 201 Q77 200 78 197 L92 194 Z","#4b5047");
    }
    const fx=boatwright?99:109,fy=boatwright?54:71;
    const body=boatwright?"#8b8065":"#798478", shadow=boatwright?"#706649":"#526c61";
    path(boatwright?"M83 66 Q66 66 58 87 Q49 106 53 134 L51 150 Q68 157 87 157 L109 160 L107 139 L99 118 L116 106 L108 83 Z":"M91 82 Q76 81 65 98 Q57 114 52 136 L47 153 Q68 164 89 162 L111 171 L111 159 L101 138 L125 122 L122 102 Z",body);
    path(boatwright?"M62 90 Q54 112 57 145 Q74 153 82 150 L74 143 L74 126 Z":"M68 103 Q64 118 59 151 L78 155 L73 147 L77 126 Z",shadow,null);
    path(boatwright?"M82 72 L97 84 L104 94 L93 102 L85 97 L75 83 Z":"M91 87 L107 99 L118 104 L108 116 L94 106 L82 94 Z",boatwright?"#c0ac88":"#c1b394");
    path(boatwright?"M65 127 Q80 135 101 132 L104 140 Q84 143 61 136 Z":"M62 136 Q81 147 103 142 L107 150 Q88 154 58 146 Z",boatwright?"#69624d":"#846b50");
    g.save();g.translate(fx,fy);
    path("M-20 -16 Q-18 -34 1 -37 Q20 -38 27 -23 L27 -13 L33 -6 L28 -2 Q29 8 22 13 L12 16 L7 23 L-6 17 L-5 7 Q-20 2 -20 -16 Z","#c5a17b");
    path("M-3 -11 Q0 -18 6 -12 Q7 -2 0 -3 Z","#bc9670","#8e7056",1);
    path("M11 -17 Q17 -20 23 -17 M17 -12 L21 -12 M25 1 L29 0",null,"#62503d",1.6);
    if(boatwright){
      path("M-24 -12 Q-31 -29 -18 -37 Q-18 -51 -6 -53 Q6 -56 9 -44 Q27 -40 27 -24 L16 -26 Q7 -27 1 -18 L-6 -12 L-8 -1 L-15 -3 Z","#423e33");
      path("M-26 -20 Q-7 -28 26 -27 L28 -21 Q3 -24 -21 -13 L-27 -9 L-33 -12 Z","#777d6f");
      path("M15 5 Q21 10 27 4 Q26 15 20 19 L15 27 L12 15 Z","#756856");
    }else{
      path("M-25 -14 Q-23 -31 -10 -41 Q6 -47 18 -37 L29 -23 Q13 -29 2 -24 Q-9 -17 -12 -7 L-17 -10 L-20 2 L-35 13 L-31 1 L-40 4 Z","#68756d");
      path("M-19 -22 Q1 -39 21 -31 M-28 -5 L-19 -17",null,"#a49d7e",1.6);
      path("M21 7 L25 5 L22 12 L12 15",null,"#7a6650",1);
    }g.restore();
    const ex=boatwright?110:119,ey=boatwright?104:121;
    g.save();g.translate(ex,ey);g.rotate((boatwright?-.20:.04)+pull*.055);
    path("M-16 -12 Q-7 -19 3 -12 L15 -2 L27 9 L20 18 L4 10 L-12 5 Q-20 0 -16 -12 Z",body);
    path("M17 7 L30 13 L27 20 L18 18 Z","#c0ab87");
    path("M28 12 L45 15 L53 12 L60 12 L60 15 L54 18 L60 18 L60 20 L47 21 L27 19 Z","#cba880","#7e674e",1);
    if(boatwright){path("M45 18 L66 14 L74 20 L49 25 Z","#544a3a");path("M55 16 L55 9 L61 7 L63 15 Z","#74614b");}
    else {path("M58 14 Q71 5 84 9 Q98 13 105 22",null,"#857656",1.35);path("M55 12 L68 4",null,"#635f50",1.15);}
    g.restore();
    const far=boatwright?"M97 95 Q104 91 113 100 L125 111 L142 109 L147 113 L123 122 L103 114 Z":"M108 112 Q116 105 124 114 L137 128 L152 123 L157 128 L136 137 L118 127 Z";
    path(far,shadow,"#615b47",1.15);
    g.save();g.globalCompositeOperation="source-atop";
    for(let i=0;i<1200;i++){const x=(i*83.24)%236,y=(i*53.53)%216;g.fillStyle=i%2?"rgba(80,61,38,.075)":"rgba(232,216,174,.095)";g.fillRect(x,y,1.1,1.42);}
    g.restore();const texture=new SA(cv);texture.colorSpace=We;texture.userData={paperAspect:236/216,handRight:[.24,.40]};
    lowWorkerArt.set(key,texture);return texture;
  }
  const shipCrew=[];
  const costumeArt=typeof installScrollFigureArt==="function"?installScrollFigureArt(ctx):null;
  const riverCostumes={bow:"boatman",winch:"strawCarrier",helm:"reedCoat",guard:"middleman",tow:"fisher",
    weigh:"middleman",fan:"dyer",patron:"grandad",passenger:"silkCustomer",oil:"boatman",lift:"fisher"};
  function sailor(vessel,x,y,z,role,height,task,variant=0){
    const job=typeof variant==="string"?variant:vessel===grain?["bow","winch","helm","guard"][variant]:
      vessel===tug?"tow":role==="porter"?"weigh":"mender";
    const low=job==="wright"||job==="mender",style=riverCostumes[job];
    const viewMap=side=>low?workPrint(job,0):style&&costumeArt?costumeArt.get(style,side):Kc(role,side);
    const map=viewMap("front"),h=job==="mender"?1.0:height;
    const g=new Yt(map.userData.paperAspect*h,h,2,4);
    g.translate(0,h*.5,0);const mat=new Le({map,roughness:1,metalness:0,alphaTest:Un,side:me});
    const body=new ie(g,mat);body.name=task;body.position.set(x,y,z);body.castShadow=true;body.receiveShadow=true;
    vessel.group.add(body);const hand=new pe();body.add(hand);
    const rec={vessel,body,hand,kind:role,front:map,back:viewMap("back"),height:h,task,job,low,poseFrame:0,
      variant:Number.isFinite(variant)?variant:shipCrew.length,x,y,z,view:"front"};
    shipCrew.push(rec);return rec;
  }
  const bow=sailor(grain,3.29,.48,.37,"porter",1.43,"艏部撑篙",0);
  const wincher=sailor(grain,1.34,.45,-.59,"porter",1.42,"放桅手",1);
  const steerer=sailor(grain,-3.42,.48,.27,"hat",1.51,"艉部摇橹",2);
  sailor(grain,-.45,.45,.77,"man",1.34,"照看舱绳",3);
  const tugCrew=sailor(tug,1.10,.34,.17,"hat",1.39,"纤舟艄工",4);
  const weighStation={group:new xe()};weighStation.group.position.set(...grainDock.point(V(-.82,.089,.35)));root.add(weighStation.group);
  sailor(weighStation,0,0,0,"porter",1.42,"看秤分粮",2);
  const fishStation={group:new xe()};fishStation.group.position.set(...fishDock.point(V(.38,.085,.28)));root.add(fishStation.group);
  sailor(fishStation,0,0,0,"man",1.39,"埠前理网",3);
  // A circular palm fan projects beyond the rail during the seller's demonstration.
  function roundFan(p,x,y,z,r,col,tilt=0){
    const edge=(a)=>V(x+r*Math.cos(a),y+r*Math.sin(a)*1.08,z+tilt*Math.cos(a));
    for(let j=0;j<18;j++){const a=tau*j/18,b=tau*(j+1)/18;
      p.face(V(x,y,z),edge(a),edge(b),null,col,.93+.075*Math.sin(a+.3));
      p.rod(edge(a),edge(b),.013,0x827751,5);}
    for(let j=1;j<10;j++)p.rod(V(x,y-r*.82,z-.015),edge(pi*(j+.6)/11),.007,bamboo,4);
    p.rod(V(x,y-r*1.12,z),V(x,y-r*1.76,z),.021,0x876448,6);
    p.rod(V(x,y-r*1.72,z),V(x+.028,y-r*1.93,z+.024),.010,0x8f6952,4);
  }
  const fanTable=pen();
  for(const [dx,dz,r,col] of [[-.12,-.19,.135,0xb1aa7c],[0,.02,.16,0xd2be8d],[.13,.17,.135,0xa7b69c]])
    roundFan(fanTable,bridgeX-1.72+dx,elevation(-4.13)+.58,bridgeZ-4.13+dz,r,col,.025);
  fanTable.mesh("竹柄团扇",root);
  const fanPerson={group:new xe()};fanPerson.group.position.set(bridgeX-1.68,elevation(-4.83),bridgeZ-4.83);root.add(fanPerson.group);
  const seller=sailor(fanPerson,0,0,0,"woman",1.38,"桥头展示团扇","fan");
  const fanCast=new xe();fanCast.name="手中转动的素面蒲扇";root.add(fanCast);
  const display=pen();roundFan(display,0,.20,0,.19,0xc9b985,.014);display.mesh("扇骨与边绳",fanCast);
  const listenerStation={group:new xe()};listenerStation.group.position.set(bridgeX-1.13,elevation(-5.53),bridgeZ-5.53);root.add(listenerStation.group);
  sailor(listenerStation,0,0,0,"elder",1.32,"桥头选扇客","patron");

  const workingBoats={};
  const moored=[];
  for(const [name,x,side,len,wid,style,finish] of [
    ["篾篓捕鱼舢板",42,-1,3.95,1.13,"trap",.09],["缚杉木筏",55,1,4.42,1.56,"raft",-.12],
    ["开格座舱客渡",87,-1,5.12,1.52,"silk",.03],["桥边提罾柳叶舟",96,1,3.72,1.20,"skiff",.17],
    ["满装陶瓮的油船",125,1,5.62,1.67,"oil",-.09],["城湾平头渡板",143,-1,4.18,1.26,"ferry",.10]]){
    const vessel=makeBoat(name,len,wid,style),z=ctx.riverZ(x)+side*(halfWidth-wid*.58-.25);
    const derivative=ctx.riverZ(x+.5)-ctx.riverZ(x-.5);
    vessel.group.position.set(x,waterLevel+.008,z);vessel.group.rotation.y=-Math.atan(derivative)+finish;
    vessel.group.updateMatrixWorld(true);
    workingBoats[style]=vessel;
    if(style==="raft"){
      sailor(vessel,.74,vessel.deck,.13,"man",.99,"低坐刨木的筏匠","wright");
      const shavings=pen();
      for(let i=0;i<12;i++){const xx=1.00+Math.sin(i*3.21)*.24,zz=.12+.28*Math.cos(i*2.45);
        shavings.face(V(xx,vessel.deck+.12,zz),V(xx+.09,vessel.deck+.153,zz+.018),V(xx+.125,vessel.deck+.17,zz+.061),V(xx+.022,vessel.deck+.109,zz+.044),i%2?bamboo:straw);}
      shavings.mesh("木刨下的卷蜷薄屑",vessel.group);
    }else if(style==="silk"){sailor(vessel,-.15,vessel.deck+.11,.48,"woman",1.04,"帘边等候过渡的客人","passenger");}
    else if(style==="skiff")sailor(vessel,.16,vessel.deck,-.26,"porter",1.26,"弯身看罾的渔人","lift");
    else if(style==="oil")sailor(vessel,-len*.32,vessel.deck,.24,"man",1.32,"看守油瓮的船伙","oil");
    const local=new P(len*.39,vessel.deck+.10,side*wid*.32);vessel.group.localToWorld(local);
    const moor=pen(),far=V(x+(len>5?1.67:.94),.24,ctx.riverZ(x)+side*(halfWidth-.56));
    const mid=V((far[0]+local.x)*.5,(far[1]+local.y)*.5-.09,(far[2]+local.z)*.5);
    moor.rod(V(local.x,local.y,local.z),mid,.018,cord,5);moor.rod(mid,far,.018,cord,5);moor.mesh("船缆",vessel.group.parent);
    moored.push({vessel,y:vessel.group.position.y,seed:x});
  }
  // The small fishing skiff carries a counterbalanced lift net. The bag hangs level
  // under gravity while its bamboo lever tips independently around a real fulcrum.
  const netBoat=workingBoats.skiff,netBeam=new xe(),netBag=new xe(),netCatch=new xe();
  netBoat.group.add(netBeam,netBag);netBag.add(netCatch);
  netBeam.position.set(.76,1.04,-.17);
  const netTimber=pen();netTimber.rod(V(0,0,.76),V(0,0,-1.21),.033,bamboo,7,.024);
  netTimber.rod(V(0,-.011,.55),V(0,-.20,.55),.014,cord,5);
  netTimber.box(0,-.22,.55,.17,.11,.19,0x8c7d60);netTimber.mesh("罾杆和配重",netBeam);
  const bridle=pen(),netting=pen(),catchInk=pen(),pivot=pen();
  for(const sign of [-1,1])pivot.rod(V(.76+sign*.22,.36,-.17),V(.76,1.06,-.17),.041,oak,6);
  pivot.mesh("船头罾架",netBoat.group);
  const netW=.53;
  for(const sx of [-1,1])for(const sz of [-1,1]){
    bridle.rod(V(0,.54,0),V(sx*netW,0,sz*netW),.012,cord,5);
    netting.rod(V(sx*netW,0,sz*netW),V(-sx*netW,0,-sz*netW),.017,bamboo,5);
  }
  for(let j=0;j<8;j++)for(let i=0;i<8;i++){
    const pt=(u,v)=>V((u/8-.5)*netW*2,-.215*Math.sin(pi*u/8)*Math.sin(pi*v/8),(v/8-.5)*netW*2);
    if(j%2===0)netting.face(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),0x7c826b,.78);
    netting.rod(pt(i,j),pt(i+1,j),.0082,0x656955,4);
    netting.rod(pt(i,j),pt(i,j+1),.0082,0x656955,4);
  }
  // Faint, separated woven bands leave real holes without transparent sorting.
  bridle.mesh("抬网四股吊索",netBag);netting.mesh("有网眼的方罾",netBag);
  for(let j=0;j<3;j++){const xx=.11*(j-1),zz=.065*(j%2);
    catchInk.face(V(xx-.084,-.16,zz),V(xx+.034,-.10,zz+.028),V(xx+.098,-.15,zz),V(xx+.018,-.19,zz-.029),0xb8c1a1);
    catchInk.face(V(xx-.079,-.15,zz),V(xx-.137,-.105,zz+.026),V(xx-.13,-.18,zz-.029),null,0x8c9a86);}
  catchInk.mesh("网底小鱼",netCatch);
  const storyHand=new P();
  function dockStories(t){
    const q=mod(t+3.4,17.5);
    const lift=q<5.4?0:q<8.8?soft((q-5.4)/3.4):q<12.6?1:1-soft((q-12.6)/4.15);
    const angle=-.47+1.05*lift;netBeam.rotation.x=angle;
    netBag.position.set(.76,1.04+1.21*Math.sin(angle)-.54,-.17-1.21*Math.cos(angle));
    netBag.rotation.y=Math.sin(t*1.1)*.035;netCatch.visible=lift>.48;
    netCatch.rotation.z=.09*Math.sin(t*8.3)*lift;
    seller.hand.getWorldPosition(storyHand);fanCast.position.copy(storyHand);
    fanCast.rotation.set(.13*Math.sin(t*.9),seller.body.rotation.y+.83*Math.sin(t*1.6),.27+.18*Math.sin(t*2.3),"YXZ");
    ctx.canalEvent.netLift=lift;
  }
  function dynamicLine(parent,name,rad,color,segments,hasBlade=false){
    const mat=new Le({color,roughness:1});
    const shape=new ye(rad,rad,1,6),parts=[];
    for(let i=0;i<segments;i++){const m=new ie(shape,mat);m.name=name;m.castShadow=rad>.028;parent.add(m);parts.push(m);}
    const blade=hasBlade?new ie(new pt(.10,.48,.042),new Le({color:oak,roughness:1})):null;
    if(blade){blade.name="橹叶";blade.castShadow=true;parent.add(blade);}
    const dir=new P(),up=new P(0,1,0);
    return function(points){
      for(let i=0;i<segments;i++){
        const a=points[i],b=points[i+1];dir.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
        const len=dir.length(),mesh=parts[i];
        mesh.position.set((a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5);
        mesh.scale.y=Math.max(.001,len);if(len>.0001)mesh.quaternion.setFromUnitVectors(up,dir.multiplyScalar(1/len));
        if(blade&&i===segments-1){blade.position.set(b[0]-dir.x*.13,b[1]-dir.y*.13,b[2]-dir.z*.13);blade.quaternion.copy(mesh.quaternion);}
      }
    };
  }
  const cargoHalyard=dynamicLine(grain.group,"桅索",.020,cord,4);
  const mastStay=dynamicLine(grain.group,"活支索",.014,cord,3);
  const bowPole=dynamicLine(grain.group,"长篙",.031,bamboo,1);
  const sternOar=dynamicLine(grain.group,"长橹",.039,wood,1,true);
  const tugOar=dynamicLine(tug.group,"尾橹",.028,wood,1,true);
  const towLine=dynamicLine(root,"从纤舟连到岸上纤夫的牵索",.023,cord,5);
  function curve(a,b,sag,segments){
    const out=[];
    for(let i=0;i<=segments;i++){const u=i/segments;out.push(V(mix(a[0],b[0],u),mix(a[1],b[1],u)-sag*Math.sin(u*pi),mix(a[2],b[2],u)));}
    return out;
  }
  function shuttle(t,x0,x1,leg,turn,initial){
    const phase=mod(t+initial,2*(leg+turn)),start=phase<(leg+turn),local=phase%(leg+turn);
    if(local<leg){
      const f=local/leg,u=soft(f);
      return {x:mix(start?x0:x1,start?x1:x0,u),angle:start?0:pi,sign:start?1:-1,
        hauling:true,speed:Math.abs(x1-x0)*6*f*(1-f)/leg};
    }
    const a=(start?0:pi)+pi*soft((local-leg)/turn);
    return {x:start?x1:x0,angle:a,sign:Math.cos(a),hauling:false,speed:0};
  }
  function worldPoint(x,z,angle,v){
    const c=Math.cos(angle),s=Math.sin(angle);return {x:x+c*v[0]+s*v[2],y:v[1],z:z-s*v[0]+c*v[2]};
  }
  function channelHeading(x){return -Math.atan(ctx.riverZ(x+.5)-ctx.riverZ(x-.5));}
  function towBoat(t){
    const h=shuttle(t,61,76.4,35,7,13),z=ctx.riverZ(h.x)-1.72,angle=h.angle+channelHeading(h.x);
    const leadX=h.x+5.3*h.sign,lz=ctx.riverZ(leadX)-5.95;
    return {...h,z,angle,leader:{x:leadX,y:ctx.ground(leadX,lz),z:lz},progress:(h.x-61)/15.4,
      attachment:worldPoint(h.x,z,angle,V(2.10,waterLevel+.68,-.17))};
  }
  ctx.towBoat=towBoat;
  const event=ctx.canalEvent={phase:"approach",boatX:82.5,boatZ:0,mastAngle:0,underBridge:false,
    boatLength:9.35,crew:4,bridgeX,channelWidth:halfWidth*2,mastClearanceAtCrown:0,lastSound:null};
  function emit(kind,x,z){
    const detail={kind,x,z};event.lastSound=detail;
    window.dispatchEvent(new CustomEvent("scroll-river-sound",{detail}));
  }
  let lastPhase="",nextOar=1.1,nextTow=4.1,nextUnload=14.6,lastTime=-1;
  const wp=new P(),localHand=new P();
  function handInShip(entry){
    entry.hand.getWorldPosition(localHand);entry.vessel.group.worldToLocal(localHand);return [localHand.x,localHand.y,localHand.z];
  }
  function drawCrew(t,anglePercent,descending,underBridge){
    for(const c of shipCrew){
      const b=c.body,vessel=c.vessel.group;
      b.getWorldPosition(wp);
      const yaw=Math.atan2(ctx.camera.position.x-wp.x,ctx.camera.position.z-wp.z)-vessel.rotation.y;
      // Look and working direction are individual; glances turn to the lowering rig as it passes.
      const job=c.job,beat=Math.sin(t*(.80+c.variant*.087)+c.variant);
      const lean=job==="winch"?.05+.16*(descending||anglePercent>.32?1:.13)*(.52+.48*Math.sin(t*2.4)):
        job==="bow"?.07+.086*Math.sin(t*1.65):job==="helm"?.057*Math.sin(t*1.47):
        job==="weigh"?.075*Math.max(0,Math.sin(t*.65)):job==="lift"?.105+.10*(ctx.canalEvent?.netLift||0):
        job==="fan"?.024*Math.sin(t*1.6):c.low?.008*beat:.023*beat;
      const mirror=Math.sin(yaw)>.02?-1:1;
      const gaze=job==="helm"?-pi*.45:job==="weigh"?.106:job==="fan"?.60:job==="patron"?pi+.60:
        job==="passenger"?-.21:job==="lift"?pi:pi*.33;
      const side=Math.cos(yaw-gaze)<-.25?"back":"front";
      if(c.low){
        const f=Math.floor(mod(t*(job==="wright"?4.5:3.0)+c.variant,8));
        if(c.poseFrame!==f){c.poseFrame=f;b.material.map=workPrint(c.job,f);}
      }else if(c.view!==side){c.view=side;b.material.map=side==="front"?c.front:c.back;}
      const ducks=underBridge&&vessel===grain.group?job==="bow"?.86:.93:1;
      b.scale.set(mirror,ducks,1);b.rotation.set(0,yaw,0,"YXZ");b.rotateZ(lean*mirror);
      b.position.y=c.y+(job==="weigh"?.015*beat:job==="lift"?.026*Math.sin(t*1.12):0);
      const hand=b.material.map.userData.handRight??[.2,.46],w=b.material.map.userData.paperAspect*c.height;
      c.hand.position.set(hand[0]*w,hand[1]*c.height,.015);
      b.updateMatrixWorld(true);
    }
  }
  function update(t,dt=0){
    if(!Number.isFinite(t))return;
    if(t<lastTime){lastPhase="";nextOar=t+1;nextTow=t+3;nextUnload=t+8;}lastTime=t;
    const voyage=shuttle(t,82.5,135.5,53,9,12.3);
    const x=voyage.x,z=ctx.riverZ(x)+.15,angle=voyage.angle+channelHeading(x);
    grain.group.position.set(x,waterLevel+.008+.012*Math.sin(t*1.3),z);
    grain.group.rotation.set(.006*Math.sin(t*.93),angle,.004*Math.cos(t*1.23),"YXZ");
    grain.group.updateMatrixWorld(true);
    const distance=Math.abs(x-bridgeX),approaching=(bridgeX-x)*voyage.sign>=0;
    const flat=1-soft((distance-7.65)/8.25);
    const pitch=.034+1.505*flat;
    mast.rotation.z=pitch;mast.updateMatrixWorld(true);
    const underneath=distance<6.85;
    const phase=!voyage.hauling?"turning":underneath?"under-bridge":flat>=.999?"mast-down":flat>.002?(approaching?"lowering":"raising"):"cruising";
    const tow=towBoat(t);
    tug.group.position.set(tow.x,waterLevel+.012+.012*Math.sin(t*1.1+1.7),tow.z);tug.group.rotation.y=tow.angle;tug.group.updateMatrixWorld(true);
    for(const moor of moored){moor.vessel.group.position.y=moor.y+.012*Math.sin(t*.62+moor.seed);moor.vessel.group.rotation.z=.004*Math.cos(t*.75+moor.seed);}
    weighGrain(t);
    drawCrew(t,flat,phase==="lowering",underneath);dockStories(t);
    const tip=V(.57-4.01*Math.sin(pitch),.75+4.01*Math.cos(pitch),-.76);
    const pulling=handInShip(wincher);
    const hpoints=curve(tip,pulling,.052+.055*(1-flat),3);hpoints.push(V(1.97,.64,-.75));cargoHalyard(hpoints);
    mastStay(curve(V(.57-2.94*Math.sin(pitch),.75+2.94*Math.cos(pitch),-.76),V(-3.38,.85,-.78),.09+.23*flat,3));
    const bh=handInShip(bow),sh=handInShip(steerer),th=handInShip(tugCrew);
    const stroke=Math.sin(t*1.65),backStroke=Math.cos(t*1.47);
    bowPole([bh,V(3.22+1.37*stroke,.015+.10*Math.max(0,Math.sin(t*1.65+.75)),1.19+.27*Math.cos(t*1.65))]);
    sternOar([sh,V(-4.76-.63*backStroke,-.14+.14*Math.max(0,-backStroke),1.50+.63*Math.sin(t*1.47))]);
    tugOar([th,V(1.93+.37*stroke,-.04,1.06+Math.sin(t*1.65)*.29)]);
    const ta=tow.attachment,tl=tow.leader;
    towLine(curve(V(ta.x,ta.y+.012*Math.sin(t*1.1+1.7),ta.z),V(tl.x,tl.y+.94,tl.z),
      tow.hauling?.11+.08*Math.sin(t*1.3):.29,5));
    grain.wake.visible=voyage.speed>.14;tug.wake.visible=tow.speed>.13;
    clockU.value=t;bargeU.value.set(x,z);towU.value.set(tow.x,tow.z);
    Object.assign(event,{phase,boatX:x,boatZ:z,mastAngle:pitch,underBridge:underneath,
      mastClearanceAtCrown:underneath?2.18-(grain.group.position.y+.75+4.32*Math.cos(pitch)):0});
    if(lastPhase&&lastPhase!==phase){
      if(phase==="lowering")emit("lower-mast",x,z);
      if(phase==="under-bridge")emit("under-bridge",x,z);
      if(phase==="raising")emit("raise-mast",x,z);
    }
    if(t>=nextOar){nextOar=t+3.1;if(voyage.hauling)emit("oar",x,z);}
    if(t>=nextTow){nextTow=t+6.7;if(tow.hauling)emit("rope",tl.x,tl.z);}
    if(t>=nextUnload){nextUnload=t+13.75;emit("unload",125,ctx.riverZ(125)+4.8);}
    lastPhase=phase;
  }
  update(0,0);
  return {update};
}

/* Additional hand-painted residents. Preserve the embedded print's ink grain and
   paper soles, then tailor its outline, clothing, headwear and work implements. */
function installScrollFigureArt(ctx) {
  if(ctx.figureArt)return ctx.figureArt;
  const cellW=252,cellH=320,columns=8,figureH=294,footY=315;
  const designs={
    gardener:["woman","reed","wrap","greens","#637b62","#79774d",1.10,.94],
    goatherd:["man","knotted","vest","staff","#897158","#62634c",.88,.94],
    fieldGranny:["woman","wimple","smock","basket","#8c7064","#515f5d",1.13,.87],
    littleKite:["child","cords","tabard","kite","#818c8d","#a16b46",.99,.68],
    littleSister:["childAlt","ribbons","pleats","pinwheel","#a57779","#75875e",.93,.62],
    reedCoat:["hat","none","straw","coil","#69817a","#6d6957",1.1,1.01],
    boatman:["man","wrap","short","staff","#586d85","#726957",1.04,1.04],
    fisher:["cook","kerchief","vest","net","#647970","#8b775b",.90,.96],
    strawCarrier:["man","knotted","short","rolledMat","#8b8061","#677a7a",1.04,1.05],
    middleman:["man","wrap","vest","purse","#986a50","#555f66",1.18,1.00],
    inkScholar:["elder","scholar","robe","scroll","#738b8b","#4d6664",.92,1.10],
    messenger:["man","futou","short","satchel","#7b8493","#625d66",.83,1.04],
    matron:["fruitSeller","comb","pleats","fan","#9c7570","#647b69",.94,.99],
    teaSeller:["woman","kerchief","smock","pot","#687981","#958167",1.13,.93],
    dyer:["fruitSeller","wimple","wrap","cloth","#657a94","#9c735b",1.01,1.01],
    physician:["elder","roundcap","robe","gourd","#7c8270","#596459",1.16,1.02],
    peddler:["hat","none","short","frame","#8d745c","#606c70",.93,1.03],
    reedChild:["child","hood","short","reeds","#9a7656","#6d7d66",.94,.65],
    silkCustomer:["woman","pin","pleats","fan","#9e8485","#6e8580",.83,1.06],
    spiceDealer:["cook","roundcap","overcoat","scales","#82684d","#6c6254",1.06,1.04],
    scribe:["man","scholar","robe","book","#668386","#706c62",.90,1.10],
    loomGirl:["woman","ribbons","wrap","spindle","#6a7e95","#aa8468",.87,.97],
    grandad:["elder","roundcap","vest","cane","#8a7e61","#62665a",1.05,.91],
    tinker:["man","knotted","smock","tools","#8b7871","#545f68",1.13,.97]
  };
  const people=Object.keys(designs),rows=Math.ceil(people.length*2/columns),canvas=document.createElement("canvas");
  canvas.width=columns*cellW;canvas.height=rows*cellH;
  const textures=new Map();const sheet=new SA(canvas);sheet.colorSpace=We;sheet.anisotropy=4;
  const dyeRGB=hex=>[parseInt(hex.substr(1,2),16),parseInt(hex.substr(3,2),16),parseInt(hex.substr(5,2),16)];
  function mixColor(a,b,t){const ca=dyeRGB(a),cb=dyeRGB(b);return "#"+ca.map((v,i)=>Math.round(v*(1-t)+cb[i]*t).toString(16).padStart(2,"0")).join("");}
  // Canvas noise is shared by all new fabric and wicker pieces and follows the paper print.
  const fibers=document.createElement("canvas");fibers.width=fibers.height=96;
  const fg=fibers.getContext("2d"),pix=fg.createImageData(96,96);let grainSeed=573;
  for(let i=0;i<pix.data.length;i+=4){grainSeed=(Math.imul(grainSeed,1664525)+1013904223)>>>0;const v=(grainSeed>>>22)/1024;
    pix.data[i]=pix.data[i+1]=pix.data[i+2]=v>.52?249:64;pix.data[i+3]=Math.floor(12+Math.abs(v-.5)*86);}
  fg.putImageData(pix,0,0);
  const hinfo={
    hat:[.50,.50,.086,.085,.51,.51],man:[.50,.50,.076,.079,.50,.50],woman:[.50,.52,.069,.067,.50,.50],
    cook:[.638,.535,.088,.088,.49,.48],fruitSeller:[.384,.356,.082,.082,.33,.35],
    porter:[.75,.63,.080,.073,.52,.52],elder:[.565,.505,.073,.080,.50,.50],
    child:[.50,.50,.079,.08,.50,.50],childAlt:[.475,.57,.078,.08,.46,.52]
  };
  const ink="#544939",paper="#d8c39c",wood="#987345",straw="#bb9e6b";
  function painter(g){
    const pattern=g.createPattern(fibers,"repeat");
    function shape(path,color,border=ink,sw=1.1,rim=false){
      const outline=new Path2D(path);
      if(rim){g.strokeStyle=paper;g.lineWidth=sw+2.9;g.stroke(outline);}
      g.fillStyle=color;g.fill(outline);
      g.save();g.clip(outline);g.fillStyle=pattern;g.fillRect(-450,-450,900,900);g.restore();
      if(sw>0){g.strokeStyle=border;g.lineWidth=sw;g.stroke(outline);}
    }
    function line(path,color=ink,w=1){g.strokeStyle=color;g.lineWidth=w;g.stroke(new Path2D(path));}
    function ellipse(x,y,rx,ry,colour,border=ink,width=.9){
      g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=colour;g.fill();if(width>0){g.strokeStyle=border;g.lineWidth=width;g.stroke();}
    }
    return {shape,line,ellipse};
  }
  function headwear(g,pen,type,x,y,back,tone){
    const {shape,line,ellipse}=pen;g.save();g.translate(x,y);
    const dark=mixColor(tone,"#35352e",.65),light=mixColor(tone,"#e8d2a6",.54),base=mixColor(tone,"#d2bd95",.22);
    if(type==="scholar"||type==="futou"){
      const wide=type==="futou";
      if(wide)shape("M-13 -4 Q-22 -8 -37 -4 L-38 -1 Q-22 -3 -11 2 M13 -4 Q23 -8 38 -4 L39 -1 Q23 -3 11 2","#504b42",ink,.85,true);
      shape(wide?"M-18 3 Q-21 -5 -17 -13 Q-11 -26 2 -22 Q16 -24 18 -13 L17 3 Q1 -2 -18 3Z":"M-16 3 L-19 -18 Q-16 -23 -10 -23 L-9 -29 Q4 -32 11 -28 L15 -23 L19 -22 L17 4 Q1 0 -16 3Z",dark,ink,1.45,true);
      line("M-16 -2 Q-2 -6 16 -2",mixColor(dark,"#c5b394",.47),1.7);
      line("M-8 -20 Q-3 -18 1 -18 M8 -23 Q12 -18 11 -13",mixColor(dark,"#b7ac91",.38),.95);
    }else if(type==="roundcap"||type==="wrap"){
      shape(type==="roundcap"?"M-18 4 Q-19 -14 -9 -21 Q1 -28 13 -18 Q20 -9 18 4 Q0 0 -18 4Z":"M-18 4 Q-21 -7 -15 -17 Q-4 -23 9 -17 Q15 -18 19 -11 L19 1 Q2 -1 -18 4Z",dark,ink,1.35,true);
      shape("M-18 -3 Q0 -9 18 -5 L18 2 Q0 -2 -18 4Z",base,ink,.87);
      if(type==="wrap"){shape(back?"M-3 0 L5 -1 Q12 12 8 24 L3 21 Q4 10 -3 0Z":"M-15 0 Q-29 4 -24 21 L-18 17 -15 1Z",base,ink,1,true);
        line("M-12 -11 Q-3 -17 12 -11",light,1);}
      else line("M0 -22 Q5 -15 4 -7",light,.8);
    }else if(type==="kerchief"||type==="knotted"||type==="wimple"||type==="hood"){
      const pale=type==="kerchief"?"#c8b997":type==="wimple"?"#aba99b":type==="hood"?dark:base;
      if(type==="wimple"||type==="hood"){shape("M-18 -3 Q-21 10 -18 20 L-25 32 Q-11 29 -7 18 L-8 -2Z",pale,ink,1,true);
        if(back)shape("M-17 2 Q0 -3 16 3 L19 27 Q0 35 -17 25Z",pale,ink,1,true);}
      shape("M-20 4 Q-22 -9 -16 -15 Q-14 -25 -4 -24 Q9 -28 15 -17 Q20 -10 19 3 Q3 -8 -20 4Z",pale,ink,1.25,true);
      line("M-18 -1 Q-4 -10 12 -9 M-8 -19 Q-3 -16 0 -13",mixColor(pale,ink,.40),1.2);
      if(type!=="hood"){const side=back?1:-1;g.scale(side,1);
        shape("M13 -3 Q29 -11 29 -4 Q23 2 17 2 Q26 5 24 15 L17 10 15 3Z",pale,ink,1,true);}
    }else if(type==="reed"){
      shape("M-34 4 Q-29 -2 -15 -8 L-2 -23 Q9 -23 18 -9 Q35 -2 37 3 Q11 11 -34 4Z",straw,ink,1.2,true);
      line("M-31 3 Q0 9 33 2 M-23 .3 L-2 -18 23 2 M-9 4 L-1 -16 11 4","#927447",.85);
      if(!back)line("M-20 6 Q-8 27 1 30 Q12 22 22 6","#82694a",1);
    }else if(type==="comb"||type==="pin"||type==="ribbons"||type==="cords"){
      if(type==="ribbons"||type==="cords"){
        shape(back?"M-12 -8 Q-23 -14 -24 -10 Q-24 -4 -13 -4 L-21 12 -17 15 -8 -5Z":"M-14 -5 Q-23 -12 -26 -6 Q-25 -3 -18 -2 L-25 8 -22 9 -12 -3Z",base,ink,.8,true);
        if(type==="ribbons"){g.scale(-1,1);shape("M-12 -8 Q-23 -14 -25 -9 Q-23 -3 -15 -5 L-22 10 -19 12 -11 -4Z",base,ink,.8,true);}
      }else{
        line("M-23 -12 L16 -1","#493e32",3.2);line("M-22 -12 L16 -1","#b6965c",1.4);
        if(type==="comb")shape("M-20 -16 Q-33 -20 -29 -10 Q-27 -7 -22 -7 L-17 -11Z","#a28655",ink,.75,true);
        for(let i=0;i<3;i++)ellipse(-23+i*2.9,-10+i*.8,1.8,2.2,i%2?"#b6b3a0":"#c8a475",ink,.4);
      }
    }
    g.restore();
  }

  function clothing(g,pen,cut,x,y,w,back,upper,lower){
    const {shape,line}=pen;g.save();g.translate(x,y);g.scale(w,1);
    const edge=mixColor(upper,ink,.47),light=mixColor(upper,paper,.49),trim=mixColor(lower,paper,.43),shade=mixColor(lower,ink,.35);
    if(cut==="wrap"||cut==="pleats"){
      shape(cut==="pleats"?"M-19 64 Q-18 75 -22 92 L-39 170 Q-28 177 -18 171 Q-1 178 12 173 Q27 176 38 168 L22 86 18 65Z":"M-19 65 L20 65 Q23 90 24 101 L35 156 Q2 169 -34 157 L-24 101Z",lower,ink,1.4,true);
      const to=cut==="pleats"?169:156;
      for(let i=0;i<8;i++){const x0=-16+i*4.5;line("M"+x0+" 73 Q"+(x0*.94)+" 105 "+(x0*1.75)+" "+(to-Math.abs(x0)*.13),i%2?shade:trim,i%2?.9:.7);}
      if(!back){shape("M-20 65 Q-1 62 19 64 L17 71 -18 72Z",shade,ink,.9);
        shape("M-9 71 Q4 71 11 74 L7 93 3 88 4 75 -10 76Z",upper,ink,.7);}
      line("M-31 "+(to-4)+" Q0 "+(to+3)+" 31 "+(to-4),trim,.85);
    }
    if(cut==="smock"||cut==="overcoat"){
      if(!back){
        shape("M-13 15 Q-9 21 0 22 Q9 21 13 14 L18 47 16 67 26 121 Q2 128 -27 122 L-18 69 -17 45Z",cut==="smock"?mixColor(lower,paper,.32):upper,ink,1.12);
        line("M-16 63 Q0 66 18 61",shade,3.1);line("M-10 20 Q2 28 12 19",light,.8);
        if(cut==="overcoat")line("M-9 28 L7 54 4 111",shade,1.5);
      }else{
        line("M-18 12 L17 67 M17 12 L-18 67",trim,2.2);
        shape("M-21 63 Q0 67 20 63 L18 68 Q1 72 -21 69Z",shade,ink,.75);
      }
    }
    if(cut==="vest"||cut==="tabard"){
      shape(back?"M-20 8 Q-4 14 18 8 L22 28 17 62 23 85 Q0 89 -22 84 L-16 62 -22 24Z":
        "M-19 7 Q-14 6 -9 4 L-2 37 4 56 0 83 -22 88 -18 59 -22 25Z",mixColor(upper,lower,.36),ink,1.2);
      if(!back){
        shape("M10 3 L19 8 23 25 17 59 25 88 3 83 4 56 -2 37Z",mixColor(upper,lower,.3),ink,1.1);
        line("M10 7 L0 36 5 55",trim,2.0);line("M-13 10 L-3 40",trim,2.05);
      }
      line("M-18 60 Q0 65 18 59",edge,2);
      if(cut==="tabard")for(const k of [-9,1,11])line("M"+(k-2)+" 72 l2 -3 2 3 -2 3Z",trim,.85);
    }
    if(cut==="robe"){
      shape("M-19 65 L17 63 Q24 100 25 124 L34 164 Q15 173 -3 169 Q-23 172 -32 166 L-23 110Z",lower,ink,1.3,true);
      if(!back)line("M13 11 Q2 39 -13 64 L-16 106 -20 164",trim,2.3);
      line("M-18 65 Q-2 67 18 62",shade,3.2);
      for(const k of [-13,3,14])line("M"+k+" 75 Q"+(k-2)+" 121 "+(k*1.5)+" 162",shade,.92);
    }
    if(cut==="straw"){
      const pts=[];for(let i=0;i<=21;i++){const j=21-i,px=-42+j*4,py=60-Math.pow((j-10)/10,2)*23+4*Math.sin(j*2.1);pts.push("L"+px.toFixed(1)+" "+py.toFixed(1));}
      shape("M-17 2 Q0 9 17 2 Q36 17 45 42 "+pts.join(" ")+" Q-36 18 -17 2Z","#a89466",ink,1.4,true);
      for(let i=0;i<28;i++){const f=i/27,t=-1+2*f,ex=t*42,ey=54-t*t*19+3*Math.sin(i*1.3);
        line("M"+(t*14)+" 9 Q"+(t*24)+" 23 "+ex+" "+ey,i%3? "#8c7954":"#c4ae7e",.8);}
      line("M-18 7 Q-1 18 17 7","#736345",2.2);
    }
    if(cut==="short"){
      shape("M-23 58 Q-6 62 22 57 L22 64 Q0 70 -24 65Z",shade,ink,1);
      if(!back)shape("M12 64 Q22 62 18 73 L14 91 11 88 13 70 5 75Z",trim,ink,.65);
    }
    g.restore();
  }
  function accessories(g,pen,prop,hand,back,mid,primary,secondary){
    const {shape,line,ellipse}=pen;
    const strap=mixColor(primary,ink,.45),linen=mixColor(secondary,paper,.45);
    if(["gourd","satchel","purse","frame","rolledMat","tools"].includes(prop)){
      g.save();g.translate(mid,83);
      if(prop==="frame"||prop==="rolledMat"){
        if(back){
          if(prop==="frame"){
            shape("M-29 12 L24 11 29 77 Q0 88 -27 78Z","#a88a5e",ink,1.4,true);
            for(let k=-22;k<=20;k+=7)line("M"+k+" 16 L"+(k+3)+" 76","#7b6849",1.0);
            for(let k=20;k<=70;k+=7)line("M-25 "+k+" Q1 "+(k+6)+" 26 "+k,"#c1a273",1.3);
            for(const k of [-1,1])line("M"+(k*23)+" 79 L"+(k*26)+" -10",wood,3.7);
            shape("M-29 10 Q-24 1 -20 4 Q-9 -3 -3 4 Q4 -2 11 4 Q21 1 30 9 L28 18 -28 17Z",linen,ink,1.0,true);
          }else{
            g.rotate(-.18);shape("M-36 19 Q-40 11 -36 3 Q-32 -2 -18 1 L37 5 Q44 11 38 23 Q34 29 26 28Z","#b69a6d",ink,1.6,true);
            for(const k of [-20,19])line("M"+k+" 2 Q"+(k+6)+" 14 "+k+" 26",strap,3);
            ellipse(-34,12,5.4,10.3,"#bba57a");ellipse(-34,12,2.8,6.6,"#a18b64");
          }
        }else{line("M-16 4 Q-21 26 -14 53 M18 4 Q12 25 17 47",strap,3.7);}
      }else{
        const side=back?-1:1;g.scale(side,1);line("M-16 8 Q-4 37 19 74",strap,3.5);line("M-15 7 Q-2 38 20 73",linen,.65);
        if(prop==="gourd"){
          line("M17 68 L25 91",wood,1.1);shape("M23 89 Q31 84 32 91 L28 95 Q39 99 38 108 Q37 117 28 118 Q17 118 17 108 Q16 99 23 96Z","#af8554",ink,1.2,true);
        }else if(prop==="tools"){
          shape("M12 70 Q26 68 33 70 L34 101 Q21 108 9 101Z","#847156",ink,1.15,true);
          for(let k=0;k<3;k++)line("M"+(15+k*6)+" 79 L"+(12+k*9)+" "+(59+k*2),k%2?wood:ink,2.8);
        }else{
          shape(prop==="satchel"?"M11 69 L39 71 38 96 Q23 101 8 93Z":"M15 72 Q25 68 31 73 Q34 78 35 90 Q24 98 14 90 Q12 81 15 72Z",linen,ink,1.15,true);
          line("M13 73 Q24 83 36 74",strap,1.25);
        }
      }g.restore();return;
    }
    g.save();g.translate(hand.x,hand.y);
    const sign=hand.x>=mid?1:-1;g.scale(sign,1);
    if(prop==="staff"||prop==="cane"){
      shape(prop==="staff"?"M2 -48 L5 -51 8 -49 5 -10 8 87 5 93 3 91 1 0Z":"M0 4 Q5 -6 12 -3 Q17 0 14 7 L11 8 Q11 1 6 2 L10 73 8 84 6 85 5 72Z",wood,ink,.85,true);
    }else if(prop==="fan"){
      line("M2 4 L14 -24",wood,2);
      shape("M10 -20 Q-4 -27 0 -38 Q4 -49 17 -50 Q32 -49 36 -37 Q39 -23 23 -19 Q16 -17 10 -20Z","#c5b593",ink,1.0,true);
      line("M13 -20 Q19 -30 18 -46 M9 -26 q6 -4 10 -2 M19 -34 q4 -4 10 -4","#8b9179",.95);
    }else if(prop==="book"||prop==="scroll"||prop==="cloth"){
      g.rotate(-.16);if(prop==="scroll"){
        shape("M-3 -6 L23 -16 Q28 -14 25 -10 L1 0Z","#d5c59e",ink,.9,true);line("M8 -10 l3 5",strap,2.2);
      }else{
        shape(prop==="book"?"M-6 -4 L21 -10 25 1 -1 8Z":"M-7 -2 Q4 -8 23 -8 L30 -3 8 4Z",prop==="book"?"#737d83":primary,ink,1,true);
        shape(prop==="book"?"M-1 8 L25 1 25 4 -1 11Z":"M-6 0 L8 4 30 -3 31 1 8 8 -6 4Z",linen,ink,.7);
      }
    }else if(prop==="basket"||prop==="greens"||prop==="net"){
      line("M1 3 Q14 2 20 23 M1 3 Q-3 9 -3 23",wood,1.65);
      const net=prop==="net";
      shape(net?"M-4 21 Q6 25 22 21 L19 48 Q6 55 -3 43Z":"M-6 20 Q7 17 23 21 L18 37 Q6 43 -2 35Z",net?"#919781":"#ae8e5d",ink,1.2,true);
      if(prop==="greens"){
        for(let k=0;k<7;k++){const px=-3+k*3.5;shape("M"+px+" 21 q-6 -9 -3 -11 q6 1 7 11Z",k%2?"#83916c":"#687655",ink,.5);}
      }
      for(let i=0;i<4;i++){line("M"+(-2+i*6)+" 23 l-2 13",wood,.65);line("M-3 "+(24+i*3)+" q13 4 23 0",wood,.75);}
      if(net){line("M3 25 l13 18 M10 24 l10 15 M18 25 l-9 23",ink,.65);}
    }else if(prop==="pot"){
      shape("M-2 -5 Q3 -10 11 -8 L14 -5 Q21 -2 20 8 Q14 16 3 12 Q-3 10 -4 2 L-11 -5 -8 -7 -3 -1Z","#879587",ink,1.05,true);
      line("M17 -3 Q26 -8 25 0 Q25 7 20 7",ink,1.6);ellipse(7,-8,4,.95,linen,ink,.5);
    }else if(prop==="coil"){
      for(let k=0;k<3;k++){g.beginPath();g.ellipse(7+k*1.2,11+k*.8,7+k,12+k,.17,0,Math.PI*2);g.strokeStyle=k===1?"#aa8f60":wood;g.lineWidth=1.7;g.stroke();}
    }else if(prop==="kite"){
      line("M0 2 Q16 -19 26 -54",wood,.8);
      shape("M16 -62 L30 -77 43 -61 30 -45Z","#b48868",ink,.9,true);
      shape("M16 -62 L30 -77 30 -61Z","#b3ad8c",ink,.5);
      line("M16 -62 L43 -61 M30 -77 L30 -45 M30 -44 q8 7 3 13",wood,.8);
    }else if(prop==="pinwheel"){
      line("M2 4 L15 -26",wood,1.65);
      for(let i=0;i<4;i++){g.save();g.translate(15,-29);g.rotate(i*Math.PI/2);shape("M0 0 L-2 -13 10 -10 6 -4Z",[primary,"#b2a17c",secondary,"#9b7775"][i],ink,.65,true);g.restore();}
    }else if(prop==="reeds"||prop==="spindle"||prop==="scales"){
      if(prop==="scales"){line("M2 -4 L20 -7 M15 -9 l5 0 M18 -7 l-2 13 M18 -7 l8 11 M11 8 Q18 13 28 5",ink,1.35);}
      else if(prop==="spindle"){line("M1 -6 L8 30",wood,1.35);ellipse(7,18,5.3,2.2,"#ad9171");line("M6 14 Q15 4 7 -4",linen,.85);}
      else for(let i=0;i<6;i++){line("M2 7 Q"+(i*4)+" -6 "+(i*5)+" "+(-19-i*2),"#818858",1.45);}
    }
    g.restore();
  }

  const profiles={
    man:["goatherd","boatman","middleman","messenger","scribe","tinker"],
    woman:["gardener","fieldGranny","dyer","silkCustomer","loomGirl","teaSeller"],
    elder:["fieldGranny","grandad","inkScholar","physician"],
    hat:["reedCoat","strawCarrier","peddler","goatherd"],porter:["strawCarrier","boatman","peddler","middleman"],
    cook:["fisher","teaSeller","spiceDealer","tinker"],fruitSeller:["dyer","matron","teaSeller","silkCustomer"],
    child:["littleKite","reedChild"],childAlt:["littleSister","reedChild","littleKite"]
  };
  const regional=[
    ["gardener","goatherd","fieldGranny","littleKite","reedChild","grandad","strawCarrier","tinker"],
    ["reedCoat","boatman","fisher","strawCarrier","middleman","peddler","reedChild","fieldGranny"],
    ["matron","inkScholar","fisher","littleSister","physician","teaSeller","reedCoat","peddler"],
    ["dyer","loomGirl","teaSeller","middleman","grandad","spiceDealer","littleKite","tinker"],
    ["messenger","peddler","scribe","silkCustomer","middleman","strawCarrier","inkScholar","littleSister"],
    ["scribe","spiceDealer","silkCustomer","matron","physician","loomGirl","messenger","dyer"]
  ];
  const sideNames=["front","back"];
  function layout(style,side){
    const spec=designs[style],role=spec[0],source=Kc(role,side),isBack=side==="back";
    const profile=hinfo[role],aspect=source.userData.paperAspect;
    const index=people.indexOf(style)*2+(isBack?1:0),ox=index%columns*cellW,oy=Math.floor(index/columns)*cellH;
    const oldWidth=figureH*aspect,w=spec[6],hTop=footY-figureH;
    function form(v){
      const shoulder=Math.exp(-Math.pow((v-.32)/.19,2)),hem=Math.exp(-Math.pow((v-.73)/.20,2));
      const extra=spec[2]==="straw"?.10:spec[2]==="short"?-.065:spec[2]==="robe"?.04:0;
      const wide=oldWidth*(1+(w-1)*(.27+shoulder*.73)+hem*extra);
      const lean=style==="grandad"||style==="fieldGranny"?Math.pow(1-v,1.35)*4.4:0;
      return {wide,left:cellW/2-wide/2+lean};
    }
    function loc(u,v){const a=form(v);return{x:a.left+u*a.wide,y:hTop+v*figureH};}
    const hand=(key)=>{const xy=source.userData[key];if(!xy)return loc(.66,.56);return loc(.5+xy[0],1-xy[1]);};
    const y=profile[isBack?3:2],head=loc(profile[isBack?1:0],y);
    const center=loc(profile[isBack?5:4],.40).x;
    return {source,index,ox,oy,form,loc,head,center,hand,isBack};
  }
  for(const style of people)for(const side of sideNames){
    const a=layout(style,side),t=sheet.clone();
    t.name="Bianjing print / "+style+" / "+side;
    t.repeat.set(cellW/canvas.width,cellH/canvas.height);t.offset.set(a.ox/canvas.width,1-(a.oy+cellH)/canvas.height);
    const palm=key=>{const h=a.hand(key);return [h.x/cellW-.5,1-h.y/cellH];};
    t.userData={paperAspect:cellW/cellH,role:designs[style][0],style,side,handRight:palm("handRight"),handLeft:palm("handLeft")};
    textures.set(style+":"+side,t);
  }
  const swatch=document.createElement("canvas");swatch.width=cellW;swatch.height=cellH;
  const g=swatch.getContext("2d",{willReadFrequently:true}),all=canvas.getContext("2d");
  function paintCell(style,side){
    const spec=designs[style],[role,cap,cut,prop,upper,lower,w]=spec,a=layout(style,side);
    const {source,form,head,hand,isBack,center}=a,image=source.source.data;
    const sw=Math.round(source.repeat.x*image.width),sh=Math.round(source.repeat.y*image.height);
    const sx=Math.round(source.offset.x*image.width),sy=Math.round((1-source.repeat.y-source.offset.y)*image.height);
    const bodyTop=footY-figureH;
    g.clearRect(0,0,cellW,cellH);
    for(let row=0;row<figureH;row++){
      const v=row/figureH,span=form(v);
      g.drawImage(image,sx,sy+v*sh,sw,sh/figureH,span.left,bodyTop+row,span.wide,1.015);
    }
    const data=g.getImageData(0,0,cellW,cellH),buf=data.data,up=dyeRGB(upper),low=dyeRGB(lower);
    const right=hand("handRight"),left=hand("handLeft");
    for(let y=bodyTop+Math.floor(figureH*.225);y<footY-7;y++)for(let x=1;x<cellW-1;x++){
      const i=(y*cellW+x)*4;if(buf[i+3]<30)continue;
      const r=buf[i],green=buf[i+1],b=buf[i+2],lum=.30*r+.55*green+.15*b,v=(y-bodyTop)/figureH;
      if(lum<55||lum>215)continue;
      const skin=r>green+19&&green>b+14&&r>150;
      if(skin&&(v>.81||(Math.abs(x-right.x)<14&&Math.abs(y-right.y)<19)||(Math.abs(x-left.x)<14&&Math.abs(y-left.y)<19)))continue;
      const target=v<.46?up:low,shade=Math.max(.35,Math.min(1.54,lum/131));
      const weight=Math.min(.79,.21+(lum-50)/100);
      for(let c=0;c<3;c++)buf[i+c]=buf[i+c]*(1-weight)+target[c]*shade*weight;
    }
    g.putImageData(data,0,0);g.lineJoin="round";g.lineCap="round";
    const pen=painter(g);
    clothing(g,pen,cut,center,bodyTop+figureH*.221,Math.min(1.22,Math.max(.88,w)),isBack,upper,lower);
    headwear(g,pen,cap,head.x,head.y,isBack,upper);
    const anchor=hand(spec[3]==="pot"||spec[3]==="book"?"handLeft":"handRight");
    accessories(g,pen,prop,anchor,isBack,center,upper,lower);
    all.drawImage(swatch,a.ox,a.oy);
  }
  let ready=false;
  const prepared=YE().then(()=>{
    for(const style of people)for(const side of sideNames)paintCell(style,side);
    sheet.needsUpdate=true;for(const t of textures.values())t.needsUpdate=true;ready=true;
  });
  function choose(role,zone,id,fixed){
    const options=profiles[role];if(!options)return role;
    if((!fixed&&id%7===3)||(fixed&&id%11===5))return role;
    const inArea=options.filter(item=>regional[zone].includes(item));
    const set=inArea.length&&id%4!==1?inArea:options;
    const pick=(((id+1)*131+zone*17+Math.floor(id/3)*7)>>>0)%set.length;
    return set[pick];
  }
  const api={choose,all:people,get ready(){return ready;},prepared,
    get(style,side){return textures.get(style+":"+side)??Kc(style,side);},
    batch(style){return designs[style]?"tailored":IE(style);},
    base(style){return designs[style]?.[0]??style;},scale(style){return designs[style]?.[7]??1;}
  };
  ctx.figureArt=api;return api;
}

/* Residents, pack animals and small encounters along the Bian River scroll.
   Character prints come from the original embedded costume atlas. */
function installScrollPopulation(ctx) {
  const root=new xe(); root.name="People and working animals of the scroll";ctx.scene.add(root);
  const tau=Math.PI*2,halfPi=Math.PI/2;
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),mix=(a,b,u)=>a+(b-a)*u;
  const mod=(n,d)=>((n%d)+d)%d;
  const yawToward=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
  const ease=(a,b,dt,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*(1-Math.exp(-dt*k));
  const road=(x,z=0)=>({x,z:ctx.roadZ(x)+z});
  const floor=(p)=>ctx.ground(p.x,p.z);
  const figures=[],animals=[],caravans=[],tasks=[],ropes=[],fittings=[],families=[];
  const art=installScrollFigureArt(ctx);
  const printBuckets=new Set();
  let seed=87011;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  const colorCache=new Map();
  function tint(hex){let value=colorCache.get(hex);if(!value){const c=new _q(hex);value=[c.r,c.g,c.b];colorCache.set(hex,value);}return value;}
  const paint=new Le({vertexColors:true,roughness:.96,side:me});
  paint.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vPelt;")
      .replace("#include <begin_vertex>","#include <begin_vertex>\nvPelt=position;");
    s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vPelt;")
      .replace("#include <color_fragment>",`#include <color_fragment>
        vec2 paper=vPelt.xy*vec2(112.,155.)+vPelt.z*vec2(18.,35.);
        vec2 at=floor(paper);
        float grain=fract(sin(dot(at,vec2(27.71,61.17)))*4711.31);
        float aa=1.-smoothstep(.36,1.5,length(fwidth(paper)));
        float wash=sin(vPelt.x*10.9+vPelt.y*7.3+sin(vPelt.z*9.2))*.018;
        diffuseColor.rgb*=1.+wash+(grain-.5)*.14*aa;`);
  };
  paint.customProgramCacheKey=()=>"silk-scroll-painted-animal-hide-1";
  function pen(){
    const positions=[],colors=[],indices=[];
    function point(p,c,s=1){positions.push(...p);const rgb=tint(c);colors.push(rgb[0]*s,rgb[1]*s,rgb[2]*s);return colors.length/3-1;}
    function panel(a,b,c,d,color){const i=point(a,color),j=point(b,color),k=point(c,color),l=point(d,color);indices.push(i,j,k,i,k,l);}
    function box(x,y,z,w,h,d,c){
      const a=x-w/2,b=x+w/2,l=y-h/2,u=y+h/2,f=z-d/2,g=z+d/2;
      panel([a,l,g],[b,l,g],[b,u,g],[a,u,g],c);panel([b,l,f],[a,l,f],[a,u,f],[b,u,f],c);
      panel([a,u,g],[b,u,g],[b,u,f],[a,u,f],c);panel([a,l,f],[b,l,f],[b,l,g],[a,l,g],c);
      panel([b,l,g],[b,l,f],[b,u,f],[b,u,g],c);panel([a,l,f],[a,l,g],[a,u,g],[a,u,f],c);
    }
    function sections(rows,c,n=14){
      const rings=[];
      for(const [i,[x,y,w,up,down,z=0]] of rows.entries()){
        const ring=[];
        for(let a=0;a<n;a++){const co=Math.cos(tau*a/n),si=Math.sin(tau*a/n);
          ring.push(point([x,y+si*(si>0?up:down),z+w*co],c,.83+.17*(si*.5+.5)+.02*Math.sin(i*1.37+a*.65)));
        }rings.push(ring);
      }
      for(let j=1;j<rings.length;j++)for(let i=0;i<n;i++){
        const k=(i+1)%n;indices.push(rings[j-1][i],rings[j][i],rings[j][k],rings[j-1][i],rings[j][k],rings[j-1][k]);
      }
      for(let i=1;i<n-1;i++){indices.push(rings[0][0],rings[0][i+1],rings[0][i]);const last=rings.at(-1);indices.push(last[0],last[i],last[i+1]);}
    }
    function oval(x,y,z,rx,ry,rz,c,n=12){
      const rings=[];for(let k=0;k<=8;k++){const t=k*Math.PI/8;const r=Math.max(.015,Math.sin(t));rings.push([x-rx*Math.cos(t),y,rz*r,ry*r,ry*r,z]);}
      sections(rings,c,n);
    }
    function stick(a,b,ra,rb,color,n=7){
      const dir=new P(...b).sub(new P(...a)); if(dir.lengthSq()<1e-8)return;dir.normalize();
      const tangent=new P().crossVectors(dir,Math.abs(dir.y)>.81?new P(1,0,0):new P(0,1,0)).normalize();
      const bitan=new P().crossVectors(dir,tangent),r1=[],r2=[];
      for(let j=0;j<n;j++){
        const u=Math.cos(j*tau/n),v=Math.sin(j*tau/n),ox=tangent.x*u+bitan.x*v,oy=tangent.y*u+bitan.y*v,oz=tangent.z*u+bitan.z*v;
        r1.push(point([a[0]+ox*ra,a[1]+oy*ra,a[2]+oz*ra],color,.95+.04*u));
        r2.push(point([b[0]+ox*rb,b[1]+oy*rb,b[2]+oz*rb],color,.95+.04*u));
      }
      for(let i=0;i<n;i++){const k=(i+1)%n;indices.push(r1[i],r1[k],r2[k],r1[i],r2[k],r2[i]);}
      for(let i=1;i<n-1;i++)indices.push(r1[0],r1[i+1],r1[i],r2[0],r2[i],r2[i+1]);
    }
    function cord(pts,r,c){for(let i=1;i<pts.length;i++)stick(pts[i-1],pts[i],r,r*.98,c,5);}
    function mesh(parent,name){
      const geo=new Ee();geo.setAttribute("position",new te(positions,3));geo.setAttribute("color",new te(colors,3));geo.setIndex(indices);geo.computeVertexNormals();
      const obj=new ie(geo,paint);obj.name=name;obj.castShadow=true;obj.receiveShadow=true;parent.add(obj);return obj;
    }
    return {box,oval,stick,cord,sections,panel,mesh};
  }
  const wood=0x6f5135,hemp=0xb69b69,leather=0x5c3c28,ink=0x352d28;
  function panniers(p,x,y,z,scale,color,ropeColor){
    const w=.58*scale,h=.45*scale,d=.28*scale;
    for(const side of [-1,1]){
      const cz=z*side,outer=cz+side*(d*.51),rim=y+h*.48;
      p.box(x,y,cz,w,h,d,color);p.box(x,rim,cz,w+.045,h*.12,d+.035,ropeColor);
      p.box(x,y-h*.46,cz,w+.015,h*.065,d+.012,leather);
      for(let i=0;i<5;i++)p.stick([x-w*.44+i*w*.22,y-h*.43,outer],[x-w*.44+i*w*.22,rim,outer],.008,.008,ropeColor,4);
      for(let i=0;i<4;i++)p.stick([x-w*.49,y-h*.32+i*h*.2,outer],[x+w*.49,y-h*.32+i*h*.2,outer],.009,.009,ropeColor,4);
      p.cord([[x-w*.44,rim,outer],[x+w*.18,y-h*.39,outer],[x+w*.44,rim,outer]],.015,leather);
    }
  }
  function animal(kind,variant=0){
    const camel=kind==="camel",col=camel?[0xb5864b,0xbe9866,0x996e45][variant%3]:[0x807563,0x99846a][variant%2];
    const muzzle=camel?0xd2ad7b:0xb5a68e,dark=camel?0x79512f:0x524d43;
    const coat=[0x747d70,0x8c5742,0x536a79][variant%3];
    const obj=new xe();obj.name=camel?"Bactrian pack camel":"Pannier donkey";root.add(obj);
    const core=new xe();obj.add(core);const p=pen();
    // Each profile includes an independent shoulder, belly, croup and withers.
    if(camel){
      p.sections([[-1.03,1.59,.06,.09,.09],[-.90,1.54,.27,.3,.28],[-.73,1.56,.36,.43,.44],
        [-.52,1.59,.41,.67,.49],[-.40,1.59,.42,.74,.5],[-.22,1.6,.42,.46,.49],
        [-.02,1.62,.41,.32,.49],[.16,1.64,.41,.47,.47],[.38,1.65,.39,.69,.46],
        [.50,1.65,.36,.66,.43],[.67,1.62,.32,.38,.39],[.86,1.61,.22,.22,.3],[.89,1.62,.1,.11,.12]],col,18);
      // Raised S-shaped neck, long muzzle, small ears and the dark under-jaw fringe.
      p.sections([[.64,1.61,.24,.29,.31],[.86,1.64,.25,.28,.25],[1.02,1.76,.21,.29,.21],
        [1.12,1.98,.17,.28,.20],[1.17,2.20,.145,.22,.18],[1.28,2.36,.13,.18,.13],[1.4,2.43,.13,.135,.105]],col);
      p.sections([[1.18,2.44,.07,.08,.08],[1.28,2.47,.17,.18,.12],[1.42,2.46,.165,.15,.13],
        [1.58,2.43,.137,.11,.105],[1.78,2.42,.10,.075,.075],[1.84,2.43,.047,.04,.05]],muzzle);
      for(let k=0;k<9;k++)p.stick([1.18+k*.042,2.34-k*.006,0],[1.19+k*.042,2.22+.03*Math.sin(k),.02],.036,.005,dark,5);
      for(const side of [-1,1]){
        p.oval(1.21,2.58,.135*side,.066,.104,.057,col);
        p.oval(1.455,2.50,.151*side,.032,.026,.011,ink,8);
        p.oval(1.77,2.45,.095*side,.039,.017,.008,dark,8);
        p.cord([[1.73,2.49,.095*side],[1.70,2.40,.12*side],[1.39,2.36,.153*side],[1.24,2.55,.144*side]],.019,leather);
        p.cord([[1.43,2.33,.16*side],[1.16,2.08,.225*side],[.88,1.95,.245*side]],.011,hemp);
      }
    }else{
      p.sections([[-.77,1.03,.055,.08,.10],[-.68,1.02,.21,.26,.24],[-.48,1.03,.278,.32,.34],[-.16,1.03,.3,.28,.36],
        [.23,1.04,.28,.27,.33],[.45,1.08,.24,.29,.32],[.62,1.09,.19,.19,.24]],col);
      p.sections([[.35,1.18,.22,.2,.18],[.49,1.32,.21,.23,.21],[.65,1.52,.17,.20,.18],[.78,1.59,.14,.14,.14]],col);
      p.sections([[.67,1.58,.11,.14,.1],[.79,1.6,.155,.15,.16],[.91,1.55,.13,.12,.13],[1.06,1.47,.105,.10,.10],[1.13,1.46,.07,.064,.067]],muzzle);
      for(const side of [-1,1]){
        p.stick([.71,1.68,side*.07],[.61,1.95,side*.115],.069,.045,col);
        p.stick([.61,1.95,side*.115],[.60,2.01,side*.115],.047,.008,dark);
        p.cord([[.685,1.73,side*.128],[.623,1.949,side*.147]],.012,0x9f796e);
        p.oval(.861,1.62,.143*side,.034,.025,.013,ink,8);
        p.oval(1.074,1.49,.095*side,.028,.016,.01,dark,8);
        p.cord([[1.035,1.55,.089*side],[1.02,1.439,.10*side],[.802,1.49,.143*side],[.742,1.72,.119*side]],.015,leather);
      }
      for(let i=0;i<11;i++){const u=i/10;p.stick([.32+u*.41,1.35+u*.31,0],[.30+u*.40,1.43+u*.31,0],.026,.014,dark);}
    }
    // Sparse strokes describe the shoulder and the folds at the throat in the same
    // muted ink as the villagers' clothes. Keep the lit side of the coat open.
    for(const side of [-1,1]){
      if(camel){
        for(let i=0;i<8;i++){
          const f=i/7,z=side*(.295-.066*f);
          p.cord([[.57+.25*f,1.77+.06*f,z],[.65+.22*f,1.70+.06*f,z+side*.01],[.68+.21*f,1.66+.06*f,z]],.008,0x906b43);
        }
        p.cord([[1.29,2.48,side*.17],[1.36,2.445,side*.163],[1.46,2.418,side*.151]],.012,0xa37b52);
        p.cord([[1.47,2.397,side*.151],[1.59,2.393,side*.131],[1.73,2.407,side*.115]],.008,0x806443);
        p.oval(1.465,2.509,.160*side,.009,.008,.004,0xd0b27d,7);
        p.cord([[-.66,2.14,.13*side],[-.53,2.236,.089*side],[-.42,2.304,.02*side]],.012,0xa17949);
      }else{
        p.cord([[.79,1.613,.157*side],[.87,1.575,.149*side],[1.026,1.479,.115*side]],.012,0x8b785e);
        p.cord([[.989,1.446,.114*side],[1.062,1.44,.104*side],[1.112,1.445,.080*side]],.008,0x72634f);
        p.oval(.871,1.626,side*.154,.009,.008,.004,0xd1bb91,7);
        p.cord([[.43,1.23,side*.235],[.41,1.16,side*.247],[.34,1.087,side*.266]],.013,0x6b6355);
        p.cord([[-.57,1.22,side*.185],[-.59,1.15,side*.228],[-.56,1.073,side*.253]],.009,0x706855);
      }
    }
    const y=camel?1.87:1.31,packZ=camel?.44:.30;
    // Dyed saddle cloths and the contrasting selvedge frame the loads.
    for(const side of [-1,1]){
      const a=side*(packZ-.085),b=side*(packZ+.04);
      p.panel([-.47,y+.02,a],[.47,y+.02,a],[.47,y-.34,b],[-.47,y-.34,b],coat);
      p.panel([-.47,y-.29,b],[.47,y-.29,b],[.47,y-.32,b+side*.005],[-.47,y-.32,b+side*.005],hemp);
      for(const sx of [-.42,.40]){
        p.cord([[sx,y+.03,a],[sx+.025,y-.10,b],[sx+.050,y-.30,b]],.016,0x493d32);
        for(let k=0;k<4;k++)p.stick([sx+k*.012,y-.305,b],[sx+.006+k*.012,y-.36-.012*(k%2),b],.006,.003,hemp,4);
      }
    }
    panniers(p,-.03,camel?1.54:.98,packZ+.075,camel?1.13:.78,camel?0xaf8f60:0x987946,camel?0xc2a978:0xc0a16a);
    if(camel && variant===1){
      for(const side of [-1,1])p.oval(-.1,1.89,side*.48,.33,.13,.185,0x84918b);
    }
    let tailStart=camel?[-.91,1.66,0]:[-.68,1.16,0],tailEnd=camel?[-1.09,1.03,.07]:[-.84,.62,.05];
    p.cord([tailStart,[tailEnd[0]-.015,tailStart[1]-.26,.025],tailEnd],.032,col);
    p.oval(tailEnd[0],tailEnd[1]-.055,tailEnd[2],.048,.125,.042,dark);
    p.mesh(core,"Pack, bridle and painted coat");
    const legs=[];
    for(const fore of [-1,1])for(const side of [-1,1]){
      const hip=new xe();hip.position.set(fore*(camel?.64:.46),camel?1.44:.94,side*(camel?.245:.181));obj.add(hip);
      const upper=pen(),len=camel?.68:.43,lowerLen=camel?.65:.43;const offset=fore>0?.035:-.10;
      upper.stick([0,.065,0],[offset,-len*.59,0],camel?.127:.098,camel?.085:.058,col,9);
      upper.stick([offset,-len*.59,0],[offset,-len,0],camel?.085:.058,.049,col,8);upper.mesh(hip,"Moving leg");
      const knee=new xe();knee.position.set(offset,-len,0);hip.add(knee);const lower=pen();
      lower.stick([0,0,0],[-.026,-lowerLen*.72,0],.055,.038,col,8);
      lower.stick([-.026,-lowerLen*.72,0],[.024,-lowerLen,0],.041,.054,dark,8);
      lower.oval(.047,-lowerLen+.016,0,camel?.107:.076,.052,camel?.071:.053,ink,9);
      lower.mesh(knee,"Pastern and hoof");legs.push({hip,knee,offset:fore>0?(side>0?.01:.52):(side>0?.47:.97)});
    }
    const anchor=new P(camel?1.73:1.04,camel?2.42:1.48, -.10);
    const animal={root:obj,core,legs,kind,anchor,phase:variant*.96,x:0,z:0,direction:1};
    animals.push(animal);return animal;
  }

  const pigment=[0xf8eed8,0xb4c5b6,0xc0c6dd,0xd5ad9e,0xd0c1a3,0xb4bfb4,0xb1bcd0,0xdebd98];
  function figure(role,pos,o={}){
    const zone=pos.x<44?0:pos.x<91?1:pos.x<119?2:pos.x<155?3:pos.x<177?4:5;
    const style=o.style??art.choose(role,zone,figures.length,o.kind==="fixed");
    const sizeBase=style===role?(role.startsWith("child")?.68:1):art.scale(style);
    const a={id:figures.length,role,style,x:pos.x,z:pos.z,prevX:pos.x,prevZ:pos.z,yaw:o.yaw??0,speed:0,
      size:o.size??(sizeBase*(.946+.116*rand())),phase:tau*rand(),gait:0,
      action:o.action??"walk",strength:0,kind:o.kind??"local",wait:0,walkClock:0,travel:0,
      color:o.color??pigment[(figures.length*3+Math.floor(rand()*3))%pigment.length],
      wardrobe:{front:art.get(style,"front"),back:art.get(style,"back")},front:true,mirror:1,offset:rand()*10};
    figures.push(a);return a;
  }
  function route(stops,role,options={}){
    const start=options.start??Math.floor(rand()*stops.length);
    const first=stops[start],next=stops[(start+1)%stops.length];
    const f=options.spread??rand()*.83;
    const x=mix(first[0],next[0],f),z=mix(first[1],next[1],f);
    const a=figure(role,road(x,z),options);
    a.localZ=z;a.index=(start+1)%stops.length;a.route=stops;a.pace=options.pace??(.68+.27*rand());
    a.yaw=yawToward(a,road(next[0],next[1]));return a;
  }
  function stay(role,x,lane,action,yaw,size,style){return figure(role,road(x,lane),{action,yaw,size,style,kind:"fixed"});}
  function castRoutes(lo,hi,n,roster,stops){
    // Separate two flows and assign a reason to leave the lane at the far end.
    for(let i=0;i<n;i++){
      const r=roster[i%roster.length],a=lo+(hi-lo)*(.03+.23*rand()),b=lo+(hi-lo)*(.70+.26*rand());
      const lane=.50+rand()*.86,edge=(i%2?1:-1)*(1.8+.35*rand());
      route([[a,-lane,0],[b,-lane,0],[b+.40,edge,2.7+rand()*6,stops[i%stops.length]],[b+.98,lane,0],[a+.4,lane,0],[a,edge,1.2+rand()*4,"look"]],r);
    }
  }
  castRoutes(4,40,8,["man","woman","elder","hat","child","porter"],["talk","look","inspect"]);
  castRoutes(45,91,12,["hat","porter","man","woman","elder","childAlt"],["look","inspect","talk"]);
  castRoutes(89,119,20,["woman","man","porter","child","fruitSeller","elder","hat"],["inspect","look","talk"]);
  castRoutes(119,160,19,["woman","man","hat","porter","childAlt","fruitSeller","elder"],["inspect","pour","talk"]);
  castRoutes(155,182,11,["man","woman","porter","hat","elder","cook"],["talk","inspect"]);
  castRoutes(178,229,24,["woman","man","elder","cook","child","hat","porter","childAlt"],["talk","inspect","pour"]);
  const hammer=stay("hat",18.25,-2.16,"hammer",Math.PI*.92,1.04,"tinker");
  const farmTool=pen();farmTool.box(0,.27,0,.66,.52,.46,0x866a42);farmTool.box(0,.54,0,.73,.07,.49,wood);
  farmTool.stick([-.28,.58,-.05],[.26,.58,.06],.034,.024,leather,8);
  const bench=farmTool.mesh(root,"Farmer's wooden workbench");const worksite=road(18.2,-2.65);
  bench.position.set(worksite.x,floor(worksite),worksite.z);
  stay("woman",8.8,-2.07,"inspect",Math.PI*.89,.91,"gardener");
  stay("elder",10.45,-1.87,"talk",-2.14,.93,"grandad");
  stay("childAlt",32.3,2.0,"look",.73,.61);
  stay("man",33.25,2.2,"talk",-1.52);
  stay("elder",78.2,-2.06,"sit",1.18);
  stay("porter",82.4,2.07,"inspect",-.18);
  stay("man",15.6,2.18,"inspect",.25);stay("woman",27.5,-2.1,"inspect",2.84);
  stay("hat",39.2,2.03,"hammer",.21);
  function queue(x,side,serverRole,clientRoles,standDepth){
    // The seller occupies the free end of the actual street-side counter.
    const server=stay(serverRole,x+.88,side*(standDepth-.06),"serve",side>0?Math.PI:0);
    const edge=standDepth-1.02;
    const buyers=clientRoles.map((role,i)=>figure(role,road(x-.28-i*.79,side*edge),{kind:"queue",action:"look"}));
    const q={server,buyers,x,side,edge,phase:rand()*6.2,cycle:0,departure:null};tasks.push(q);return q;
  }
  queue(117.9,-1,"cook",["woman","man","child"],4.39);
  queue(128.9,-1,"man",["elder","woman"],4.39);
  const tea=queue(198.1,-1,"cook",["elder","woman","man"],4.17).server;
  queue(209.4,1,"fruitSeller",["woman","childAlt","man"],4.17);
  stay("elder",185.55,-2.18,"sit",.84);
  stay("man",187.1,-2.12,"sit",-1.05);
  stay("fruitSeller",223.9,-2.0,"inspect",2.96);
  // Across the river the houses have their own foot traffic along their open fronts.
  const riverBank=[];
  for(const [x,lane,range,role,job] of [[48.2,6.76,2.1,"woman","inspect"],[54.3,7.5,3,"child","look"],
    [56,7.9,2.2,"elder","talk"],[65.7,7.8,2.9,"porter","inspect"],[67.5,7.2,1.4,"hat","look"],
    [74.8,6.9,2.5,"woman","inspect"],[77,7.3,2.2,"elder","talk"],[86.9,7.4,3.1,"man","inspect"],
    [89.5,7.4,2,"childAlt","look"],[94.8,7,3,"hat","look"],[97.6,7.4,2,"woman","talk"],
    [103.3,6.2,1.6,"elder","look"],[113.3,6.8,2.5,"man","talk"],[117.4,7.1,3,"porter","inspect"],
    [120.3,7.35,2.1,"woman","talk"],[125.8,7.5,2,"cook","serve"]]){
    const a=figure(role,{x,z:ctx.riverZ(x)+lane},{kind:"far-bank",action:job,yaw:Math.PI});
    Object.assign(a,{bankX:x,bankOffset:lane,range,job,bankTimer:rand()*6,bankDirection:rand()<.5?-1:1});riverBank.push(a);
  }
  const bridgeObservers=[];
  for(const [x,frac,role] of [[106.35,.28,"elder"],[106.48,.42,"child"],[106.32,.52,"man"],[106.4,.73,"woman"],[109.6,.45,"hat"],[109.6,.80,"man"]]){
    const z=ctx.riverZ(ctx.bridgeX)-6.6+frac*13.2;
    bridgeObservers.push(figure(role,{x,z},{action:"watch",yaw:x<108?-1.55:1.55,kind:"watcher"}));
  }
  const bridgeWalkers=[];
  for(let i=0;i<8;i++){
    const x=ctx.bridgeX+(i%2?-.62:.59)+(rand()-.5)*.33,y=ctx.riverZ(ctx.bridgeX)-6.6;
    const a=figure(["man","woman","porter","elder","childAlt","hat","man","woman"][i],{x,z:y+rand()*13.15},{kind:"cross"});
    a.arcFrac=(i+.25)/8;a.arcDirection=i%2?1:-1;a.pace=.42+rand()*.34;bridgeWalkers.push(a);
  }
  const towPeople=[];
  for(let i=0;i<3;i++)towPeople.push(figure(i===1?"hat":"porter",road(69+i*1.16,1.65),{kind:"tow",action:"haul",color:[0xc3b087,0xa7b6b4,0xcdc0ae][i]}));

  // An oval return route turns live caravans at either end without respawning animals.
  function ovalRoute(lo,hi,r,at,lane){
    const line=hi-lo,arc=Math.PI*r,len=2*(line+arc);let s=mod(at,len),x,z,dx,dz;
    if(s<line){x=lo+s;z=lane-r;dx=1;dz=0;}
    else if((s-=line)<arc){const a=s/r;x=hi+r*Math.sin(a);z=lane-r*Math.cos(a);dx=Math.cos(a);dz=Math.sin(a);}
    else if((s-=arc)<line){x=hi-s;z=lane+r;dx=-1;dz=0;}
    else {s-=line;const a=s/r;x=lo-r*Math.sin(a);z=lane+r*Math.cos(a);dx=-Math.cos(a);dz=-Math.sin(a);}
    const slope=(ctx.roadZ(x+.03)-ctx.roadZ(x-.03))/.06;
    return {x,z:ctx.roadZ(x)+z,dirX:dx,dirZ:dz+slope*dx};
  }
  function caravan(kind,lo,hi,r,lane,initial,count){
    const cam=kind==="camel",team=[];
    for(let i=0;i<count;i++)team.push(animal(kind,i));
    const handlers=[figure("hat",road(lo,lane),{kind:"handler",color:0xcab198}),figure(cam?"man":"childAlt",road(lo,lane),{kind:"handler",color:0xbcc1b5})];
    const c={kind,lo,hi,r,lane,distance:initial,speed:cam?.54:.63,gap:cam?3.05:2.12,team,handlers,moving:true};
    caravans.push(c);
    return c;
  }
  const donkey=caravan("donkey",3.9,30,.84,-.02,9.0,2);
  const camels=caravan("camel",155.0,181.5,1.1,.02,12.6,3);

  // Light ropes use shared two-link sag from halter to guide or previous load.
  const ropeGeometry=new ye(.014,.014,1,5),ropeMaterial=new Le({color:0x8a6c48,roughness:1});
  function dynamicCord(c,index){
    const links=[];
    for(let i=0;i<2;i++){const m=new ie(ropeGeometry,ropeMaterial);m.name="Caravan lead rope";root.add(m);links.push(m);}
    ropes.push({c,index,links});
  }
  caravans.forEach(c=>c.team.forEach((_,i)=>dynamicCord(c,i)));
  function yoke(a,type){
    const obj=new xe(),p=pen();obj.name=type==="pole"?"Shoulder pole and swinging baskets":"Tea tray";
    if(type==="pole"){
      p.cord([[-.69,0,0],[-.30,.073,0],[.22,.075,0],[.71,0,0]],.023,0x866134);
      for(const side of [-1,1]){
        const x=side*.61;
        p.cord([[x-.11,-.35,0],[x,0,0],[x+.11,-.35,0]],.011,hemp);
        p.oval(x,-.44,0,.16,.12,.13,0xaf8c59);
        p.box(x,-.39,0,.29,.018,.24,0x715332);
        for(let j=0;j<3;j++)p.box(x,-.43-j*.042,0,.29-j*.021,.013,.245-j*.023,0xc6aa72);
      }
    }else{
      p.oval(0,0,0,.22,.025,.14,leather);
      for(const x of [-.105,.065]){p.oval(x,.056,0,.054,.045,.055,0xbcc0a5);p.oval(x,.091,0,.043,.008,.043,0x62634d);}
    }
    p.mesh(obj,"Handheld work");root.add(obj);fittings.push({a,type,obj});return obj;
  }
  const peddler=route([[117,-.9,2,"look"],[134,-.85,0],[140,-1.83,5.5,"inspect"],[144,1.09,1,"look"],[127,1.09,0]],"porter",{pace:.77,start:0,spread:.25});
  yoke(peddler,"pole");yoke(tea,"tea");
  const basketMan=route([[45,-1.07,3,"look"],[62,-.84,0],[76,1.47,5,"inspect"],[64,1.21,0]],"hat",{pace:.70,start:1,spread:.21});
  yoke(basketMan,"pole");

  function family(lo,hi,lane,adultStyle,childStyle,secondStyle,stopAt){
    const parent=route([[lo,lane,.6,"look"],[hi,lane,2.3,"look"],[hi-.08,lane-.4,0],[lo-.18,lane-.35,1.7,"talk"]],"woman",
      {style:adultStyle,pace:.68,start:0,spread:.16});
    const first=figure("child",road(parent.x-.64,lane+.34),{kind:"family child",style:childStyle});
    const children=[first];if(secondStyle)children.push(figure("childAlt",road(parent.x-.96,lane-.32),{kind:"family child",style:secondStyle}));
    families.push({parent,children,stopAt,lo,hi,lane,lastStop:-100,stage:"walking",clock:0,episodes:0,delay:0});
  }
  family(5.5,24.4,-.58,"fieldGranny","littleKite",null,14.2);
  family(92.4,107.9,-.63,"matron","littleSister","reedChild",101.4);
  family(184.9,201.3,.42,"loomGirl","littleKite",null,195.7);
  // A storyteller opens a painted handscroll towards the children at the inner-market edge.
  const chest=road(213.8,-2.64),storyteller=figure("elder",chest,{kind:"story circle",style:"inkScholar",yaw:0});
  const listeners=[figure("child",road(213.22,-1.56),{kind:"story circle",style:"reedChild"}),
    figure("childAlt",road(214.32,-1.49),{kind:"story circle",style:"littleSister"}),
    figure("woman",road(215.28,-1.83),{kind:"story circle",style:"silkCustomer"})];
  const storyCloth=new xe();storyCloth.name="A little picture scroll held open for the children";
  const roll=pen();roll.box(0,0,0,.64,.20,.018,0xcfc19d);
  for(const end of [-1,1])roll.stick([end*.32,-.14,0],[end*.32,.14,0],.019,.019,wood,8);
  for(let i=0;i<24;i++){
    const x=-.287+i*.0237,y=-.014+Math.sin(i*.46)*.022+.027*Math.sin(i*.82);
    const xx=x+.0247,yy=-.014+Math.sin((i+1)*.46)*.022+.027*Math.sin((i+1)*.82);
    for(const sign of [-1,1])roll.panel([x,-.058,.010*sign],[xx,-.058,.010*sign],[xx,yy,.010*sign],[x,y,.010*sign],i%6===0?0x939077:0x9ea386);
  }
  roll.mesh(storyCloth,"Twin dowels and inked riverbank");root.add(storyCloth);
  for(const [index,q] of tasks.entries()){
    const work=pen();
    if(index===2){
      work.oval(0,.038,0,.106,.069,.083,0xa7b09a);work.oval(0,.096,0,.086,.012,.064,0x726952);
    }else{
      const parcelHue=index===1?0xc9af86:index===3?0x9a8a59:0xb6a174;
      work.box(0,.04,0,.214,.135,.172,parcelHue);work.box(0,.041,0,.020,.143,.174,hemp);work.box(0,.042,0,.217,.143,.017,hemp);
    }
    q.item=work.mesh(root,"An order passing from the shopkeeper to a customer");
  }

  // Shader gait moves independent printed legs while preserving the original faces.
  // Each embedded source atlas is bound once, with costume and direction picked per instance.
  const buckets=new Map();
  figures.forEach(a=>{const type=art.batch(a.style);printBuckets.add(a.style);if(!buckets.has(type))buckets.set(type,[]);buckets.get(type).push(a);});
  const batches=[];
  for(const batch of buckets.values()){
    const geometry=new Yt(1,1,10,16);geometry.translate(0,.5,0);
    const n=batch.length,crop=new sc(new Float32Array(n*4),4),gait=new sc(new Float32Array(n*4),4),act=new sc(new Float32Array(n*4),4);
    geometry.setAttribute("scrollRect",crop);geometry.setAttribute("scrollWalk",gait);geometry.setAttribute("scrollAct",act);
    const atlas=batch[0].wardrobe.front.clone();atlas.repeat.set(1,1);atlas.offset.set(0,0);atlas.updateMatrix();atlas.needsUpdate=true;
    const mat=new Le({map:atlas,color:0xffffff,roughness:1,alphaTest:.44,side:me});
    mat.onBeforeCompile=shader=>{
      shader.vertexShader=shader.vertexShader.replace("#include <common>","#include <common>\nattribute vec4 scrollRect;attribute vec4 scrollWalk;attribute vec4 scrollAct;")
        .replace("#include <color_vertex>",`#include <color_vertex>
          #ifdef USE_INSTANCING_COLOR
          vColor.xyz=mix(vec3(1.),vColor.xyz,smoothstep(.08,.23,uv.y)*(1.-smoothstep(.68,.82,uv.y)));
          #endif`)
        .replace("#include <uv_vertex>","#include <uv_vertex>\nvMapUv=scrollRect.xy+vec2(scrollWalk.w<0.?1.-uv.x:uv.x,uv.y)*scrollRect.zw;")
        .replace("#include <begin_vertex>",`#include <begin_vertex>
          float f=1.-smoothstep(.035,.47,uv.y),side=smoothstep(.44,.56,uv.x);
          float angle=scrollWalk.x+side*3.141593;
          transformed.x+=sin(angle)*f*.133*scrollWalk.y*scrollWalk.z;
          transformed.z+=sin(angle)*f*.067*scrollWalk.y*(1.-abs(scrollWalk.z));
          transformed.y+=max(0.,cos(angle))*.044*f*scrollWalk.y;
          float top=smoothstep(.20,.86,uv.y);
          float hand=1.-smoothstep(.05,.31,length((uv-vec2(.52+.20*scrollWalk.w,.43))*vec2(1.,1.45)));
          transformed.x+=scrollAct.x*scrollAct.y*(top*.071+hand*.115);
          transformed.y+=hand*scrollAct.z*.107-top*.031*abs(scrollAct.x);
          transformed.x+=top*scrollAct.w*.16*scrollAct.y;
          transformed.z+=top*scrollAct.w*.055;
        `);
    };
    mat.customProgramCacheKey=()=>"bianhe-paper-occupation-3";
    const mesh=new hA(geometry,mat,n);mesh.frustumCulled=false;mesh.receiveShadow=true;mesh.name="Scroll figure ink impressions";root.add(mesh);
    const white=new _q(0xffffff);for(let j=0;j<n;j++)mesh.setColorAt(j,white);
    if(art.batch(batch[0].style)==="tailored")art.prepared.then(()=>{atlas.needsUpdate=true;});
    batches.push({batch,mesh,crop,gait,act});
  }
  const shadowCount=figures.length+animals.length;
  const shadowStamp=document.createElement("canvas");shadowStamp.width=shadowStamp.height=48;
  const sh=shadowStamp.getContext("2d");const gradient=sh.createRadialGradient(24,24,1,24,24,22);
  gradient.addColorStop(0,"rgba(46,43,29,.33)");gradient.addColorStop(.52,"rgba(67,57,34,.15)");gradient.addColorStop(1,"rgba(67,57,34,0)");
  sh.fillStyle=gradient;sh.fillRect(0,0,48,48);
  const shadows=new hA(new Yt(1,1),new ZA({map:new SA(shadowStamp),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}),shadowCount);
  shadows.frustumCulled=false;shadows.renderOrder=1;root.add(shadows);
  const matrixObject=new pe(),dye=new _q(),v0=new P(),v1=new P(),v2=new P(),nUp=new P(0,1,0);

  const sounds={camel:{},donkey:{},tea:{},peddler:{},hammer:{}};
  ctx.streetSound=sounds;
  const setSound=(target,subject,active)=>Object.assign(target,{x:subject.x,z:subject.z,moving:active,working:active});
  const grid=new Map(),cellSize=1.25;
  const cellKey=(x,z)=>(Math.floor(x/cellSize)+420)*4096+Math.floor(z/cellSize)+420;
  function rebuildGrid(){
    grid.clear();for(const a of figures){
      const k=cellKey(a.x,a.z);let arr=grid.get(k);if(!arr){arr=[];grid.set(k,arr);}arr.push(a);
    }
  }
  function change(a,px,pz,dt,activity){
    const dx=px-a.x,dz=pz-a.z;const ds=Math.hypot(dx,dz);
    if(ds>.00025&&dt>0){a.yaw=ease(a.yaw,Math.atan2(dx,dz),dt,8);a.travel+=ds;}
    a.speed=dt>0?Math.min(1.8,ds/dt):0;a.x=px;a.z=pz;
    if(activity)a.action=activity;
  }
  function advanceLocal(a,dt){
    if(a.socialHold){a.speed=0;return;}
    const stage=a.route[a.index],dest=road(stage[0],stage[1]);
    if(a.wait>0){
      a.wait-=dt;a.speed=0;a.yaw=ease(a.yaw,a.stopYaw,dt,4);return;
    }
    const dx=dest.x-a.x,dz=dest.z-a.z,dist=Math.hypot(dx,dz);
    if(dist<.18){
      a.wait=stage[2]||0;a.action=stage[3]??"walk";a.stopYaw=stage[1]>0?.14:Math.PI-.14;
      a.index=(a.index+1)%a.route.length;a.speed=0;return;
    }
    const ux=dx/dist,uz=dz/dist;
    let avoidX=0,avoidZ=0,scale=1;
    function avoid(x,z,r,strength,stop){
      const ox=a.x-x,oz=a.z-z,s=Math.hypot(ox,oz);
      if(s>=r||s<.002)return;
      const front=-(ux*ox+uz*oz)/s,pressure=(r-s)/r;
      avoidX+=ox/s*pressure*strength;avoidZ+=oz/s*pressure*strength;
      if(front>.58){scale=Math.min(scale,stop&&s<r*.53?0:Math.max(.17,1-pressure*1.08));}
    }
    const player=ctx.player.position;
    avoid(player.x,player.z,.91,1.7,true);
    const ck=cellKey(a.x,a.z);
    for(let gx=-1;gx<=1;gx++)for(let gz=-1;gz<=1;gz++){
      const residents=grid.get(ck+gx*4096+gz);if(!residents)continue;
      for(const other of residents)if(a!==other)avoid(other.x,other.z,.55,1.8,false);
    }
    for(const beast of animals)avoid(beast.x,beast.z,beast.kind==="camel"?1.05:.78,2.2,true);
    let vx=ux+avoidX,vz=uz+avoidZ;
    if(scale<.22){const pass=a.id%2?1:-1;vx+=uz*pass*.82;vz-=ux*pass*.82;scale=.32;}
    const norm=Math.max(1,Math.hypot(vx,vz)),ds=Math.min(dist,a.pace*scale*dt);
    const nx=a.x+vx/norm*ds,nz=clamp(a.z+vz/norm*ds,ctx.roadZ(nx)-2.55,ctx.roadZ(nx)+2.55);
    if(Math.hypot(nx-player.x,nz-player.z)<.42&&Math.hypot(a.x-player.x,a.z-player.z)>.41){
      a.speed=0;a.action="look";return;
    }
    change(a,nx,nz,dt,"walk");
  }
  function lerpFigure(a,p,dt,pace=.82){
    const dx=p.x-a.x,dz=p.z-a.z,n=Math.hypot(dx,dz);
    if(n<.025){a.speed=0;return;}
    const u=Math.min(1,dt*pace/n);change(a,a.x+dx*u,a.z+dz*u,dt);
  }
  function queueStep(q,t,dt){
    const seconds=10.6,off=t+q.phase,cycle=Math.floor(off/seconds),beat=mod(off,seconds);
    if(cycle!==q.cycle){q.cycle=cycle;q.departure=q.buyers.shift();q.buyers.push(q.departure);}
    let activeBuyer=q.buyers[0];
    for(let i=0;i<q.buyers.length;i++){
      const a=q.buyers[i],returning=a===q.departure;
      let target;
      if(returning&&beat<5.7){
        // A customer exits on the open side, then rejoins at the back via the lane.
        target=beat<2.2?road(q.x+.94,q.side*(q.edge-.68)):road(q.x-.85-(q.buyers.length-1)*.85,q.side*(q.edge-1.02));
      }else target=road(q.x-.28-i*.86,q.side*(q.edge-(i===0?0:.13)));
      lerpFigure(a,target,dt,returning?.88:.61);
      if(a.speed<.13){a.action=i===0&&beat>5&&beat<8?"inspect":"talk";a.yaw=ease(a.yaw,yawToward(a,q.server),dt,4);}
      else a.action="walk";
    }
    q.server.yaw=ease(q.server.yaw,yawToward(q.server,activeBuyer),dt,3);
    q.server.action=beat>5.2&&beat<8?"serve":"inspect";
  }
  function socialStep(t,dt){
    for(const f of families){
      const a=f.parent,pacer=f.children[0],dxSign=Math.sin(a.yaw)>=0?1:-1;
      if(f.stage==="walking"&&Math.abs(a.x-f.stopAt)<.86&&t-f.lastStop>21){f.stage="notice";f.clock=0;f.lastStop=t;f.episodes++;}
      if(f.stage==="notice"){
        f.clock+=dt;
        if(f.clock>3.8){f.stage="rejoin";f.clock=0;}
      }
      let gap=Math.hypot(a.x-pacer.x,a.z-pacer.z);
      if(f.stage==="rejoin"&&gap<1.24){f.stage="walking";f.clock=0;}
      a.socialHold=f.stage!=="walking"||gap>1.84;
      if(a.socialHold){a.action=f.stage==="notice"?"talk":"look";a.yaw=ease(a.yaw,yawToward(a,pacer),dt,2.9);}
      for(const [i,ch] of f.children.entries()){
        let target;
        if(f.stage==="notice"){
          const side=i===0?.97:.42;
          target=road(f.stopAt+.52+i*.74,clamp(f.lane+side,-2.45,2.45));
        }else{
          const stop=a.route[a.index],heading=Math.abs(stop[0]-a.x)>.3?Math.sign(stop[0]-a.x):dxSign;
          target=road(a.x-heading*(.68+i*.42),clamp(a.z-ctx.roadZ(a.x)+(i%2?-.44:.51),-2.4,2.4));
        }
        const p=ctx.player.position,dist=Math.hypot(p.x-target.x,p.z-target.z);
        if(dist<.70){target.z+=(target.z>=p.z?1:-1)*(.7-dist);}
        lerpFigure(ch,target,dt,f.stage==="notice"?1.15:f.stage==="rejoin"||gap>1.31?1.18:.82);
        if(ch.speed>.1)ch.action="walk";
        else{ch.action=f.stage==="notice"?(i?"wave":"inspect"):"look";
          ch.yaw=ease(ch.yaw,f.stage==="notice"?(i?yawToward(ch,pacer):Math.PI*.39):yawToward(ch,a),dt,3);}
      }
    }
    const cycle=mod(t+3.5,17),host=storyteller;
    host.action=cycle>3&&cycle<11?"serve":"talk";
    host.yaw=ease(host.yaw,yawToward(host,listeners[cycle<7?0:cycle<13?1:2]),dt,2.1);
    for(const [i,a] of listeners.entries()){
      a.yaw=ease(a.yaw,yawToward(a,host),dt,3);
      a.action=i===0&&cycle>5.4&&cycle<8?"wave":i===1&&cycle>8.5&&cycle<11?"inspect":i===2&&cycle>11&&cycle<14?"talk":"look";
    }
  }
  const palmWorld=(actor,hand,target)=>{
    const t=actor.front?actor.wardrobe.front:actor.wardrobe.back;
    const anchor=t.userData[hand]??[.25,.47];
    const x=actor.visualX??actor.x,z=actor.visualZ??actor.z,theta=Math.atan2(ctx.camera.position.x-x,ctx.camera.position.z-z);
    const offset=anchor[0]*t.userData.paperAspect*1.48*actor.size*actor.mirror;
    return target.set(x+Math.cos(theta)*offset,ctx.ground(x,z)+anchor[1]*1.48*actor.size,z-Math.sin(theta)*offset);
  };
  function socialProps(t){
    const s=storyteller,cycle=mod(t+3.5,17),x=s.visualX??s.x,z=s.visualZ??s.z;
    const opening=clamp(Math.min((cycle-2.4)/1.3,(12.2-cycle)/1.8),0,1);
    storyCloth.visible=Math.abs(x-ctx.camera.position.x)<55&&opening>.005;
    if(storyCloth.visible){
      const theta=Math.atan2(ctx.camera.position.x-x,ctx.camera.position.z-z);
      storyCloth.position.set(x+Math.sin(theta)*.04,ctx.ground(x,z)+.75*s.size+opening*.10,z+Math.cos(theta)*.04);
      storyCloth.rotation.set(0,theta,.025*Math.sin(t*.9));storyCloth.scale.set(.14+.86*opening,opening,1);
    }
    for(const q of tasks){
      const beat=mod(t+q.phase,10.6),giver=q.server,receiver=beat<3.35?q.departure:q.buyers[0];
      const show=receiver&&(beat<3.35||beat>5.2);
      q.item.visible=Boolean(show&&Math.abs(giver.x-ctx.camera.position.x)<56);
      if(!q.item.visible)continue;
      palmWorld(giver,"handLeft",v0);palmWorld(receiver,"handRight",v1);
      const u=beat<3.35?1:clamp((beat-5.35)/1.37,0,1);
      q.item.position.lerpVectors(v0,v1,u);q.item.position.y+=.02+.115*Math.sin(u*Math.PI);
      q.item.rotation.set(.05,Math.atan2(v0.x-v1.x,v0.z-v1.z),.05*Math.cos(u*Math.PI));
    }
  }

  function animateCaravan(c,t,dt){
    const cyclic=mod(t+(c.kind==="camel"?9:17),c.kind==="camel"?57:43);
    const pause=cyclic<2.4;
    let playerBlocks=false;
    const scout=ovalRoute(c.lo,c.hi,c.r,c.distance+1.04,c.lane);
    const wp=ctx.player.position;
    if(Math.hypot(scout.x-wp.x,scout.z-wp.z)<.68)playerBlocks=true;
    const goalSpeed=pause||playerBlocks?0:c.speed;
    c.actual=(c.actual??c.speed)+(goalSpeed-(c.actual??c.speed))*(1-Math.exp(-dt*3.7));
    c.moving=c.actual>.065;c.distance+=c.actual*dt;
    for(let i=0;i<c.team.length;i++){
      const b=c.team[i],p=ovalRoute(c.lo,c.hi,c.r,c.distance-i*c.gap,c.lane);
      b.x=p.x;b.z=p.z;b.phase+=c.actual*dt*(b.kind==="camel"?4.9:6.45);
      b.root.position.set(b.x,floor(p),b.z);b.root.rotation.y=-Math.atan2(p.dirZ,p.dirX);
      const inView=Math.hypot(b.x-ctx.camera.position.x,b.z-ctx.camera.position.z)<82;
      b.root.visible=inView;
      if(inView){
        const w=Math.min(1,c.actual/.4);b.core.position.y=(1-Math.cos(b.phase*2))*.013*w;
        b.core.rotation.z=Math.cos(b.phase)*.009*w+.004*Math.sin(t*.97+i);
        for(const leg of b.legs){const a=b.phase+leg.offset*tau;
          leg.hip.rotation.z=Math.sin(a)*w*(b.kind==="camel"?.27:.32);
          leg.knee.rotation.z=(.045+Math.max(0,-Math.cos(a))*(b.kind==="camel"?.33:.38))*w;
        }
      }
    }
    const offsets=[c.kind==="camel"?2.81:1.86,-(c.team.length-1)*c.gap-(c.kind==="camel"?1.83:1.39)];
    for(let i=0;i<c.handlers.length;i++){
      const a=c.handlers[i],p=ovalRoute(c.lo,c.hi,c.r,c.distance+offsets[i],c.lane);
      a.x=p.x;a.z=p.z;a.yaw=Math.atan2(p.dirX,p.dirZ);a.speed=c.actual;a.action=pause?"look":(i===0?"lead":"walk");
      a.travel+=c.actual*dt;
    }
  }
  function animateBridge(t,dt){
    const water=ctx.riverZ(ctx.bridgeX),ev=ctx.canalEvent;
    const worthy=ev&&(ev.underBridge||Math.abs(ev.boatX-ctx.bridgeX)<7);
    for(const a of bridgeObservers){
      const x=worthy&&Number.isFinite(ev.boatX)?ev.boatX:ctx.bridgeX-5+Math.sin(t*.13+a.id)*3;
      const z=worthy&&Number.isFinite(ev.boatZ)?ev.boatZ:water;
      a.yaw=ease(a.yaw,Math.atan2(x-a.x,z-a.z),dt,2);
      a.action=worthy?(a.role==="child"?"wave":"inspect"):"look";a.speed=0;
    }
    for(const a of bridgeWalkers){
      if(a.wait>0){a.wait-=dt;a.speed=0;a.action="look";continue;}
      if(worthy&&a.arcFrac>.39&&a.arcFrac<.64&&a.id%3===0&&t>(a.lastPause??-100)+16){
        a.lastPause=t;a.wait=2.8+rand()*2;a.yaw= -halfPi;continue;
      }
      a.arcFrac+=a.arcDirection*a.pace*dt/14.7;
      if(a.arcFrac>=1||a.arcFrac<=0){a.arcFrac=clamp(a.arcFrac,0,1);a.arcDirection*=-1;a.wait=1+rand()*3;}
      const z=water-7.35+a.arcFrac*14.7;
      change(a,a.x,z,dt,"walk");
    }
    for(const a of riverBank){
      if(a.bankTimer>0){
        a.bankTimer-=dt;a.speed=0;a.action=a.job;a.yaw=ease(a.yaw,Math.PI+.23*Math.sin(t*.4+a.offset),dt,2.2);
        continue;
      }
      const xGoal=a.bankX+a.range*a.bankDirection;
      const dx=xGoal-a.x;
      if(Math.abs(dx)<.1){a.bankDirection*=-1;a.bankTimer=2.1+rand()*6;continue;}
      const nx=a.x+Math.sign(dx)*Math.min(Math.abs(dx),dt*(.50+.09*(a.id%4)));
      change(a,nx,ctx.riverZ(nx)+a.bankOffset+.17*Math.sin((nx-a.bankX)*.8),dt,"walk");
    }
    const tow=ctx.towBoat?.(t);
    if(tow?.leader){
      const sign=Number.isFinite(tow.sign)?tow.sign:1;
      for(let i=0;i<towPeople.length;i++){
        const a=towPeople[i],x=tow.leader.x+i*.91*sign,
          z=ctx.riverZ(x)-5.95+(i?.05*(i%2?1:-1):0);
        a.yaw=sign>=0?halfPi:-halfPi;
        a.x=x;a.z=z;a.speed=tow.hauling?Math.min(1,Math.abs(tow.speed)||.54):.03;
        a.travel+=a.speed*dt;a.action=tow.hauling?"haul":"look";
      }
    }
  }
  function draw(t,dt){
    let total=0;const camera=ctx.camera.position;
    for(const {batch,mesh,crop,gait,act} of batches){
      let index=0;
      for(const a of batch){
        if(Math.abs(a.x-camera.x)>86||Math.hypot(a.x-camera.x,a.z-camera.z)>89)continue;
        const blend=1-Math.exp(-dt*26);
        if(!Number.isFinite(a.visualX)||Math.hypot(a.x-a.visualX,a.z-a.visualZ)>2.8){a.visualX=a.x;a.visualZ=a.z;}
        else{a.visualX=mix(a.visualX,a.x,blend);a.visualZ=mix(a.visualZ,a.z,blend);}
        const yaw=Math.atan2(camera.x-a.visualX,camera.z-a.visualZ),side=Math.sin(a.yaw-yaw),face=Math.cos(a.yaw-yaw);
        if(face>.21)a.front=true;else if(face<-.21)a.front=false;
        if(side>.25)a.mirror=1;else if(side<-.25)a.mirror=-1;
        const tex=a.front?a.wardrobe.front:a.wardrobe.back;
        a.gait+=(clamp(a.speed/.52,0,1)-a.gait)*(1-Math.exp(-dt*9.5));
        const gaitPhase=a.phase+a.travel*tau/(a.size*.61);
        const pulse=Math.sin(t*1.92+a.offset)*.5+.5,slow=Math.sin(t*1.26+a.offset);
        const action=a.action;
        let reach=0,raise=0,lean=0,seated=false;
        if(action==="inspect"){reach=.62*pulse;lean=.28*pulse;}
        if(action==="serve"||action==="pour"){reach=.92*pulse;raise=pulse*.74;lean=.34*pulse;}
        if(action==="talk"){raise=.48*pulse;reach=.32*pulse;}
        if(action==="wave"){const beat=Math.max(0,Math.sin(t*2.8+a.offset));reach=.58;raise=1.22*beat;}
        if(action==="hammer"){const blow=Math.pow(.5+.5*Math.sin(t*3.6+a.offset),2);reach=.82*(1-blow);raise=blow;lean=.52*(1-blow);}
        if(action==="haul"){reach=.53;raise=.1;lean=.76+.18*Math.sin(gaitPhase);}
        if(action==="sit"){seated=true;raise=.39*pulse;}
        if(action==="lead"){reach=.29;raise=.13;}
        const dir=Math.abs(side)>.22?side:a.mirror*.65;
        const ground=ctx.ground(a.visualX,a.visualZ);
        matrixObject.position.set(a.visualX,ground+.002,a.visualZ);matrixObject.rotation.set(0,yaw,0);
        matrixObject.scale.set(1.48*a.size*tex.userData.paperAspect,1.48*a.size*(seated?.78:1),a.size);
        matrixObject.updateMatrix();mesh.setMatrixAt(index,matrixObject.matrix);
        mesh.setColorAt(index,dye.set(a.color));
        crop.setXYZW(index,tex.offset.x,tex.offset.y,tex.repeat.x,tex.repeat.y);
        gait.setXYZW(index,gaitPhase,a.gait,side,a.mirror);act.setXYZW(index,reach,dir,raise,lean);
        a.handLift=raise;a.handReach=reach;
        matrixObject.position.y=ground+.011;matrixObject.rotation.set(-halfPi,0,-yaw);
        matrixObject.scale.set(.65*a.size,.38*a.size,1);matrixObject.updateMatrix();shadows.setMatrixAt(total++,matrixObject.matrix);index++;
      }
      mesh.count=index;mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;
      crop.needsUpdate=true;gait.needsUpdate=true;act.needsUpdate=true;
    }
    for(const b of animals){
      if(!b.root.visible)continue;
      matrixObject.position.set(b.x,b.root.position.y+.012,b.z);
      matrixObject.rotation.set(-halfPi,0,b.root.rotation.y);
      matrixObject.scale.set(b.kind==="camel"?2.65:1.88,b.kind==="camel"?.94:.69,1);matrixObject.updateMatrix();shadows.setMatrixAt(total++,matrixObject.matrix);
    }
    shadows.count=total;shadows.instanceMatrix.needsUpdate=true;
    for(const f of fittings){
      const a=f.a;f.obj.visible=Math.abs(a.x-camera.x)<65;if(!f.obj.visible)continue;
      const pole=f.type==="pole",phase=a.phase+a.travel*tau/(a.size*.61),yaw=a.yaw;
      const side=pole?-.14:.17,front=pole?.015:.24+.055*(a.handReach||0);
      f.obj.position.set((a.visualX??a.x)+Math.cos(yaw)*side+Math.sin(yaw)*front,
        floor(a)+a.size*(pole?1.11:.68)+Math.sin(phase*2)*.015*a.gait+(pole?0:(a.handLift||0)*.05),
        (a.visualZ??a.z)-Math.sin(yaw)*side+Math.cos(yaw)*front);
      f.obj.rotation.set(0,yaw-halfPi,pole?Math.sin(phase)*.048*a.gait:0);
    }
    for(const rope of ropes){
      const b=rope.c.team[rope.index],prev=rope.c.team[rope.index-1],handler=rope.c.handlers[0];
      for(const m of rope.links)m.visible=b.root.visible;if(!b.root.visible)continue;
      v0.copy(b.anchor);b.root.localToWorld(v0);
      if(prev){v2.set(-.68,prev.kind==="camel"?1.57:1.07,-.18);prev.root.localToWorld(v2);}
      else{v2.set(handler.x,floor(handler)+.72*handler.size,handler.z);v2.x+=Math.cos(handler.yaw)*.16;v2.z-=Math.sin(handler.yaw)*.16;}
      v1.copy(v0).add(v2).multiplyScalar(.5);v1.y-=.13+(!rope.c.moving?.08:0);
      for(let j=0;j<2;j++){const a=j?v1:v0,d=j?v2:v1,mesh=rope.links[j];matrixObject.position.copy(d).sub(a);
        const len=matrixObject.position.length();mesh.position.copy(a).add(d).multiplyScalar(.5);mesh.scale.y=len;
        if(len>.0001)mesh.quaternion.setFromUnitVectors(nUp,matrixObject.position.multiplyScalar(1/len));
      }
    }
  }
  let sim=0;
  function update(t,dt){
    const step=Math.max(0,Math.min(.12,dt||0));
    for(const c of caravans)animateCaravan(c,t,step);
    animateBridge(t,step);
    sim+=step;
    if(sim>=1/14){
      const tick=sim;sim=0;
      for(const q of tasks)queueStep(q,t,tick);
      socialStep(t,tick);
      rebuildGrid();for(const a of figures)if(a.route)advanceLocal(a,tick);
    }
    draw(t,step);socialProps(t);
    setSound(sounds.camel,camels.team[0],camels.moving);setSound(sounds.donkey,donkey.team[0],donkey.moving);
    setSound(sounds.tea,tea,tea.action==="serve");setSound(sounds.hammer,hammer,Math.sin(t*3.6+hammer.offset)<-.35);
    setSound(sounds.peddler,peddler,peddler.speed>.12);
  }
  update(0,0);
  return {update,debug:()=>({residents:figures.length,printDesigns:[...printBuckets],familyGroups:families.map(f=>({state:f.stage,episodes:f.episodes})),storyteller:storyteller.action,packAnimals:animals.length,caravans:caravans.map(c=>({kind:c.kind,x:c.team[0].x,z:c.team[0].z,moving:c.moving})),bridgeObservers:bridgeObservers.length,queues:tasks.length})};
}

function installScrollAudio(ctx) {
  // All positions below are in the same world as the road, river and citizens.
  const markets = [
    {id:'ferry', x:72, side:'water', offset:-5.7, radius:22, level:.23, clip:3},
    {id:'bridge-west', x:99, side:'road', offset:-2.6, radius:31, level:.46, clip:14},
    {id:'bridge-landing', x:113, side:'water', offset:-5.65, radius:30, level:.45, clip:25},
    {id:'bridge-east', x:122, side:'road', offset:2.7, radius:23, level:.32, clip:5},
    {id:'gate', x:164, side:'road', offset:-2.4, radius:37, level:.38, clip:21},
    {id:'city-west', x:183, side:'road', offset:3.0, radius:33, level:.55, clip:2},
    {id:'city-middle', x:205, side:'road', offset:-3.3, radius:32, level:.60, clip:16},
    {id:'city-east', x:225, side:'road', offset:2.9, radius:31, level:.49, clip:28}
  ];
  const groves = [
    [6,'road',-6],[19,'water',-8],[34,'road',5],[49,'water',-7],
    [66,'road',-6],[88,'water',-7],[132,'water',-8],[147,'road',-7],[211,'road',-11]
  ];
  const voices = new Set(), beds = new Map(), cooldowns = new Map();
  let ac, master, work, noise, marketRecording, birds, breeze, water, reflection;
  let unlockPromise, decodePromise, enabled=false, muted=false, paused=false, disposed=false;
  let nextMix=0, nextBird=0, nowSim=0, previous=null, stride=0, stepCount=0;
  let seed=1932801, birdIndex=-1, excitement=0, eventCount=0, birdCount=0, bedCount=0;
  let rightX=0, rightZ=1, lx=0, lz=0, bank=99, road=0, river=0;
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  function rand(a,b){ seed=(Math.imul(seed,1664525)+1013904223)>>>0;return a+(b-a)*seed/4294967296; }
  function falloff(d,r){const v=clamp(1-d/r,0,1);return v*v*(3-2*v);}
  const position=(x,side,offset)=>({x,z:(side==='water'?ctx.riverZ(x):ctx.roadZ(x))+offset});
  const distance=p=>Math.hypot(p.x-lx,p.z-lz);
  function stereo(p,width=1){const dx=p.x-lx,dz=p.z-lz;return clamp(
    (dx*rightX+dz*rightZ)/Math.max(2.2,Math.hypot(dx,dz))*width,-.92,.92);}
  const audible=()=>enabled&&!muted&&!paused&&!disposed&&!document.hidden&&ac?.state==='running';
  function target(param,v,t=.16){param.setTargetAtTime(v,ac.currentTime,t);}
  function track(source,nodes,extra={}){
    const v={source,nodes:[source,...nodes],...extra};
    voices.add(v);source.onended=()=>drop(v);return v;
  }
  function drop(v){if(!voices.delete(v))return;v.source.onended=null;for(const n of v.nodes)n.disconnect();}
  function stop(v){try{v.source.stop();}catch{}drop(v);}
  function readPosition(){
    const p=ctx.player.position,cam=ctx.camera.matrixWorld.elements;
    lx=p.x;lz=p.z;const right=Math.hypot(cam[0],cam[2])||1;
    rightX=cam[0]/right;rightZ=cam[2]/right;river=ctx.riverZ(lx);road=ctx.roadZ(lx);
    bank=Math.max(0,Math.abs(lz-river)-5.1);
  }
  function makeNoise(){
    const count=Math.round(ac.sampleRate*6.3),b=ac.createBuffer(1,count,ac.sampleRate),a=b.getChannelData(0);
    let brown=0;for(let i=0;i<count;i++){const white=rand(-1,1);brown=brown*.80+white*.20;a[i]=brown*.85+white*.15;}
    const splice=Math.min(1700,Math.floor(count*.04));for(let i=0;i<splice;i++){
      const f=i/splice;a[count-splice+i]=a[count-splice+i]*(1-f)+a[i]*f;
    }
    return b;
  }
  function surface(highPass,lowPass,offset){
    const source=ac.createBufferSource(),hp=ac.createBiquadFilter(),lp=ac.createBiquadFilter();
    const level=ac.createGain(),pan=ac.createStereoPanner();source.buffer=noise;source.loop=true;
    source.loopStart=.04;source.loopEnd=noise.duration-.06;source.playbackRate.value=offset<1?.81:1.09;
    hp.type='highpass';hp.frequency.value=highPass;hp.Q.value=.45;lp.type='lowpass';lp.frequency.value=lowPass;lp.Q.value=.45;
    level.gain.value=0;source.connect(hp).connect(lp).connect(level).connect(pan).connect(master);
    source.start(0,offset);return {source,level,pan,lp,hp};
  }
  function build(){
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
    ac=new AC({latencyHint:'interactive'});const limiter=ac.createDynamicsCompressor();
    limiter.threshold.value=-16;limiter.ratio.value=3;limiter.attack.value=.007;limiter.release.value=.23;limiter.knee.value=16;
    master=ac.createGain();master.gain.value=0;master.connect(limiter).connect(ac.destination);
    work=ac.createGain();work.connect(master);const delay=ac.createDelay(.3),damp=ac.createBiquadFilter();
    reflection=ac.createGain();reflection.gain.value=0;delay.delayTime.value=.083;damp.type='lowpass';damp.frequency.value=1750;
    work.connect(delay).connect(damp).connect(reflection).connect(master);
    noise=makeNoise();water=surface(95,1120,1.43);breeze=surface(72,440,.44);
    return true;
  }
  async function decode(uri){
    if(typeof uri!=='string')return null;
    if(!uri.startsWith('data:')){
      const response=await fetch(uri);
      if(!response.ok)throw new Error('Audio load failed: '+response.status);
      return ac.decodeAudioData(await response.arrayBuffer());
    }
    const raw=atob(uri.slice(uri.indexOf(',')+1)),bytes=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
    return ac.decodeAudioData(bytes.buffer);
  }
  function clearSounds(){
    for(const v of [...voices])stop(v);beds.clear();cooldowns.clear();
    previous=null;stride=0;excitement=0;nextBird=nowSim+1.4;nextMix=0;
  }
  function sync(){
    if(!ac)return;
    const on=audible();target(master.gain,on?.86:0,.055);
    if(!on){clearSounds();water.level.gain.value=0;breeze.level.gain.value=0;}
  }
  async function start(){
    if(disposed)return false;
    if(unlockPromise)return unlockPromise;
    unlockPromise=(async()=>{
      try{
        if(!ac&&!build())return false;
        // resume() must be called directly in the initial click handler.
        const running=ac.resume();
        if(!decodePromise)decodePromise=Promise.allSettled([
          decode(typeof Dm==='string'?Dm:ctx.marketAudio),
          decode(typeof bm==='string'?bm:ctx.birdAudio)
        ]).then(r=>{if(!disposed){marketRecording=r[0].status==='fulfilled'?r[0].value:null;
          birds=r[1].status==='fulfilled'?r[1].value:null;}});
        await running;enabled=ac.state==='running';if(enabled)readPosition();sync();
        await decodePromise;return enabled&&!disposed;
      }catch{return false;}finally{unlockPromise=null;}
    })();
    return unlockPromise;
  }

  function shot(p,{level=.16,delay=0,duration=.22,attack=.007,frequency,endFrequency,
    filter='lowpass',cutoff=1600,endCutoff,q=.55,radius=14,output=work}={}){
    if(!audible()||voices.size>=26||distance(p)>=radius)return;
    const start=ac.currentTime+delay,source=frequency?ac.createOscillator():ac.createBufferSource();
    const tone=ac.createBiquadFilter(),env=ac.createGain(),pan=ac.createStereoPanner();
    tone.type=filter;tone.Q.value=q;tone.frequency.setValueAtTime(cutoff,start);
    if(endCutoff)tone.frequency.exponentialRampToValueAtTime(endCutoff,start+duration);
    const strength=level*falloff(distance(p),radius);
    if(strength<.0003)return;
    env.gain.setValueAtTime(.00001,start);env.gain.linearRampToValueAtTime(strength,start+attack);
    env.gain.exponentialRampToValueAtTime(.00001,start+duration);
    pan.pan.value=stereo(p,.96);source.connect(tone).connect(env).connect(pan).connect(output);
    track(source,[tone,env,pan]);
    if(frequency){source.type='sine';source.frequency.setValueAtTime(frequency,start);
      if(endFrequency)source.frequency.exponentialRampToValueAtTime(endFrequency,start+duration);source.start(start);}
    else{source.buffer=noise;source.start(start,rand(0,noise.duration-duration-.03),duration);}
    source.stop(start+duration+.018);
  }
  function timber(p,bass,weight,delay=0){
    const body=bass*rand(.9,1.10);
    shot(p,{delay,level:weight*1.36,cutoff:rand(840,1750),duration:.075,radius:17});
    shot(p,{delay:delay+.007,level:weight*.41,frequency:body,endFrequency:body*.83,cutoff:1000,duration:.175,radius:17});
    shot(p,{delay:delay+.013,level:weight*.11,frequency:body*2.62,cutoff:1400,duration:.095,radius:12});
  }
  function lineFriction(p,weight){
    shot(p,{level:weight,attack:.14,q:1.4,filter:'bandpass',cutoff:1350,endCutoff:380,duration:1.05,radius:21});
    shot(p,{delay:.25,level:weight*.40,attack:.04,filter:'bandpass',cutoff:680,endCutoff:1090,duration:.28,q:2.4,radius:16});
  }
  function swash(p,w){
    shot(p,{level:.82*w,attack:.10,cutoff:980,endCutoff:320,duration:.72,radius:18});
    shot(p,{delay:.21,level:.24*w,attack:.04,filter:'bandpass',cutoff:1100,endCutoff:2400,duration:.40,q:.65,radius:12});
  }
  function permitted(id,interval){
    if(nowSim<(cooldowns.get(id)??-1))return false;
    cooldowns.set(id,nowSim+interval);return true;
  }
  function riverEvent(event){
    const p=event.detail;if(!audible()||!p||!Number.isFinite(p.x)||!Number.isFinite(p.z))return;
    const d=distance(p),kind=p.kind;if(d>42)return;
    if(!permitted('river-'+kind,kind==='oar'?1.25:kind==='rope'?.85:.25))return;
    eventCount++;
    switch(kind){
      case 'lower-mast':
        lineFriction(p,.45);timber(p,144,.18,.32);excitement=Math.max(excitement,.82*falloff(d,44));break;
      case 'under-bridge':
        swash(p,1.1);timber(p,91,.18,.21);excitement=Math.max(excitement,1.25*falloff(d,41));break;
      case 'raise-mast':
        lineFriction(p,.42);timber(p,212,.12,.46);break;
      case 'oar':swash(p,.64);break;
      case 'rope':lineFriction(p,.20);break;
      case 'unload':shot(p,{level:.42,attack:.055,duration:.25,cutoff:1200,endCutoff:420});
        timber(p,156,.21,.075);break;
    }
  }
  function marketGrain(m,p){
    if(!marketRecording)return;
    // This recording has a quiet encoded tail. Crossfade within the inhabited section.
    const usable=Math.max(2,marketRecording.duration-5.3);
    const duration=Math.min(usable*.47,rand(12,16)),fade=Math.min(2.2,duration*.24);
    const state=beds.get(m.id)||{seq:0,next:0}, seedOffset=(m.clip+state.seq*11.731)%(Math.max(.12,usable-duration));
    const s=ac.createBufferSource(),tone=ac.createBiquadFilter(),env=ac.createGain(),level=ac.createGain(),pan=ac.createStereoPanner();
    const start=ac.currentTime;s.buffer=marketRecording;tone.type='lowpass';tone.Q.value=.52;
    env.gain.setValueAtTime(0,start);env.gain.linearRampToValueAtTime(1,start+fade);
    env.gain.setValueAtTime(1,start+duration-fade);env.gain.linearRampToValueAtTime(0,start+duration);
    level.gain.value=0;s.connect(tone).connect(env).connect(level).connect(pan).connect(master);
    track(s,[tone,env,level,pan],{market:m,p,tone,level,pan});
    s.start(start,.4+seedOffset,duration);state.seq++;
    // No ever-growing overlap when simulation advances faster/slower than real audio.
    state.next=start+duration-fade;beds.set(m.id,state);bedCount++;
  }
  function paperMarket(){
    if(!marketRecording)return;
    const ranked=markets.map(m=>{const p=position(m.x,m.side,m.offset);
      return {m,p,weight:m.level*falloff(distance(p),m.radius)};}).filter(p=>p.weight>.006)
      .sort((a,b)=>b.weight-a.weight).slice(0,3);
    const selected=new Map(ranked.map(a=>[a.m.id,a.weight]));
    const activeIds=new Set();
    for(const {m,p} of ranked){
      if(ac.currentTime>=(beds.get(m.id)?.next??0))marketGrain(m,p);
    }
    for(const v of voices){
      if(!v.market)continue;
      const m=v.market,d=distance(v.p),weight=selected.get(m.id)||0;
      if(weight){v.leftAt=null;}else if(v.leftAt==null){v.leftAt=ac.currentTime;}
      else if(ac.currentTime-v.leftAt>.95){stop(v);continue;}
      activeIds.add(m.id);
      // The gate screens sounds in the opposite district until the arch is near.
      const acrossGate=(lx-166)*(m.x-166)<0 && Math.abs(lx-166)>4 && Math.abs(m.x-166)>5;
      const screen=acrossGate?.64:1;const bridge=m.id.startsWith('bridge');
      target(v.level.gain,weight*screen*(1+(bridge?.36*excitement:0)),.27);
      target(v.tone.frequency,clamp((660+2590*falloff(d,m.radius))*(acrossGate?.67:1),390,3200),.42);
      target(v.pan.pan,stereo(v.p,.76),.23);
    }
    // A source that was left behind resumes without inheriting the previous grain's silence.
    for(const id of beds.keys())if(!selected.has(id)&&!activeIds.has(id))beds.delete(id);
  }
  function birdsong(){
    if(!birds||nowSim<nextBird)return;
    const options=groves.map(([x,s,o],i)=>({p:position(x,s,o),i})).filter(g=>distance(g.p)<36)
      .sort((a,b)=>distance(a.p)-distance(b.p)).slice(0,3);
    const city=lx>166, chosen=options.find(g=>g.i!==birdIndex&&distance(g.p)<26)||options[0];
    nextBird=nowSim+(city?rand(16,27):lx<80?rand(3.7,8.3):rand(8,14));
    if(!chosen)return;
    const p=chosen.p,d=distance(p),duration=Math.min(birds.duration-.12,rand(2.4,4.8));
    if(duration<.35)return;
    const strength=(city?.28:.66)*falloff(d,36);
    if(strength<.022)return;
    const s=ac.createBufferSource(),pan=ac.createStereoPanner(),vol=ac.createGain(),lp=ac.createBiquadFilter();
    const start=ac.currentTime;s.buffer=birds;lp.type='lowpass';lp.frequency.value=4100+3800*falloff(d,32);
    vol.gain.setValueAtTime(0,start);vol.gain.linearRampToValueAtTime(strength,start+.18);
    vol.gain.setValueAtTime(strength,start+duration-.34);vol.gain.linearRampToValueAtTime(0,start+duration);
    pan.pan.value=stereo(p,.88);s.connect(lp).connect(vol).connect(pan).connect(master);
    track(s,[lp,vol,pan]);s.start(start,rand(.02,Math.max(.03,birds.duration-duration-.06)),duration);
    birdIndex=chosen.i;birdCount++;
  }

  function streetWork(){
    const anchors=ctx.streetSound;if(!anchors)return;
    const near=(p,r)=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&distance(p)<r;
    const hammer=anchors.hammer,tea=anchors.tea;
    if(near(hammer,13)&&hammer.working&&permitted('hammer',rand(1.75,3.2))){
      timber(hammer,262,.22);if(rand(0,1)>.52)timber(hammer,320,.12,.31);
    }
    if(near(tea,9)&&tea.working&&permitted('tea',rand(3.6,6.7))){
      const porcelain=rand(1450,2060);
      shot(tea,{level:.070,frequency:porcelain,endFrequency:porcelain*.993,cutoff:3200,duration:.23,radius:9});
      shot(tea,{level:.021,frequency:porcelain*1.68,cutoff:4300,duration:.10,radius:8});
    }
    for(const id of ['camel','donkey']){
      const p=anchors[id];if(!near(p,13)||!p.moving||!permitted(id,rand(.82,1.16)))continue;
      const camel=id==='camel',weight=camel?.15:.19;
      shot(p,{level:weight,cutoff:520,duration:.17,radius:13});shot(p,{delay:.18,level:weight*.71,cutoff:630,duration:.12,radius:12});
      if(camel&&permitted('pack-bell',rand(5.6,9.8))){
        const note=rand(790,870);
        shot(p,{level:.035,frequency:note,cutoff:2200,duration:.39,radius:12});
        shot(p,{level:.018,frequency:note*2.83,cutoff:3100,duration:.19,radius:10});
      }
    }
  }
  function footstep(dt){
    if(!previous){previous={x:lx,z:lz};return;}
    const move=Math.hypot(lx-previous.x,lz-previous.z);
    previous.x=lx;previous.z=lz;
    // Map navigation and test teleports must not become a burst of footsteps.
    if(move>Math.max(1.35,dt*19)){stride=0;return;}
    if(move<.0003)return;
    stride+=move;
    if(stride<.84)return;
    stride%=.84;stepCount++;
    const sign=stepCount%2?1:-1,p={x:lx+.17*rightX*sign,z:lz+.17*rightZ*sign};
    const wooden=Math.abs(lx-(ctx.bridgeX??108))<3.2&&Math.abs(lz-river)<7.4;
    if(wooden){timber(p,rand(140,190),.094);return;}
    const stone=lx>157 || (lx>93&&lx<127),wet=bank<1.4;
    shot(p,{level:stone?.18:.15,cutoff:stone?1060:590,endCutoff:310,duration:.12,radius:3});
    if(wet||!stone)shot(p,{delay:.052,attack:.026,level:wet?.11:.065,filter:'bandpass',cutoff:wet?1350:1700,
      endCutoff:710,q:.52,duration:.16,radius:3});
  }
  function update(t,dt){
    if(!audible())return;
    const step=clamp(Number.isFinite(dt)?dt:0,0,.25);
    nowSim+=step;readPosition();footstep(step);excitement=Math.max(0,excitement-step*.155);
    if(nowSim<nextMix)return;
    nextMix=nowSim+.105;
    const waterDepth=falloff(bank,16),open=lx<84?1:lx<161?.66:.29;
    const wash=.80+.13*Math.sin(t*.69+lx*.091)+.07*Math.sin(t*1.11+lx*.14);
    target(water.level.gain,(.008+.19*waterDepth)*wash,.36);
    target(water.pan.pan,stereo({x:lx,z:river},.86),.29);
    target(water.lp.frequency,560+780*waterDepth,.7);
    target(breeze.level.gain,(.052+.022*Math.sin(t*.28+lx*.052))*open,.75);
    target(reflection.gain,.019+.16*falloff(Math.abs(lx-(ctx.gateX??166)),8)+.055*falloff(Math.abs(lx-(ctx.bridgeX??108)),7),.5);
    paperMarket();birdsong();streetWork();
  }
  function dispose(){
    if(disposed)return;disposed=true;clearSounds();
    window.removeEventListener('scroll-river-sound',riverEvent);document.removeEventListener('visibilitychange',sync);
    for(const v of [water,breeze])if(v){try{v.source.stop();}catch{} for(const node of Object.values(v))node.disconnect();}
    if(ac&&ac.state!=='closed')ac.close().catch(()=>{});
  }
  window.addEventListener('scroll-river-sound',riverEvent);
  document.addEventListener('visibilitychange',sync);
  return {start,update,dispose,setMuted(value){if(muted!==Boolean(value)){muted=Boolean(value);sync();}},
    setPaused(value){if(paused!==Boolean(value)){paused=Boolean(value);sync();}},
    debug:()=>({enabled,muted,paused,state:ac?.state??'locked',birds:!!birds,market:!!marketRecording,
      audible:audible(),marketBeds:[...voices].filter(v=>v.market).map(v=>v.market.id),
      birdCount,bedCount,stepCount,eventCount,bankDistance:bank,voices:voices.size})
  };
}

/* Qingming outing party: the portable, willow-trimmed chair at the foot of the rural road. */
function installScrollProcession(ctx){
  const group=new xe(),chair=new xe();
  group.name='Qingming willow sedan and its bearers';chair.name='Swaying willow-covered chair';ctx.scene.add(group);group.add(chair);
  const pos=[],col=[],fabricPos=[],uv=[];
  const ink=0x443e2c,bamboo=0x84714c,wood=0x654829,light=0xb7a076,rope=0xa78e65;
  const color=new _q(),cache=new Map();let seed=754081;
  const rand=(a,b)=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0,a+(b-a)*seed/4294967296);
  function vertex(p,c){
    let rgb=cache.get(c);if(!rgb){color.setHex(c);rgb=[color.r,color.g,color.b];cache.set(c,rgb);}
    pos.push(...p);col.push(...rgb);
  }
  function quad(a,b,c,d,tint){for(const p of [a,b,c,a,c,d])vertex(p,tint);}
  function stem(a,b,r0,r1,tint,n=6){
    const dir=new P(...b).sub(new P(...a));if(dir.lengthSq()<1e-8)return;dir.normalize();
    const u=new P().crossVectors(dir,Math.abs(dir.y)>.85?new P(0,0,1):new P(0,1,0)).normalize(),v=new P().crossVectors(dir,u);
    const ring=(pt,r,i)=>{const angle=i*2*Math.PI/n,co=Math.cos(angle)*r,si=Math.sin(angle)*r;
      return [pt[0]+u.x*co+v.x*si,pt[1]+u.y*co+v.y*si,pt[2]+u.z*co+v.z*si];};
    for(let i=0;i<n;i++)quad(ring(a,r0,i),ring(a,r0,i+1),ring(b,r1,i+1),ring(b,r1,i),tint);
  }
  function cloth(a,b,c,d,u0=0,v0=0,u1=1,v1=1){
    for(const p of [a,b,c,a,c,d])fabricPos.push(...p);
    uv.push(u0,v0,u1,v0,u1,v1,u0,v0,u1,v1);
  }
  // Slung seat and basket-work panels extend below the carrying poles.
  for(const side of [-1,1]){
    const x=.475*side;
    for(const y of [.54,.63,.98,1.18,1.68])stem([x,y,-.65],[x,y,.65],.027,.027,wood);
    for(const z of [-.61,.61])stem([x,.51,z],[x,1.79,z],.031,.025,wood);
    quad([x-side*.018,.613,-.60],[x-side*.018,.613,.60],[x-side*.018,.979,.60],[x-side*.018,.979,-.60],0x826f4e);
    for(let z=-.56;z<=.57;z+=.086)stem([x,.63,z],[x,.96,z],.012,.011,light,4);
    for(let j=0;j<5;j++)stem([x+side*.012,.666+j*.059,-.58],[x+side*.012,.666+j*.059,.58],.007,.007,bamboo,4);
    const strip=4;
    for(let i=0;i<strip;i++){
      const z0=-.604+1.208*i/strip,z1=z0+1.208/strip,upper=1.56+.018*Math.cos(i);
      cloth([x,.95,z0],[x,.95,z1],[x,upper,z1],[x,upper,z0],i/strip,.04,(i+1)/strip,.93);
    }
    // A curved curtain is drawn back from each of the paired side openings.
    quad([x+side*.013,1.3,-.39],[x+side*.013,1.3,.36],[x+side*.013,1.65,.36],[x+side*.013,1.65,-.39],0x3f4536);
    for(let k=0;k<6;k++){
      const z=-.33+k*.127;stem([x+side*.019,1.32,z],[x+side*.019,1.64,z],.009,.007,bamboo,4);
    }
    cloth([x+side*.027,1.30,-.40],[x+side*.027,1.38,-.12],[x+side*.027,1.68,.09],[x+side*.027,1.68,-.40],0,.07,.65,.95);
    cloth([x+side*.028,1.38,.16],[x+side*.028,1.29,.40],[x+side*.028,1.68,.40],[x+side*.028,1.68,-.04],.34,.08,1,.95);
    // Long flexible poles, bound to the two cross pieces with visible hemp bands.
    const shaftX=.51*side;
    for(const sign of [-1,1]){
      stem([shaftX,1.055,0],[shaftX,1.09,sign*.82],.04,.043,wood,8);
      stem([shaftX,1.09,sign*.82],[shaftX,1.13,sign*1.48],.043,.040,bamboo,8);
      stem([shaftX,1.13,sign*1.48],[shaftX,1.13,sign*1.84],.040,.027,wood,8);
      stem([shaftX,1.125,sign*1.33],[shaftX,1.128,sign*1.52],.052,.052,0xb9a37b,8);
      for(let j=0;j<3;j++)stem([shaftX,1.127,sign*(1.35+j*.058)],[shaftX,1.127,sign*(1.361+j*.058)],.054,.054,0x736343,8);
      for(let j=0;j<4;j++)stem([shaftX,1.096,sign*(.85+j*.025)],[shaftX,1.098,sign*(.865+j*.025)],.046,.046,rope,8);
    }
  }
  quad([-.48,.565,-.62],[.48,.565,-.62],[.48,.565,.62],[-.48,.565,.62],wood);
  for(const z of [-.61,.61]){
    cloth([-.47,.62,z],[.47,.62,z],[.47,1.68,z],[-.47,1.68,z],0,.02,1,.94);
    for(const y of [.56,1.03,1.67])stem([-.50,y,z],[.50,y,z],.032,.032,wood);
    for(const x of [-.37,.37])stem([x,.60,z+(z<0?-.015:.015)],[x,1.68,z+(z<0?-.015:.015)],.016,.015,bamboo);
  }
  // Longitudinal bamboo ridge and a series of shallow sprung bows, with a curved fabric roof.
  const roof=(a,z)=>[.59*Math.cos(a),1.685+.35*Math.sin(a),z];
  for(let i=0;i<12;i++){
    const a=i*Math.PI/12,b=(i+1)*Math.PI/12;
    cloth(roof(a,-.72),roof(a,.72),roof(b,.72),roof(b,-.72),0,i/12,1,(i+1)/12);
    for(const z of [-.72,-.35,0,.35,.72])stem(roof(a,z),roof(b,z),.009,.009,z===0?wood:bamboo,4);
  }
  for(const z of [-.72,.72]){
    for(let j=0;j<12;j++){
      const a=j*Math.PI/12,b=(j+1)*Math.PI/12;
      cloth([.59*Math.cos(a),1.684,z],[.59*Math.cos(b),1.684,z],roof(b,z),roof(a,z),j/12,0,(j+1)/12,.68);
    }
  }
  function willow(start,side,n){
    const [x,y,z]=start,len=rand(.37,.68),w=rand(.09,.18),dz=rand(-.22,.22);let prev=start;
    for(let k=1;k<=n;k++){
      const t=k/n,here=[x+side*w*Math.sin(t*1.7),y+.09*Math.sin(Math.PI*t)-len*t*t,z+dz*t];
      stem(prev,here,.009*(1-.62*t),.007*(1-.62*t),0x655b37,4);
      for(const sign of [-1,1]){
        const leaf=[here[0]+side*.034,here[1]-.082-t*.026,here[2]+sign*.069];
        const width=.016+.007*(1-t),mid=[(here[0]+leaf[0])*.5,(here[1]+leaf[1])*.5,(here[2]+leaf[2])*.5];
        const pigment=[0x77854e,0x7f8953,0x98a261,0xadb17b,0x687447][Math.floor(rand(0,5))];
        quad(here,[mid[0]+width,mid[1]+width,mid[2]],leaf,[mid[0]-width,mid[1]-width,mid[2]],pigment);
      }
      prev=here;
    }
  }
  for(const side of [-1,1]){
    for(let i=0;i<17;i++){
      const z=-.73+i*.091+rand(-.019,.019);
      const anchor=[side*.24,1.99,z],start=[side*rand(.46,.56),1.87+rand(-.07,.07),z+rand(-.08,.08)];
      stem(anchor,start,.014,.008,0x78663d,4);willow(start,side,6);
      if(i%3===0)willow([start[0]-side*.065,start[1]+.10,start[2]+.045],side,4);
    }
  }

  const linen=document.createElement('canvas');linen.width=256;linen.height=192;const g=linen.getContext('2d');
  g.fillStyle='#83916d';g.fillRect(0,0,256,192);
  for(let x=0;x<256;x++){
    const light=Math.cos(x*.115)*.5+.5;g.fillStyle='rgba(54,62,47,'+(.04+.13*(1-light))+')';g.fillRect(x,0,1,192);
  }
  for(let i=0;i<6800;i++){
    g.fillStyle=i%3?'rgba(245,225,165,.11)':'rgba(38,46,30,.105)';g.fillRect(rand(0,256),rand(0,192),rand(.6,2.6),rand(.4,.92));
  }
  for(let y=0;y<192;y+=3){g.fillStyle=y%2?'rgba(218,207,171,.092)':'rgba(49,61,43,.105)';g.fillRect(0,y,256,.65);}
  for(const y of [12,177]){
    g.fillStyle='#716b4c';g.fillRect(0,y,256,4.5);g.fillStyle='#b4a781';g.fillRect(0,y+1.3,256,1);
    for(let x=1;x<255;x+=6){g.fillStyle='#aaa082';g.fillRect(x,y+3,2,.7);}
  }
  const tex=new SA(linen);tex.colorSpace=We;tex.anisotropy=4;
  const geo=new Ee();geo.setAttribute('position',new te(pos,3));geo.setAttribute('color',new te(col,3));geo.computeVertexNormals();
  const frame=new ie(geo,new Le({vertexColors:true,side:me,roughness:1}));frame.name='Wicker, carrying poles and overhanging willow sprigs';frame.castShadow=true;frame.receiveShadow=true;chair.add(frame);
  const fabric=new Ee();fabric.setAttribute('position',new te(fabricPos,3));fabric.setAttribute('uv',new te(uv,2));fabric.computeVertexNormals();
  const cover=new ie(fabric,new Le({map:tex,roughness:1,side:me}));cover.name='Sage woven tilt and drawn-back curtains';cover.castShadow=true;cover.receiveShadow=true;chair.add(cover);
  const bearers=[];
  for(const z of [-1.42,1.42])for(const side of [-1,1]){
    const i=bearers.length,person=$h({role:i%3===0?'hat':'man',hat:i%3===0,variant:2+i,scale:[1.00,1.02,1.01,.99][i]});
    person.group.name='Willow-chair bearer '+(1+i);ctx.scene.add(person.group);
    const shadow=qa(.53,.23,.32);ctx.scene.add(shadow);
    bearers.push({person,shadow,side,z,x:.64*side,px:0,pz:0});
  }
  const shade=qa(1.23,.69,.29);ctx.scene.add(shade);
  const chassis={x:0,z:0,w:1,d:1,h:2.04};if(ctx.solids)ctx.solids.push(chassis);
  const run=17.45,radius=.86,arc=Math.PI*radius,length=2*(run+arc);
  function at(distance){
    let p=((distance%length)+length)%length,x,z,turning=false;
    if(p<run){x=23+p;z=-1.25;}
    else if((p-=run)<arc){const a=p/radius;x=23+run+radius*Math.sin(a);z=-1.25+radius*(1-Math.cos(a));turning=true;}
    else if((p-=arc)<run){x=23+run-p;z=-1.25+2*radius;}
    else{p-=run;const a=p/radius;x=23-radius*Math.sin(a);z=-1.25+radius*(1+Math.cos(a));turning=true;}
    return {x,z:ctx.roadZ(x)+z,turning};
  }
  const state={x:32,z:0,angle:Math.PI/2,carriers:4,travelled:0,turning:false,waiting:false};
  let path=9,pace=.61,phase=0,started=false;
  function update(t,dt){
    dt=clampStep(dt);const a=at(path),b=at(path+.035),angle=Math.atan2(b.x-a.x,b.z-a.z);
    const sn=Math.sin(angle),cs=Math.cos(angle),p=ctx.player.position;
    const along=(p.x-a.x)*sn+(p.z-a.z)*cs,lateral=(p.x-a.x)*cs-(p.z-a.z)*sn;
    const waiting=along>1.05&&along<2.53&&Math.abs(lateral)<1.02;
    const goal=waiting?0:a.turning?.31:.61;
    pace+=(goal-pace)*(1-Math.exp(-dt*(waiting?9:3.7)));
    const step=dt*pace;path+=step;phase+=step*2*Math.PI/.64;
    const center=at(path),next=at(path+.035),yaw=Math.atan2(next.x-center.x,next.z-center.z),si=Math.sin(yaw),co=Math.cos(yaw);
    const ground=ctx.ground(center.x,center.z),near=Math.abs(p.x-center.x)<70,weight=Math.min(1,pace/.53);
    group.position.set(center.x,ground,center.z);group.rotation.y=yaw;group.visible=near;
    chair.position.y=(Math.cos(phase*2)*.014+Math.sin(phase)*.0045)*weight;
    chair.rotation.z=Math.sin(phase)*.014*weight;chair.rotation.x=Math.sin(phase*2-.45)*.006*weight;
    shade.position.set(center.x,ground+.011,center.z);shade.rotation.z=-yaw;shade.visible=near;
    chassis.x=center.x;chassis.z=center.z;chassis.w=Math.abs(co)*.96+Math.abs(si)*1.28;chassis.d=Math.abs(si)*.96+Math.abs(co)*1.28;
    for(const b of bearers){
      const wx=center.x+b.x*co+b.z*si,wz=center.z-b.x*si+b.z*co,wy=ctx.ground(wx,wz);
      const person=b.person.group,speed=started&&dt>0?Math.min(1.3,Math.hypot(wx-b.px,wz-b.pz)/dt):pace;
      person.position.set(wx,wy,wz);person.rotation.y=yaw;person.visible=near;
      if(near)b.person.update(t,speed,dt,speed>.025?'walk':'idle');
      b.shadow.position.set(wx,wy+.012,wz);b.shadow.rotation.z=-yaw;b.shadow.visible=near;
      b.px=wx;b.pz=wz;
    }
    state.x=center.x;state.z=center.z;state.angle=yaw;state.turning=center.turning;state.waiting=waiting;state.travelled+=step;
    started=true;
  }
  function clampStep(n){return Number.isFinite(n)?Math.min(.12,Math.max(0,n)):0;}
  update(0,0);return {group,state,bearers,update};
}

{
/* 柳溪 character and Three renderer from the earlier release, new world and camera. */
const sections=[
  {id:'fields',name:'郊野行旅',x:6,p:.052,detail:'田埂、疏林和负货的驴队。路从几户茅舍之间穿过。'},
  {id:'quay',name:'汴河漕运',x:64,p:.333,detail:'沿河的船、纤路上的人和临水搭起的棚屋。'},
  {id:'bridge',name:'虹桥',x:108,p:.49,detail:'木构拱桥跨过汴河。船放倒桅杆，桥上的人探身看它穿过桥孔。'},
  {id:'outer',name:'城外商街',x:140,p:.62,detail:'过了桥市，货摊、车马与歇脚的行人逐渐挤满道路。'},
  {id:'gate',name:'城门往来',x:166,p:.817,detail:'驼队经过城门。楼下的门洞收窄了车马和行人的通道。'},
  {id:'shops',name:'城内百业',x:211,p:.916,detail:'街面铺开。高楼前的彩楼欢门，与路边的小铺、作坊错落相间。'}
];
const $id=id=>document.getElementById(id);
const scene=new t3(),camera=new kt(49,1,.09,285),Pt=camera;
scene.background=new _q(0xe1d3aa);scene.fog=new da(0xdbd3b8,31,104);
const renderer=new fE({antialias:true,alpha:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=We;renderer.toneMapping=mh;renderer.toneMappingExposure=1.04;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=dh;
$id('world').append(renderer.domElement);renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label',window.qmLang.t('canvas.walk'));
const hemi=new I3(0xffebce,0xaaa48a,1.73);scene.add(hemi);
const sunlight=new Kh(0xffe9b9,2.2);sunlight.castShadow=true;sunlight.shadow.mapSize.set(1536,1536);
Object.assign(sunlight.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:.1,far:82});sunlight.shadow.camera.updateProjectionMatrix();
sunlight.shadow.bias=-.00025;sunlight.shadow.normalBias=.022;scene.add(sunlight,sunlight.target);
const fill=new Kh(0xc0d9d3,.46);fill.position.set(-4,10,-16);scene.add(fill);
const hero=$h({role:'hat',hat:true,scale:1,variant:17}),player=hero.group;scene.add(player);
player.position.set(6,.08,scrollRoadZ(6));player.rotation.y=Math.PI/2;
globalThis.qmActiveCamera=camera;const contact=qa(.62,.27,.41);scene.add(contact);
const solids=[],ctx={scene,camera,player,solids,roadZ:scrollRoadZ,riverZ:scrollRiverZ,ground:scrollGround,
  routeLength:230,bridgeX:108,gateX:166,registerSolid(x,z,w,d,h=3){if([x,z,w,d,h].every(Number.isFinite)&&w>0&&d>0)solids.push({x,z,w,d,h})}};
const terrain=installScrollTerrain(ctx);
const rainwater=installScrollRainwater(ctx);
installScrollBackdrop(ctx);
const district=installScrollTown(ctx)||{},canal=installScrollCanal(ctx)||{};ctx.boat=canal;
const residents=installScrollPopulation(ctx)||{},audio=installScrollAudio(ctx)||{},sky=installLiuxiHorizon(scene);
const procession=typeof installScrollProcession==='function'?installScrollProcession(ctx):null;
const fieldOfView={yaw:0,pitch:0,distance:5.6,overview:false},keys=new Set;
let entered=false,paused=false,muted=true,mode=document.body.dataset.mode,active=0,time=0,prior=0,route=[],drag=null,suppressClick=false,heading=0,viewHeading=0,lookX=1,lookZ=0,weather=0,rain=0,cursorIndex=-1,stepSpeed=0;
const focus=player.position.clone(),aim=new P(),ray=new R3(),uv=new ee();
function clamp(x,a,b){return Math.max(a,Math.min(b,x))}
function normAngle(v){return Math.atan2(Math.sin(v),Math.cos(v))}
function nearest(x){let n=0;for(let i=1;i<sections.length;i++)if(Math.abs(x-sections[i].x)<Math.abs(x-sections[n].x))n=i;return n}
function passable(x,z,r=.18){
  if(x<-.6||x>231||!Number.isFinite(z))return false;
  const rd=scrollRoadZ(x),rv=scrollRiverZ(x),bridge=Math.abs(x-108)<2.02-r&&Math.abs(z-scrollRiverZ(108))<6.8;
  if(bridge)return true;
  if(Math.abs(z-rv)<5.17+r)return false;
  const main=Math.abs(z-rd)<(x<42?3.95:x<156?4.55:5.2)-r;
  const far=x>37&&x<141&&z>=rv+5.1+r&&z<rv+8.5;
  const landing=Math.abs(x-108)<3.0&&Math.abs(z-rv)<8.6;
  if(!(main||far||landing))return false;
  return !solids.some(s=>Math.abs(x-s.x)<s.w/2+r&&Math.abs(z-s.z)<s.d/2+r)
}
function move(dx,dz){
  const x=player.position.x,z=player.position.z;
  if(passable(x+dx,z+dz)){player.position.x+=dx;player.position.z+=dz}
  else if(passable(x+dx,z)){player.position.x+=dx}
  else if(passable(x,z+dz)){player.position.z+=dz}
  return Math.hypot(player.position.x-x,player.position.z-z);
}
function planRoute(tx,tz){
  // A* over both streets and the timber bridge. Reject diagonal corner cuts.
  const unit=.55,minZ=-12,nz=96,nx=424,cache=new Int8Array(nx*nz);
  const index=(x,z)=>x*nz+z,pos=i=>({x:Math.floor(i/nz)*unit,z:minZ+(i%nz)*unit});
  const allowed=i=>{if(i<0||i>=cache.length)return false;if(cache[i])return cache[i]>0;const p=pos(i);cache[i]=passable(p.x,p.z)?1:-1;return cache[i]>0};
  function close(x,z){let best=-1,d=1.7;const a=Math.round(x/unit),b=Math.round((z-minZ)/unit);
    for(let i=a-3;i<=a+3;i++)for(let j=b-3;j<=b+3;j++){if(i<0||j<0||i>=nx||j>=nz)continue;const id=index(i,j),p=pos(id),e=Math.hypot(p.x-x,p.z-z);if(e<d&&allowed(id)){best=id;d=e}}return best}
  const start=close(player.position.x,player.position.z),goal=close(tx,tz);if(start<0||goal<0)return [];
  const g=new Float32Array(cache.length);g.fill(Infinity);g[start]=0;
  const prev=new Int32Array(cache.length);prev.fill(-1);const heap=[];
  function push(id,f){let i=heap.length;heap.push([id,f]);while(i){let j=(i-1)>>1;if(heap[j][1]<=f)break;heap[i]=heap[j];i=j}heap[i]=[id,f]}
  function pop(){const result=heap[0][0],tail=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let j=i*2+1;if(j+1<heap.length&&heap[j+1][1]<heap[j][1])j++;if(tail[1]<=heap[j][1])break;heap[i]=heap[j];i=j}heap[i]=tail}return result}
  const target=pos(goal),seen=new Uint8Array(cache.length);push(start,0);
  while(heap.length){const id=pop();if(id===goal)break;if(seen[id])continue;seen[id]=1;
    const ix=Math.floor(id/nz),iz=id%nz;
    for(const [ax,az] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
      const jx=ix+ax,jz=iz+az;if(jx<0||jz<0||jx>=nx||jz>=nz)continue;
      const n=index(jx,jz);if(seen[n]||!allowed(n)||(ax&&az&&(!allowed(index(jx,iz))||!allowed(index(ix,jz)))))continue;
      const ng=g[id]+(ax&&az?1.4143:1);if(ng>=g[n])continue;g[n]=ng;prev[n]=id;
      const p=pos(n);push(n,ng+Math.hypot(target.x-p.x,target.z-p.z)/unit)
    }}
  if(start!==goal&&prev[goal]<0)return [];
  const found=[];for(let n=goal;n!==start;n=prev[n])found.push(pos(n));found.reverse();
  if(passable(tx,tz))found.push({x:tx,z:tz});return found;
}
function walk(dt){
  const n=(keys.has('KeyW')||keys.has('ArrowUp')?1:0)-(keys.has('KeyS')||keys.has('ArrowDown')?1:0),s=(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0);
  let dx=n*lookX-s*lookZ,dz=n*lookZ+s*lookX;
  if(n||s)route=[];
  else if(route.length){
    let p=route[0];while(route.length&&Math.hypot(p.x-player.position.x,p.z-player.position.z)<.13){route.shift();p=route[0];if(!p)break}
    if(p){dx=p.x-player.position.x;dz=p.z-player.position.z}
  }
  const d=Math.hypot(dx,dz),speed=keys.has('ShiftLeft')||keys.has('ShiftRight')?4.7:2.24;
  const before=player.position.clone();
  if(d>.001){const amount=route.length?Math.min(d,speed*dt):speed*dt;move(dx/d*amount,dz/d*amount)}
  const dist=before.distanceTo(player.position);stepSpeed=dt?dist/dt:0;
  if(dist>.0001){const face=Math.atan2(player.position.x-before.x,player.position.z-before.z);player.rotation.y+=normAngle(face-player.rotation.y)*(1-Math.exp(-dt*15))}
  player.position.y=scrollGround(player.position.x,player.position.z);
  hero.update(time,stepSpeed,dt);
  contact.position.set(player.position.x,player.position.y+.019,player.position.z);contact.rotation.z=-player.rotation.y;
}
function updateCamera(dt,instant=false){
  if(keys.has('KeyQ'))fieldOfView.yaw-=dt*1.36;if(keys.has('KeyE'))fieldOfView.yaw+=dt*1.36;
  const pos=player.position,rd=scrollRoadZ(pos.x),slope=(scrollRoadZ(pos.x+.25)-scrollRoadZ(pos.x-.25))/.5;
  const tangent=Math.atan(slope);
  heading=tangent+fieldOfView.yaw;
  viewHeading+=normAngle(heading-viewHeading)*(instant?1:1-Math.exp(-dt*10));
  lookX=Math.cos(viewHeading);lookZ=Math.sin(viewHeading);
  focus.lerp(pos,instant?1:1-Math.exp(-dt*8));
  const isWide=fieldOfView.overview, desired=isWide?13.8:fieldOfView.distance;
  const aimHeight=isWide?1.35:1.04, height=isWide?12.2:2.4+fieldOfView.pitch;
  let len=desired;
  // Walk the centre and the margins of the camera along its boom, keeping eaves off screen.
  if(!isWide){for(let d=.49;d<=desired;d+=.2){
    const x=focus.x-lookX*d,z=focus.z-lookZ*d,y=focus.y+aimHeight+(height/desired)*d;
    if(solids.some(v=>v.h>y-.3&&!(Math.abs(pos.x-v.x)<v.w/2+.1&&Math.abs(pos.z-v.z)<v.d/2+.1)&&Math.abs(x-v.x)<v.w/2+.38&&Math.abs(z-v.z)<v.d/2+.38)){
      len=Math.max(1.05,d-.26);break}
  }}
  camera.position.set(focus.x-lookX*len,focus.y+aimHeight+height*len/desired,focus.z-lookZ*len);
  const ahead=isWide?4.4:Math.min(5.9,len*.97);aim.set(focus.x+lookX*ahead,focus.y+aimHeight,focus.z+lookZ*ahead);
  camera.lookAt(aim);camera.updateMatrixWorld(true);
}
// Original-painting anchors identify the landmark. A visitor lands at a viewpoint
// just outside it so the structure, crowd and approach remain visible together.
const viewpoints=[
  {at:6,from:6,angle:null}, {at:64,from:61.5,angle:.34},
  {at:108,from:102.5,angle:.91}, {at:140,from:137,angle:null},
  {at:166,from:153,angle:null}, {at:211,from:198.8,angle:-.25}
];
let arrival=null;
function paintingPosition(){
  if(arrival&&Math.hypot(player.position.x-arrival.x,player.position.z-arrival.z)<.7)return arrival.anchor;
  return player.position.x;
}
function goToX(x){
  const anchor=clamp(x,0,230),view=viewpoints.find(v=>Math.abs(anchor-v.at)<.15);
  x=view?.from??anchor;let z=scrollRoadZ(x);for(const d of [0,.8,-.8,1.6,-1.6,2.3,-2.3])if(passable(x,z+d)){z+=d;break}
  player.position.set(x,scrollGround(x,z),z);route=[];keys.clear();
  const tangent=Math.atan((scrollRoadZ(x+.25)-scrollRoadZ(x-.25))/.5);
  fieldOfView.yaw=view?.angle==null?0:view.angle-tangent;
  if(view?.at===166)fieldOfView.yaw=Math.atan2(scrollRoadZ(166)-z,166-x)-tangent;
  player.rotation.y=Math.PI*.5-(tangent+fieldOfView.yaw);
  arrival=view?{x,z,anchor}:null;updateCamera(0,true);syncPlace();
}
function syncPlace(){
  active=nearest(paintingPosition());const place=sections[active];
  if(cursorIndex!==active){$id('place').textContent=window.qmLang.name(place.id);document.querySelectorAll('.section-jump').forEach((e,i)=>e.setAttribute('aria-current',String(i===active)));cursorIndex=active}
  $id('trail').style.setProperty('--travel',(player.position.x/230*100).toFixed(2)+'%');
}
function setMode(next){mode=next;keys.clear();route=[];drag=null;audio.setPaused?.(paused||mode!=='walk'||document.hidden);document.body.dataset.mode=mode}
function begin(){if(!entered){entered=true;paused=false;muted=false;try{Promise.resolve(audio.start?.()).catch(()=>{muted=true;syncControls()})}catch(e){muted=true}audio.setMuted?.(muted)}
  setMode('walk');syncControls();renderer.domElement.focus({preventScroll:true})}
function syncControls(){const sb=$id('sound'),pb=$id('pause');sb.textContent=window.qmLang.t(muted?'sound.off':'sound.on');sb.setAttribute('aria-pressed',String(!muted));pb.textContent=window.qmLang.t(paused?'pause.resume':'pause.stop');pb.setAttribute('aria-pressed',String(paused));$id('pause-sign').hidden=!paused;
  $id('overview').textContent=window.qmLang.t(fieldOfView.overview?'view.street':'view.over');$id('weather').textContent=window.qmLang.t(weather?'weather.rain':'weather.sun');$id('weather').setAttribute('aria-pressed',String(!!weather))}
window.qmLang.onChange(()=>{
  cursorIndex=-1;syncPlace();syncControls();renderer.domElement.setAttribute('aria-label',window.qmLang.t('canvas.walk'));
});
function pauseGame(){if(mode!=='walk')return;paused=!paused;keys.clear();audio.setPaused?.(paused);syncControls()}
$id('enter').onclick=begin;$id('pause').onclick=pauseGame;
$id('sound').onclick=async()=>{muted=!muted;if(!muted)try{await audio.start?.()}catch{muted=true}audio.setMuted?.(muted);syncControls()};
$id('overview').onclick=()=>{fieldOfView.overview=!fieldOfView.overview;updateCamera(0,true);renderer.render(scene,camera);syncControls()};
$id('weather').onclick=()=>{weather=weather?0:1;syncControls()};
document.addEventListener('visibilitychange',()=>{keys.clear();drag=null;prior=performance.now();audio.setPaused?.(paused||mode!=='walk'||document.hidden)});
window.addEventListener('blur',()=>{keys.clear();drag=null});
function openReference(){setMode('original');refView.open(paintingPosition())}
function closeReference(){setMode(entered?'walk':'title');if(entered)renderer.domElement.focus()}
const refView=window.qmReference;window.qmJump=goToX;window.qmEnter=begin;window.qmClosed=closeReference;
$id('original-button').onclick=openReference;$id('title-original').onclick=openReference;
$id('regions').onclick=()=>setMode(mode==='regions'?'walk':'regions');$id('regions-close').onclick=()=>setMode('walk');
$id('help').onclick=()=>setMode('help');$id('help-close').onclick=()=>setMode('walk');
document.querySelectorAll('.section-jump').forEach((btn,i)=>btn.onclick=()=>{goToX(sections[i].x);setMode('walk');renderer.domElement.focus()});
const moveKeys=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyQ','KeyE','ShiftLeft','ShiftRight']);
window.addEventListener('keydown',e=>{
  if(e.code==='Escape'&&mode!=='title'){if(mode==='original')refView.close();else if(mode!=='walk')setMode('walk');else if(paused)pauseGame();return}
  if(mode!=='walk'||e.target.closest?.('input,select'))return;
  if(e.code==='Space'&&e.target.closest?.('button,a'))return;
  if(e.code==='Space'&&!e.repeat){e.preventDefault();pauseGame();return}
  if(paused)return;if(moveKeys.has(e.code)){e.preventDefault();keys.add(e.code)}
  if(e.code==='KeyR')fieldOfView.yaw=0;
});
window.addEventListener('keyup',e=>keys.delete(e.code));
const canvas=renderer.domElement;
canvas.addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('pointerdown',e=>{if(mode!=='walk'||paused||!e.isPrimary)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX};suppressClick=false;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;if(!suppressClick&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;suppressClick=true;fieldOfView.yaw+=(e.clientX-drag.last)*.006;drag.last=e.clientX});
canvas.addEventListener('pointerup',e=>{if(!drag||drag.id!==e.pointerId)return;drag=null;if(mode!=='walk'||paused||suppressClick||e.button!==0)return;
  const r=canvas.getBoundingClientRect();uv.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(uv,camera);
  const dir=ray.ray.direction,origin=ray.ray.origin;if(dir.y>=-.012)return;
  const hit=new P();for(let t=.3;t<92;t+=.13){hit.copy(dir).multiplyScalar(t).add(origin);if(hit.y<=scrollGround(hit.x,hit.z)){const path=planRoute(hit.x,hit.z);if(path.length)route=path;break}}
});
for(const event of ['pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{if(drag?.id===e.pointerId)drag=null});canvas.addEventListener('wheel',e=>{if(mode==='walk'){e.preventDefault();fieldOfView.distance=clamp(fieldOfView.distance+e.deltaY*.004,3.6,9)}},{passive:false});
function resize(){const w=innerWidth,h=innerHeight;camera.aspect=w/h;camera.fov=w/h<.8?59:49;camera.updateProjectionMatrix();renderer.setSize(w,h);if(paused&&mode==='walk')renderer.render(scene,camera)}
window.addEventListener('resize',resize);resize();
const drizzleCount=360,dropPos=new Float32Array(drizzleCount*6),dropGeo=new Ee(),dropAttr=new te(dropPos,3);
dropGeo.setAttribute('position',dropAttr);const drops=new Uh(dropGeo,new ma({color:0xc5d3ce,transparent:true,opacity:.48,depthWrite:false}));drops.isLineSegments=true;drops.type='LineSegments';drops.frustumCulled=false;scene.add(drops);
const clearAir=new _q(0xdadbc7),rainAir=new _q(0x9daeb0);
const sunlightClear=new _q(0xffe3af),sunlightRain=new _q(0xdbe8e7);
const skyClear=new _q(0xf5efda),skyRain=new _q(0xc9dddf);
const groundClear=new _q(0x969b85),groundRain=new _q(0x798781);
function skyWeather(dt){
  rain+=(weather-rain)*(1-Math.exp(-dt*.8));ctx.rain=rain;
  terrain.wetness(rain);rainwater(rain,time);
  scene.fog.color.copy(clearAir).lerp(rainAir,rain);
  hemi.color.copy(skyClear).lerp(skyRain,rain);hemi.groundColor.copy(groundClear).lerp(groundRain,rain);
  sunlight.color.copy(sunlightClear).lerp(sunlightRain,rain);
  hemi.intensity=1.46+.21*rain;sunlight.intensity=2.52-1.80*rain;
  sunlight.target.position.set(focus.x,0,focus.z);sunlight.position.set(focus.x-13,22,focus.z+12);sunlight.target.updateMatrixWorld();
  scene.fog.near=39-10*rain;scene.fog.far=105-27*rain;sky.update({cloud:rain*.92},camera,time);
  drops.visible=rain>.018;if(drops.visible){drops.material.opacity=rain*.43;for(let i=0;i<drizzleCount;i++){
    const u=((i*.754877666+time*.04)%1-.5)*23,v=((i*.56984029+time*.012)%1-.5)*18,y=((i*.6180339-time*.7)%1+1)%1*9,k=i*6;
    dropPos[k]=focus.x+u;dropPos[k+1]=y;dropPos[k+2]=focus.z+v;dropPos[k+3]=focus.x+u+.036;dropPos[k+4]=y-.21;dropPos[k+5]=focus.z+v+.02
  }dropAttr.needsUpdate=true}
}
function fail(e){window.qmLang.setError('error.walk');console.error(e)}
function frame(ms){const dt=Math.min(.08,Math.max(0,(ms-prior)/1000));prior=ms;
  if(!document.hidden&&mode==='walk'&&!paused){
    time+=dt;walk(dt);
    canal.update?.(time,dt);residents.update?.(time,dt);procession?.update(time,dt);district.update?.(time,dt);updateCamera(dt);skyWeather(dt);audio.update?.(time,dt);syncPlace();
    renderer.render(scene,camera)}requestAnimationFrame(frame)}
if(new URLSearchParams(location.search).has('inspect'))window.qingmingQA={state:()=>({x:player.position.x,y:player.position.y,z:player.position.z,region:window.qmLang.name(sections[active].id),regionId:sections[active].id,paintingX:paintingPosition(),paused,muted,time,mode,route:route.length,view:player.userData.paperView,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles}),goToRegion(i){goToX(sections[i].x)},get scene(){return scene},get camera(){return camera},get ctx(){return ctx}};
YE().then(()=>{goToX(sections[0].x);skyWeather(0);hero.update(0,0,0);renderer.render(scene,camera);$id('enter').disabled=false;$id('ref-go').disabled=false;$id('enter').textContent=window.qmLang.t('entry.ready');syncControls();prior=performance.now();requestAnimationFrame(frame)}).catch(fail);

}