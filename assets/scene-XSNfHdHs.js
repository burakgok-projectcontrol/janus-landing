import{_ as e,a as t,c as n,d as r,f as i,g as a,h as o,i as s,l as c,m as l,n as u,o as d,p as f,r as p,s as m,t as h,u as g,v as _,y as v}from"./main-D68dGmI8.js";var y=1e3,b=1001,x=1002,S=1003,C=1004,w=1005,T=1006,E=1007,D=1008,O=1009,k=1010,A=1011,j=1012,M=1013,N=1014,ee=1015,P=1016,te=1017,ne=1018,re=1020,ie=35902,F=35899,I=1021,L=1022,R=1023,z=1026,B=1027,ae=1028,oe=1029,se=1030,ce=1031,le=1033,ue=33776,de=33777,fe=33778,pe=33779,me=35840,he=35841,ge=35842,_e=35843,ve=36196,ye=37492,be=37496,xe=37488,Se=37489,Ce=37490,we=37491,Te=37808,Ee=37809,et=37810,tt=37811,V=37812,nt=37813,rt=37814,it=37815,H=37816,at=37817,U=37818,W=37819,ot=37820,st=37821,ct=36492,lt=36494,ut=36495,dt=36283,ft=36284,pt=36285,mt=36286,ht=2300,gt=2301,_t=2302,vt=2303,yt=2400,bt=2401,xt=2402,St=3200,Ct=`srgb`,wt=`srgb-linear`,Tt=`linear`,Et=`srgb`,en=7680,tn=35044,nn=2e3;function rn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function an(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function on(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function sn(){let e=on(`canvas`);return e.style.display=`block`,e}var cn={};function ln(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function un(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function G(...e){e=un(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function K(...e){e=un(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function dn(...e){let t=e.join(` `);t in cn||(cn[t]=!0,G(...e))}function fn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},mn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},hn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gn=Math.PI/180,_n=180/Math.PI;function vn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(hn[e&255]+hn[e>>8&255]+hn[e>>16&255]+hn[e>>24&255]+`-`+hn[t&255]+hn[t>>8&255]+`-`+hn[t>>16&15|64]+hn[t>>24&255]+`-`+hn[n&63|128]+hn[n>>8&255]+`-`+hn[n>>16&255]+hn[n>>24&255]+hn[r&255]+hn[r>>8&255]+hn[r>>16&255]+hn[r>>24&255]).toLowerCase()}function q(e,t,n){return Math.max(t,Math.min(n,e))}function yn(e,t){return(e%t+t)%t}function bn(e,t,n){return(1-n)*e+n*t}function xn(e){return 2**Math.floor(Math.log2(e))}function Sn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Cn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function wn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var J=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(q(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:G(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(q(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(er.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(er.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this.z=q(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this.z=q(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return En.copy(this).projectOnVector(e),this.sub(En)}reflect(e){return this.sub(En.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(q(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},En=new Y,er=new Tn,X=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return dn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(tr.makeScale(e,t)),this}rotate(e){return dn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(tr.makeRotation(-e)),this}translate(e,t){return dn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(tr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tr=new X,nr=new X().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rr=new X().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ir=function(){let e={enabled:!0,workingColorSpace:wt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ar(e.r),e.g=ar(e.g),e.b=ar(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=or(e.r),e.g=or(e.g),e.b=or(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Tt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[wt]:{primaries:t,whitePoint:r,transfer:Tt,toXYZ:nr,fromXYZ:rr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:t,whitePoint:r,transfer:Et,toXYZ:nr,fromXYZ:rr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),e}();function ar(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function or(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var sr,cr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=on(`canvas`)),sr.width=e.width,sr.height=e.height;let t=sr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=on(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ar(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ar(t[e]/255)*255):t[e]=ar(t[e]);return{data:t,width:e.width,height:e.height}}return G(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},lr=0,ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=vn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(dr(r[t].image)):e.push(dr(r[t]))}else e=dr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function dr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?cr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(G(`Texture: Unable to serialize Texture.`),{})}var fr=0,pr=new Y,mr=class e extends mn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=b,i=b,a=T,o=D,s=R,c=O,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=vn(),this.name=``,this.source=new ur(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new X,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pr).x}get height(){return this.source.getSize(pr).y}get depth(){return this.source.getSize(pr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){G(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case y:e.x-=Math.floor(e.x);break;case b:e.x=e.x<0?0:1;break;case x:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case y:e.y-=Math.floor(e.y);break;case b:e.y=e.y<0?0:1;break;case x:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mr.DEFAULT_IMAGE=null,mr.DEFAULT_MAPPING=300,mr.DEFAULT_ANISOTROPY=1;var hr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=q(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this.z=q(this.z,e.z,t.z),this.w=q(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this.z=q(this.z,e,t),this.w=q(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gr=class extends mn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:T,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new hr(0,0,e,t),this.scissorTest=!1,this.viewport=new hr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new mr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:T,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},_r=class extends gr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vr=class extends mr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=S,this.minFilter=S,this.wrapR=b,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},yr=class extends mr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=S,this.minFilter=S,this.wrapR=b,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},br=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xr.setFromMatrixColumn(e,0).length(),i=1/xr.setFromMatrixColumn(e,1).length(),a=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cr,e,wr)}lookAt(e,t,n){let r=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Tr.crossVectors(n,ei),Tr.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Tr.crossVectors(n,ei)),Tr.normalize(),Er.crossVectors(ei,Tr),r[0]=Tr.x,r[4]=Er.x,r[8]=ei.x,r[1]=Tr.y,r[5]=Er.y,r[9]=ei.y,r[2]=Tr.z,r[6]=Er.z,r[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=xr.set(r[0],r[1],r[2]).length(),o=xr.set(r[4],r[5],r[6]).length(),s=xr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Sr.copy(this);let c=1/a,l=1/o,u=1/s;return Sr.elements[0]*=c,Sr.elements[1]*=c,Sr.elements[2]*=c,Sr.elements[4]*=l,Sr.elements[5]*=l,Sr.elements[6]*=l,Sr.elements[8]*=u,Sr.elements[9]*=u,Sr.elements[10]*=u,t.setFromRotationMatrix(Sr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=nn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=nn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new Y,Sr=new br,Cr=new Y(0,0,0),wr=new Y(1,1,1),Tr=new Y,Er=new Y,ei=new Y,ti=new br,ni=new Tn,ri=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(q(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-q(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(q(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-q(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(q(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-q(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:G(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ti.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ti,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ni.setFromEuler(this),this.setFromQuaternion(ni,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER=`XYZ`;var ii=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ai=0,oi=new Y,si=new Tn,ci=new br,li=new Y,ui=new Y,di=new Y,fi=new Tn,pi=new Y(1,0,0),mi=new Y(0,1,0),hi=new Y(0,0,1),gi={type:`added`},_i={type:`removed`},vi={type:`childadded`,child:null},yi={type:`childremoved`,child:null},bi=!0,xi=!0,Si=class e extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=vn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new ri,r=new Tn,i=new Y(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new br},normalMatrix:{value:new X}}),this.matrix=new br,this.matrixWorld=new br,this.matrixAutoUpdate=bi,this.matrixWorldAutoUpdate=xi,this.matrixWorldNeedsUpdate=!1,this.layers=new ii,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.multiply(si),this}rotateOnWorldAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.premultiply(si),this}rotateX(e){return this.rotateOnAxis(pi,e)}rotateY(e){return this.rotateOnAxis(mi,e)}rotateZ(e){return this.rotateOnAxis(hi,e)}translateOnAxis(e,t){return oi.copy(e).applyQuaternion(this.quaternion),this.position.add(oi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pi,e)}translateY(e){return this.translateOnAxis(mi,e)}translateZ(e){return this.translateOnAxis(hi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?li.copy(e):li.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ui.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(ui,li,this.up):ci.lookAt(li,ui,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),si.setFromRotationMatrix(ci),this.quaternion.premultiply(si.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(K(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gi),vi.child=e,this.dispatchEvent(vi),vi.child=null):K(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_i),yi.child=e,this.dispatchEvent(yi),yi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gi),vi.child=e,this.dispatchEvent(vi),vi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,e,di),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,fi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),bi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){dn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),bi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),xi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){dn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),xi=e}};Si.DEFAULT_UP=new Y(0,1,0);var Ci=class extends Si{constructor(){super(),this.isGroup=!0,this.type=`Group`}},wi={type:`move`},Ti=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ei={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ea={h:0,s:0,l:0},ta={h:0,s:0,l:0};function na(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ra=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ir.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ir.workingColorSpace){return this.r=e,this.g=t,this.b=n,ir.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ir.workingColorSpace){if(e=yn(e,1),t=q(t,0,1),n=q(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=na(i,r,e+1/3),this.g=na(i,r,e),this.b=na(i,r,e-1/3)}return ir.colorSpaceToWorking(this,r),this}setStyle(e,t=Ct){function n(t){t!==void 0&&parseFloat(t)<1&&G(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:G(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);G(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=Ei[e.toLowerCase()];return n===void 0?G(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ir.workingToColorSpace(ia.copy(this),e),Math.round(q(ia.r*255,0,255))*65536+Math.round(q(ia.g*255,0,255))*256+Math.round(q(ia.b*255,0,255))}getHexString(e=Ct){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ir.workingColorSpace){ir.workingToColorSpace(ia.copy(this),t);let n=ia.r,r=ia.g,i=ia.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ir.workingColorSpace){return ir.workingToColorSpace(ia.copy(this),t),e.r=ia.r,e.g=ia.g,e.b=ia.b,e}getStyle(e=Ct){ir.workingToColorSpace(ia.copy(this),e);let t=ia.r,n=ia.g,r=ia.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ea),this.setHSL(ea.h+e,ea.s+t,ea.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ea),e.getHSL(ta),ea.s===0&&(ea.h=ta.h),ta.s===0&&(ta.h=ea.h);let n=bn(ea.h,ta.h,t),r=bn(ea.s,ta.s,t),i=bn(ea.l,ta.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ia=new ra;ra.NAMES=Ei;var aa=class extends Si{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oa=new Y,sa=new Y,ca=new Y,la=new Y,ua=new Y,da=new Y,fa=new Y,pa=new Y,ma=new Y,ha=new Y,ga=new hr,_a=new hr,va=new hr,ya=class e{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),oa.subVectors(e,t),r.cross(oa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){oa.subVectors(r,t),sa.subVectors(n,t),ca.subVectors(e,t);let a=oa.dot(oa),o=oa.dot(sa),s=oa.dot(ca),c=sa.dot(sa),l=sa.dot(ca),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,la)!==null&&la.x>=0&&la.y>=0&&la.x+la.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,la)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,la.x),s.addScaledVector(a,la.y),s.addScaledVector(o,la.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ga.setScalar(0),_a.setScalar(0),va.setScalar(0),ga.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,n),va.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ga,i.x),a.addScaledVector(_a,i.y),a.addScaledVector(va,i.z),a}static isFrontFacing(e,t,n,r){return oa.subVectors(n,t),sa.subVectors(e,t),oa.cross(sa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oa.subVectors(this.c,this.b),sa.subVectors(this.a,this.b),oa.cross(sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ua.subVectors(r,n),da.subVectors(i,n),pa.subVectors(e,n);let s=ua.dot(pa),c=da.dot(pa);if(s<=0&&c<=0)return t.copy(n);ma.subVectors(e,r);let l=ua.dot(ma),u=da.dot(ma);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ua,a);ha.subVectors(e,i);let f=ua.dot(ha),p=da.dot(ha);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(da,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ua,a).addScaledVector(da,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ba=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Sa):Sa.fromBufferAttribute(r,t),Sa.applyMatrix4(e.matrixWorld),this.expandByPoint(Sa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Sa),Sa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ro),io.subVectors(this.max,ro),wa.subVectors(e.a,ro),Ta.subVectors(e.b,ro),Ea.subVectors(e.c,ro),!co(so,wa,Ta,Ea,io)))return!1;eo.subVectors(Ta,wa),to.subVectors(Ea,Ta),no.subVectors(wa,Ea);let t=[0,-eo.z,eo.y,0,-to.z,to.y,0,-no.z,no.y,eo.z,0,-eo.x,to.z,0,-to.x,no.z,0,-no.x,-eo.y,eo.x,0,-to.y,to.x,0,-no.y,no.x,0];return co(t,wa,Ta,Ea,io)?(ao.crossVectors(eo,to),t=[ao.x,ao.y,ao.z],co(t,wa,Ta,Ea,io)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xa=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Sa=new Y,Ca=new ba,wa=new Y,Ta=new Y,Ea=new Y,eo=new Y,to=new Y,no=new Y,ro=new Y,io=new Y,ao=new Y,oo=new Y,so=[1,0,0,0,1,0,0,0,1];function co(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){oo.fromArray(e,a);let o=i.x*Math.abs(oo.x)+i.y*Math.abs(oo.y)+i.z*Math.abs(oo.z),s=t.dot(oo),c=n.dot(oo),l=r.dot(oo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var lo=new Y,uo=new J,fo=0,po=class extends mn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=tn,this.updateRanges=[],this.gpuType=ee,this.version=0,this._normalizationScale=e===void 0?void 0:Sn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXYZ(t,lo.x,lo.y,lo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix4(e),this.setXYZ(t,lo.x,lo.y,lo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyNormalMatrix(e),this.setXYZ(t,lo.x,lo.y,lo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.transformDirection(e),this.setXYZ(t,lo.x,lo.y,lo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Cn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?wn(e,this.array):Math.round(e*t)}},mo=class extends po{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ho=class extends po{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Z=class extends po{constructor(e,t,n){super(new Float32Array(e),t,n)}},go=new ba,_o=new Y,vo=new Y,yo=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?go.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_o,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(vo)),this.expandByPoint(_o.copy(e.center).sub(vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bo=0,xo=new br,So=new Si,Co=new Y,wo=new ba,To=new ba,Eo=new Y,es=new Y,ts=new Y,ns=class e extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bo++}),this.uuid=vn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(rn(e)?ho:mo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new X().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xo.makeRotationFromQuaternion(e),this.applyMatrix4(xo),this}rotateX(e){return xo.makeRotationX(e),this.applyMatrix4(xo),this}rotateY(e){return xo.makeRotationY(e),this.applyMatrix4(xo),this}rotateZ(e){return xo.makeRotationZ(e),this.applyMatrix4(xo),this}translate(e,t,n){return xo.makeTranslation(e,t,n),this.applyMatrix4(xo),this}scale(e,t,n){return xo.makeScale(e,t,n),this.applyMatrix4(xo),this}lookAt(e){return So.lookAt(e),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Co).negate(),this.translate(Co.x,Co.y,Co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Z(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&G(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ba);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wo.setFromBufferAttribute(n),this.morphTargetsRelative?(es.addVectors(this.boundingBox.min,wo.min),ts.addVectors(this.boundingBox.max,wo.max),this.boundingBox.expandByPoint(es),this.boundingBox.expandByPoint(ts)):(this.boundingBox.expandByPoint(wo.min),this.boundingBox.expandByPoint(wo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&K(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Y,1/0);else if(e){let n=this.boundingSphere.center;if(wo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];To.setFromBufferAttribute(n),this.morphTargetsRelative?(es.addVectors(wo.min,To.min),ts.addVectors(wo.max,To.max),wo.expandByPoint(es),wo.expandByPoint(ts)):(wo.expandByPoint(To.min),wo.expandByPoint(To.max))}wo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Eo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Eo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Eo.fromBufferAttribute(a,t),o&&(Co.fromBufferAttribute(e,t),Eo.add(Co)),r=Math.max(r,n.distanceToSquared(Eo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&K(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){K(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new po(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Y,s[e]=new Y;let l=new Y,u=new Y,d=new Y,f=new J,p=new J,m=new J,h=new Y,g=new Y;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Y,b=new Y,x=new Y,S=new Y;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new po(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Y,i=new Y,a=new Y,o=new Y,s=new Y,c=new Y,l=new Y,u=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Eo.fromBufferAttribute(e,t),Eo.normalize(),e.setXYZ(t,Eo.x,Eo.y,Eo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new po(a,r,i)}if(this.index===null)return G(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},rs=new Y,is=new Y,as=new X,os=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rs.subVectors(n,t).cross(is.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||as.getNormalMatrix(e),r=this.coplanarPoint(rs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ss=0,cs=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ss++}),this.uuid=vn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ra(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=en,this.stencilZFail=en,this.stencilZPass=en,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){G(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ra().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new os().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new J().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new J().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ls=new Y,us=new Y,ds=new Y,fs=new Y,ps=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){us.copy(e).add(t).multiplyScalar(.5),ds.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(us);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ds),o=fs.dot(this.direction),s=-fs.dot(ds),c=fs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(us).addScaledVector(ds,d),f}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),r=ls.dot(ls)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,re=E-P*D,ie=O-ee*A,F=k-P*A,I=j-ee*N,L=M-P*N,R=I*F-L*ie,z=ne*L-re*I,B=ie*re-F*ne;if(r){if(R<0||z<0||B<0)return null}else if((R<0||z<0||B<0)&&(R>0||z>0||B>0))return null;let ae=R+z+B;if(ae===0)return null;let oe=te*(R*D+z*A+B*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ms=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ra(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hs=new br,gs=new ps,_s=new yo,vs=new Y,ys=new Y,bs=new Y,xs=new Y,Ss=new Y,Cs=new Y,ws=new Y,Ts=new J,Es=new J,ec=new J,tc=new hr,nc=new hr,rc=new Y,ic=new Y,ac=class extends Si{constructor(e=new ns,t=new ms){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){nc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(tc.fromBufferAttribute(a[e],t),o?nc.addScaledVector(tc,r):nc.addScaledVector(tc.sub(n),r))}n.add(nc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_s.copy(n.boundingSphere),_s.applyMatrix4(i),gs.copy(e.ray).recast(e.near),_s.containsPoint(gs.origin)===!1&&(gs.intersectSphere(_s,vs)===null||gs.origin.distanceToSquared(vs)>(e.far-e.near)**2)||(hs.copy(i).invert(),gs.copy(e.ray).applyMatrix4(hs),(n.boundingBox===null||gs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=sc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=sc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=sc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=sc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function oc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ic.copy(s),ic.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ic);return c<n.near||c>n.far?null:{distance:c,point:ic.clone(),object:e}}function sc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ys),e.getVertexAttribute(`position`,c,bs),e.getVertexAttribute(`position`,l,xs);let u=oc(e,t,n,r,ys,bs,xs,rc);if(u){let t=new Y;ya.getBarycoord(rc,ys,bs,xs,t),i&&(e.getVertexAttribute(`uv`,s,Ts),e.getVertexAttribute(`uv`,c,Es),e.getVertexAttribute(`uv`,l,ec),u.uv=new J().addScaledVector(Ts,t.x).addScaledVector(Es,t.y).addScaledVector(ec,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ts),e.getVertexAttribute(`uv1`,c,Es),e.getVertexAttribute(`uv1`,l,ec),u.uv1=new J().addScaledVector(Ts,t.x).addScaledVector(Es,t.y).addScaledVector(ec,t.z)),o&&(e.getVertexAttribute(`normal`,s,Ss),e.getVertexAttribute(`normal`,c,Cs),e.getVertexAttribute(`normal`,l,ws),u.normal=new Y().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new Y,materialIndex:0};ya.getNormal(ys,bs,xs,n.normal),u.face=n,u.barycoord=t}return u}var cc=class extends mr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=S,l=S,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lc=class extends po{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uc=new yo,dc=new J(.5,.5),fc=new Y,pc=class{constructor(e=new os,t=new os,n=new os,r=new os,i=new os,a=new os){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),uc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),uc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(uc)}intersectsSprite(e){return uc.center.set(0,0,0),uc.radius=.7071067811865476+dc.distanceTo(e.center),uc.applyMatrix4(e.matrixWorld),this.intersectsSphere(uc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fc.x=r.normal.x>0?e.max.x:e.min.x,fc.y=r.normal.y>0?e.max.y:e.min.y,fc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mc=new br,hc=class e{constructor(){this.coordinateSystem=nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pc),n[e].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gc=class extends cs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new ra(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_c=new Y,vc=new Y,yc=new br,bc=new ps,xc=new yo,Sc=new Y,Cc=new Y,wc=class extends Si{constructor(e=new ns,t=new gc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)_c.fromBufferAttribute(t,e-1),vc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=_c.distanceTo(vc);e.setAttribute(`lineDistance`,new Z(n,1))}else G(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(r),xc.radius+=i,e.ray.intersectsSphere(xc)===!1)return;yc.copy(r).invert(),bc.copy(e.ray).applyMatrix4(yc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Tc(this,e,bc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Tc(this,e,bc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Tc(this,e,bc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Tc(this,e,bc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Tc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(_c.fromBufferAttribute(s,i),vc.fromBufferAttribute(s,a),n.distanceSqToSegment(_c,vc,Sc,Cc)>r)return;Sc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Sc);if(!(c<t.near||c>t.far))return{distance:c,point:Cc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ec=new Y,el=new Y,tl=class extends wc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ec.fromBufferAttribute(t,e),el.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ec.distanceTo(el);e.setAttribute(`lineDistance`,new Z(n,1))}else G(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},nl=class extends wc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},rl=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new ra(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},il=new br,al=new ps,ol=new yo,sl=new Y,cl=class extends Si{constructor(e=new ns,t=new rl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),ol.radius+=i,e.ray.intersectsSphere(ol)===!1)return;il.copy(r).invert(),al.copy(e.ray).applyMatrix4(il);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);sl.fromBufferAttribute(l,n),ll(sl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)sl.fromBufferAttribute(l,a),ll(sl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ll(e,t,n,r,i,a,o){let s=al.distanceSqToPoint(e);if(s<n){let n=new Y;al.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ul=class extends mr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dl=class extends mr{constructor(e,t,n=N,r,i,a,o=S,s=S,c,l=z,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fl=class extends dl{constructor(e,t=N,n=301,r,i,a=S,o=S,s,c=z){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pl=class extends mr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ml=class e extends ns{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Y;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hl=class e extends ns{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new Y,l=new J;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Z(a,3)),this.setAttribute(`normal`,new Z(o,3)),this.setAttribute(`uv`,new Z(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gl=class e extends ns{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new Y,_=new Y,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function _(n){let i=p,a=new J,m=new Y,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_l=class e extends ns{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new Y,r=new Y,i=new Y;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new Y;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new Y;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new Z(i,3)),this.setAttribute(`normal`,new Z(i.slice(),3)),this.setAttribute(`uv`,new Z(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new Y,t=new Y,n=new Y,r=new Y,o=new J,s=new J,c=new J;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},vl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){G(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new J:new Y);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,r=[],i=[],a=[],o=new Y,s=new br;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Y)}i[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(q(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(q(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function yl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var bl=new Y,xl=new Y,Sl=new yl,Cl=new yl,wl=new yl,Tl=class extends vl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Y){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(xl.subVectors(r[0],r[1]).add(r[0]),c=xl);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(bl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=bl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Sl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Cl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),wl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Sl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Cl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),wl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Sl.calc(s),Cl.calc(s),wl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},El=class e extends _l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},eu=class e extends ns{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},tu=class e extends ns{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new Y,p=new J;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Z(s,3)),this.setAttribute(`normal`,new Z(c,3)),this.setAttribute(`uv`,new Z(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},nu=class e extends ns{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Y,d=new Y,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ru(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(au(i))i.isRenderTargetTexture?(G(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(au(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function iu(e){let t={};for(let n=0;n<e.length;n++){let r=ru(e[n]);for(let e in r)t[e]=r[e]}return t}function au(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ou(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function su(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ir.workingColorSpace}var cu={clone:ru,merge:iu},lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,du=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lu,this.fragmentShader=uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ru(e.uniforms),this.uniformsGroups=ou(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ra().setHex(r.value);break;case`v2`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new hr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new br().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fu=class extends du{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},pu=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=St,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mu=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _u=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},vu=class extends _u{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yt,endingEnd:yt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case bt:i=e,o=2*t-n;break;case xt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case bt:a=e,s=2*n-t;break;case xt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},yu=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},bu=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xu=class extends _u{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wu(n,t,g,y,r);i[p]=Su(x,o,_,b,m)}return i}};function Su(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Cu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Su(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Cu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Tu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hu(t,this.TimeBufferType),this.values=hu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hu(e.times,Array),values:hu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gu(e.settings)&&(n.settings={inTangents:hu(e.settings.inTangents,Array),outTangents:hu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ht:t=this.InterpolantFactoryMethodDiscrete;break;case gt:t=this.InterpolantFactoryMethodLinear;break;case _t:t=this.InterpolantFactoryMethodSmooth;break;case vt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return G(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ht;case this.InterpolantFactoryMethodLinear:return gt;case this.InterpolantFactoryMethodSmooth:return _t;case this.InterpolantFactoryMethodBezier:return vt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gu(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gu(this.settings)&&(ed(this.settings.inTangents,e),ed(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(K(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(K(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){K(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){K(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&an(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){K(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_t,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Eu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ed(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Tu.prototype.ValueTypeName=``,Tu.prototype.TimeBufferType=Float32Array,Tu.prototype.ValueBufferType=Float32Array,Tu.prototype.DefaultInterpolation=gt;var td=class extends Tu{constructor(e,t,n){super(e,t,n)}};td.prototype.ValueTypeName=`bool`,td.prototype.ValueBufferType=Array,td.prototype.DefaultInterpolation=ht,td.prototype.InterpolantFactoryMethodLinear=void 0,td.prototype.InterpolantFactoryMethodSmooth=void 0;var nd=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}};nd.prototype.ValueTypeName=`color`;var rd=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}};rd.prototype.ValueTypeName=`number`;var id=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Tn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ad=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new id(this.times,this.values,this.getValueSize(),e)}};ad.prototype.ValueTypeName=`quaternion`,ad.prototype.InterpolantFactoryMethodSmooth=void 0;var od=class extends Tu{constructor(e,t,n){super(e,t,n)}};od.prototype.ValueTypeName=`string`,od.prototype.ValueBufferType=Array,od.prototype.DefaultInterpolation=ht,od.prototype.InterpolantFactoryMethodLinear=void 0,od.prototype.InterpolantFactoryMethodSmooth=void 0;var sd=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}};sd.prototype.ValueTypeName=`vector`;var cd={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ld(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ld(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ld(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ud=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},dd=class{constructor(e){this.manager=e===void 0?ud:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dd.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var fd=new WeakMap,pd=class extends dd{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=cd.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=fd.get(a);e===void 0&&(e=[],fd.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=on(`img`);function s(){l(),t&&t(this);let n=fd.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}fd.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),cd.remove(`image:${e}`);let n=fd.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}fd.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),cd.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},md=class extends dd{constructor(e){super(e)}load(e,t,n,r){let i=new mr,a=new pd(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},hd=new Y,gd=new Tn,_d=new Y,vd=class extends Si{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new br,this.projectionMatrix=new br,this.projectionMatrixInverse=new br,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hd,gd,_d),_d.x===1&&_d.y===1&&_d.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hd,gd,_d.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hd,gd,_d),_d.x===1&&_d.y===1&&_d.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hd,gd,_d.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yd=new Y,bd=new J,xd=new J,Sd=class extends vd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_n*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _n*2*Math.atan(Math.tan(gn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yd.x,yd.y).multiplyScalar(-e/yd.z),yd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yd.x,yd.y).multiplyScalar(-e/yd.z)}getViewSize(e,t){return this.getViewBounds(e,bd,xd),t.subVectors(xd,bd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cd=class extends vd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wd=class extends ns{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Td=-90,Ed=1,ef=class extends Si{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sd(Td,Ed,e,t);r.layers=this.layers,this.add(r);let i=new Sd(Td,Ed,e,t);i.layers=this.layers,this.add(i);let a=new Sd(Td,Ed,e,t);a.layers=this.layers,this.add(a);let o=new Sd(Td,Ed,e,t);o.layers=this.layers,this.add(o);let s=new Sd(Td,Ed,e,t);s.layers=this.layers,this.add(s);let c=new Sd(Td,Ed,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tf=class extends Sd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},nf=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=rf.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function rf(){this._document.hidden===!1&&this.reset()}var af=RegExp(`[\\[\\]\\.:\\/]`,`g`),of=`[^\\[\\]\\.:\\/]`,sf=`((?:WC+[\\/:])*)`.replace(`WC`,of),cf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,of),lf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,of),uf=RegExp(`^`+sf+`([^\\[\\]:\\/]+)?`+cf+lf+`$`),df=[`material`,`materials`,`bones`,`map`],ff=[`__proto__`,`constructor`,`prototype`],pf=class{constructor(e,t,n){let r=n||mf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(af,``)}static parseTrackName(e){let t=uf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);df.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){G(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ff.includes(r)||ff.includes(n.objectIndex)||ff.includes(i)||ff.includes(a)){K(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){K(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){K(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){K(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){K(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){K(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){K(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){K(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mf.Composite=pf,mf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mf.prototype.GetterByBindingType=[mf.prototype._getValue_direct,mf.prototype._getValue_array,mf.prototype._getValue_arrayElement,mf.prototype._getValue_toArray],mf.prototype.SetterByBindingTypeAndVersioning=[[mf.prototype._setValue_direct,mf.prototype._setValue_direct_setNeedsUpdate,mf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_array,mf.prototype._setValue_array_setNeedsUpdate,mf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_arrayElement,mf.prototype._setValue_arrayElement_setNeedsUpdate,mf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_fromArray,mf.prototype._setValue_fromArray_setNeedsUpdate,mf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hf=new br,gf=class{constructor(e,t,n=0,r=1/0){this.ray=new ps(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ii,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):K(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return hf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hf),this}intersectObject(e,t=!0,n=[]){return vf(e,this,n,t),n.sort(_f),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)vf(e[r],this,n,t);return n.sort(_f),n}};function _f(e,t){return e.distance-t.distance}function vf(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)vf(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function yf(e,t,n,r){let i=bf(r);switch(n){case I:return e*t;case ae:case oe:return e*t/i.components*i.byteLength;case se:case ce:return e*t*2/i.components*i.byteLength;case L:return e*t*3/i.components*i.byteLength;case R:case le:return e*t*4/i.components*i.byteLength;case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:case _e:return Math.max(e,16)*Math.max(t,8)/4;case me:case ge:return Math.max(e,8)*Math.max(t,8)/2;case ve:case ye:case xe:case Se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case be:case Ce:case we:case Te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ee:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case et:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case V:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case H:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case U:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case W:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case st:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ct:case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16;case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*8;case pt:case mt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function bf(e){switch(e){case O:case k:return{byteLength:1,components:1};case j:case A:case P:return{byteLength:2,components:1};case te:case ne:return{byteLength:2,components:4};case N:case M:case ee:return{byteLength:4,components:1};case ie:case F:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?G(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function xf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sf(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Cf=class extends _r{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ul(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ml(5,5,5),i=new du({name:`CubemapFromEquirect`,uniforms:ru(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ac(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=T),new ef(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},wf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ef(1,10,null),this._boxMesh=new ac(new ml(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=tp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tf(e,t,n){return new Cf(e,{minFilter:D,generateMipmaps:t,type:P,colorSpace:wt,depthBuffer:n})}function Ef(e,t,n){return new du({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ep(e){return Ef(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function tp(e){return Ef(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var np=256,rp=256,ip=512,ap=class{constructor(e){this._cubeMapGenerator=new wf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(xn(6/i),16),np),o=Math.min(2*a,rp),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Tf(a,!1,!1),n.texture.minFilter=T);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=op());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xn(n),rp),ip);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function op(){return Ef(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var $={common:{diffuse:{value:new ra(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X}},envmap:{envMap:{value:null},envMapRotation:{value:new X},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ra(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ra(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0},uvTransform:{value:new X}},sprite:{diffuse:{value:new ra(0xffffff)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}}},sp={basic:{uniforms:iu([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:iu([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new ra(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:iu([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new ra(0)},specular:{value:new ra(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:iu([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new ra(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:iu([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new ra(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:iu([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:iu([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:iu([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:iu([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:iu([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:iu([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new X},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:iu([$.common,$.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:iu([$.lights,$.fog,{color:{value:new ra(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};sp.physical={uniforms:iu([sp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new X},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X},sheen:{value:0},sheenColor:{value:new ra(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X},attenuationDistance:{value:0},attenuationColor:{value:new ra(0)},specularColor:{value:new ra(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var cp={r:0,b:0,g:0},lp=new br,up=new X;up.set(-1,0,0,0,1,0,0,0,1);function dp(e,t,n,r,i,a){let o=new ra(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ap(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(cp,su(e)),n.buffers.color.setClear(cp.r,cp.g,cp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ac(new ml(1,1,1),new du({name:`BackgroundCubeMaterial`,uniforms:ru(sp.backgroundCube.uniforms),vertexShader:sp.backgroundCube.vertexShader,fragmentShader:sp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(up),l.material.toneMapped=ir.getTransfer(i.colorSpace)!==Et,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ac(new eu(2,2),new du({name:`BackgroundMaterial`,uniforms:ru(sp.background.uniforms),vertexShader:sp.background.vertexShader,fragmentShader:sp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ir.getTransfer(i.colorSpace)!==Et,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function fp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function pp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function mp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(G(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&G(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&G(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function hp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new os,s=new X,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gp=256,_p=3,vp=20,yp=256,bp=16,xp=3,Sp=new Y,Cp=new ra,wp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Sp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Cp));let h=new ef(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gp,xn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tf(e,!1,!1),n=Math.log2(e)-_p;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tp(),this._integrationMaterial=Ep());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/bp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-xp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(yp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=em());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Tp(){return Ef(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yp}u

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
	`)}function Ep(){return Ef(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bp}},`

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
	`)}function em(){return Ef(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vp}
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
	`)}function tm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Cf(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new wp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new wp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function nm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ho:mo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function im(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function am(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:K(`WebGLInfo: Unknown draw mode:`,r)}}}}function om(e,t,n){let r=new WeakMap,i=new hr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new vr(h,p,m,u);g.type=ee,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new J(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function sm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var cm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function lm(e,t,n,r,i,a){let o=new _r(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ns;u.setAttribute(`position`,new Z([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Z([0,2,0,0,2,0],2));let d=new fu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ac(u,d),p=new Cd(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new _r(t,n,{type:P,depthBuffer:!1,stencilBuffer:!1}),c=new _r(t,n,{type:P,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new dl(t,n),a===!0&&(l.format=B,l.type=re)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ir.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=cm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var um=new mr,dm=new dl(1,1),fm=new fl(1),pm=new vr,mm=new yr,hm=new ul,gm=[],_m=[],vm=new Float32Array(16),ym=new Float32Array(9),bm=new Float32Array(4);function xm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=gm[i];if(a===void 0&&(a=new Float32Array(i),gm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Sm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Cm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function wm(e,t){let n=_m[t];n===void 0&&(n=new Int32Array(t),_m[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Tm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sm(n,t))return;e.uniform2fv(this.addr,t),Cm(n,t)}}function eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Sm(n,t))return;e.uniform3fv(this.addr,t),Cm(n,t)}}function th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sm(n,t))return;e.uniform4fv(this.addr,t),Cm(n,t)}}function nh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Cm(n,t)}else{if(Sm(n,r))return;bm.set(r),e.uniformMatrix2fv(this.addr,!1,bm),Cm(n,r)}}function rh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Cm(n,t)}else{if(Sm(n,r))return;ym.set(r),e.uniformMatrix3fv(this.addr,!1,ym),Cm(n,r)}}function ih(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Cm(n,t)}else{if(Sm(n,r))return;vm.set(r),e.uniformMatrix4fv(this.addr,!1,vm),Cm(n,r)}}function ah(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sm(n,t))return;e.uniform2iv(this.addr,t),Cm(n,t)}}function sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sm(n,t))return;e.uniform3iv(this.addr,t),Cm(n,t)}}function ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sm(n,t))return;e.uniform4iv(this.addr,t),Cm(n,t)}}function lh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function uh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sm(n,t))return;e.uniform2uiv(this.addr,t),Cm(n,t)}}function dh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sm(n,t))return;e.uniform3uiv(this.addr,t),Cm(n,t)}}function fh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sm(n,t))return;e.uniform4uiv(this.addr,t),Cm(n,t)}}function ph(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function mh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ph(dm):um,n.setTexture2D(t||a,i)}function hh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||mm,i)}function gh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ph(fm):hm,n.setTextureCube(t||a,i)}function _h(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||pm,i)}function vh(e){switch(e){case 5126:return Tm;case 35664:return Em;case 35665:return eh;case 35666:return th;case 35674:return nh;case 35675:return rh;case 35676:return ih;case 5124:case 35670:return ah;case 35667:case 35671:return oh;case 35668:case 35672:return sh;case 35669:case 35673:return ch;case 5125:return lh;case 36294:return uh;case 36295:return dh;case 36296:return fh;case 35678:case 36198:case 36298:case 36306:case 35682:return mh;case 35679:case 36299:case 36307:return hh;case 35680:case 36300:case 36308:case 36293:return gh;case 36289:case 36303:case 36311:case 36292:return _h}}function yh(e,t){e.uniform1fv(this.addr,t)}function bh(e,t){let n=xm(t,this.size,2);e.uniform2fv(this.addr,n)}function xh(e,t){let n=xm(t,this.size,3);e.uniform3fv(this.addr,n)}function Sh(e,t){let n=xm(t,this.size,4);e.uniform4fv(this.addr,n)}function Ch(e,t){let n=xm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wh(e,t){let n=xm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Th(e,t){let n=xm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Eh(e,t){e.uniform1iv(this.addr,t)}function eg(e,t){e.uniform2iv(this.addr,t)}function tg(e,t){e.uniform3iv(this.addr,t)}function ng(e,t){e.uniform4iv(this.addr,t)}function rg(e,t){e.uniform1uiv(this.addr,t)}function ig(e,t){e.uniform2uiv(this.addr,t)}function ag(e,t){e.uniform3uiv(this.addr,t)}function og(e,t){e.uniform4uiv(this.addr,t)}function sg(e,t,n){let r=this.cache,i=t.length,a=wm(n,i),o;Sm(r,a)||(e.uniform1iv(this.addr,a),Cm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ph(dm):um;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function cg(e,t,n){let r=this.cache,i=t.length,a=wm(n,i);Sm(r,a)||(e.uniform1iv(this.addr,a),Cm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||mm,a[e])}function lg(e,t,n){let r=this.cache,i=t.length,a=wm(n,i),o;Sm(r,a)||(e.uniform1iv(this.addr,a),Cm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ph(fm):hm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ug(e,t,n){let r=this.cache,i=t.length,a=wm(n,i);Sm(r,a)||(e.uniform1iv(this.addr,a),Cm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||pm,a[e])}function dg(e){switch(e){case 5126:return yh;case 35664:return bh;case 35665:return xh;case 35666:return Sh;case 35674:return Ch;case 35675:return wh;case 35676:return Th;case 5124:case 35670:return Eh;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return rg;case 36294:return ig;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return ug}}var fg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vh(t.type)}},pg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dg(t.type)}},mg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},hg=/(\w+)(\])?(\[|\.)?/g;function gg(e,t){e.seq.push(t),e.map[t.id]=t}function _g(e,t,n){let r=e.name,i=r.length;for(hg.lastIndex=0;;){let a=hg.exec(r),o=hg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){gg(n,l===void 0?new fg(s,e,t):new pg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new mg(s),gg(n,e)),n=e}}}var vg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_g(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function yg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var bg=37297,xg=0;function Sg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Cg=new X;function wg(e){ir._getMatrix(Cg,ir.workingColorSpace,e);let t=`mat3( ${Cg.elements.map(e=>e.toFixed(4))} )`;switch(ir.getTransfer(e)){case Tt:return[t,`LinearTransferOETF`];case Et:return[t,`sRGBTransferOETF`];default:return G(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Tg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Sg(e.getShaderSource(t),r)}return i}var Eg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},e_=new Y;function t_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function n_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function r_(e){return e!==``}function i_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function a_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o_=/^[ \t]*#include +<([\w\d./]+)>/gm;function s_(e){return e.replace(o_,c_)}function c_(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return s_(n)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u_(e){return e.replace(l_,d_)}function d_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function f_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var p_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},m_={302:`ENVMAP_MODE_REFRACTION`},h_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function g_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return p_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:m_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:h_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(r_).join(`
`),p=t_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(r_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(r_).join(`
`)).length>0&&(g+=`
`)):(h=[f_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(r_).join(`
`),g=[f_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Eg[t];return n===void 0?(G(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,function(e,t){let n=wg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ir.getLuminanceCoefficients(e_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${e_.x.toFixed(4)}, ${e_.y.toFixed(4)}, ${e_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(r_).join(`
`)),o=s_(o),o=i_(o,n),o=a_(o,n),s=s_(s),s=i_(s,n),s=a_(s,n),o=u_(o),s=u_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=yg(i,i.VERTEX_SHADER,v),x=yg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Tg(i,b,`vertex`),n=Tg(i,x,`fragment`);K(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):G(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new vg(i,m),w=n_(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,bg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var __=0,v_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new y_(e),t.set(e,n)),n}},y_=class{constructor(e){this.id=__++,this.code=e,this.usedTimes=0}};function b_(e,t,n,r,i,a){let o=new ii,s=new v_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&G(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=sp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,F=!!i.lightMap,I=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,R=!!i.displacementMap,z=!!i.emissiveMap,B=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,Se=fe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=pe&&!!i.transmissionMap,et=pe&&!!i.thicknessMap,tt=!!i.gradientMap,V=!!i.alphaMap,nt=i.alphaTest>0,rt=!!i.alphaHash,it=!!i.extensions,H=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(H=e.toneMapping);let at=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,U={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ir.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?at.length-1:null,envMapSize:re?at[0].width:null,aoMap:ie,lightMap:F,bumpMap:I,normalMap:L,displacementMap:R,emissiveMap:z,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:B,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:pe,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:V,alphaTest:nt,alphaHash:rt,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:I&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:R&&p(i.displacementMap.channel),emissiveMapUv:z&&p(i.emissiveMap.channel),metalnessMapUv:B&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:V&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||oe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||V),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:H,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&ir.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&i.emissiveMap.isVideoTexture===!0&&ir.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:it&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(it&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return U.vertexUv1s=c.has(1),U.vertexUv2s=c.has(2),U.vertexUv3s=c.has(3),c.clear(),U},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=sp[t];n=cu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new g_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function x_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function S_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function w_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||S_),r.length>1&&r.sort(t||C_),i.length>1&&i.sort(t||C_)}}}function T_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new w_,e.set(t,[i])):n>=r.length?(i=new w_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function E_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Y,color:new ra};break;case`SpotLight`:n={position:new Y,direction:new Y,color:new ra,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Y,color:new ra,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Y,skyColor:new ra,groundColor:new ra};break;case`RectAreaLight`:n={color:new ra,position:new Y,halfWidth:new Y,halfHeight:new Y}}return e[t.id]=n,n}}}function e1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var t1=0;function n1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function r1(e){let t=new E_,n=e1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new Y,a=new br,o=new br;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(n1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=t1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function i1(e){let t=new r1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function a1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new i1(e),t.set(n,[a])):r>=i.length?(a=new i1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var o1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,c1=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],l1=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],u1=new br,d1=new Y,f1=new Y;function p1(e,t,n){let r=new pc,i=new J,a=new J,o=new hr,s=new pu,c=new mu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new du({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:o1,fragmentShader:s1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ns;m.setAttribute(`position`,new po(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ac(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(G(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){G(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){G(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new _r(i.x,i.y,{format:se,type:P,minFilter:T,magFilter:T,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new dl(i.x,i.y,ee),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=z,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=S,d.map.depthTexture.magFilter=S}else l.isPointLight?(d.map=new Cf(i.x),d.map.depthTexture=new fl(i.x,N)):(d.map=new _r(i.x,i.y),d.map.depthTexture=new dl(i.x,i.y,N)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=z,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=T,d.map.depthTexture.magFilter=T):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=S,d.map.depthTexture.magFilter=S);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),d1.setFromMatrixPosition(l.matrixWorld),e.position.copy(d1),f1.copy(e.position),f1.add(c1[t]),e.up.copy(l1[t]),e.lookAt(f1),e.updateMatrixWorld(),n.makeTranslation(-d1.x,-d1.y,-d1.z),u1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(u1,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new _r(i.x,i.y,{format:se,type:P}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function m1(e,t){let n=new function(){let t=!1,n=new hr,r=null,i=new hr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ra(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new hr().fromArray(P),re=new hr().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let F={};F[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),F[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),F[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),I(e.DEPTH_TEST),r.setFunc(3),ae(!1),oe(1),I(e.CULL_FACE),B(0);function I(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let R={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};R[103]=e.MIN,R[104]=e.MAX;let z={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function B(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(I(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:K(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:K(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:K(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:K(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(R[n],R[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(z[r],z[i],z[o],z[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ae(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function oe(t){t===0?L(e.CULL_FACE):(I(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function se(t,n,i){t?(I(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:I,disable:L,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:B,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):I(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&t.transparent===!1?B(0):B(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:oe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:se,setScissorTest:function(t){t?I(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||F[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ra(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function h1(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new J,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):on(`canvas`)}function v(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),G(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&G(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];G(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||G(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Tt:ir.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,G(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),P(e),F(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),P(e),L(e)}function F(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&I(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function I(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function L(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let R=0;function z(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)G(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)G(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[y]:e.REPEAT,[b]:e.CLAMP_TO_EDGE,[x]:e.MIRRORED_REPEAT},ce={[S]:e.NEAREST,[C]:e.NEAREST_MIPMAP_NEAREST,[w]:e.NEAREST_MIPMAP_LINEAR,[T]:e.LINEAR,[E]:e.LINEAR_MIPMAP_NEAREST,[D]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&dn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=S,s=s!==1003&&s!==1006&&a.mipmaps.length>0?C:S),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),ee(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=z(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ir.getPrimaries(ir.workingColorSpace),r=o.colorSpace===``?null:ir.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Ce(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=j(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ue(c,o);let g,_=o.mipmaps,y=o.isVideoTexture!==!0,b=f.__version===void 0||l===!0,x=u.dataReady,S=N(o,r);if(o.isDepthTexture)h=M(o.format===B,o.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,S,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,S,h,r.width,r.height),x&&pe(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(y){if(x){if(o.layerUpdates.size>0){let r=yf(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,S,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,h,r.width,r.height,r.depth),x){if(o.layerUpdates.size>0){let t=yf(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,S,h,r.width,r.height,r.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,S,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<S;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(y&&b){let t=we(_[0]);n.texStorage2D(e.TEXTURE_2D,S,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(y){if(b){let t=we(r);n.texStorage2D(e.TEXTURE_2D,S,h,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ir.getPrimaries(ir.workingColorSpace),r=o.colorSpace===``?null:ir.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),y=j(o.internalFormat,g,_,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,x=u.__version===void 0||c===!0,S=l.dataReady,C=N(o,h),w;if(ue(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=M(o.format===B,o.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h.width,h.height,0,g,_,null)}}else if(f){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let t=0;t<6;t++){w=m[t].mipmaps;for(let r=0;r<w.length;r++){let i=w[r];o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,g,_,i.data):g===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(w=o.mipmaps,b&&x){w.length>0&&C++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<w.length;r++){let i=w[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,g,_,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g,_,m[t]);for(let r=0;r<w.length;r++){let i=w[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=xe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ir.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&G(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):K(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=R;return e>=i.maxTextures&&G(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),R+=1,e},this.resetTextureUnits=function(){R=0},this.getTextureUnits=function(){return R},this.setTextureUnits=function(e){R=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ue(c,a),ge(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}m.clear(),d.clear()}}function g1(e,t){return{convert:function(n,r=``){let i,a=ir.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var _1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v1=`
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

}`,y1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new du({vertexShader:_1,fragmentShader:v1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ac(new eu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},b1=class extends mn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new y1,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new J,C=null,w=null,T=new Sd;T.viewport=new hr;let E=new Sd;E.viewport=new hr;let D=[T,E],k=new tf,A=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ti,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ti,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ti,b[e]=t),t.getHandSpace()};function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}A=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,P),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?B:z,a=_.stencil?re:N);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new _r(d.textureWidth,d.textureHeight,{format:R,type:O,depthTexture:new dl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new _r(f.framebufferWidth,f.framebufferHeight,{format:R,type:O,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=E.near=T.near=t,k.far=E.far=T.far=n,(A!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,j=k.far),k.layers.mask=e.layers.mask|6,T.layers.mask=k.layers.mask&-5,E.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;te(k,i);for(let e=0;e<a.length;e++)te(a[e],i);k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,k,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_n*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let ie=null,F=new xf;F.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Sd,o.layers.enable(n),o.viewport=new hr,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new pl,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},x1=new br,S1=new X;S1.set(-1,0,0,0,1,0,0,0,1);function C1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(x1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(S1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,su(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function w1(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?G(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):G(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var T1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),E1=null;function e0(){return E1===null&&(E1=new cc(T1,16,16,se,P),E1.name=`DFG_LUT`,E1.minFilter=T,E1.magFilter=T,E1.wrapS=b,E1.wrapT=b,E1.generateMipmaps=!1,E1.needsUpdate=!0),E1}var t0=class{constructor(e={}){let{canvas:t=sn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=O}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([le,ce,oe]),g=new Set([O,N,j,re,te,ne]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,k=null,A=null,M=null,ee=null;this._outputColorSpace=Ct;let ie=0,F=0,I=null,L=-1,R=null,z=new hr,B=new hr,ae=null,se=new ra(0),ue=0,de=t.width,fe=t.height,pe=1,me=null,he=null,ge=new hr(0,0,de,fe),_e=new hr(0,0,de,fe),ve=!1,ye=new pc,be=new hc,xe=!1,Se=!1,Ce=new br,we=new Y,Te=new hr,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function tt(){return I===null?pe:1}let V=n;function nt(e,n){return t.getContext(e,n)}let rt,it,H,at,U,W,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,Et,!1),t.addEventListener(`webglcontextrestored`,en,!1),t.addEventListener(`webglcontextcreationerror`,tn,!1),V===null){let t=`webgl2`;if((V=nt(t,e))===null)throw nt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}wt()}catch(e){throw t.removeEventListener(`webglcontextlost`,Et,!1),t.removeEventListener(`webglcontextrestored`,en,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),K(`WebGLRenderer: `+e.message),e}function wt(){rt=new nm(V),rt.init(),bt=new g1(V,rt),it=new mp(V,rt,e,bt),H=new m1(V,rt),it.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),A=V.createFramebuffer(),M=V.createFramebuffer(),ee=V.createFramebuffer(),at=new am(V),U=new x_,W=new h1(V,rt,H,U,it,bt,at),ot=new tm(T),st=new Sf(V),xt=new fp(V,st),ct=new rm(V,st,at,xt),lt=new sm(V,ct,st,xt,at),_t=new om(V,it,W),mt=new hp(U),ut=new b_(T,ot,rt,it,xt,mt),dt=new C1(T,U),ft=new T_,pt=new a1(rt),gt=new dp(T,ot,H,lt,p,s),ht=new p1(T,lt,it),St=new w1(V,at,it,H),vt=new pp(V,rt,at),yt=new im(V,rt,at),at.programs=ut.programs,T.capabilities=it,T.extensions=rt,T.properties=U,T.renderLists=ft,T.shadowMap=ht,T.state=H,T.info=at}m!==1009&&(w=new lm(m,t.width,t.height,o,r,i));let Tt=new b1(T,V);this.xr=Tt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&e!==pe&&(pe=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,n,r=!0){Tt.isPresenting?G(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=n,t.width=Math.floor(e*pe),t.height=Math.floor(n*pe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,fe=n,pe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)K(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){G(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(z)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),H.viewport(z.copy(ge).multiplyScalar(tt()).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),H.scissor(B.copy(_e).multiplyScalar(tt()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){H.setScissorTest(ve=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=h.has(t)}if(e){let e=I.texture.type,t=g.has(e),n=gt.getClearColor(),r=gt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,V.clearBufferuiv(V.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,V.clearBufferiv(V.COLOR,0,v))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),k=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Et,!1),t.removeEventListener(`webglcontextrestored`,en,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),w!==null&&w.dispose(),gt.dispose(),ft.dispose(),pt.dispose(),W.dispose(),U.dispose(),ot.dispose(),lt.dispose(),ct.dispose(),xt.dispose(),St.dispose(),ut.dispose(),Tt.dispose(),Tt.removeEventListener(`sessionstart`,cn),Tt.removeEventListener(`sessionend`,un),dn.stop()};function Et(e){e.preventDefault(),ln(`WebGLRenderer: Context Lost.`),E=!0}function en(){ln(`WebGLRenderer: Context Restored.`),E=!1;let e=at.autoReset,t=ht.enabled,n=ht.autoUpdate,r=ht.needsUpdate,i=ht.type;wt(),at.autoReset=e,ht.enabled=t,ht.autoUpdate=n,ht.needsUpdate=r,ht.type=i}function tn(e){K(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function rn(e){let t=e.target;t.removeEventListener(`dispose`,rn),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){ut.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ut.releaseShaderCache(e)})(e),U.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Sn(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ct.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;xt.setup(i,r,s,n,c);let h,g=vt;if(c!==null&&(h=st.get(c),(g=yt).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*tt()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*tt()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(rt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?st.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function an(e,t,n,r){k!==null&&e.isNodeMaterial&&k.setObject(r,e),xe===!0&&mt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,q(e,t,r),e.side=0,e.needsUpdate=!0,q(e,t,r),e.side=2):q(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),k!==null&&k.renderStart(e,t,n),x=pt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),k!==null&&k.updateLights(x.state.lightsArray),Se=this.localClippingEnabled,(xe=mt.init(this.clippingPlanes,Se))===!0&&mt.setGlobalState(this.clippingPlanes,t),k!==null&&ht.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];an(o,n,t,e),r.add(o)}else an(i,n,t,e),r.add(i)}}),x=C.pop(),k!==null&&k.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}rt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let on=null;function cn(){dn.stop()}function un(){dn.start()}let dn=new xf;dn.setAnimationLoop(function(e){on&&on(e)}),typeof self<`u`&&dn.setContext(self),this.setAnimationLoop=function(e){on=e,Tt.setAnimationLoop(e),e===null?dn.stop():dn.start()},Tt.addEventListener(`sessionstart`,cn),Tt.addEventListener(`sessionend`,un),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){K(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;k!==null&&k.renderStart(e,t);let n=Tt.enabled===!0&&Tt.isPresenting===!0,r=w!==null&&(I===null||n)&&w.begin(T,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(t),t=Tt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,I),x=pt.get(e,C.length),x.init(t),x.state.textureUnits=W.getTextureUnits(),C.push(x),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?be.setFromArrayCamera(t):ye.setFromProjectionMatrix(Ce,nn,t.reversedDepth),Se=this.localClippingEnabled,xe=mt.init(this.clippingPlanes,Se),b=ft.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&pn(e,t,-1/0,T.sortObjects)}pn(e,t,0,T.sortObjects),b.finish(),k!==null&&k.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(me,he),(et=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1)&&gt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&mt.beginShadows();let i=x.state.shadowsArray;if(ht.render(i,e,t),xe===!0&&mt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)hn(n,r,e,i[t]);et&&gt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mn(b,e,n,n.viewport)}}else r.length>0&&hn(n,r,e,t),et&&gt.render(e),mn(b,e,t)}I!==null&&F===0&&(W.updateMultisampleRenderTarget(I),W.updateRenderTargetMipmap(I)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),xt.resetDefaultState(),L=-1,R=null,C.pop(),C.length>0?(x=C[C.length-1],W.setTextureUnits(x.state.textureUnits),xe===!0&&mt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,k!==null&&k.renderEnd()};function pn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=lt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Te.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=lt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Te.z,s,t)}}else a.visible&&b.push(e,i,a,n,Te.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pn(i[e],t,n,r)}function mn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),xe===!0&&mt.setGlobalState(T.clippingPlanes,n),r&&H.viewport(z.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function hn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=rt.has(`EXT_color_buffer_half_float`)||rt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new _r(1,1,{generateMipmaps:!0,type:e?P:O,minFilter:D,samples:Math.max(4,it.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ir.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||z;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(se),(ue=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),et&&gt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),xe===!0&&mt.setGlobalState(T.clippingPlanes,r),gn(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),rt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(se,ue),d!==void 0&&(r.viewport=d),T.toneMapping=u}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){k!==null&&i.isNodeMaterial&&k.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function q(e,t,n){t.isScene!==!0&&(t=Ee);let r=U.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ut.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ut.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ot.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,rn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=ut.getUniforms(e),k!==null&&e.isNodeMaterial&&k.build(e,n,s),e.onBeforeCompile(s,T),d=ut.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=mt.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function yn(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=q(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function bn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=vg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Sn(e,t,n,r,i){t.isScene!==!0&&(t=Ee),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?T.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ir.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ot.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),b=x.state.lights;if(xe===!0&&(Se===!0||e!==R)){let t=e===R&&r.id===L;mt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==mt.numPlanes||v.numIntersection!==mt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?yn(r,t,i,s,h):q(r,t,i),k&&r.isNodeMaterial&&k.onUpdateProgram(r,w,v));let E=!1,D=!1,O=!1,A=w.getUniforms(),j=v.uniforms;if(H.useProgram(w.program)&&(O=D=E=!0),r.id!==L&&(L=r.id,D=!0),E||R!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(V,`projectionMatrix`,e.projectionMatrix),A.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(V,we.setFromMatrixPosition(e.matrixWorld)),it.logarithmicDepthBuffer&&A.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),R!==e&&(R=e,O=D=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(V,`sunShadowMap`,b.state.sunShadowMap,W),b.state.directionalShadowMap.length>0&&A.setValue(V,`directionalShadowMap`,b.state.directionalShadowMap,W),b.state.spotShadowMap.length>0&&A.setValue(V,`spotShadowMap`,b.state.spotShadowMap,W),b.state.pointShadowMap.length>0&&A.setValue(V,`pointShadowMap`,b.state.pointShadowMap,W)),i.isSkinnedMesh){A.setOptional(V,i,`bindMatrix`),A.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(V,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(A.setOptional(V,i,`batchingTexture`),A.setValue(V,`batchingTexture`,i._matricesTexture,W),A.setOptional(V,i,`batchingIdTexture`),A.setValue(V,`batchingIdTexture`,i._indirectTexture,W),A.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(V,`batchingColorTexture`,i._colorsTexture,W));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&_t.update(i,n,w),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=e0()),D){if(A.setValue(V,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Cn(j,O),a&&r.fog===!0&&dt.refreshFogUniforms(j,a),dt.refreshMaterialUniforms(j,r,pe,fe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}vg.upload(V,bn(v),j,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(vg.upload(V,bn(v),j,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(V,`center`,i.center),A.setValue(V,`modelViewMatrix`,i.modelViewMatrix),A.setValue(V,`normalMatrix`,i.normalMatrix),A.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];St.update(n,w),St.bind(n,w)}}return w}function Cn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,ie=t,F=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),z.copy(e.viewport),B.copy(e.scissor),ae=e.scissorTest,H.viewport(z),H.scissor(B),H.setScissorTest(ae),L=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,z.copy(e.viewport),B.copy(e.scissor),ae=e.scissorTest}else z.copy(ge).multiplyScalar(pe).round(),B.copy(_e).multiplyScalar(pe).round(),ae=ve;if(n!==0&&(r=A),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(z),H.scissor(B),H.setScissorTest(ae),i){let r=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}L=-1};function wn(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=it.textureFormatReadable(e.format),t.__typeReadable=it.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=wn(o);if(u.__formatReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,bt.convert(c),bt.convert(l),a)}finally{H.bindFramebuffer(V.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let f=wn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,bt.convert(u),bt.convert(d),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(V.READ_FRAMEBUFFER,o);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await fn(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(p),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),H.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=bt.convert(t.format),_=bt.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,M),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,ee);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){ie=0,F=0,I=null,H.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ir._getDrawingBufferColorSpace(e),t.unpackColorSpace=ir._getUnpackColorSpace()}},n0={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},r0=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},i0=new Cd(-1,1,1,-1,0,1),a0=new class extends ns{constructor(){super(),this.setAttribute(`position`,new Z([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Z([0,2,0,0,2,0],2))}},o0=class{constructor(e){this._mesh=new ac(a0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,i0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},s0=class extends r0{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof du?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cu.clone(e.uniforms),this.material=new du({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new o0(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},c0=class extends r0{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},l0=class extends r0{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},u0=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new J);this._width=n.width,this._height=n.height,t=new _r(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:P}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new s0(n0),this.copyPass.material.blending=0,this.timer=new nf}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}c0!==void 0&&(r instanceof c0?n=!0:r instanceof l0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new J);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},d0=class extends r0{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ra}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},f0={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},p0=class extends r0{constructor(){super(),this.isOutputPass=!0,this.uniforms=cu.clone(f0.uniforms),this.material=new fu({name:f0.name,uniforms:this.uniforms,vertexShader:f0.vertexShader,fragmentShader:f0.fragmentShader}),this._fsQuad=new o0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ir.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},m0={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ra(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},h0=class e extends r0{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new J(256,256):new J(e.x,e.y),this.clearColor=new ra(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _r(i,a,{type:P,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new _r(i,a,{type:P,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new _r(i,a,{type:P,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=m0;this.highPassUniforms=cu.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new du({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new J(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cu.clone(n0.uniforms),this.blendMaterial=new du({uniforms:this.copyUniforms,vertexShader:n0.vertexShader,fragmentShader:n0.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ra,this._oldClearAlpha=1,this._basic=new ms,this._fsQuad=new o0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new J(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new du({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new J(.5,.5)},direction:{value:new J(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new du({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};h0.BlurDirectionX=new J(1,0),h0.BlurDirectionY=new J(0,1);var g0=class extends h0{constructor(...e){super(...e);let t=this.materialHighPassFilter,n=`gl_FragColor = mix( outputColor, texel, alpha );`;t.fragmentShader=t.fragmentShader.replace(n,`alpha *= pow( clamp( texel.a, 0.0, 1.0 ), 4.0 ); ${n}`)}render(e,t,n){let r=this._fsQuad,i=(t,n)=>{r.material=t,e.setRenderTarget(n),r.render(e)},a=this.renderTargetsHorizontal,o=this.renderTargetsVertical;this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,i(this.materialHighPassFilter,this.renderTargetBright);let s=this.renderTargetBright;this.separableBlurMaterials.forEach((e,t)=>{e.uniforms.colorTexture.value=s.texture,e.uniforms.direction.value=h0.BlurDirectionX,i(e,a[t]),e.uniforms.colorTexture.value=a[t].texture,e.uniforms.direction.value=h0.BlurDirectionY,i(e,o[t]),s=o[t]});let c=this.compositeMaterial.uniforms;c.bloomStrength.value=this.strength,c.bloomRadius.value=this.radius,c.bloomTintColors.value=this.bloomTintColors,i(this.compositeMaterial,a[0])}get glow(){return this.renderTargetsHorizontal[0].texture}};function _0(e,t){let n=new aa;n.add(new ac(new nu(50,48,32),new du({side:1,depthWrite:!1,vertexShader:`varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:d+`
      varying vec3 vDir;
      float ridge(vec3 p){ float a=.55, s=0.; for(int i=0;i<7;i++){ float n=1.-abs(2.*noise(p)-1.); s+=a*n*n; p=p*2.07+vec3(3.1,7.7,1.3); a*=.52; } return s; }
      void main(){
        vec3 d = normalize(vDir);
        vec3 w = vec3(fbm(d*1.6+3.), fbm(d*1.6+17.), fbm(d*1.6+29.))-.5;
        vec3 q = d*1.5 + w*2.3;
        float cloud = smoothstep(.44,.74,fbm(q*1.1+5.));
        float fil = ridge(q*1.7 + w*1.5);
        float thread = pow(clamp(fil,0.,1.),3.5);
        float hue = smoothstep(.36,.62,fbm(d*1.3+41.));
        // The middle stays calm behind the opening; the clouds sit at the edges.
        float side = mix(.03,1.,smoothstep(.40,.86,acos(clamp(-d.z,-1.,1.))));
        vec3 cool = mix(vec3(.004,.050,.21), vec3(.002,.105,.115), hue);
        vec3 col = vec3(.0004,.0022,.0058) + vec3(.0,.004,.010)*fbm(d*2.);
        col += cool*cloud*(.22+1.15*thread)*side;
        col += mix(vec3(.07,.30,.70),vec3(.05,.46,.44),hue)*cloud*pow(thread,2.4)*.85*side;
        col += vec3(.85,.52,.20)*cloud*pow(thread,3.2)*smoothstep(.52,.70,fbm(d*2.6+70.))*1.5*side;
        gl_FragColor = vec4(col,1.);
      }`})));let r=new Cf(t,{type:P}),i=new ef(.1,100,r);i.coordinateSystem=e.coordinateSystem,i.updateCoordinateSystem(),i.updateMatrixWorld(!0);let a=e.getRenderTarget();return r.clear(e,!0,!0,!1),e.setRenderTarget(a),{texture:r.texture,async bake(){e.setRenderTarget(r,0);let t=e.compileAsync(n,i.children[0]);e.setRenderTarget(null),await t;for(let t=0;t<6;t++)await new Promise(e=>setTimeout(e,30)),e.setRenderTarget(r,t),e.render(n,i.children[t]),e.setRenderTarget(null);n.children[0].geometry.dispose(),n.children[0].material.dispose()}}}function v0(e,t){let n=new Float32Array(e*3),r=new Float32Array(e*2);for(let i=0;i<e;i++){let e=t()*2-1,a=t()*Math.PI*2,o=Math.sqrt(1-e*e);n.set([Math.cos(a)*o,e,Math.sin(a)*o],i*3),r.set([.8+t()**7*2.6,t()],i*2)}let i=new ns;i.setAttribute(`position`,new po(n,3)),i.setAttribute(`aInfo`,new po(r,2));let a=new cl(i,new du({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:{value:0},uRatio:{value:1}},vertexShader:`attribute vec2 aInfo; uniform float uTime, uRatio; varying vec3 vC;
      void main(){ gl_Position = projectionMatrix*vec4(mat3(viewMatrix)*position*80.,1.); gl_PointSize = max(1.5,aInfo.x*1.7*uRatio);
      vC = mix(vec3(.45,.72,1.),vec3(.75,1.,.95),aInfo.y)*(.4+.3*sin(uTime*.8+aInfo.y*90.))*aInfo.x; }`,fragmentShader:`varying vec3 vC; void main(){ gl_FragColor = vec4(vC*smoothstep(.5,.05,length(gl_PointCoord-.5)),1.); }`}));return a.frustumCulled=!1,a}var y0={w:3.36,h:3.2},b0=.02,x0=`
vec3 ages(float x){ // past = ice white, today = cyan, future = green
  vec3 c = mix(vec3(.62,.84,1.), vec3(.10,.72,.95), smoothstep(-.95,.10,x));
  return mix(c, vec3(.04,.95,.46), smoothstep(.0,1.05,x));
}`,S0=e=>new md().loadAsync(e).then(e=>(e.colorSpace=``,e.anisotropy=4,e));function C0(e){let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`,{willReadFrequently:!0});return n.drawImage(e,0,0),{d:n.getImageData(0,0,t.width,t.height).data,w:t.width,h:t.height}}var w0=[{from:[-3.7,1.55,-.6],color:[1,.56,.13]},{from:[-3.7,0,.5],color:[.16,.56,1]},{from:[-3.7,-1.55,-.3],color:[.62,.84,1]}],T0=d+x0+`
attribute vec4 aR; attribute float aLine, aLane;
uniform float uOut, uTime, uForm, uPour, uRatio, uHeight; uniform mat3 uTilt; uniform vec3 uPointer, uFrom[3], uCols[3];
varying vec3 vC;
vec2 turn(vec2 p, float a){ float c=cos(a), s=sin(a); return vec2(p.x*c-p.y*s, p.x*s+p.y*c); }
float ease(float t){ return t*t*(3.-2.*t); }
void main(){
  // 1. in the bust; the future side keeps shedding a little dust forward
  vec3 m = position; float fut = smoothstep(.1,1.,m.x);
  m += (aR.xyz-.5)*mix(.030,.007,aLine);
  float leave = step(.955,aR.w)*fut, run = fract(uTime*(.05+.06*aR.x)+aR.y);
  m += leave*vec3(run*2.6, (aR.z-.35)*run*1.5, (aR.x-.5)*run*1.2);
  vec2 dp = m.xy-uPointer.xy; float near = exp(-dot(dp,dp)*7.)*(1.-uPour);
  m += vec3(normalize(dp+1e-4)*.09,.25*aR.y)*near;
  m = uTilt*m;

  // 2. scattered: a wide swirling cloud. The bust forms outward from today's line.
  float a = aR.x*6.283, rr = 1.4+4.6*sqrt(aR.y);
  vec3 far = vec3(cos(a)*rr*1.25, sin(a)*rr*.8, (aR.z-.5)*5.);
  float f = ease(clamp(uForm*1.9-abs(position.x)*.42-aR.w*.35,0.,1.));
  far.xy = turn(far.xy, (1.-f)*1.1+uTime*.03);
  vec3 p = mix(far, m, f);

  // 3. poured into the streams
  int k = int(aLane+.5); float s = fract(aR.y+uTime*.026*(.8+.4*aR.z)), x = mix(-3.7,5.4,s);
  float join = smoothstep(-1.5,1.35,x), fibre = step(aR.z,.72), wide = mix(.40,.20,join);
  // most grains run along fibres of the strand, the rest float around it
  float an = fibre > .5 ? (floor(aR.w*13.)+.5)/13.*6.283+(aR.x-.5)*.05 : aR.w*6.283;
  float ang = an + x*(1.5+.7*join) + aLane*1.7, rad = wide*(fibre > .5 ? .55+.45*fract(floor(aR.w*13.)*.618) : sqrt(aR.x)*1.15);
  float braid = smoothstep(-.2,1.1,x)*(1.-smoothstep(1.3,3.1,x)), turnA = x*2.6 + aLane*2.0944;
  vec3 lane = mix(uFrom[k], vec3(0.), join);
  vec3 st = vec3(x, lane.y+sin(turnA)*.30*braid, lane.z+cos(turnA)*.30*braid);
  st += vec3(0.,cos(ang),sin(ang))*rad*(1.+step(.975,aR.z)*1.6);
  float t = ease(clamp(uPour*1.7-aR.w*.42-(1.-s)*.28,0.,1.)), arc = sin(t*3.1416);
  p = mix(p, st, t); p.xy = turn(p.xy, arc*.35*(aR.x-.3)); p.z += arc*(aR.y-.5)*1.6;

  vec4 mv = viewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv;
  float dist = -mv.z, big = pow(aR.x*.999,16.);
  float px = (mix(.0062,.0074,aLine)+.0085*big+.0040*t)*uHeight*projectionMatrix[1][1]*.5/max(dist,.05), size = clamp(px,1.35*uRatio,6.*uRatio);
  gl_PointSize = size*(1.-uOut);
  float wave = exp(-pow((position.x*.45-fract(uTime*.085)*2.6+1.2)*4.5,2.)); // measuring sweep, past to future
  float bM = mix(.10,.44+.3*step(1.25,abs(position.x)),aLine)*(1.+1.1*wave) + 1.5*big + near + leave*.9*(1.-run);
  float bS = (.44+2.4*big)*smoothstep(0.,.17,s)*smoothstep(1.,.9,s)*mix(.55,1.35,fibre);
  vec3 cM = ages(position.x), cS = mix(uCols[k], vec3(.05,.95,.45), smoothstep(.5,2.4,x));
  float tw = .78+.22*sin(uTime*(1.+aR.y*2.)+aR.z*90.);
  vC = mix(mix(cM,vec3(.9,1.,1.),clamp(big*.7+aLine*.12,0.,.8)), cS, t)*mix(mix(.34,bM,f),bS,t)*tw*mix(.45,1.,min(1.,px/size))*1.5;
}`;async function E0(e,t){let[n,i]=await Promise.all([S0(`/bust/head.webp`),S0(`/bust/shape.webp`)]),a=C0(n.image),o=C0(i.image),s=r(11),c=(e,t,n,r)=>e.d[(Math.min(e.h-1,n*e.h|0)*e.w+Math.min(e.w-1,t*e.w|0))*4+r]/255,l=new Float32Array(e*3),u=new Float32Array(e*4),f=new Float32Array(e),p=new Float32Array(e),m=[];for(let e=0;e<a.w*a.h;e++){e&32767||await g();let t=a.d[e*4+2];t>46&&s()<t/255&&m.push(e)}for(let t=0;t<e;t++){t&1023||await g();let e=s()<.5,n,r;if(e){let e=m[s()*m.length|0];n=(e%a.w+s())/a.w,r=((e/a.w|0)+s())/a.h}else do n=s(),r=s();while(c(o,n,r,1)<.6||s()<(r-.72)*3.4);l.set([(n-.478)*y0.w,(.5-r)*y0.h,c(o,n,r,0)*.8*y0.h/2+(e?.012:.004)],t*3),u.set([s(),s(),s(),s()],t*4),f[t]=+!!e,p[t]=s()*3|0}let h=new ns;h.setAttribute(`position`,new po(l,3)),h.setAttribute(`aR`,new po(u,4)),h.setAttribute(`aLine`,new po(f,1)),h.setAttribute(`aLane`,new po(p,1));let _={uOut:{value:0},uTime:{value:0},uForm:{value:0},uPour:{value:0},uRatio:{value:1},uHeight:{value:1},uSolid:{value:0},uTilt:{value:new X},uPointer:{value:new Y(9,9,0)},uSky:{value:t},uSkyOn:{value:0},uMap:{value:n},uShape:{value:i},uFrom:{value:w0.map(e=>new Y(...e.from))},uCols:{value:w0.map(e=>new Y(...e.color))}},v=new cl(h,new du({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:_,vertexShader:T0,fragmentShader:`varying vec3 vC; void main(){ float d = length(gl_PointCoord-.5)*2.; if(d>1.) discard; float c = 1.-d; gl_FragColor = vec4(vC*(c*c*.8+pow(c,5.)*1.5),1.); }`}));v.frustumCulled=!1,v.renderOrder=2;let y=new eu(y0.w,y0.h,220,210);y.translate((.5-.478)*y0.w,0,0);let b=new ac(y,new du({transparent:!0,uniforms:_,vertexShader:`uniform sampler2D uShape; varying vec2 vU; varying vec3 vP, vW; varying mat3 vN;
      void main(){ vU = uv; vec3 p = position; p.z = texture2D(uShape,uv).r*.8*${(y0.h/2).toFixed(3)}; vP = p; vec4 w = modelMatrix*vec4(p,1.); vW = w.xyz; vN = mat3(modelMatrix); gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:d+x0+`uniform sampler2D uMap, uShape; uniform samplerCube uSky; uniform float uSolid, uTime, uSkyOn; varying vec2 vU; varying vec3 vP, vW; varying mat3 vN;
      void main(){
        float mask = smoothstep(.35,.75,texture2D(uShape,vU).g); if(mask < .01) discard;
        // the relief fills in from today's line outwards
        float front = uSolid*2.4-abs(vP.x-${b0.toFixed(2)})-.35*fbm(vP*2.4), on = smoothstep(0.,.35,front); if(on <= 0.) discard;
        vec3 t = texture2D(uMap,vU).rgb; vec2 n = t.rg*2.-1.; float ln = t.b;
        vec3 N = normalize(vN*vec3(n,sqrt(max(.04,1.-dot(n,n))))), V = normalize(cameraPosition-vW), R = reflect(-V,N);
        vec3 tint = ages(vP.x); float nv = max(dot(N,V),0.), fr = pow(1.-nv,2.6);
        vec3 key = normalize(vec3(-.55,.62,.55)), back = normalize(vec3(.85,.10,.18));
        float d1 = max(dot(N,key),0.), d2 = max(dot(N,back),0.);
        vec3 col = tint*(.012+.15*d1*d1*d1) + textureLod(uSky,R,2.).rgb*(.5+2.2*fr)*1.5*uSkyOn;
        col += tint*fr*.42 + vec3(.04,.95,.46)*pow(d2,2.5)*.42 + vec3(.55,.80,1.)*pow(max(dot(N,normalize(key+V)),0.),60.)*.75;
        // contour strata: measured layers on the past side, thinner towards the future
        float q = vP.z*17., w = fwidth(q), st = 1.-smoothstep(.0,1.3,abs(fract(q)-.5)/max(w,1e-4)); 
        col += tint*st*mix(.085,.03,smoothstep(-.6,.8,vP.x));
        col += tint*ln*ln*.62;
        float sweep = exp(-pow((vP.x*.45-fract(uTime*.085)*2.6+1.2)*4.5,2.)); col += tint*sweep*(.035+.3*ln);
        col += tint*exp(-front*9.)*1.2*step(front,.8);
        float fade = smoothstep(${(-y0.h/2+.05).toFixed(2)},${(-y0.h/2+.85).toFixed(2)},vP.y);
        gl_FragColor = vec4(col, mask*on*fade*.94);
      }`}));return b.renderOrder=1,{dust:v,glass:b,uniforms:_}}var ev={transparent:!0,depthWrite:!1,blending:5,blendSrc:204,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201},tv=[.3,.74,1],nv=[.03,.95,.42],rv=[1,.5,.1],iv=2.0944,av=`varying vec3 vC; void main(){ float c = 1.-length(gl_PointCoord-.5)*2.; if(c < 0.) discard; gl_FragColor = vec4(vC*(c*c*.8+pow(c,5.)*1.4),1.); }`,ov=`uniform float uHeight; varying vec3 vC;
void grain(vec4 mv, vec3 col, float light, float big, float unit){ gl_Position = projectionMatrix*mv; float d = -mv.z, px = (.0085+.0150*big)*unit*uHeight*projectionMatrix[1][1]*.5/max(d,.05), size = clamp(px,uHeight*.0016,uHeight*.0085);
  gl_PointSize = size; vC = mix(col,vec3(.85,1.,1.),clamp(big*.6,0.,.8))*light*mix(.40,1.,min(1.,px/size))*smoothstep(.12*unit,.75*unit,d); }`;function sv(e,t,n,i){let a=r(t),o=new Float32Array(e*3),s=new Float32Array(e*4);for(let t=0;t<e;t++)o.set([a(),(Math.floor(a()*7)+.5+(a()-.5)*.7)/7,t%3],t*3),s.set([a(),a(),a(),a()],t*4);let c=new ns;c.setAttribute(`position`,new po(o,3)),c.setAttribute(`aR`,new po(s,4));let l=new cl(c,new du({...ev,uniforms:n,vertexShader:i,fragmentShader:av}));return l.frustumCulled=!1,l.renderOrder=1,l}function cv(e,t,n){let a=t?6e3:13e3,o={uTime:e,uHeight:{value:800},uGather:{value:0},uFade:{value:1},uCols:{value:[tv,nv,rv].map(e=>new Y(...e))}},s=[1,-.55,.45],c=(e,t,r,i)=>{let a=n+8.6*t**1.25+r,o=e*iv+.5+3.5*t**.62;return[Math.cos(o)*a,i*t+s[e]*2.8*t**1.4,Math.sin(o)*a]},l=sv(a,41,o,`attribute vec4 aR; uniform float uTime, uGather, uFade; uniform vec3 uCols[3]; ${ov}
    void main(){ float arm = position.z, s = fract(position.x-uTime*.011*(.75+.5*aR.x)), stray = step(.74,aR.y), loose = step(.90,aR.x), w = .05+1.25*s, lat = (position.y*2.-1.)*w+stray*(aR.z-.5)*3.6*(.25+s);
      float r = ${n.toFixed(3)}+8.6*pow(s,1.25)+lat, a = arm*${iv}+.5+3.5*pow(s,.62), lift = arm < .5 ? 1. : arm < 1.5 ? -.55 : .45;
      vec3 p = vec3(cos(a)*r,(aR.w-.5)*(.03+.85*s)*(1.+2.*stray)+lift*2.8*pow(s,1.4)+.05*s*sin(lat*9.+s*18.-uTime*.5),sin(a)*r);
      float t = clamp(uGather*1.6-aR.x*.6,0.,1.); t = t*t*(3.-2.*t)*(1.-loose); float h = aR.z*2.-1., b = aR.w*6.2832+(1.-t)*2.2+loose*uTime*.012, R = 2.8+7.*aR.y; vec3 c = vec3(cos(b)*sqrt(1.-h*h),h*.8,sin(b)*sqrt(1.-h*h))*R; p = mix(c,p,t);
      float big = pow(fract(aR.x*17.3)*.999,16.), ends = smoothstep(0.,.025,s)*smoothstep(1.,.70,s), tw = .75+.25*sin(uTime*(1.+aR.y*2.)+aR.z*90.);
      grain(modelViewMatrix*vec4(p,1.),uCols[int(arm+.5)],(.60+1.30*exp(-s*6.)+3.*big)*mix(.62,ends*(1.-.25*stray),t)*tw*uFade*1.15,big,2.1); }`),u=r(8),d=[],f=[],p=[tv,nv,rv];for(let e=0;e<3;e++)for(let t=0;t<6;t++){let t=(u()*2-1)*1.5,n=(u()-.5)*.9,r=.12+u()*.16,i=.75+u()*.25,a;for(let o=0;o<=130;o++){let s=o/130,l=.002+s*i,u=c(e,l,t*(.05+l),n),m=r*Math.min(1,s*14)*(1-s)**.8,h=p[e].map(e=>(e*.85+.12)*m);a&&(d.push(...a[0],...u),f.push(...a[1],...h)),a=[u,h]}}let m=new ns;m.setAttribute(`position`,new Z(d,3)),m.setAttribute(`color`,new Z(f,3));let h=new tl(m,new gc({...ev,vertexColors:!0}));h.frustumCulled=!1,h.renderOrder=l.renderOrder=0;let g=new Ci;return g.add(l,h),{group:g,set(e,t,n,r){g.visible=t>.01,o.uGather.value=e,o.uFade.value=t,o.uHeight.value=n,h.material.opacity=i(.55,1,e)*t,l.geometry.setDrawRange(0,Math.floor(a*r))}}}function lv(e,t,n,i){let a=n?2400:5500,o={uTime:t,uHeight:{value:800},uForm:{value:0},uOpen:{value:0},uLeave:{value:0},uWork:{value:0},uFade:{value:1},uCols:{value:[tv,nv,e].map(e=>new Y(...e))}},s=`attribute vec4 aR; uniform float uTime, uForm, uOpen, uLeave, uWork, uFade; uniform vec3 uCols[3];
    vec3 path(float s, float stray, float burst){ float arm = position.z, in0 = mix(.92,.70,uOpen);
      float r = in0+3.3*pow(s,1.1)+(position.y*2.-1.)*(.03+.42*s)+stray*(aR.z-.5)*2.2*(.2+s), a = arm*${iv}+2.9*pow(s,.65)-uTime*.025+burst*(.5+aR.x);
      r = max(r,in0)*(1.+burst*(.25+.9*aR.z)); float climb = pow(1.-s,7.)*uOpen*uWork, tilt = .40*(1.-uOpen);
      vec3 p = vec3(cos(a)*r,(aR.w-.5)*(.05+.7*s)*(1.+1.6*stray),sin(a)*r); p.yz = mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*p.yz; p.y += .20-.06*uOpen+uOpen*(.10*s+climb*(.15+.75*aR.z))+burst*(aR.x-.35)*1.1; p.xz *= 1.-climb*.45;
      float up = uLeave*uLeave; p.y += up*(1.+5.*aR.x); p.xz *= mix(1.,.55,up);
      float t = clamp(uForm*1.6-aR.x*.6,0.,1.); t = t*t*(3.-2.*t); return mix(p*(1.8+1.6*aR.z)+vec3(0.,(aR.y-.5)*3.,0.),p,t); }`,c=sv(a,i,o,`${s} ${ov}
    void main(){ float arm = position.z, s = fract(position.x-uTime*.020*(.7+.6*aR.x)), stray = step(.70,aR.y), burst = sin(3.1416*uOpen), t = clamp(uForm*1.6-aR.x*.6,0.,1.); vec3 p = path(s,stray,burst);
      float big = pow(aR.x*.999,15.), ends = smoothstep(0.,.03,s)*smoothstep(1.,.66,s), tw = .75+.25*sin(uTime*(1.+aR.y*2.)+aR.z*90.);
      vec4 w = modelMatrix*vec4(p,1.); grain(viewMatrix*w,uCols[int(arm+.5)],(.60+1.*exp(-s*5.)+3.2*big+1.2*burst)*ends*(1.-.2*stray)*tw*(.25+.75*t)*(1.-uLeave)*(1.-.50*uOpen+.3*burst)*uFade*1.3,big,2.5); }`),l=r(i+7),u=[],d=[];for(let e=0;e<3;e++)for(let t=0;t<4;t++){let t=l()*1.6-.3,n=[l(),0,.5,l()];for(let r=0;r<70;r++)for(let i of[r,r+1])u.push(.002+i/70*.9,t,e),d.push(...n)}let f=new ns;f.setAttribute(`position`,new Z(u,3)),f.setAttribute(`aR`,new Z(d,4));let p=new tl(f,new du({...ev,uniforms:o,vertexShader:`${s} varying vec3 vC; void main(){ float s = position.x, burst = sin(3.1416*uOpen); vec4 mv = modelViewMatrix*vec4(path(s,0.,burst),1.); gl_Position = projectionMatrix*mv; float run = pow(fract(s*1.2+uTime*(.05+.04*aR.x)+aR.w),14.); vC = uCols[int(position.z+.5)]*(.10+.10*aR.x+.6*run)*smoothstep(0.,.06,s)*smoothstep(.9,.45,s)*(1.-.60*uOpen)*uForm*uForm*(1.-uLeave)*uFade*smoothstep(.5,2.,-mv.z); }`,fragmentShader:`varying vec3 vC; void main(){ gl_FragColor = vec4(vC,1.); }`}));return p.frustumCulled=!1,p.renderOrder=1,c.add(p),c.visible=!1,{points:c,hide(){c.visible=!1},set(e,t,n,r,i,s,l=1){c.visible=e>.01&&r<.99&&l>.01,o.uForm.value=e,o.uOpen.value=t,o.uWork.value=n,o.uLeave.value=r,o.uFade.value=l,o.uHeight.value=i,c.geometry.setDrawRange(0,Math.floor(a*s))}}}function uv(e,t){let n=[[.75,.3,2.62],[-.55,.5,2.95],[.15,-.62,3.25]],r=new Ci,i={uTime:t,uHeight:{value:800},uShow:{value:1},uC:{value:new Y(...e)}},a=[],o=[],s=[],c=n.map(([e,t,n])=>({m:new br().makeRotationFromEuler(new ri(e,0,t)),r:n}));c.forEach(({m:t,r:n})=>{let i=[];for(let e=0;e<200;e++){let r=e/200*Math.PI*2;i.push(...new Y(Math.cos(r)*n,0,Math.sin(r)*n).applyMatrix4(t).toArray())}let o=new nl(new ns().setAttribute(`position`,new Z(i,3)),new gc({...ev,color:new ra(...e.map(e=>e*.55+.3)),opacity:.18}));a.push(o),r.add(o)});for(let e=0;e<5;e++)o.push(e%3,e*2.4,.1+e%3*.035),s.push(c[e%3].r);let l=new ns;l.setAttribute(`position`,new Z(o,3)),l.setAttribute(`aA`,new Z(s,1));let u=new cl(l,new du({...ev,uniforms:{...i,uM:{value:c.map(e=>new X().setFromMatrix4(e.m))}},vertexShader:`attribute float aA; uniform float uTime, uHeight; uniform mat3 uM[3]; void main(){ float a = position.y+uTime*position.z; vec4 mv = modelViewMatrix*vec4(uM[int(position.x+.5)]*vec3(cos(a),0.,sin(a))*aA,1.); gl_Position = projectionMatrix*mv; gl_PointSize = min(.95*uHeight*projectionMatrix[1][1]*.5/max(-mv.z,.1),uHeight*.09); }`,fragmentShader:`uniform vec3 uC; uniform float uShow; void main(){ float d = length(gl_PointCoord-.5)*2.; if(d > 1.) discard; gl_FragColor = vec4((mix(uC,vec3(.8,1.,1.),.7)*smoothstep(.17,.12,d)*1.7+uC*pow(1.-d,3.)*.55)*uShow,1.); }`}));return u.frustumCulled=!1,r.add(u),{group:r,set(e,t){r.visible=e>.01,i.uShow.value=e,i.uHeight.value=t,a.forEach(t=>{t.material.opacity=.18*e})}}}function dv(e,t,n,i,a,o=3){let s=r(o),c=new Float32Array(t*3),l=new Float32Array(t*3),u=new Float32Array(t*3),d=new Float32Array(t*2),f=new Y,p=new Y,m=e.map(e=>new Tl(e.pts.map(e=>new Y(...e)),!1,`centripetal`)),h={uTime:i,uFade:a,uHeight:{value:800}};for(let r=0;r<t;r++){let t=r%e.length,i=s(),a=s()<.3?3.5:1;m[t].getPoint(i,f),m[t].getTangent(i,p);for(let e of[`x`,`y`,`z`])f[e]+=(s()+s()-1)*n*a;f.toArray(c,r*3),p.toArray(l,r*3),u.set(e[t].color,r*3),d.set([s(),a>1?.6:1],r*2)}let g=new ns;for(let[e,t,n]of[[`position`,c,3],[`aT`,l,3],[`aC`,u,3],[`aI`,d,2]])g.setAttribute(e,new po(t,n));let _=new cl(g,new du({...ev,depthTest:!1,uniforms:h,fragmentShader:av,vertexShader:`attribute vec3 aT, aC; attribute vec2 aI; uniform float uTime, uFade; ${ov}
    void main(){ float f = fract(aI.x+uTime*.06), big = pow(fract(aI.x*37.),14.); grain(modelViewMatrix*vec4(position+aT*(f-.5)*2.6,1.),aC,(.8+2.8*big)*sin(f*3.1416)*aI.y*uFade*1.2,big,2.); }`}));return _.frustumCulled=!1,_.renderOrder=3,{mesh:_,u:h}}var fv=[.55,.8,1],pv=[.1,.45,1],mv=[1,.5,.1],hv=[.05,1,.45],gv={transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2};function _v(e,t,n=90){let i=[],a=[],o=[],s=[],c=[],l=[],u=[],f=0,p=r(77),m=new Y,h=new Y;for(let t of e){let e=new Tl(t.pts.map(e=>new Y(...e)),!1,`centripetal`),r=e.getLength(),d=p(),[g,_]=t.span||[0,1],v=t.seg||n;for(let n=0;n<=v;n++){let p=n/v;e.getPoint(p,m),e.getTangent(p,h);for(let e of[-1,1])i.push(m.x,m.y,m.z),a.push(h.x,h.y,h.z),o.push(p,e),s.push(...t.color),c.push(t.w??.05,t.gain??1,d,r),l.push(g+(_-g)*p,t.live??.05,t.end??0,t.start??.2);if(n){let e=f+n*2;u.push(e-2,e-1,e,e-1,e+1,e)}}f+=(v+1)*2}let g=new ns,_=(e,t,n)=>g.setAttribute(e,new Z(t,n));_(`position`,i,3),_(`aT`,a,3),_(`uv`,o,2),_(`aC`,s,3),_(`aA`,c,4),_(`aB`,l,4),g.setIndex(u);let v={uTime:t,uGrow:{value:1},uFade:{value:1}},y=new ac(g,new du({...gv,uniforms:v,vertexShader:d+`attribute vec3 aT, aC; attribute vec4 aA, aB; uniform float uTime; varying vec2 vU; varying vec3 vC; varying vec4 vA, vB;
      void main(){ vU = uv; vC = aC; vA = aA; vB = aB; float hold = smoothstep(0.,.12,uv.x)*smoothstep(1.,.82,uv.x); vec3 q = vec3(uv.x*aA.w*.55-uTime*.10,aA.z*40.,uTime*.13);
        vec3 p = position+(vec3(noise(q),noise(q+17.),noise(q+31.))-.5)*aB.y*hold*2.; vec4 w = modelMatrix*vec4(p,1.); vec3 T = normalize(mat3(modelMatrix)*aT), V = normalize(cameraPosition-w.xyz), S = cross(T,V); S /= max(length(S),.15);
        gl_Position = projectionMatrix*viewMatrix*vec4(w.xyz+S*uv.y*aA.x,1.); }`,fragmentShader:`uniform float uTime, uGrow, uFade; varying vec2 vU; varying vec3 vC; varying vec4 vA, vB;
      void main(){ if(vB.x > uGrow) discard; float s = vU.y*vU.y, l = vU.x*vA.w, wide = clamp(fwidth(vU.y)*1.2,0.,.6);
        float core = exp(-s/(.006+wide*wide)), halo = exp(-s*5.)*(1.-s)*.20, r = l*.20-uTime*(.10+.12*vA.z)+vA.z*9., q = fract(r), q2 = fract(r*1.7+.4); float pulse = pow(q,16.)*smoothstep(1.,.965,q)*1.5+.6*pow(q2,26.)*smoothstep(1.,.975,q2);
        float ends = smoothstep(0.,vB.w,vU.x)*(vB.z > 0. ? smoothstep(1.,1.-vB.z,vU.x) : 1.), tip = exp(-(uGrow-vB.x)*26.)*step(uGrow,.999);
        gl_FragColor = vec4((vC*(core*.55+halo)+mix(vC,vec3(1.),.45)*pulse*(core*1.7+halo*2.0)+mix(vC,vec3(1.),.6)*tip*(core+halo)*2.)*vA.y*ends*uFade,1.); }`}));return y.frustumCulled=!1,y.renderOrder=3,{mesh:y,u:v}}function vv(e,t,n,r,a){let o=new Tl(e.map(e=>new Y(...e))),s=[],c=[],l=[],u=o.getLength(),d=new Y,f=new Y;for(let e=0;e<=160;e++){let n=e/160,r=o.getPoint(n),a=o.getTangent(n);f.crossVectors(a,d.set(0,.05,6.5).sub(r)).normalize();let u=t*i(-.05,.22,n);for(let e of[-1,1])s.push(r.x+f.x*u*e,r.y+f.y*u*e-0,r.z+f.z*u*e),c.push(n,e);if(e){let t=e*2;l.push(t-2,t-1,t,t-1,t+1,t)}}let p=new ns;p.setAttribute(`position`,new Z(s,3)),p.setAttribute(`uv`,new Z(c,2)),p.setIndex(l);let m={uTime:r,uGrow:{value:1},uFade:{value:1},uC:{value:new Y(...n)},uS:{value:new Y(...a,u)}},h=new ac(p,new du({...gv,uniforms:m,vertexShader:`varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vU; uniform float uTime, uGrow, uFade; uniform vec3 uC, uS;
      void main(){ float at = mix(uS.x,uS.y,vU.x); if(at > uGrow) discard; float a = abs(vU.y), f = fwidth(vU.y), l = vU.x*uS.z, kerb = smoothstep(.07+f,.02,abs(a-.90));
        float lane = smoothstep(.045+f,.01,abs(a-.32)), d = fract(l*.55-uTime*.62), dash = smoothstep(0.,.10,d)*smoothstep(.55,.42,d), d2 = fract(l*.23-uTime*.50+step(0.,vU.y)*.37), run = pow(d2,5.)*smoothstep(1.,.96,d2);
        float car = run*exp(-pow((a-.61)/.13,2.)), fade = smoothstep(0.,.14,vU.x)*smoothstep(1.,.90,vU.x);
        gl_FragColor = vec4((uC*(kerb*(.80+.9*run)+lane*dash*.75+.055+.10*(1.-a))+mix(uC,vec3(1.),.6)*car*1.5)*fade*uFade,1.); }`}));return h.frustumCulled=!1,h.renderOrder=3,{mesh:h,u:m}}function yv(e,t){let n=new Ci,a=r(41),o=e=>(a()-.5)*e,s=[],c=[{color:mv,way:[[-15,-4.4,-13],[-9,-3.5,-7.5],[-5.2,-2.35,-2.6],[-2.9,-1.35,-.2],[-1.25,-.4,.4]]},{color:pv,way:[[-17,-1.6,-15],[-10.5,-3.4,-8],[-6,-2.55,-3.6],[-3.1,-1.12,-.8],[-1.32,-.2,.35]]},{color:fv,way:[[-10,5.4,-13],[-6.6,3.9,-7.5],[-4.1,2.45,-3.2],[-2.45,1.1,-.6],[-1.42,.1,.35]]}],l=[[-.75,.1,.62],[-.28,.28,.72],[.02,.22,.74]],u=new Y,d=new Y,f=new Y,p=new Y(0,0,1);c.forEach(({color:e,way:t},n)=>{let r=new Tl(t.map(e=>new Y(...e))),i=(e,t,n)=>(r.getPoint(e,u),r.getTangent(e,d),f.crossVectors(d,p).normalize(),[u.x+f.x*Math.cos(t)*n,u.y+f.y*Math.cos(t)*n,u.z+Math.sin(t)*n]);for(let t=0;t<10;t++){let n=t/10*6.283,r=3.6+a()*1.2,c=t===0?0:.18+a()*.26,u=[];for(let e=0;e<=15;e++){let t=e/15;u.push(i(t,n+t*r,c*(.1+1.5*(1-t)**.8)))}l.forEach(([e,t,n],r)=>{let i=.2*(1-r/2);u.push([e+o(i),t+o(i*2.6),n+o(.04)])}),s.push({pts:u,color:e,w:t?.03+a()*.026:.085,gain:t?.26+a()*.22:.6,span:[0,.56],live:.05,start:.3,seg:170})}for(let t=0;t<9;t++){let t=.18+a()*.42,r=.2+a()*.12,o=(n===2?1.57:-1.57)+1.57+(a()-.5)*2.6,c=.9+a()*1.5,l=[];for(let e=0;e<=8;e++){let n=e/8;l.push(i(t+r*n,o,c*(1-n)**1.7))}s.push({pts:l,color:e,w:.024,gain:.36,span:[.5*t,.5*(t+r)],live:.04,start:.6,end:.18,seg:50})}});let m=t?[5.04,4.52,-20]:[8.13,4.89,-20],h=[1.06,.2,.42];for(let e=0;e<15;e++){let t=-1.25+e/14*2.7,n=2.2+a()*2.2,r=-1.5-a()*6,i=e<5;s.push({pts:[[.02,.22,.74],[.55,.2+t*.1,.7],[h[0]+.1,h[1]+t*.22,h[2]],[h[0]+n*.45,h[1]+t*n*.34,r*.35],[h[0]+n*1.15,h[1]+t*n*.95+o(.7),r]],color:i?mv:e%3?[.03,.62,.42]:pv,w:.03+a()*.02,gain:i?.36:.48,span:[.56,.98],live:.16,start:.05,end:.55,seg:90})}let g=[...t?[[.87,.45,.6],[1.04,.33,.4],[1.35,.33,-.4],[1.96,.65,-2.6],[2.94,1.41,-7],[3.85,2.54,-12]]:[[.9,.17,.62],[1.16,-.03,.45],[1.67,-.15,-.3],[2.61,.03,-2.2],[3.98,.74,-6],[5.83,2.2,-12]],m],_=_v(s,e),v=_v([{pts:[[.02,.22,.74],[.5,.16,.72],...g],color:hv,w:.07,gain:.75,span:[.56,1],live:0,start:.04,seg:140}],e),y=vv(g,t?.17:.25,hv,e,[.6,1]),b={uTime:e,uOn:{value:0}},x=new ac(new eu(5.7,5.7),new du({...gv,uniforms:b,vertexShader:`varying vec2 vU; void main(){ vU = uv*2.-1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vU; uniform float uTime, uOn; void main(){ float d = length(vU), a = atan(vU.y,vU.x), f = fwidth(d), r = 0.; if(d > 1.) discard; r += smoothstep(.016+f,.006,abs(d-.22))*1.2; r += smoothstep(.013+f,.005,abs(d-.42))*step(.28,fract(a*1.432+uTime*.05))*.9; r += smoothstep(.010+f,.004,abs(d-.64))*step(.5,fract(a*3.82-uTime*.06))*.7; float w = fract(uTime*.28); r += smoothstep(.05,.0,abs(d-w))*(1.-w)*.5; r += exp(-d*d*70.)*2.4+exp(-d*3.2)*.22*(1.-d); gl_FragColor = vec4(mix(vec3(.05,1.,.45),vec3(.85,1.,.9),exp(-d*d*40.))*r*uOn,1.); }`}));x.scale.setScalar(t?.46:1),x.position.set(...m),x.renderOrder=3,x.frustumCulled=!1;let S={uTime:e,uOn:{value:0}},C=new ac(new eu(1.5,1.5),new du({...gv,uniforms:S,vertexShader:`varying vec2 vU; void main(){ vU = uv*2.-1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vU; uniform float uTime, uOn; void main(){ float d = length(vU), w = fract(uTime*.42); if(d > 1.) discard; float r = exp(-d*d*190.)*1.8+exp(-d*8.)*.20+smoothstep(.06,.0,abs(d-w*.9))*(1.-w)*(1.-w)*.55; gl_FragColor = vec4(mix(vec3(.10,.85,.80),vec3(1.),exp(-d*d*60.))*r*uOn,1.); }`}));return C.position.set(.02,.22,.76),C.renderOrder=4,n.add(_.mesh,y.mesh,v.mesh,x,C),{group:n,tick(e,t,r){n.visible=t>.01;for(let n of[_,v,y])n.u.uGrow.value=e,n.u.uFade.value=t;b.uOn.value=t*i(.92,1,e),S.uOn.value=t*i(.5,.58,e)*(1+1.5*Math.exp(-Math.max(0,e-.56)*14)),x.quaternion.copy(r.quaternion),C.quaternion.copy(r.quaternion)}}}function bv(e){let t=r(9),i=new Ci,a=e=>(t()-.5)*e,o=[mv,pv,fv],s=[],l=[],u=[];for(let e=0;e<3;e++)for(let t=0;t<8;t++){let n=2.2-e*2.2,r=()=>a(.75);s.push({pts:[[-8.5,n+r(),-2],[-5.5,n*1.05+r(),-1],[-2.6,n*.75+r(),0],[.4,n*.35+r()*.7,0],[3,r()*.7,-.5]],color:o[e],w:t?.035:.1,gain:t?.42:.7,live:.22,start:.25,end:.12})}for(let e=0;e<12;e++){let t=()=>a(.9);s.push({pts:[[1.6,t()*.6,-.5],[3.6,t()*.7,-.3],[5.6,.3+t(),-1],[8.6,1+t()*2,-2]],color:hv,w:e?.035:.12,gain:e?.45:.8,live:.22,start:.2,end:.2})}for(let e=0;e<26;e++){let n=t()*6.283,r=2.5+t()*1.3,i=.32+t()*.12,o=[];for(let e=0;e<=10;e++){let t=n+e*.42,s=r*(1+.05*Math.sin(e));o.push([2.15+Math.cos(t)*s*1.25,Math.sin(t)*s*(.75+i*.3)+a(.12),Math.sin(t+.6)*s*.5-.8])}l.push({pts:o,color:e%4==0?mv:e%3?hv:pv,w:e%6?.032:.085,gain:e%6?.45:.7,live:.12,start:.35,end:.35})}for(let e=0;e<30;e++){let n=-1.3+e/29*2.6,r=8+t()*2;u.push({pts:[[-r,n*3.4+a(1),-4-t()*3],[-4.6,n*2.6+a(.6),-1.6],[-1.4,n*1.5+a(.3),-.4],[1.1,n*.85,0],[4.4,n*.55,-.3],[8.6,n*.5,-1.5]],color:o[e%3].map((e,t)=>c(e,hv[t],.35)),w:e%7?.034:.09,gain:e%7?.4:.62,live:.18,start:.35,end:.35})}let d=[s,l,u].map(t=>{let n=_v(t,e,70);return n.dust=dv(t,1800,.6,e,n.u.uFade),n.mesh.add(n.dust.mesh),n.mesh.renderOrder=n.dust.mesh.renderOrder=1,i.add(n.mesh),n});return{group:i,tick(e,t,r){i.visible=e.some(e=>e>.01),d.forEach((i,a)=>{i.mesh.visible=e[a]>.01,i.u.uFade.value=n(e[a]),i.mesh.position.y=t[a],i.dust.u.uHeight.value=r})}}}var xv=[.05,1,.45],Sv=[1,.5,.08],Cv=[.55,.8,1],wv=[.1,.5,1],Tv=[1,.2,.1],Ev=[.8,.95,1],ey={transparent:!0,depthWrite:!1,blending:2,side:2},ty=`gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);`,ny=class{constructor(e,{x0:t=-.76,x1:n=.7,y0:r=.06,h:i=.8,z:a=1.04,span:o=1,pad:s=[44,40]}={}){Object.assign(this,{x0:t,x1:n,y0:r,h:i,z:a,span:o,pad:s,sy:1}),this.u={uK:{value:0},uFade:{value:0},uFly:{value:0},uSy:{value:1},uShow:{value:1},uTime:e},this.group=new Ci,this.tags=[],this.ticks=[],this.rounds=[]}stretch(e){this.sy=this.u.uSy.value=this.group.scale.y=e;for(let[t,n]of this.rounds)t.scale.y=1/e,t.position.y=n*(1-1/e)}round(e,t){return this.rounds.push([e,t]),e}X(e){return this.x0+(this.x1-this.x0)*e/this.span}Y(e){return this.y0+this.h*e}put(e,t,n,r,i=5,a={}){let o=new ac(e,new du({...ey,...a,uniforms:{...this.u,...t},vertexShader:n,fragmentShader:r}));return o.frustumCulled=!1,o.renderOrder=i,this.group.add(o),o}strip(e,{color:t=Ev,w:n=.03,core:r=60,dash:i=0,at:a=[0,.1],pulse:o=0,gain:s=1,dz:c=0,order:l=5}={}){let u=[],d=[],f=[],p=[],m=0,h=e.map((t,n)=>m+=n?Math.hypot(t[0]-e[n-1][0],t[1]-e[n-1][1]):0);return e.forEach((t,r)=>{let i=e[Math.max(0,r-1)],a=e[Math.min(e.length-1,r+1)],o=a[0]-i[0],s=a[1]-i[1],l=Math.hypot(o,s)||1;for(let e of[-1,1])u.push(t[0]-s/l*e*n,t[1]+o/l*e*n,this.z+c),d.push(h[r]/m,e);if(r){let e=r*2;p.push(e-2,e-1,e,e-1,e+1,e)}}),f.push(new ns),f[0].setAttribute(`position`,new Z(u,3)),f[0].setAttribute(`uv`,new Z(d,2)),f[0].setIndex(p),this.put(f[0],{uC:{value:new Y(...t)},uR:{value:new J(...a)},uD:{value:i*m},uO:{value:new hr(r,o,s,m)}},`varying vec2 vU; void main(){ vU = uv; vec3 p = position; ${ty} }`,`varying vec2 vU; uniform float uK, uFade, uTime, uD; uniform vec2 uR; uniform vec3 uC; uniform vec4 uO;
      void main(){ float g = clamp((uK-uR.x)/(uR.y-uR.x),0.,1.); if(vU.x > g || g <= 0.) discard; float s = vU.y*vU.y, c = exp(-s*uO.x), h = exp(-s*5.)*(1.-s)*.15;
        float p = uO.y*pow(fract(vU.x*uO.w*1.1-uTime*.28),9.), d = uD > 0. ? smoothstep(.62,.56,abs(fract(vU.x*uD)-.5)*2.) : 1.;
        gl_FragColor = vec4(uC*uO.z*uFade*((c*(.95+1.8*p)+h*(1.+2.6*p))*d + step(g,.999)*exp(-(g-vU.x)*uO.w*16.)*exp(-s*3.5)*(1.-s)*1.5),1.); }`,l)}curve(e,t,n,r={}){let i=r.n||90;return this.strip(Array.from({length:i+1},(r,a)=>{let o=t+(n-t)*a/i;return[this.X(o),this.Y(e(o))]}),r)}area(e,t,n,r,{color:i=xv,at:a=[0,.1],hatch:o=0,gain:s=1,order:c=4}={}){let l=[],u=[],d=[];for(let i=0;i<=60;i++){let a=n+(r-n)*i/60;if(l.push(this.X(a),this.Y(t(a)),this.z-.004,this.X(a),this.Y(e(a)),this.z-.004),u.push(i/60,0,i/60,1),i){let e=i*2;d.push(e-2,e,e-1,e-1,e,e+1)}}let f=new ns;return f.setAttribute(`position`,new Z(l,3)),f.setAttribute(`uv`,new Z(u,2)),f.setIndex(d),this.put(f,{uC:{value:new Y(...i)},uR:{value:new J(...a)},uO:{value:new J(o,s)}},`varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vP = position; vec3 p = position; ${ty} }`,`varying vec2 vU; varying vec3 vP; uniform float uK, uFade, uTime; uniform vec2 uR, uO; uniform vec3 uC; void main(){ float g = clamp((uK-uR.x)/(uR.y-uR.x),0.,1.); if(vU.x > g || g <= 0.) discard; float f = fract((vP.x+vP.y)*uO.x-uTime*.12), a = uO.x > 0. ? .05+.26*smoothstep(.52,.58,f)*smoothstep(1.,.94,f) : .07+.16*vU.y*vU.y; gl_FragColor = vec4(uC*a*uO.y*uFade,1.); }`,c)}box(e,t,n,r,{color:i=xv,d:a=.1,at:o=[0,.1],drop:s=0,gain:c=1,hatch:l=0}={}){return this.put(new ml(1,1,1),{uC:{value:new Y(...i)},uR:{value:new J(...o)},uB:{value:new hr(e,t,n,r)},uO:{value:new hr(a,s,c,l)}},`varying vec2 vU; varying vec3 vP; varying float vG; uniform float uK; uniform vec2 uR; uniform vec4 uB, uO; void main(){ vU = uv; float g = clamp((uK-uR.x)/(uR.y-uR.x),0.,1.); g = g*g*(3.-2.*g); vG = g; vec3 p = vec3(uB.x+position.x*uB.z, uB.y+(position.y+.5)*uB.w*(uO.y > 0. ? 1. : max(g,.0001))+uO.y*(1.-g), ${this.z.toFixed(3)}+(position.z-.5)*uO.x); vP = p; ${ty} }`,`varying vec2 vU; varying vec3 vP; varying float vG; uniform float uFade, uTime; uniform vec3 uC; uniform vec4 uO; void main(){ if(vG <= 0.) discard; vec2 m = min(vU,1.-vU)/fwidth(vU); float l = 1.-smoothstep(.5,2.,min(m.x,m.y)), f = fract((vP.x+vP.y)*uO.w-uTime*.12), h = uO.w > 0. ? .22*smoothstep(.52,.6,f) : 0.; gl_FragColor = vec4(uC*uO.z*uFade*(.05+.13*vU.y*vU.y+h+l*.7)*smoothstep(0.,.15,vG),1.); }`,4)}glow(e,t,n,{color:r=Ev,at:i=[0,.05],order:a=6}={}){return this.put(new eu(2,2),{uC:{value:new Y(...r)},uR:{value:new J(...i)}},`varying vec2 vU; uniform float uSy; void main(){ vU = position.xy; vec3 p = vec3(${e.toFixed(4)}+position.x*${n.toFixed(4)},${t.toFixed(4)}+position.y*${n.toFixed(4)}/uSy,${(this.z+.004).toFixed(4)}); ${ty} }`,`varying vec2 vU; uniform float uK, uFade, uTime; uniform vec2 uR; uniform vec3 uC; void main(){ float g = clamp((uK-uR.x)/(uR.y-uR.x),0.,1.), d = length(vU), w = fract(uTime*.45); if(d > 1. || g <= 0.) discard; gl_FragColor = vec4(uC*uFade*g*(smoothstep(.24,.18,d)*1.6+exp(-d*d*9.)*.5*(1.-d)+smoothstep(.07,.0,abs(d-.25-.7*w))*(1.-w)*.5),1.); }`,a)}lens(e,t,n,r,i,a,o,s){let c=this.X(e),l=this.Y(t),u=n-c,d=r-l,f=Math.hypot(u,d),p=s[0],m=s[1],h=p+(m-p)*.4,g=(e,t,n)=>Array.from({length:73},(r,i)=>[e+Math.cos(i/72*6.2832+2.3)*n,t+Math.sin(i/72*6.2832+2.3)*n]);this.round(this.strip(g(c,l,i/a),{at:[p,h],w:.01,gain:.8}),l),this.strip([[c+u/f*(i/a),l+d/f*(i/a)],[n-u/f*i,r-d/f*i]],{at:[p,h],w:.01,dash:34,gain:.7}),this.round(this.put(new hl(i,72),{uR:{value:new J(p,h)}},`varying vec2 vU; void main(){ vU = position.xy/${i.toFixed(4)}; vec3 p = position+vec3(${n.toFixed(4)},${r.toFixed(4)},${(this.z+.006).toFixed(4)}); ${ty} }`,`varying vec2 vU; uniform float uK, uFade; uniform vec2 uR; void main(){ float g = clamp((uK-uR.x)/(uR.y-uR.x),0.,1.); vec2 q = abs(fract(vU*4.)-.5); gl_FragColor = vec4(vec3(.008,.040,.058)+.022*smoothstep(.46,.5,max(q.x,q.y)), .94*g*uFade); }`,6,{blending:1}),r),this.round(this.strip(g(n,r,i),{at:[p,h],w:.018,dz:.008,order:7}),r);for(let{fn:t,color:s,dash:u=0}of o){let o=[];for(let s=-60;s<=60;s++){let u=e+s/60*(i/a)*(this.span/(this.x1-this.x0))*1.2,d=n+(this.X(u)-c)*a,f=r+(this.Y(t(u))-l)*a;Math.hypot(d-n,f-r)<i*.97&&o.push([d,f])}this.round(this.strip(o,{color:s,dash:u,at:[h,h+(m-p)*.3],w:.022,dz:.01,order:8}),r)}return e=>[n,r+(this.Y(e)-l)*a]}bracket(e,t,n,r,{color:i,at:a,dz:o=.012}){let s=.02*r;return this.strip([[e,t],[e+s,t],[e+s,(t+n)/2],[e+s,n],[e,n]],{color:i,at:a,w:.011,core:30,gain:1.3,dz:o,order:9})}axes(e,t,n=.05){this.strip([[this.x0,this.y0],[this.x1+.03,this.y0]],{at:[0,.1],w:.01,gain:.8}),this.strip([[this.x0,this.y0],[this.x0,this.Y(1.06)]],{at:[0,.1],w:.01,gain:.55});for(let[e,r]of t)this.strip([[this.x0,this.Y(e)],[this.x1,this.Y(e)]],{at:[.03,.16],w:.008,dash:40,gain:.24}),r&&this.tag(r,this.x0-.02,this.Y(e),n,`r axis`);for(let t of e)this.strip([[this.X(t),this.y0],[this.X(t),this.y0-.018]],{at:[.05,.1],w:.007,gain:.7}),this.tag(`m${t}`,this.X(t),this.y0-.05,n,`c axis`)}today(e,t,n=1.1){this.strip([[this.X(e),this.y0],[this.X(e),this.Y(n)]],{at:[t,t+.06],w:.014,gain:.9}),this.tag(`today`,this.X(e),this.Y(n)+.04,t+.03,`c`)}tag(e,t,n,r,i=`c`,a=9){this.tags.push({id:e,x:t,y:n,z:this.z,at:r,align:i,until:a})}blocks(e,t,{color:n=xv,arc:r=1,turn:i,ready:a=!1}={}){let o=Math.min(e.length,t.length),s=new wd,c=new ml(1,1,1);s.index=c.index;for(let e of[`position`,`uv`])s.setAttribute(e,c.attributes[e]);let l=(e,t,n)=>{let r=new Float32Array(o*t);for(let e=0;e<o;e++)r.set(n(e),e*t);s.setAttribute(e,new lc(r,t))};return l(`aP0`,3,t=>e[t].p),l(`aS0`,3,t=>e[t].s),l(`aP1`,3,e=>t[e].p),l(`aS1`,3,e=>t[e].s),l(`aI`,3,t=>[e[t].ry||0,t/o,t*73%97/97]),l(`aC`,3,e=>t[e].color||n),s.instanceCount=o,this.put(s,{uArc:{value:r},uTurn:{value:new hr(...i||n,0)}},`attribute vec3 aP0, aS0, aP1, aS1, aI, aC; uniform float uFly, uSy, uArc; uniform vec4 uTurn; varying vec4 vT; varying vec2 vU; varying vec3 vC; varying float vE, vA;
      void main(){ float t = clamp(uFly*1.75-aI.y*.75,0.,1.), e = t*t*(3.-2.*t), arc = sin(3.14159*e)*uArc; vU = uv; float go = clamp(uTurn.w*1.12-aI.y,0.,.12)/.12; vC = mix(aC,uTurn.rgb,go); vT = vec4(sin(3.14159*go)); vE = arc; vA = ${a?`1.`:`smoothstep(0.,.10,uFly-aI.y*.10)`};
        vec3 s = mix(aS0,aS1,e)*(1.+.004), q = position*s; float a = aI.x*(1.-e)+arc*(aI.z-.5)*5., b = arc*(aI.z-.5)*3.;
        q.yz = mat2(cos(b),sin(b),-sin(b),cos(b))*q.yz; q.xz = mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz;
        float k = mix(uSy,1.,e); vec3 p = mix(vec3(aP0.x,aP0.y/uSy,aP0.z),aP1,e)+vec3(q.x,q.y/k,q.z); p.y += arc*(.22+.34*aI.z)/uSy; p.z += arc*.30; ${ty} }`,`varying vec2 vU; varying vec3 vC; varying float vE, vA; uniform float uShow; varying vec4 vT; void main(){ vec2 m = min(vU,1.-vU)/fwidth(vU); float l = 1.-smoothstep(.4,1.8,min(m.x,m.y)); gl_FragColor = vec4(vC*vA*uShow*(.045+.05*vU.y+vT.x*.9+l*.42-vE*(.03+.03*vU.y+l*.20)),1.); }`,3)}cells(e,t,n,r,{d:i=.075,color:a}={}){let o=t.reduce((e,t)=>e+t,0),s=[],c=0,l=0;return t.forEach((t,u)=>{c+=t;let d=Math.max(1,Math.round(c/o*e)-l);l+=d;for(let e=0;e<d;e++)s.push({p:[n[u],this.y0+t*(e+.5)/d,this.z-.05],s:[r,t/d*.96,i],color:a&&a(u)})}),s}tick(e){this.u.uK.value=e.k,this.u.uFade.value=e.fade,this.u.uFly.value=e.fly,this.group.visible=e.fly>.001||e.fade>.001,this.ticks.forEach(t=>t(e))}},ry=.64,iy=17,ay=13,oy=e=>-.2+.3*(e/.56)**2,sy=e=>{let t=-.68+1.36*e,n=.6*t/.56**2,r=Math.hypot(1,n);return{x:t,z:oy(t),ox:-n/r,oz:1/r}},cy=e=>.02+.105*(1-e/ry)**1.35,ly=e=>-(.018+.045*Math.sin((1-e/ry)*2.2)+.012*(1-e/ry)),uy=.74,dy=-.5,fy=.6,py=18,my=e=>-.16*(e/uy)**2,hy=(e,t)=>.135+.125*Math.sin(Math.PI*(.1+.8*t))**1.2+(.022+.03*t)*Math.cos(e/uy*Math.PI*4)+.05*(1-(e/uy)**2),gy=(e,t)=>dy+fy*t+my(e)+.035*t*Math.cos(e/uy*Math.PI*4);function _y(){let e=[],t=[],n=[],r=(r,i,a,o)=>{let s=e.length/3,c=.001;for(let l=0;l<=i;l++)for(let u=0;u<=a;u++){let d=l/i,f=u/a,p=(e,t)=>e.map((e,n)=>e-t[n]),m=p(r(Math.min(1,d+c),f),r(Math.max(0,d-c),f)),h=p(r(d,f+c),r(d,f-c)),g=[m[1]*h[2]-m[2]*h[1],m[2]*h[0]-m[0]*h[2],m[0]*h[1]-m[1]*h[0]],_=(Math.hypot(...g)||1)*o;if(e.push(...r(d,f)),t.push(...g.map(e=>e/_)),l<i&&u<a){let e=s+l*(a+1)+u;n.push(e,e+1,e+a+1,e+a+1,e+1,e+a+2)}}},i=e=>.0165*(e<.14?Math.sqrt(1-(1-e/.14)**2):e>.68?1-.86*((e-.68)/.32)**1.5:1),a=e=>.036+(e>.68?.012*((e-.68)/.32)**1.4:0)-(e<.14?.003*(1-e/.14):0);r((e,t)=>{let n=t*Math.PI*2,r=Math.max(1e-4,i(e));return[Math.cos(n)*r,a(e)+Math.sin(n)*r,-.135+.27*e]},40,22,-1);let o=(e,t,n,i,a,o,s,l,u,d)=>r((r,f)=>{let p=c(i,l,r),m=f*Math.PI*2,h=d*c(1,.45,r);return[e*c(t,o,r),c(a,u,r)+Math.sin(m)*h*(.55+.45*Math.cos(m)),c(n,s,r)-Math.cos(m)*p*.5]},8,14,e>0?-1:1);for(let e of[-1,1])o(e,.01,-.002,.062,.028,.128,.05,.018,.04,.0042),o(e,.128,.05,.018,.04,.134,.058,.009,.055,.002),o(e,.004,.112,.03,.046,.046,.13,.013,.05,.0022),r((t,n)=>{let r=n*Math.PI*2,i=.0082*(.86+.26*Math.sin(Math.PI*Math.min(1,t*1.25)))*(t>.75?1-(t-.75)*1.6:1);return[e*.046+Math.cos(r)*i,.0185+Math.sin(r)*i,-.034+.042*t]},10,16,-1);r((e,t)=>{let n=c(.044,.019,e),r=t*Math.PI*2;return[Math.sin(r)*.0022*(1-e*.5),.05+e*.056,c(.098,.133,e)-Math.cos(r)*n*.5]},8,14,1);let s=new ns;return s.setAttribute(`position`,new Z(e,3)),s.setAttribute(`normal`,new Z(t,3)),s.setIndex(n),s}var vy=.2,yy=-.3,by=.105,xy=-.56,Sy=.6,Cy=46,wy=e=>new Tl(e.map(([e,t])=>new Y(e,t,0)),!1,`catmullrom`,.25).getPoints(110).map(e=>[e.x,e.y]),Ty=78,Ey=100,e2=78,t2=.0628,n2=23/Ty,r2=Ey*.5917/Ty,i2=e=>(e===0?.6:5.6+(e-1)*3.6)/Ty,a2=e=>e<=3?0:.7*((e-3)/16)**.85,o2=e=>{let t=t2+.5917*e;return[Ey*Math.sin(t)/Ty,(e2-Ey*Math.cos(t))/Ty,t]},s2=.5,c2=2*s2/25,l2=.066,u2=e=>.17+.02*(1-(e/s2)**2),d2=[.1,.85,.45],f2=[1,.56,.14],p2=[1.5,.28,.14],m2=[.62,.42,.4],h2=9,g2=5,_2=2,v2=e=>e*e*(3-2*e);function y2(e,t,{light:r,still:i,stops:a,tone:o,glow:s=.6,changed:c}){let l=e.frames,[u,d]=e.n,f=l.length,p=u+d-1,h=e.far,g=Math.ceil(f/h.cols),_=new Map,v=[],y=new Set,b=new cc(new Uint8Array(4),1,1);b.needsUpdate=!0;let x={uA:{value:b},uB:{value:b},uFar:{value:b},uPA:{value:new br},uPB:{value:new br},uZA:{value:new hr},uZB:{value:new hr},uSA:{value:new J(0,-1)},uSB:{value:new J(0,-1)},uEye:{value:new Y},uSheet:{value:new hr(1/h.cols,1/g,.75/h.w,.75/h.h)},uMix:{value:0},uAlpha:{value:0},uCut:{value:-9},uTop:{value:.915+.1*Math.min(s,.6)},uText:{value:new J(-2,-1)},uTone:{value:new Y(...o)}},S=new ac(new eu(1,1),new du({uniforms:x,transparent:!0,premultipliedAlpha:!0,depthTest:!1,vertexShader:`uniform mat4 uLocal; varying vec3 vP; void main(){ vP = (uLocal*vec4(position,1.)).xyz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`precision highp float; varying vec3 vP; uniform sampler2D uA, uB, uFar; uniform mat4 uPA, uPB; uniform vec4 uZA, uZB, uSheet; uniform vec2 uSA, uSB; uniform vec3 uEye, uTone; uniform float uMix, uAlpha, uCut, uTop; uniform vec2 uText;
      // The pictures are finished colours; the page still adds exposure and tone mapping (Khronos neutral), so that is undone here
      ${m}
      float inside(vec2 p){ vec2 e = min(p,1.-p); float m = min(e.x,e.y); return m < 0. ? 0. : .0005+smoothstep(0.,.06,m); } // soft towards the edge: while pictures in between are still missing, no border shows
      // distance of what the picture shows at p. s: range (y < 0: sheet not there yet), z: tile, distance of the target
      float depth(vec2 p, vec2 s, vec4 z){ if(s.y < 0.) return z.z; p = clamp(p,uSheet.zw,1.-uSheet.zw); return z.z/(s.x+s.y*texture2D(uFar,(z.xy+p)*uSheet.xy).r); }
      // along the line of sight to the place whose distance fits the map; xy: place in the picture, z: how well it fits, w: height
      vec4 seek(mat4 M, vec2 s, vec4 z, vec3 ray){ vec3 o = (M*vec4(uEye,1.)).xyw, d = (M*vec4(ray,0.)).xyw; float t = (z.z-o.z)/d.z, e = 0.; vec3 q;
        for(int i=0;i<5;i++){ q = o+d*t; e = depth(q.xy/q.z,s,z)-q.z; t += e/d.z*(i < 3 ? 1. : .6); } q = o+d*t; return vec4(q.xy/q.z,abs(e)/z.z,uEye.y+ray.y*t); }
      void main(){ vec3 ray = normalize(vP-uEye); vec4 a = seek(uPA,uSA,uZA,ray), b = seek(uPB,uSB,uZB,ray);
        float wa = inside(a.xy)*(1.-uMix)/(1.+a.z*60.), wb = inside(b.xy)*uMix/(1.+b.z*60.), w = wa+wb; if(w <= 0.) discard;
        vec4 t = (texture2D(uA,a.xy)*wa+texture2D(uB,b.xy)*wb)/w; float y = mix(a.w,b.w,wb/w)+.012*sin(a.x*23.); if(t.a < .02 || y < uCut) discard;
        vec3 c = undo(clamp(t.rgb/t.a,0.,1.)); if(uCut > -1.5) c += uTone*1.6*exp(-(y-uCut)*15.); float al = t.a*uAlpha; c *= mix(.13,1.,smoothstep(uText.x,uText.y,gl_FragCoord.x)); // darker behind the text
        gl_FragColor = vec4(c*al,al); }`}));x.uLocal={value:S.matrix},S.material.blending=5,S.material.blendSrc=201,S.material.blendDst=205,S.material.blendSrcAlpha=213,S.material.blendDstAlpha=205,S.frustumCulled=!1,S.renderOrder=.5,S.matrixAutoUpdate=!1;let C=new Y(0,1,0),w=new Y,E=new Y,D=new Y,O=new Y,k=new Y,A=new Map,j=e=>{if(A.has(e))return A.get(e);let t=l[e];O.set(t[2],t[3],t[4]),k.set(t[5],t[6],t[7]),D.copy(O).sub(k);let n=D.length();D.normalize(),w.crossVectors(C,D).normalize(),E.crossVectors(D,w);let[r,i,a,o]=t.slice(8,12),s=i-r,c=o-a,u=(e,t,n)=>[e.x*n+D.x*t,e.y*n+D.y*t,e.z*n+D.z*t,-(e.dot(O)*n+D.dot(O)*t)],d={m:new br().set(...u(w,r/s,1/s),...u(E,-o/c,-1/c),0,0,0,0,-D.x,-D.y,-D.z,D.dot(O)),z:new hr(e%h.cols,Math.floor(e/h.cols),n,0),s:new J(h.span[e][0],h.span[e][1]-h.span[e][0])};return A.set(e,d),d},M=new Set,N=!1,ee=!1,P=null,te=!1,ne=[],re=e=>`${t}/${String(e).padStart(3,`0`)}.avif`,ie=()=>{if(i.matches)return[...new Set(a.map(e=>Math.round(I(e))))];let e=[],t=r||navigator.connection?.saveData?2:1;for(let n=16;n>=t;n/=2)for(let t=0;t<f;t+=n)e.includes(t)||e.push(t);return e};async function F(e){let{width:t,height:n}=e,r=Math.ceil(n/Math.ceil(t*n/3e6));P=new cc(null,t,n,ae),P.source.dataReady=!1,P.minFilter=P.magFilter=T,P.needsUpdate=!0;for(let a=0;a<n;a+=r){let o=new mr(await createImageBitmap(e,0,a,t,Math.min(r,n-a),{colorSpaceConversion:`none`}));o.format=ae,o.flipY=!1,ne.push({t:o,y:a,end:a+r>=n}),i.matches&&c(),await new Promise(e=>setTimeout(e,16))}e.close()}function I(e){let t=0,r=p;if(e>=l[p][0])return p;for(;r-t>1;){let n=t+r>>1;l[n][0]<=e?t=n:r=n}let i=n((e-l[t][0])/(l[r][0]-l[t][0]));return t===u-1?i<.5?t:r:t+i}let L=[Math.asin((l[p][3]-l[p][6])/e.d),...e.pitch],R=e=>{let t=0;for(;t<L.length-1&&L[t+1]<=e;)t++;return p+(t===L.length-1?t:t+n((e-L[t])/(L[t+1]-L[t])))},z=0,B=1,oe=[],se=0,ce={eye:new Y,at:new Y,d:e.d},le=(e,t)=>{for(let n=0;n<=16;n++){let r=t<0?Math.floor(e)-n:Math.ceil(e)+n;if(_.has(r))return r}return-1};function ue(e){if(!_.size)return;Math.abs(e-z)>.01&&(B=e>z?1:-1),z=e;let t=[le(e,-1),le(e,1)],n=B>0?t[1]:t[0],r=B>0?t[0]:t[1];for(let e=0;e<g2&&n>=0;e++)(n=le(n+B,B))>=0&&t.push(n);for(let e=0;e<_2&&r>=0;e++)(r=le(r-B,-B))>=0&&t.push(r);let a=new Set(t.filter(e=>e>=0)),o=new Set([...v.map(e=>e.i),...y,...oe.map(e=>e.i)]);for(let e of a){if(y.size>2)break;o.has(e)||(y.add(e),createImageBitmap(_.get(e),{premultiplyAlpha:`premultiply`,colorSpaceConversion:`none`}).then(t=>{oe.push({i:e,image:t}),i.matches&&c()},()=>{_.delete(e)}).finally(()=>y.delete(e)))}return a}function de(e,t,n){if(ne.length){let{t,y:n,end:r}=ne.shift();e.copyTextureToTexture(t,P,null,me.set(0,n)),t.image.close(),r&&(te=!0,x.uFar.value=P),i.matches&&c();return}if(!oe.length)return;oe.sort((e,n)=>Math.abs(e.i-t)-Math.abs(n.i-t));let r=oe.shift(),a=v.length<h2?null:v.filter(e=>!n.has(e.i)).sort((e,n)=>Math.abs(n.i-t)-Math.abs(e.i-t))[0];if(!a){if(v.length>=h2){r.image.close();return}let e=new mr;e.generateMipmaps=!1,e.minFilter=e.magFilter=T,e.flipY=!1,a={t:e},v.push(a)}a.t.image=r.image,a.t.needsUpdate=!0,e.initTexture(a.t),a.i=r.i,r.image.close(),i.matches&&c()}let fe=new Y,pe=new J(0,-1),me=new J,he={mesh:S,load:async function(e){if(N===!0||e&&N)return;let n=!N;N=!e||`coarse`;let a=ie().filter(t=>!M.has(t)&&(!e||i.matches||t%8==0));a.forEach(e=>M.add(e));let o=0;n&&fetch(`${t}/far.webp`).then(e=>e.blob()).then(e=>createImageBitmap(e,{colorSpaceConversion:`none`})).then(F).catch(()=>{}),await Promise.all(Array.from({length:r?4:6},async()=>{for(;a.length&&o<8;){let e=a.shift();try{let t=await fetch(re(e),{priority:`low`});if(!t.ok)throw Error(t.status);_.set(e,await t.blob()),i.matches&&c()}catch{o++}}})),e||(ee=!o,document.documentElement.dataset.film=o?`partial`:`ready`)},find:I,shade:x.uText.value,get any(){return v.length>0},get complete(){return ee},get stats(){return{blobs:_.size,slots:v.map(e=>e.i),x:z,complete:ee,far:te}},pose(e){let t=I(e);t+=(Math.round(t)-t)*v2(se);let n=Math.floor(t),r=t-n,i=l[n],a=l[Math.min(n+1,p)],o=e=>i[e]+(a[e]-i[e])*r;return ce.eye.set(o(2),o(3),o(4)),ce.at.set(o(5),o(6),o(7)),ce},reach(t){let n=Math.floor(I(t));return j(n).z.z/e.d},prepare(e,t){let n=ue(I(e));n&&de(t,z,n)},drop(){for(let e of v)e.t.dispose();v.length=0;for(let e of oe)e.image.close();oe=[],S.visible=!1},show(e,t,r,i,a,o,c){let l=he.pose(e);fe.copy(t).sub(l.at);let u=z,d=Math.asin(n(fe.y/fe.length(),-1,1)),p=i?R(d):I(e),m=ue(p);m&&de(o,p,m);let h=null,g=null;for(let e of v)e.i<=p&&(!h||e.i>h.i)&&(h=e),e.i>=p&&(!g||e.i<g.i)&&(g=e);if(h||=g,g||=h,S.visible=!!h,!h)return;se=Math.abs(p-u)>.012?Math.max(0,se-c*4):Math.min(1,se+c*1.6);let _=g.i>h.i?(p-h.i)/(g.i-h.i):0,y=j(h.i),b=j(g.i);x.uA.value=h.t,x.uB.value=g.t,x.uPA.value.copy(y.m),x.uPB.value.copy(b.m),x.uZA.value.copy(y.z),x.uZB.value.copy(b.z),x.uSA.value.copy(te?y.s:pe),x.uSB.value.copy(te?b.s:pe),x.uMix.value=_+(Math.round(_)-_)*v2(se),x.uCut.value=r,x.uAlpha.value=(i?1-n((d-.85)/.25):1)*(1-.55*a.dim),S.material.blendAlpha=(.03+s*n((a.done-.35)/.5))**.25,D.copy(fe).normalize(),w.crossVectors(C,D).normalize(),E.crossVectors(D,w);let T=Math.floor(p),O=j(T).z.z,k=j(Math.min(T+1,f-1)).z.z;x.uEye.value.copy(D).multiplyScalar(O+(k-O)*(p-T)).add(l.at);let A=Math.max(4,fe.length()*5);S.matrix.makeBasis(w.multiplyScalar(A),E.multiplyScalar(A),D).setPosition(l.at),S.matrixWorldNeedsUpdate=!0}};return he}var b2={dam:{m:180,wide:JSON.parse(`{"n":[170,124],"ar":1.77778,"fx":0.64,"d":3.45,"pitch":[0.389,0.4718,0.5627,0.6645,0.7704,0.8863,1.0018],"frames":[[0.10405,0.0,1.0505,1.6068,2.9698,0.0,0.2,0.0,-0.5859,0.5663,-0.2781,0.3049],[0.12623,0.00808,1.0434,1.5875,2.9458,0.0006,0.199,-0.0009,-0.5916,0.5714,-0.2805,0.308],[0.13347,0.01422,1.029,1.5496,2.8984,0.0017,0.1971,-0.0027,-0.6034,0.5819,-0.2854,0.3144],[0.13838,0.01935,1.0116,1.5049,2.8422,0.003,0.1948,-0.005,-0.6179,0.595,-0.2915,0.3222],[0.14221,0.02391,0.9925,1.4573,2.7817,0.0044,0.1923,-0.0075,-0.6343,0.6098,-0.2985,0.3311],[0.1454,0.02807,0.9724,1.4084,2.719,0.0059,0.1896,-0.0101,-0.6522,0.6258,-0.306,0.3407],[0.14816,0.03195,0.9517,1.3592,2.6554,0.0074,0.1869,-0.0129,-0.6713,0.6431,-0.3141,0.351],[0.15062,0.03562,0.9306,1.3104,2.5914,0.009,0.1841,-0.0157,-0.6915,0.6615,-0.3228,0.3619],[0.15286,0.03912,0.9092,1.2622,2.5277,0.0106,0.1814,-0.0187,-0.7129,0.6809,-0.332,0.3733],[0.15496,0.04249,0.8877,1.2149,2.4645,0.0122,0.1786,-0.0217,-0.7354,0.7013,-0.3417,0.3853],[0.157,0.04574,0.8663,1.1688,2.4021,0.0138,0.1758,-0.0247,-0.759,0.7227,-0.3519,0.3978],[0.15897,0.04891,0.8448,1.1239,2.3407,0.0153,0.173,-0.0279,-0.7835,0.7453,-0.3627,0.4108],[0.16091,0.05201,0.8234,1.0803,2.2804,0.0169,0.1702,-0.031,-0.8091,0.7688,-0.3741,0.4244],[0.1628,0.05504,0.8022,1.038,2.2212,0.0185,0.1674,-0.0342,-0.8276,0.7852,-0.386,0.4301],[0.16466,0.05803,0.7811,0.9972,2.1633,0.02,0.1647,-0.0375,-0.841,0.7968,-0.3987,0.4301],[0.1665,0.06097,0.7602,0.9578,2.1068,0.0216,0.162,-0.0408,-0.8551,0.809,-0.412,0.4301],[0.16832,0.06389,0.7395,0.9197,2.0516,0.0231,0.1594,-0.0441,-0.8704,0.8224,-0.4265,0.4301],[0.17013,0.06678,0.719,0.8832,1.9978,0.0245,0.1568,-0.0475,-0.8748,0.825,-0.4301,0.4301],[0.17192,0.06966,0.6987,0.848,1.9454,0.026,0.1543,-0.0509,-0.8757,0.8241,-0.4301,0.4301],[0.17371,0.07252,0.6786,0.8142,1.8944,0.0274,0.1518,-0.0543,-0.8802,0.8196,-0.4301,0.4301],[0.1755,0.07538,0.6587,0.7818,1.845,0.0288,0.1494,-0.0577,-0.8919,0.8079,-0.4301,0.4301],[0.17729,0.07825,0.6389,0.7508,1.797,0.0301,0.147,-0.0612,-0.9041,0.7958,-0.4301,0.4301],[0.17908,0.08112,0.6194,0.7212,1.7505,0.0314,0.1448,-0.0648,-0.9168,0.783,-0.4301,0.4301],[0.18088,0.084,0.6,0.693,1.7056,0.0326,0.1426,-0.0683,-0.9301,0.7697,-0.4301,0.4301],[0.1827,0.08691,0.5808,0.6661,1.6622,0.0338,0.1406,-0.0719,-0.944,0.7559,-0.4301,0.4301],[0.18453,0.08985,0.5617,0.6405,1.6204,0.0349,0.1386,-0.0755,-0.9585,0.7414,-0.4301,0.4301],[0.18638,0.09281,0.5427,0.6163,1.5803,0.036,0.1368,-0.0791,-0.9736,0.7263,-0.4301,0.4301],[0.18826,0.09582,0.5238,0.5935,1.5418,0.037,0.1352,-0.0828,-0.9893,0.7105,-0.4301,0.4301],[0.19016,0.09887,0.5049,0.5721,1.5052,0.0378,0.1337,-0.0865,-1.0056,0.6943,-0.4301,0.4301],[0.1921,0.10198,0.486,0.5522,1.4705,0.0386,0.1324,-0.0902,-1.0225,0.6774,-0.4301,0.4301],[0.19408,0.10515,0.4671,0.5337,1.4378,0.0392,0.1313,-0.094,-1.0399,0.66,-0.4301,0.4301],[0.19609,0.10837,0.4481,0.5168,1.4073,0.0398,0.1304,-0.0977,-1.0578,0.642,-0.4301,0.4301],[0.19814,0.11165,0.4289,0.5016,1.3792,0.0401,0.1298,-0.1014,-1.076,0.6239,-0.4301,0.4301],[0.2001,0.11479,0.4092,0.4874,1.3532,0.0404,0.1293,-0.1052,-1.0948,0.6051,-0.4301,0.4301],[0.20196,0.11777,0.3891,0.4742,1.3287,0.0406,0.129,-0.1089,-1.1144,0.5854,-0.4301,0.4301],[0.20374,0.12063,0.3688,0.4618,1.3056,0.0407,0.1287,-0.1125,-1.1199,0.5799,-0.4301,0.4301],[0.20546,0.12337,0.3486,0.45,1.2834,0.0408,0.1285,-0.1162,-1.1199,0.5799,-0.4301,0.4301],[0.20712,0.12603,0.3285,0.4389,1.2622,0.0408,0.1283,-0.1198,-1.1199,0.5799,-0.4301,0.4301],[0.20873,0.12862,0.3085,0.4283,1.2416,0.0408,0.1283,-0.1234,-1.1199,0.5799,-0.4301,0.4301],[0.21031,0.13114,0.2888,0.4182,1.2216,0.0408,0.1282,-0.127,-1.1199,0.5799,-0.4301,0.4301],[0.21185,0.13361,0.2693,0.4086,1.2021,0.0407,0.1283,-0.1306,-1.1199,0.5799,-0.4301,0.4301],[0.21337,0.13604,0.2502,0.3994,1.183,0.0406,0.1283,-0.1342,-1.1199,0.5799,-0.4301,0.4301],[0.21486,0.13844,0.2313,0.3907,1.1643,0.0405,0.1284,-0.1377,-1.1199,0.5799,-0.4301,0.4301],[0.21634,0.14081,0.2127,0.3823,1.1459,0.0404,0.1286,-0.1413,-1.1199,0.5799,-0.4301,0.4301],[0.2178,0.14315,0.1945,0.3743,1.1276,0.0402,0.1288,-0.1448,-1.1199,0.5799,-0.4301,0.4301],[0.21926,0.14548,0.1767,0.3666,1.1096,0.04,0.1291,-0.1483,-1.1199,0.5799,-0.4301,0.4301],[0.22071,0.14781,0.1592,0.3592,1.0918,0.0398,0.1294,-0.1518,-1.1199,0.5799,-0.4301,0.4301],[0.22216,0.15013,0.1421,0.3521,1.0741,0.0395,0.1297,-0.1554,-1.1199,0.5799,-0.4301,0.4301],[0.22361,0.15245,0.1254,0.3454,1.0566,0.0393,0.1301,-0.1589,-1.1199,0.5799,-0.4301,0.4301],[0.22506,0.15478,0.1091,0.3389,1.0391,0.039,0.1305,-0.1624,-1.1199,0.5799,-0.4301,0.4301],[0.22652,0.15712,0.0932,0.3327,1.0217,0.0387,0.131,-0.1659,-1.1199,0.5799,-0.4301,0.4301],[0.228,0.15948,0.0778,0.3268,1.0044,0.0383,0.1316,-0.1694,-1.1199,0.5799,-0.4301,0.4301],[0.22949,0.16187,0.0627,0.3211,0.9871,0.038,0.1322,-0.173,-1.1199,0.5799,-0.4301,0.4301],[0.23101,0.1643,0.0482,0.3158,0.9699,0.0376,0.1328,-0.1765,-1.1199,0.5799,-0.4301,0.4301],[0.23255,0.16677,0.034,0.3107,0.9527,0.0372,0.1336,-0.1801,-1.1199,0.5799,-0.4301,0.4301],[0.23412,0.16929,0.0204,0.3058,0.9355,0.0368,0.1344,-0.1836,-1.1199,0.5799,-0.4301,0.4301],[0.23574,0.17188,0.0073,0.3013,0.9183,0.0363,0.1353,-0.1872,-1.1199,0.5799,-0.4301,0.4301],[0.2374,0.17455,-0.0052,0.297,0.9011,0.0358,0.1362,-0.1908,-1.1199,0.5799,-0.4301,0.4301],[0.23913,0.17732,-0.0172,0.2931,0.8838,0.0353,0.1373,-0.1944,-1.1199,0.5799,-0.4301,0.4301],[0.24094,0.18022,-0.0284,0.2895,0.8665,0.0347,0.1385,-0.1981,-1.1199,0.5799,-0.4301,0.4301],[0.24285,0.18327,-0.0389,0.2862,0.849,0.0341,0.1399,-0.2019,-1.1199,0.5799,-0.4301,0.4301],[0.24489,0.18654,-0.0485,0.2835,0.8315,0.0334,0.1415,-0.2056,-1.1199,0.5799,-0.4301,0.4301],[0.24711,0.1901,-0.0569,0.2812,0.8137,0.0326,0.1433,-0.2095,-1.1199,0.5799,-0.4301,0.4301],[0.24958,0.19405,-0.0638,0.2797,0.7958,0.0317,0.1454,-0.2135,-1.1199,0.5799,-0.4301,0.4301],[0.25242,0.1986,-0.0682,0.2792,0.7776,0.0307,0.1481,-0.2176,-1.1199,0.5799,-0.4301,0.4301],[0.25563,0.20374,-0.0685,0.2804,0.7602,0.0295,0.1514,-0.2216,-1.1199,0.5799,-0.4301,0.4301],[0.25855,0.20842,-0.0634,0.283,0.7458,0.0281,0.1548,-0.2247,-1.1199,0.5799,-0.4301,0.4301],[0.26101,0.21237,-0.0557,0.2861,0.7344,0.0266,0.1579,-0.227,-1.1199,0.5799,-0.4301,0.4301],[0.26318,0.21584,-0.0466,0.2896,0.7248,0.0252,0.1608,-0.2288,-1.1199,0.5799,-0.4301,0.4301],[0.26515,0.21899,-0.0368,0.2933,0.7164,0.0239,0.1636,-0.2302,-1.1199,0.5799,-0.4301,0.4301],[0.26698,0.22193,-0.0266,0.2971,0.7087,0.0225,0.1663,-0.2314,-1.1199,0.5799,-0.4301,0.4301],[0.26871,0.2247,-0.016,0.301,0.7017,0.0212,0.1689,-0.2325,-1.1199,0.5799,-0.4301,0.4301],[0.27036,0.22734,-0.0053,0.305,0.6951,0.0199,0.1715,-0.2333,-1.1199,0.5799,-0.4301,0.4301],[0.27195,0.22989,0.0055,0.3091,0.6887,0.0186,0.1741,-0.2341,-1.1199,0.5799,-0.4301,0.4301],[0.2735,0.23237,0.0163,0.3133,0.6826,0.0173,0.1767,-0.2347,-1.1199,0.5799,-0.4301,0.4301],[0.27501,0.2348,0.0272,0.3176,0.6767,0.0161,0.1792,-0.2353,-1.1199,0.5799,-0.4301,0.4301],[0.2765,0.23718,0.038,0.3219,0.6709,0.0148,0.1818,-0.2358,-1.1199,0.5799,-0.4301,0.4301],[0.27797,0.23953,0.0487,0.3263,0.6652,0.0136,0.1844,-0.2363,-1.1199,0.5799,-0.4301,0.4301],[0.27942,0.24186,0.0594,0.3309,0.6595,0.0124,0.187,-0.2366,-1.1199,0.5799,-0.4301,0.4301],[0.28087,0.24418,0.07,0.3355,0.6539,0.0112,0.1896,-0.237,-1.1199,0.5799,-0.4301,0.4301],[0.28232,0.2465,0.0804,0.3402,0.6483,0.0101,0.1922,-0.2373,-1.1199,0.5799,-0.4301,0.4301],[0.28378,0.24884,0.0907,0.345,0.6428,0.009,0.1949,-0.2375,-1.1199,0.5799,-0.4301,0.4301],[0.28525,0.25119,0.1009,0.3499,0.6373,0.0079,0.1976,-0.2378,-1.1199,0.5799,-0.4301,0.4301],[0.28673,0.25357,0.1108,0.3549,0.6318,0.0068,0.2004,-0.238,-1.1199,0.5799,-0.4301,0.4301],[0.28825,0.256,0.1205,0.3601,0.6263,0.0057,0.2032,-0.2381,-1.1199,0.5799,-0.4301,0.4301],[0.2898,0.25848,0.13,0.3654,0.6208,0.0047,0.2061,-0.2383,-1.1199,0.5799,-0.4301,0.4301],[0.2914,0.26104,0.1391,0.371,0.6154,0.0037,0.2091,-0.2384,-1.1199,0.5799,-0.4301,0.4301],[0.29306,0.2637,0.148,0.3768,0.61,0.0028,0.2122,-0.2386,-1.1199,0.5799,-0.4301,0.4301],[0.2948,0.26648,0.1564,0.3828,0.6047,0.002,0.2155,-0.2387,-1.1199,0.5799,-0.4301,0.4301],[0.29664,0.26944,0.1643,0.3893,0.5995,0.0012,0.219,-0.2388,-1.1199,0.5799,-0.4301,0.4301],[0.29863,0.27262,0.1715,0.3961,0.5945,0.0005,0.2227,-0.2389,-1.1199,0.5799,-0.4301,0.4301],[0.30082,0.27613,0.1778,0.4037,0.5897,-0.0001,0.2267,-0.2391,-1.1199,0.5799,-0.4301,0.4301],[0.30332,0.28013,0.1826,0.4121,0.5855,-0.0004,0.2313,-0.2393,-1.1199,0.5799,-0.4301,0.4301],[0.30623,0.28481,0.1847,0.4218,0.5824,-0.0003,0.2365,-0.2397,-1.1199,0.5799,-0.4301,0.4301],[0.3092,0.28957,0.1825,0.4314,0.5813,0.0003,0.2417,-0.2402,-1.1199,0.5799,-0.4301,0.4301],[0.31165,0.29349,0.1773,0.4397,0.5814,0.0013,0.2464,-0.2409,-1.1199,0.5799,-0.4301,0.4301],[0.31374,0.29683,0.1709,0.4473,0.5821,0.0025,0.2506,-0.2418,-1.1199,0.5799,-0.4301,0.4301],[0.3156,0.29981,0.1636,0.4543,0.5831,0.0039,0.2546,-0.2427,-1.1199,0.5799,-0.4301,0.4301],[0.31731,0.30255,0.1558,0.4609,0.5842,0.0053,0.2584,-0.2437,-1.1199,0.5799,-0.4301,0.4301],[0.31891,0.30512,0.1477,0.4673,0.5855,0.0068,0.262,-0.2446,-1.1199,0.5799,-0.4301,0.4301],[0.32044,0.30756,0.1392,0.4735,0.5868,0.0083,0.2656,-0.2456,-1.1199,0.5799,-0.4301,0.4301],[0.32191,0.30991,0.1304,0.4796,0.5882,0.0099,0.269,-0.2465,-1.1199,0.5799,-0.4301,0.4301],[0.32333,0.31219,0.1214,0.4855,0.5896,0.0114,0.2723,-0.2474,-1.1199,0.5799,-0.4301,0.4301],[0.32471,0.31441,0.1123,0.4913,0.5911,0.013,0.2756,-0.2482,-1.1199,0.5799,-0.4301,0.4301],[0.32608,0.31659,0.1029,0.4971,0.5925,0.0146,0.2788,-0.249,-1.1199,0.5799,-0.4301,0.4301],[0.32742,0.31874,0.0935,0.5028,0.594,0.0162,0.2819,-0.2498,-1.1199,0.5799,-0.4301,0.4301],[0.32875,0.32088,0.0838,0.5084,0.5955,0.0179,0.285,-0.2505,-1.1199,0.5799,-0.4301,0.4301],[0.33008,0.323,0.0741,0.514,0.597,0.0195,0.288,-0.2511,-1.1199,0.5799,-0.4301,0.4301],[0.3314,0.32513,0.0642,0.5196,0.5986,0.0211,0.2909,-0.2517,-1.1199,0.5799,-0.4301,0.4301],[0.33274,0.32726,0.0542,0.5251,0.6002,0.0227,0.2938,-0.2522,-1.1199,0.5799,-0.4301,0.4301],[0.33408,0.32941,0.0442,0.5307,0.6018,0.0244,0.2966,-0.2525,-1.1199,0.5799,-0.4301,0.4301],[0.33544,0.33159,0.034,0.5362,0.6036,0.026,0.2994,-0.2528,-1.1199,0.5799,-0.4301,0.4301],[0.33683,0.33381,0.0238,0.5418,0.6054,0.0276,0.3021,-0.2529,-1.1199,0.5799,-0.4301,0.4301],[0.33824,0.33608,0.0135,0.5473,0.6074,0.0292,0.3047,-0.2529,-1.1199,0.5799,-0.4301,0.4301],[0.3397,0.33842,0.0032,0.553,0.6096,0.0308,0.3072,-0.2528,-1.1199,0.5799,-0.4301,0.4301],[0.34121,0.34084,-0.0072,0.5586,0.612,0.0323,0.3096,-0.2524,-1.1199,0.5799,-0.4301,0.4301],[0.34279,0.34337,-0.0175,0.5643,0.6148,0.0339,0.312,-0.2517,-1.1199,0.5799,-0.4301,0.4301],[0.34446,0.34604,-0.0278,0.5701,0.6181,0.0353,0.3141,-0.2508,-1.1199,0.5799,-0.4301,0.4301],[0.34623,0.34888,-0.0379,0.576,0.622,0.0367,0.3161,-0.2494,-1.1199,0.5799,-0.4301,0.4301],[0.34815,0.35195,-0.0477,0.5819,0.6269,0.038,0.3178,-0.2475,-1.1199,0.5799,-0.4301,0.4301],[0.35025,0.35531,-0.0569,0.5879,0.6331,0.0391,0.3192,-0.2448,-1.1199,0.5799,-0.4301,0.4301],[0.35257,0.35904,-0.0649,0.5939,0.6412,0.0399,0.3199,-0.2411,-1.1199,0.5799,-0.4301,0.4301],[0.35499,0.36291,-0.071,0.6001,0.6544,0.0402,0.3198,-0.2361,-1.1199,0.5799,-0.4301,0.4301],[0.35702,0.36616,-0.0757,0.6072,0.6752,0.0401,0.3186,-0.2306,-1.1199,0.5799,-0.4301,0.4301],[0.35874,0.36892,-0.0793,0.6146,0.6997,0.0398,0.3171,-0.2251,-1.1199,0.5799,-0.4301,0.4301],[0.36026,0.37135,-0.0822,0.6222,0.7266,0.0393,0.3152,-0.2197,-1.1199,0.5799,-0.4301,0.4301],[0.36164,0.37357,-0.0846,0.6301,0.7551,0.0388,0.3132,-0.2142,-1.1199,0.5799,-0.4301,0.4301],[0.36293,0.37563,-0.0867,0.6384,0.7852,0.0381,0.3111,-0.2088,-1.1199,0.5799,-0.4301,0.4301],[0.36414,0.37757,-0.0884,0.6469,0.8168,0.0375,0.3088,-0.2034,-1.1199,0.5799,-0.4301,0.4301],[0.3653,0.37942,-0.0899,0.6558,0.8496,0.0367,0.3065,-0.198,-1.1199,0.5799,-0.4301,0.4301],[0.3664,0.38119,-0.091,0.6651,0.8837,0.036,0.3041,-0.1926,-1.1199,0.5799,-0.4301,0.4301],[0.36747,0.38291,-0.0919,0.6748,0.9192,0.0352,0.3016,-0.1873,-1.1199,0.5799,-0.4301,0.4301],[0.36851,0.38457,-0.0925,0.685,0.956,0.0344,0.2991,-0.1819,-1.1199,0.5799,-0.4301,0.4301],[0.36953,0.3862,-0.0928,0.6956,0.9941,0.0335,0.2965,-0.1765,-1.1199,0.5799,-0.4301,0.4301],[0.37053,0.3878,-0.0928,0.7066,1.0335,0.0327,0.2939,-0.1711,-1.1199,0.5799,-0.4301,0.4301],[0.3715,0.38936,-0.0925,0.7182,1.0744,0.0318,0.2912,-0.1657,-1.1199,0.5799,-0.4301,0.4301],[0.37247,0.39091,-0.0919,0.7303,1.1167,0.0309,0.2885,-0.1603,-1.1199,0.5799,-0.4301,0.4301],[0.37342,0.39244,-0.091,0.743,1.1605,0.03,0.2858,-0.1549,-1.1199,0.5799,-0.4301,0.4301],[0.37437,0.39395,-0.0897,0.7562,1.2057,0.0291,0.283,-0.1495,-1.1199,0.5799,-0.4301,0.4301],[0.3753,0.39545,-0.088,0.77,1.2525,0.0281,0.2802,-0.144,-1.1199,0.5799,-0.4301,0.4301],[0.37624,0.39694,-0.086,0.7845,1.3009,0.0272,0.2774,-0.1386,-1.1096,0.5902,-0.4301,0.4301],[0.37717,0.39843,-0.0835,0.7996,1.351,0.0262,0.2746,-0.1331,-1.0794,0.6205,-0.4301,0.4301],[0.37809,0.39992,-0.0807,0.8154,1.4027,0.0252,0.2717,-0.1277,-1.05,0.6498,-0.4301,0.4301],[0.37902,0.4014,-0.0773,0.8319,1.4562,0.0242,0.2688,-0.1222,-1.023,0.6768,-0.4301,0.4301],[0.37995,0.40289,-0.0735,0.8491,1.5115,0.0232,0.2658,-0.1167,-0.9982,0.7016,-0.4301,0.4301],[0.38088,0.40438,-0.0691,0.8671,1.5686,0.0222,0.2629,-0.1112,-0.9753,0.7245,-0.4301,0.4301],[0.38182,0.40588,-0.0642,0.8859,1.6275,0.0211,0.2599,-0.1057,-0.9541,0.7458,-0.4301,0.4301],[0.38276,0.4074,-0.0587,0.9055,1.6885,0.0201,0.2569,-0.1002,-0.9474,0.7525,-0.4301,0.4301],[0.38371,0.40892,-0.0526,0.926,1.7514,0.0191,0.2539,-0.0947,-0.9282,0.7717,-0.4301,0.4301],[0.38467,0.41046,-0.0458,0.9473,1.8163,0.018,0.2509,-0.0892,-0.9104,0.7895,-0.4301,0.4301],[0.38564,0.41201,-0.0384,0.9696,1.8833,0.0169,0.2478,-0.0837,-0.8938,0.806,-0.4301,0.4301],[0.38663,0.41359,-0.0302,0.9927,1.9524,0.0159,0.2448,-0.0782,-0.8784,0.8214,-0.4301,0.4301],[0.38763,0.4152,-0.0213,1.0169,2.0237,0.0148,0.2417,-0.0727,-0.864,0.8358,-0.4301,0.4301],[0.38865,0.41683,-0.0116,1.042,2.0971,0.0137,0.2386,-0.0672,-0.8563,0.8435,-0.4301,0.4301],[0.38969,0.4185,-0.0011,1.0681,2.1728,0.0126,0.2355,-0.0617,-0.8561,0.8437,-0.4301,0.4301],[0.39076,0.42021,0.0103,1.0953,2.2506,0.0115,0.2324,-0.0562,-0.8533,0.8412,-0.4301,0.4273],[0.39186,0.42196,0.0226,1.1234,2.3307,0.0104,0.2293,-0.0508,-0.8273,0.8153,-0.4194,0.4118],[0.39299,0.42378,0.0358,1.1526,2.413,0.0093,0.2263,-0.0454,-0.7928,0.7806,-0.3991,0.3971],[0.39416,0.42566,0.05,1.1828,2.4973,0.0083,0.2232,-0.0399,-0.7604,0.748,-0.38,0.3833],[0.39539,0.42762,0.0651,1.214,2.5838,0.0072,0.2201,-0.0346,-0.7302,0.7175,-0.3624,0.3702],[0.39667,0.42968,0.0812,1.2462,2.672,0.0061,0.217,-0.0293,-0.7022,0.6892,-0.3462,0.3578],[0.39804,0.43187,0.0983,1.2792,2.7619,0.005,0.214,-0.024,-0.6758,0.6625,-0.3311,0.3462],[0.39951,0.43422,0.1162,1.3129,2.853,0.0039,0.211,-0.0189,-0.6512,0.6375,-0.3169,0.3352],[0.40112,0.4368,0.1348,1.347,2.9445,0.0029,0.2081,-0.0138,-0.6284,0.6142,-0.3038,0.3249],[0.40294,0.43972,0.154,1.381,3.0352,0.0019,0.2053,-0.009,-0.6077,0.5932,-0.2922,0.3154],[0.40513,0.4432,0.1729,1.4139,3.1222,0.0009,0.2026,-0.0045,-0.5888,0.575,-0.282,0.3069],[0.40835,0.44803,0.1895,1.442,3.1961,0.0002,0.2004,-0.0007,-0.5736,0.5605,-0.2738,0.3001],[0.41598,0.45813,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5707,0.5578,-0.2722,0.2988],[0.42708,0.46941,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5707,0.5578,-0.2722,0.2988],[0.45247,0.48,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5707,0.5578,-0.2722,0.2988],[0.7285,0.48,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5707,0.5578,-0.2722,0.2988],[0.74424,0.49554,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5707,0.5578,-0.2722,0.2988],[0.75104,0.51186,0.1929,1.4475,3.2105,0.0,0.2,-0.0,-0.5707,0.5578,-0.2723,0.2988],[0.75452,0.52249,0.2026,1.4142,3.1551,0.0004,0.2018,-0.0034,-0.5834,0.5689,-0.2786,0.3045],[0.75672,0.52966,0.217,1.363,3.0684,0.0009,0.2047,-0.0087,-0.604,0.5872,-0.2891,0.3137],[0.75854,0.53558,0.232,1.3076,2.9725,0.0016,0.208,-0.0147,-0.6284,0.6087,-0.3015,0.3245],[0.76014,0.54079,0.2465,1.2514,2.873,0.0023,0.2115,-0.0211,-0.6556,0.6326,-0.3155,0.3364],[0.7616,0.54554,0.2601,1.1961,2.7725,0.0031,0.2152,-0.0278,-0.6852,0.6585,-0.3309,0.3491],[0.76296,0.54997,0.2725,1.1424,2.6724,0.0038,0.2191,-0.0347,-0.7171,0.6864,-0.3476,0.3626],[0.76424,0.55415,0.2838,1.0908,2.5734,0.0046,0.2231,-0.0417,-0.7509,0.7166,-0.3658,0.3768],[0.76546,0.55815,0.2939,1.0414,2.4761,0.0054,0.2272,-0.0488,-0.7867,0.7492,-0.3854,0.3918],[0.76664,0.56199,0.3028,0.9945,2.3809,0.0063,0.2314,-0.0559,-0.8247,0.784,-0.4066,0.4074],[0.76779,0.56571,0.3105,0.95,2.288,0.0071,0.2357,-0.0631,-0.865,0.8215,-0.4297,0.4238],[0.7689,0.56934,0.317,0.908,2.1975,0.008,0.2401,-0.0703,-0.873,0.8269,-0.4301,0.4301],[0.76999,0.57289,0.3225,0.8684,2.1096,0.0088,0.2445,-0.0776,-0.874,0.8259,-0.4301,0.4301],[0.77106,0.57637,0.3269,0.8312,2.0242,0.0097,0.249,-0.0849,-0.8805,0.8193,-0.4301,0.4301],[0.77211,0.5798,0.3303,0.7964,1.9416,0.0106,0.2535,-0.0922,-0.8984,0.8014,-0.4301,0.4301],[0.77315,0.5832,0.3328,0.7638,1.8615,0.0115,0.2582,-0.0994,-0.9176,0.7822,-0.4301,0.4301],[0.77419,0.58657,0.3344,0.7334,1.7842,0.0124,0.2629,-0.1067,-0.9381,0.7617,-0.4301,0.4301],[0.77521,0.58992,0.3352,0.7051,1.7095,0.0133,0.2676,-0.114,-0.9601,0.7397,-0.4301,0.4301],[0.77624,0.59327,0.3352,0.6789,1.6374,0.0142,0.2725,-0.1212,-0.9837,0.7161,-0.4301,0.4301],[0.77727,0.59662,0.3344,0.6546,1.5679,0.0152,0.2774,-0.1285,-1.0091,0.6908,-0.4301,0.4301],[0.7783,0.59998,0.333,0.6322,1.501,0.0161,0.2824,-0.1357,-1.0363,0.6636,-0.4301,0.4301],[0.77934,0.60337,0.3309,0.6116,1.4366,0.0171,0.2875,-0.1429,-1.0656,0.6342,-0.4301,0.4301],[0.78039,0.60679,0.3281,0.5928,1.3748,0.0181,0.2927,-0.15,-1.0972,0.6026,-0.4301,0.4301],[0.78145,0.61026,0.3248,0.5756,1.3154,0.019,0.2981,-0.1571,-1.1199,0.5799,-0.4301,0.4301],[0.78254,0.61379,0.3208,0.5601,1.2585,0.02,0.3035,-0.1641,-1.1199,0.5799,-0.4301,0.4301],[0.78365,0.6174,0.3163,0.5462,1.2042,0.0211,0.309,-0.1711,-1.1199,0.5799,-0.4301,0.4301],[0.78478,0.62111,0.3111,0.5339,1.1524,0.0221,0.3148,-0.178,-1.1199,0.5799,-0.4301,0.4301],[0.78596,0.62495,0.3054,0.5231,1.1031,0.0232,0.3207,-0.1849,-1.1199,0.5799,-0.4301,0.4301],[0.78719,0.62895,0.2989,0.5139,1.0567,0.0243,0.3268,-0.1916,-1.1199,0.5799,-0.4301,0.4301],[0.78848,0.63315,0.2917,0.5064,1.0131,0.0254,0.3332,-0.1982,-1.1199,0.5799,-0.4301,0.4301],[0.78984,0.6376,0.2835,0.5006,0.9729,0.0266,0.3398,-0.2045,-1.1199,0.5799,-0.4301,0.4301],[0.79131,0.64237,0.2743,0.4969,0.9368,0.0278,0.3469,-0.2107,-1.1199,0.5799,-0.4301,0.4301],[0.79289,0.64751,0.2636,0.4955,0.9061,0.029,0.3543,-0.2163,-1.1199,0.5799,-0.4301,0.4301],[0.79456,0.65298,0.2513,0.4969,0.8826,0.0303,0.3619,-0.2211,-1.1199,0.5799,-0.4301,0.4301],[0.79613,0.65809,0.2371,0.501,0.8642,0.0316,0.3698,-0.225,-1.1199,0.5799,-0.4301,0.4301],[0.79755,0.66271,0.2218,0.5068,0.8485,0.033,0.3776,-0.2282,-1.1199,0.5799,-0.4301,0.4301],[0.79885,0.66696,0.2059,0.5136,0.8347,0.0343,0.3854,-0.2309,-1.1199,0.5799,-0.4301,0.4301],[0.80007,0.67095,0.1897,0.5211,0.8223,0.0356,0.3931,-0.2333,-1.1199,0.5799,-0.4301,0.4301],[0.80123,0.67472,0.1734,0.5292,0.811,0.0369,0.4008,-0.2353,-1.1199,0.5799,-0.4301,0.4301],[0.80234,0.67832,0.157,0.5376,0.8004,0.0382,0.4083,-0.237,-1.1199,0.5799,-0.4301,0.4301],[0.8034,0.68179,0.1406,0.5464,0.7904,0.0395,0.4158,-0.2386,-1.1199,0.5799,-0.4301,0.4301],[0.80444,0.68516,0.1243,0.5553,0.7808,0.0408,0.4232,-0.2399,-1.1199,0.5799,-0.4301,0.4301],[0.80544,0.68844,0.108,0.5644,0.7716,0.042,0.4306,-0.2411,-1.1199,0.5799,-0.4301,0.4301],[0.80643,0.69165,0.0919,0.5736,0.7627,0.0433,0.4379,-0.2422,-1.1199,0.5799,-0.4301,0.4301],[0.8074,0.69481,0.076,0.5828,0.7539,0.0445,0.4451,-0.2431,-1.1199,0.5799,-0.4301,0.4301],[0.80836,0.69793,0.0601,0.5922,0.7453,0.0457,0.4522,-0.2439,-1.1199,0.5799,-0.4301,0.4301],[0.8093,0.70103,0.0445,0.6015,0.7368,0.0469,0.4593,-0.2446,-1.1199,0.5799,-0.4301,0.4301],[0.81025,0.7041,0.029,0.6109,0.7285,0.0481,0.4662,-0.2452,-1.1199,0.5799,-0.4301,0.4301],[0.81119,0.70717,0.0137,0.6202,0.7201,0.0493,0.4732,-0.2457,-1.1199,0.5799,-0.4301,0.4301],[0.81213,0.71023,-0.0015,0.6295,0.7118,0.0504,0.48,-0.2462,-1.1199,0.5799,-0.4301,0.4301],[0.81308,0.71332,-0.0164,0.6388,0.7036,0.0515,0.4868,-0.2465,-1.1199,0.5799,-0.4301,0.4301],[0.81403,0.71642,-0.0311,0.648,0.6953,0.0526,0.4934,-0.2468,-1.1199,0.5799,-0.4301,0.4301],[0.81499,0.71956,-0.0457,0.6572,0.6871,0.0537,0.5,-0.247,-1.1199,0.5799,-0.4301,0.4301],[0.81597,0.72275,-0.06,0.6662,0.6789,0.0547,0.5065,-0.2471,-1.1199,0.5799,-0.4301,0.4301],[0.81696,0.72599,-0.0741,0.6751,0.6706,0.0557,0.5129,-0.2472,-1.1199,0.5799,-0.4301,0.4301],[0.81799,0.72932,-0.0881,0.6839,0.6624,0.0567,0.5192,-0.2471,-1.1199,0.5799,-0.4301,0.4301],[0.81904,0.73275,-0.1017,0.6925,0.6543,0.0576,0.5253,-0.247,-1.1199,0.5799,-0.4301,0.4301],[0.82013,0.73631,-0.1152,0.7009,0.6461,0.0585,0.5313,-0.2468,-1.1199,0.5799,-0.4301,0.4301],[0.82127,0.74004,-0.1284,0.7091,0.6381,0.0593,0.5371,-0.2465,-1.1199,0.5799,-0.4301,0.4301],[0.82249,0.74398,-0.1414,0.7169,0.6301,0.06,0.5427,-0.2461,-1.1199,0.5799,-0.4301,0.4301],[0.82379,0.74823,-0.1541,0.7243,0.6224,0.0607,0.548,-0.2455,-1.1199,0.5799,-0.4301,0.4301],[0.82522,0.7529,-0.1664,0.731,0.6149,0.0612,0.553,-0.2448,-1.1199,0.5799,-0.4301,0.4301],[0.82686,0.75824,-0.1784,0.7368,0.608,0.0615,0.5573,-0.2439,-1.1199,0.5799,-0.4301,0.4301],[0.82887,0.7648,-0.1898,0.7408,0.6021,0.0615,0.5606,-0.2426,-1.1199,0.5799,-0.4301,0.4301],[0.8317,0.77402,-0.1989,0.7398,0.5994,0.0604,0.5608,-0.2406,-1.1199,0.5799,-0.4301,0.4301],[0.83447,0.78306,-0.1996,0.7305,0.6057,0.0582,0.5556,-0.2383,-1.1199,0.5799,-0.4301,0.4301],[0.83633,0.78911,-0.1964,0.7197,0.6171,0.0559,0.5491,-0.2365,-1.1199,0.5799,-0.4301,0.4301],[0.83784,0.79403,-0.1917,0.7087,0.6304,0.0537,0.5422,-0.235,-1.1199,0.5799,-0.4301,0.4301],[0.83917,0.79835,-0.1861,0.6975,0.6447,0.0514,0.5351,-0.2335,-1.1199,0.5799,-0.4301,0.4301],[0.84037,0.80228,-0.1799,0.6861,0.6598,0.0492,0.5278,-0.232,-1.1199,0.5799,-0.4301,0.4301],[0.8415,0.80596,-0.1731,0.6746,0.6755,0.047,0.5204,-0.2306,-1.1199,0.5799,-0.4301,0.4301],[0.84257,0.80944,-0.1658,0.6629,0.6918,0.0447,0.513,-0.2292,-1.1199,0.5799,-0.4301,0.4301],[0.84359,0.81278,-0.158,0.6511,0.7086,0.0425,0.5054,-0.2277,-1.1199,0.5799,-0.4301,0.4301],[0.84459,0.81602,-0.1498,0.6392,0.7259,0.0403,0.4977,-0.2263,-1.1199,0.5799,-0.4301,0.4301],[0.84556,0.81918,-0.1411,0.6272,0.7436,0.038,0.49,-0.2248,-1.1199,0.5799,-0.4301,0.4301],[0.84651,0.82228,-0.132,0.6151,0.7618,0.0358,0.4822,-0.2232,-1.1199,0.5799,-0.4301,0.4301],[0.84745,0.82534,-0.1225,0.6029,0.7806,0.0336,0.4743,-0.2216,-1.1199,0.5799,-0.4301,0.4301],[0.84838,0.82837,-0.1126,0.5905,0.7998,0.0314,0.4663,-0.22,-1.1199,0.5799,-0.4301,0.4301],[0.8493,0.83139,-0.1022,0.5781,0.8195,0.0291,0.4583,-0.2183,-1.1199,0.5799,-0.4301,0.4301],[0.85023,0.83441,-0.0915,0.5656,0.8399,0.0269,0.4502,-0.2165,-1.1199,0.5799,-0.4301,0.4301],[0.85116,0.83745,-0.0804,0.553,0.8608,0.0247,0.4419,-0.2147,-1.1199,0.5799,-0.4301,0.4301],[0.8521,0.84051,-0.0689,0.5404,0.8825,0.0224,0.4337,-0.2127,-1.1199,0.5799,-0.4301,0.4301],[0.85305,0.84362,-0.0571,0.5277,0.9049,0.0202,0.4253,-0.2107,-1.1199,0.5799,-0.4301,0.4301],[0.85402,0.84678,-0.0449,0.5151,0.9281,0.018,0.4168,-0.2085,-1.1199,0.5799,-0.4301,0.4301],[0.85502,0.85001,-0.0324,0.5024,0.9524,0.0158,0.4082,-0.2062,-1.1199,0.5799,-0.4301,0.4301],[0.85604,0.85334,-0.0198,0.4899,0.9778,0.0136,0.3995,-0.2038,-1.1199,0.5799,-0.4301,0.4301],[0.8571,0.85678,-0.0069,0.4776,1.0045,0.0114,0.3908,-0.2011,-1.1199,0.5799,-0.4301,0.4301],[0.8582,0.86038,0.0059,0.4655,1.0328,0.0092,0.3819,-0.1982,-1.1199,0.5799,-0.4301,0.4301],[0.85936,0.86418,0.0186,0.454,1.0631,0.0071,0.3728,-0.1951,-1.1199,0.5799,-0.4301,0.4301],[0.8606,0.86822,0.0308,0.4432,1.0958,0.0049,0.3637,-0.1915,-1.1199,0.5799,-0.4301,0.4301],[0.86194,0.87257,0.0419,0.4336,1.1315,0.0029,0.3545,-0.1876,-1.1199,0.5799,-0.4301,0.4301],[0.8634,0.87733,0.0511,0.4259,1.1708,0.001,0.3454,-0.1831,-1.1199,0.5799,-0.4301,0.4301],[0.86497,0.88246,0.0568,0.4215,1.2143,-0.0006,0.3365,-0.1778,-1.1199,0.5799,-0.4301,0.4301],[0.86647,0.88735,0.0584,0.4213,1.263,-0.0019,0.3283,-0.172,-1.1199,0.5799,-0.4301,0.4301],[0.86786,0.89186,0.0567,0.4247,1.3153,-0.0029,0.3207,-0.1659,-1.1199,0.5799,-0.4301,0.4301],[0.86915,0.89606,0.0522,0.4311,1.3702,-0.0037,0.3136,-0.1596,-1.1199,0.5799,-0.4301,0.4301],[0.87036,0.90002,0.0454,0.44,1.4272,-0.0042,0.307,-0.1532,-1.1141,0.5857,-0.4301,0.4301],[0.87152,0.90379,0.0365,0.4512,1.4861,-0.0047,0.3007,-0.1468,-1.1118,0.5881,-0.4301,0.4301],[0.87263,0.9074,0.0256,0.4647,1.5467,-0.005,0.2947,-0.1403,-1.0756,0.6242,-0.4301,0.4301],[0.8737,0.9109,0.0129,0.4802,1.6089,-0.0052,0.289,-0.1338,-1.0428,0.6571,-0.4301,0.4301],[0.87474,0.9143,-0.0018,0.4978,1.6728,-0.0054,0.2835,-0.1273,-1.0126,0.6872,-0.4301,0.4301],[0.87577,0.91764,-0.0183,0.5175,1.7381,-0.0054,0.2781,-0.1207,-0.9851,0.7148,-0.4301,0.4301],[0.87677,0.92091,-0.0366,0.5392,1.805,-0.0055,0.273,-0.1142,-0.9596,0.7402,-0.4301,0.4301],[0.87777,0.92415,-0.0569,0.563,1.8733,-0.0054,0.268,-0.1076,-0.9362,0.7636,-0.4301,0.4301],[0.87875,0.92737,-0.079,0.5889,1.9431,-0.0053,0.2632,-0.1011,-0.9145,0.7853,-0.4301,0.4301],[0.87973,0.93056,-0.1031,0.6169,2.0142,-0.0052,0.2584,-0.0945,-0.8944,0.8054,-0.4301,0.4301],[0.88071,0.93376,-0.1291,0.6472,2.0866,-0.0051,0.2538,-0.088,-0.8758,0.8241,-0.4301,0.4301],[0.8817,0.93696,-0.1572,0.6797,2.1603,-0.0048,0.2493,-0.0815,-0.8584,0.8414,-0.4301,0.4301],[0.88269,0.94019,-0.1873,0.7144,2.2351,-0.0046,0.245,-0.0749,-0.8423,0.8575,-0.4301,0.4301],[0.88369,0.94345,-0.2195,0.7515,2.311,-0.0043,0.2407,-0.0685,-0.8357,0.8642,-0.4301,0.4301],[0.8847,0.94675,-0.2538,0.7909,2.388,-0.0041,0.2365,-0.062,-0.8155,0.8473,-0.4115,0.43],[0.88573,0.95012,-0.2902,0.8327,2.4657,-0.0037,0.2324,-0.0556,-0.7803,0.8151,-0.3927,0.4146],[0.88679,0.95357,-0.3286,0.8768,2.5442,-0.0034,0.2284,-0.0492,-0.7468,0.7847,-0.3752,0.3997],[0.88788,0.95713,-0.3691,0.9233,2.6232,-0.003,0.2245,-0.0429,-0.7152,0.7559,-0.359,0.3853],[0.88903,0.96081,-0.4115,0.972,2.7025,-0.0027,0.2208,-0.0366,-0.6852,0.7287,-0.3439,0.3715],[0.89029,0.96466,-0.4558,1.0228,2.7816,-0.0023,0.2171,-0.0304,-0.6592,0.7008,-0.3299,0.3583],[0.8917,0.96874,-0.5016,1.0754,2.8603,-0.0019,0.2136,-0.0244,-0.6351,0.6742,-0.3169,0.3456],[0.89332,0.97311,-0.5487,1.1295,2.9378,-0.0014,0.2102,-0.0185,-0.6124,0.6494,-0.3049,0.3336],[0.89526,0.97791,-0.5962,1.1842,3.0131,-0.001,0.207,-0.0128,-0.5917,0.6262,-0.2939,0.3223],[0.89775,0.98337,-0.643,1.2381,3.0845,-0.0006,0.204,-0.0075,-0.573,0.605,-0.2841,0.312],[0.90143,0.99005,-0.6861,1.2877,3.1478,-0.0002,0.2015,-0.0028,-0.5574,0.5866,-0.2758,0.3031],[0.91402,1.0,-0.7123,1.3179,3.1852,0.0,0.2,0.0,-0.5483,0.5761,-0.271,0.298],[2,1,-0.6982,1.5083,3.115,0.0,0.2,0.0,-0.5596,0.5812,-0.2774,0.2999],[2,1,-0.6747,1.7681,2.9981,0.0,0.2,0.0,-0.5808,0.5938,-0.2843,0.3101],[2,1,-0.6442,2.0406,2.846,0.0,0.2,0.0,-0.6026,0.6061,-0.292,0.3196],[2,1,-0.6043,2.3275,2.6479,0.0,0.2,0.0,-0.6264,0.6197,-0.3026,0.3279],[2,1,-0.5568,2.6027,2.4124,0.0,0.2,0.0,-0.6498,0.6369,-0.312,0.3391],[2,1,-0.4982,2.8729,2.1236,0.0,0.2,0.0,-0.675,0.6596,-0.3193,0.3561],[2,1,-0.4338,3.1065,1.8074,0.0,0.2,0.0,-0.6918,0.6743,-0.3216,0.3696]],"far":{"cols":16,"w":512,"h":288,"span":[[0.8252,1.3145],[0.8242,1.3174],[0.8223,1.3262],[0.8193,1.3379],[0.8164,1.3564],[0.813,1.3691],[0.8096,1.3828],[0.8062,1.4004],[0.8027,1.4199],[0.7988,1.4404],[0.7949,1.4639],[0.7915,1.4873],[0.7876,1.5127],[0.7837,1.541],[0.7793,1.5703],[0.7754,1.6016],[0.771,1.6367],[0.7671,1.6729],[0.7627,1.7129],[0.7588,1.7559],[0.7544,1.8018],[0.7505,1.8516],[0.7461,1.9062],[0.7422,1.9639],[0.7368,2.0273],[0.7339,2.0957],[0.7261,2.1699],[0.7231,2.2285],[0.7148,2.2832],[0.7075,2.3379],[0.7031,2.4219],[0.6982,2.4844],[0.6938,2.5312],[0.6895,2.6191],[0.6851,2.709],[0.6812,2.8008],[0.6792,2.8945],[0.6738,2.9824],[0.6704,3.0332],[0.6675,3.0391],[0.6748,2.7441],[0.6641,2.8164],[0.6577,2.875],[0.6592,2.8789],[0.6519,2.8691],[0.6533,2.7363],[0.647,2.8105],[0.6582,2.8887],[0.6519,2.9688],[0.6533,3.0469],[0.6416,3.1211],[0.644,3.2109],[0.6382,3.1875],[0.6362,3.1094],[0.6396,3.1582],[0.6333,3.2188],[0.6343,3.2539],[0.6289,3.3613],[0.6245,3.4102],[0.626,3.584],[0.6196,3.7441],[0.623,3.748],[0.6201,3.8965],[0.6201,3.8594],[0.6162,3.8535],[0.6157,3.9414],[0.6128,3.9531],[0.6099,3.8574],[0.6104,3.7617],[0.606,3.5254],[0.6074,3.3633],[0.6011,3.3164],[0.6011,3.3223],[0.6001,3.3164],[0.5986,3.2754],[0.6006,3.2363],[0.5986,3.1875],[0.5967,3.0996],[0.6021,3.043],[0.5981,2.9492],[0.6006,2.8867],[0.5957,2.8008],[0.5903,2.7773],[0.5991,2.7793],[0.5879,2.8086],[0.5903,2.7676],[0.5869,2.7637],[0.5898,2.7324],[0.6064,2.7129],[0.5879,2.7109],[0.5889,2.7695],[0.5908,2.8145],[0.5889,2.8418],[0.5889,2.8457],[0.5938,2.8301],[0.5933,2.8047],[0.5977,2.7695],[0.5952,2.7188],[0.5957,2.666],[0.5942,2.623],[0.5986,2.5801],[0.5986,2.5469],[0.5996,2.5098],[0.604,2.4629],[0.6006,2.4277],[0.605,2.4609],[0.604,2.5059],[0.605,2.5508],[0.6157,2.5859],[0.6084,2.625],[0.6094,2.6641],[0.6113,2.709],[0.6099,2.7402],[0.626,2.7715],[0.6172,2.7949],[0.6167,2.8184],[0.6255,2.8867],[0.623,2.9043],[0.6216,2.9258],[0.6318,2.9492],[0.6328,2.9141],[0.6328,2.877],[0.6338,2.8496],[0.6357,2.8203],[0.6367,2.8086],[0.6411,2.6719],[0.6479,2.6445],[0.6489,2.7109],[0.6543,2.6816],[0.6606,2.543],[0.6636,2.5254],[0.6694,2.5039],[0.6743,2.4805],[0.6787,2.4023],[0.6831,2.3301],[0.689,2.3496],[0.6938,2.25],[0.6987,2.2051],[0.7046,2.1172],[0.7095,2.0273],[0.7144,1.9512],[0.7192,1.8838],[0.7241,1.832],[0.729,1.8584],[0.7334,1.8965],[0.7383,1.8867],[0.7437,1.8701],[0.749,1.8262],[0.7534,1.7686],[0.7583,1.7266],[0.7632,1.7129],[0.7676,1.6934],[0.7725,1.6641],[0.7778,1.624],[0.7822,1.5879],[0.7871,1.5537],[0.792,1.5234],[0.7959,1.4941],[0.7998,1.4678],[0.8047,1.4434],[0.8086,1.4209],[0.812,1.3994],[0.8159,1.3799],[0.8198,1.3623],[0.8242,1.3457],[0.8276,1.332],[0.8306,1.3203],[0.8311,1.3184],[0.8315,1.3184],[0.8315,1.3184],[0.8315,1.3184],[0.8315,1.3184],[0.833,1.3271],[0.8315,1.3281],[0.8281,1.3447],[0.8242,1.3652],[0.8203,1.3887],[0.8145,1.4141],[0.8105,1.4434],[0.8032,1.4756],[0.7954,1.5098],[0.7812,1.5498],[0.7842,1.5938],[0.7798,1.6416],[0.7729,1.6963],[0.7666,1.7578],[0.7593,1.8262],[0.749,1.8896],[0.7427,1.9502],[0.7295,1.9766],[0.7207,2.043],[0.7124,2.1367],[0.707,2.2188],[0.6982,2.2324],[0.6885,2.2969],[0.6816,2.2773],[0.6733,2.3535],[0.6665,2.3945],[0.6597,2.4082],[0.6509,2.4512],[0.6465,2.3809],[0.6396,2.4238],[0.6328,2.5645],[0.627,2.5918],[0.6221,2.4219],[0.6191,2.498],[0.6147,2.5508],[0.6118,2.5645],[0.6104,2.5176],[0.6094,2.5137],[0.606,2.4805],[0.6035,2.4707],[0.603,2.4043],[0.6021,2.3555],[0.5986,2.3242],[0.5972,2.3145],[0.6035,2.3809],[0.5981,2.4355],[0.6011,2.4473],[0.6035,2.4277],[0.6011,2.4785],[0.5933,2.5215],[0.6016,2.5527],[0.5977,2.5547],[0.5918,2.498],[0.5957,2.4219],[0.5923,2.4531],[0.5947,2.4961],[0.5928,2.5234],[0.5913,2.5605],[0.5894,2.5859],[0.5884,2.502],[0.5869,2.5254],[0.5854,2.5723],[0.583,2.6211],[0.5825,2.6641],[0.5791,2.6953],[0.5796,2.6699],[0.5796,2.7988],[0.5815,2.9062],[0.582,2.8516],[0.584,2.8066],[0.5864,2.7754],[0.5879,2.7676],[0.5898,2.7324],[0.5928,2.8574],[0.5957,2.8477],[0.5972,2.8008],[0.6006,2.7715],[0.604,2.7441],[0.6035,2.6719],[0.6064,2.7539],[0.6089,2.7598],[0.6108,2.6406],[0.6133,2.5332],[0.626,2.5],[0.6304,2.4805],[0.6343,2.4766],[0.6387,2.459],[0.6411,2.5215],[0.6455,2.4805],[0.6475,2.5273],[0.6499,2.543],[0.6533,2.4492],[0.6582,2.4453],[0.665,2.6934],[0.6699,2.6738],[0.6787,2.6406],[0.6855,2.5176],[0.6919,2.4434],[0.7002,2.3164],[0.7007,2.3027],[0.7065,2.2637],[0.7124,2.1738],[0.7251,2.1211],[0.7275,2.0566],[0.7334,1.9688],[0.7407,1.8926],[0.7456,1.8232],[0.7573,1.7617],[0.7627,1.707],[0.7642,1.6562],[0.7754,1.6123],[0.7769,1.5713],[0.7837,1.5342],[0.791,1.5],[0.7974,1.4688],[0.8018,1.4414],[0.8086,1.415],[0.8145,1.3926],[0.8198,1.3711],[0.8237,1.3525],[0.8271,1.3379],[0.8296,1.3301],[0.8379,1.3154],[0.853,1.2969],[0.8721,1.2969],[0.8921,1.3057],[0.9126,1.3164],[0.9385,1.334],[0.9634,1.3486]]}}`),tall:JSON.parse(`{"n":[106,78],"ar":0.62,"fx":0.5,"d":3.45,"pitch":[0.39,0.4701,0.5633,0.6634,0.7714,0.8832,1.0016],"frames":[[0.10405,0.0,1.0505,1.6068,2.9698,0.0,0.2,0.0,-0.3534,0.3338,-0.5408,0.5675],[0.13061,0.01159,1.0378,1.5704,2.9265,0.0011,0.198,-0.0018,-0.36,0.3391,-0.5497,0.5779],[0.13887,0.01991,1.0143,1.5058,2.8492,0.0031,0.1945,-0.0053,-0.3725,0.3493,-0.5667,0.5976],[0.14449,0.02685,0.9869,1.4338,2.7618,0.0054,0.1904,-0.0093,-0.3876,0.3617,-0.5873,0.6214],[0.1489,0.03303,0.9576,1.3598,2.6707,0.0079,0.1861,-0.0137,-0.4047,0.3756,-0.6106,0.6481],[0.15261,0.03872,0.9271,1.2863,2.5787,0.0104,0.1817,-0.0183,-0.4235,0.3912,-0.6364,0.6775],[0.15595,0.04407,0.8961,1.2145,2.4875,0.0129,0.1772,-0.0231,-0.4437,0.408,-0.6644,0.7092],[0.15913,0.04917,0.8648,1.1451,2.3978,0.0155,0.1727,-0.0281,-0.461,0.4261,-0.6911,0.7396],[0.16221,0.05409,0.8335,1.0786,2.3104,0.018,0.1683,-0.0332,-0.461,0.4457,-0.7051,0.7573],[0.1652,0.05889,0.8022,1.0152,2.2254,0.0205,0.1639,-0.0384,-0.461,0.461,-0.7157,0.7714],[0.16814,0.06359,0.7711,0.9549,2.1433,0.0229,0.1597,-0.0438,-0.461,0.461,-0.7141,0.773],[0.17104,0.06824,0.7402,0.8979,2.0642,0.0253,0.1555,-0.0492,-0.461,0.461,-0.7126,0.7745],[0.17392,0.07286,0.7095,0.8441,1.9883,0.0276,0.1515,-0.0547,-0.461,0.461,-0.7115,0.7755],[0.1768,0.07747,0.679,0.7937,1.9156,0.0298,0.1477,-0.0603,-0.461,0.461,-0.7064,0.7807],[0.1797,0.08211,0.6487,0.7465,1.8465,0.0318,0.144,-0.066,-0.461,0.461,-0.6992,0.7878],[0.18262,0.08679,0.6186,0.7026,1.781,0.0338,0.1407,-0.0717,-0.461,0.461,-0.6921,0.7949],[0.18559,0.09154,0.5884,0.6622,1.7194,0.0356,0.1376,-0.0776,-0.461,0.461,-0.71,0.777],[0.18861,0.09639,0.5582,0.6251,1.6619,0.0371,0.1349,-0.0835,-0.461,0.461,-0.7086,0.7785],[0.19171,0.10135,0.5278,0.5917,1.6091,0.0384,0.1326,-0.0895,-0.461,0.461,-0.7085,0.7786],[0.19489,0.10645,0.4971,0.5622,1.5616,0.0395,0.1309,-0.0955,-0.461,0.461,-0.7394,0.7477],[0.19815,0.11167,0.4658,0.5369,1.5201,0.0401,0.1298,-0.1015,-0.461,0.461,-0.7474,0.7397],[0.20122,0.11659,0.4331,0.5147,1.4838,0.0405,0.1291,-0.1074,-0.461,0.461,-0.7571,0.73],[0.20406,0.12113,0.3995,0.4946,1.4511,0.0407,0.1287,-0.1132,-0.461,0.461,-0.7539,0.7332],[0.20672,0.1254,0.3657,0.4761,1.4207,0.0408,0.1284,-0.1189,-0.461,0.461,-0.76,0.7271],[0.20926,0.12947,0.3321,0.4591,1.392,0.0408,0.1282,-0.1246,-0.461,0.461,-0.7639,0.7231],[0.21171,0.13339,0.2988,0.4433,1.3644,0.0408,0.1282,-0.1303,-0.461,0.461,-0.7558,0.7313],[0.21409,0.13719,0.2661,0.4286,1.3378,0.0406,0.1284,-0.1359,-0.461,0.461,-0.7478,0.7392],[0.21641,0.14092,0.234,0.4147,1.3117,0.0404,0.1286,-0.1414,-0.461,0.461,-0.7435,0.7435],[0.21871,0.1446,0.2027,0.4017,1.286,0.0401,0.129,-0.147,-0.461,0.461,-0.7435,0.7435],[0.22099,0.14825,0.172,0.3895,1.2607,0.0397,0.1294,-0.1525,-0.461,0.461,-0.7435,0.7435],[0.22327,0.1519,0.1422,0.3781,1.2354,0.0393,0.13,-0.1581,-0.461,0.461,-0.7435,0.7435],[0.22555,0.15556,0.1133,0.3673,1.2103,0.0389,0.1307,-0.1636,-0.461,0.461,-0.7435,0.7435],[0.22787,0.15927,0.0854,0.3572,1.1852,0.0384,0.1315,-0.1691,-0.461,0.461,-0.7435,0.7435],[0.23022,0.16305,0.0584,0.3477,1.16,0.0378,0.1325,-0.1747,-0.461,0.461,-0.7435,0.7435],[0.23264,0.16692,0.0325,0.3389,1.1347,0.0372,0.1336,-0.1803,-0.461,0.461,-0.7435,0.7435],[0.23515,0.17095,0.0078,0.3308,1.1092,0.0365,0.1349,-0.1859,-0.461,0.461,-0.7435,0.7435],[0.23779,0.17517,-0.0155,0.3234,1.0835,0.0357,0.1365,-0.1916,-0.461,0.461,-0.7435,0.7435],[0.2406,0.17967,-0.0372,0.3168,1.0575,0.0348,0.1383,-0.1974,-0.461,0.461,-0.7435,0.7435],[0.24368,0.1846,-0.0569,0.3112,1.0311,0.0338,0.1405,-0.2034,-0.461,0.461,-0.7435,0.7435],[0.24716,0.19018,-0.0738,0.3069,1.0041,0.0326,0.1433,-0.2096,-0.461,0.461,-0.7435,0.7435],[0.2514,0.19697,-0.0859,0.3047,0.9761,0.0311,0.1471,-0.2162,-0.461,0.461,-0.7435,0.7435],[0.25668,0.20542,-0.0863,0.3067,0.9491,0.029,0.1526,-0.2227,-0.461,0.461,-0.7435,0.7435],[0.2609,0.21218,-0.073,0.312,0.9306,0.0267,0.1577,-0.2269,-0.461,0.461,-0.7435,0.7435],[0.26425,0.21755,-0.0552,0.3183,0.9171,0.0245,0.1623,-0.2296,-0.461,0.461,-0.7435,0.7435],[0.26716,0.22222,-0.0356,0.325,0.9059,0.0224,0.1666,-0.2315,-0.461,0.461,-0.7435,0.7435],[0.26982,0.22648,-0.0151,0.3321,0.896,0.0203,0.1707,-0.2331,-0.461,0.461,-0.7435,0.7435],[0.27232,0.23047,0.0058,0.3394,0.8867,0.0183,0.1747,-0.2342,-0.461,0.461,-0.7435,0.7435],[0.2747,0.2343,0.0268,0.3469,0.8779,0.0163,0.1787,-0.2352,-0.461,0.461,-0.7435,0.7435],[0.27702,0.23801,0.0479,0.3546,0.8692,0.0144,0.1827,-0.236,-0.461,0.461,-0.7435,0.7435],[0.2793,0.24166,0.0688,0.3626,0.8605,0.0125,0.1867,-0.2366,-0.461,0.461,-0.7435,0.7435],[0.28156,0.24528,0.0895,0.3708,0.8519,0.0107,0.1908,-0.2371,-0.461,0.461,-0.7435,0.7435],[0.28383,0.24892,0.1098,0.3794,0.8432,0.0089,0.195,-0.2375,-0.461,0.461,-0.7435,0.7435],[0.28613,0.25261,0.1297,0.3882,0.8344,0.0072,0.1992,-0.2379,-0.461,0.461,-0.7435,0.7435],[0.2885,0.2564,0.149,0.3974,0.8255,0.0056,0.2037,-0.2382,-0.461,0.461,-0.7435,0.7435],[0.29096,0.26034,0.1676,0.4071,0.8166,0.004,0.2083,-0.2384,-0.461,0.461,-0.7435,0.7435],[0.29356,0.26451,0.1853,0.4174,0.8077,0.0026,0.2132,-0.2386,-0.461,0.461,-0.7435,0.7435],[0.29639,0.26903,0.2016,0.4286,0.7989,0.0013,0.2185,-0.2388,-0.461,0.461,-0.7435,0.7435],[0.29957,0.27414,0.216,0.4411,0.7904,0.0002,0.2244,-0.239,-0.461,0.461,-0.7435,0.7435],[0.30341,0.28028,0.2266,0.4558,0.7829,-0.0004,0.2315,-0.2394,-0.461,0.461,-0.7435,0.7435],[0.30818,0.28792,0.2278,0.4732,0.7786,-0.0,0.2399,-0.24,-0.461,0.461,-0.7435,0.7435],[0.31216,0.2943,0.2177,0.4881,0.7788,0.0016,0.2474,-0.2411,-0.461,0.461,-0.7435,0.7435],[0.31527,0.29929,0.2036,0.5007,0.7804,0.0036,0.2539,-0.2426,-0.461,0.461,-0.7435,0.7435],[0.31796,0.30359,0.1876,0.5122,0.7825,0.0059,0.2599,-0.2441,-0.461,0.461,-0.7435,0.7435],[0.32041,0.30751,0.1705,0.5229,0.7849,0.0083,0.2655,-0.2456,-0.461,0.461,-0.7435,0.7435],[0.3227,0.31118,0.1527,0.5332,0.7873,0.0107,0.2708,-0.247,-0.461,0.461,-0.7435,0.7435],[0.32489,0.3147,0.1342,0.5431,0.7897,0.0132,0.276,-0.2483,-0.461,0.461,-0.7435,0.7435],[0.32702,0.3181,0.1153,0.5529,0.792,0.0158,0.281,-0.2496,-0.461,0.461,-0.7435,0.7435],[0.32911,0.32146,0.0959,0.5624,0.7943,0.0183,0.2858,-0.2507,-0.461,0.461,-0.7435,0.7435],[0.33119,0.32479,0.0763,0.5719,0.7966,0.0209,0.2904,-0.2516,-0.461,0.461,-0.7435,0.7435],[0.33328,0.32813,0.0564,0.5813,0.7988,0.0234,0.2949,-0.2523,-0.461,0.461,-0.7435,0.7435],[0.3354,0.33153,0.0362,0.5907,0.801,0.026,0.2993,-0.2528,-0.461,0.461,-0.7435,0.7435],[0.33758,0.33502,0.016,0.6,0.8034,0.0285,0.3035,-0.253,-0.461,0.461,-0.7435,0.7435],[0.33985,0.33865,-0.0044,0.6095,0.8061,0.0309,0.3074,-0.2527,-0.461,0.461,-0.7435,0.7435],[0.34224,0.34249,-0.0246,0.6191,0.8092,0.0333,0.3112,-0.252,-0.461,0.461,-0.7435,0.7435],[0.34483,0.34663,-0.0447,0.6288,0.8133,0.0356,0.3146,-0.2505,-0.461,0.461,-0.7435,0.7435],[0.34771,0.35124,-0.064,0.6388,0.819,0.0377,0.3175,-0.2479,-0.461,0.461,-0.7435,0.7435],[0.35102,0.35655,-0.0815,0.649,0.8276,0.0394,0.3195,-0.2436,-0.461,0.461,-0.7435,0.7435],[0.3549,0.36276,-0.0946,0.6598,0.8442,0.0402,0.3198,-0.2363,-0.461,0.461,-0.7435,0.7435],[0.35819,0.36803,-0.1026,0.6731,0.8814,0.0399,0.3176,-0.227,-0.461,0.461,-0.7435,0.7435],[0.36081,0.37224,-0.1076,0.6872,0.9278,0.0391,0.3145,-0.2175,-0.461,0.461,-0.7435,0.7435],[0.36308,0.37586,-0.1108,0.7021,0.9794,0.0381,0.3108,-0.2082,-0.461,0.461,-0.7435,0.7435],[0.36512,0.37913,-0.1128,0.7179,1.0349,0.0369,0.3069,-0.1989,-0.461,0.461,-0.756,0.7311],[0.36701,0.38217,-0.1137,0.7347,1.0941,0.0355,0.3027,-0.1896,-0.461,0.461,-0.7797,0.7073],[0.36881,0.38504,-0.1136,0.7525,1.1566,0.0341,0.2984,-0.1803,-0.461,0.461,-0.7961,0.691],[0.37053,0.3878,-0.1125,0.7714,1.2227,0.0327,0.2939,-0.1711,-0.461,0.461,-0.8087,0.6783],[0.37219,0.39047,-0.1104,0.7916,1.2922,0.0312,0.2893,-0.1619,-0.461,0.461,-0.8209,0.6661],[0.37382,0.39307,-0.1072,0.8132,1.3653,0.0296,0.2846,-0.1526,-0.461,0.461,-0.8209,0.6662],[0.37542,0.39564,-0.103,0.8362,1.4421,0.028,0.2799,-0.1433,-0.461,0.461,-0.8334,0.6537],[0.37701,0.39818,-0.0975,0.8607,1.5227,0.0264,0.275,-0.1341,-0.461,0.461,-0.8445,0.6425],[0.37858,0.4007,-0.0907,0.8868,1.6073,0.0247,0.2701,-0.1248,-0.461,0.461,-0.8556,0.6315],[0.38016,0.40322,-0.0826,0.9147,1.6959,0.023,0.2652,-0.1155,-0.461,0.461,-0.8488,0.6383],[0.38174,0.40576,-0.0729,0.9443,1.7888,0.0212,0.2602,-0.1062,-0.461,0.461,-0.8268,0.6602],[0.38333,0.40831,-0.0616,0.9758,1.8859,0.0195,0.2551,-0.0969,-0.461,0.461,-0.7877,0.6993],[0.38495,0.41091,-0.0486,1.0093,1.9876,0.0177,0.25,-0.0876,-0.461,0.461,-0.778,0.7091],[0.38661,0.41355,-0.0337,1.0449,2.0937,0.0159,0.2448,-0.0783,-0.461,0.461,-0.7631,0.724],[0.3883,0.41627,-0.0168,1.0825,2.2045,0.0141,0.2397,-0.0691,-0.461,0.461,-0.7569,0.7301],[0.39005,0.41907,0.0022,1.1223,2.3199,0.0123,0.2345,-0.0599,-0.461,0.461,-0.7514,0.7356],[0.39187,0.42199,0.0234,1.1643,2.4398,0.0104,0.2293,-0.0507,-0.461,0.461,-0.7466,0.7404],[0.39379,0.42506,0.0468,1.2085,2.564,0.0086,0.2241,-0.0416,-0.4464,0.4344,-0.7093,0.7115],[0.39584,0.42835,0.0726,1.2547,2.6921,0.0068,0.219,-0.0327,-0.4214,0.4088,-0.6652,0.674],[0.39807,0.43192,0.1007,1.3026,2.8232,0.005,0.2139,-0.0239,-0.3987,0.3854,-0.6249,0.6398],[0.40059,0.43596,0.1306,1.3515,2.9555,0.0032,0.209,-0.0154,-0.3782,0.3642,-0.5887,0.6087],[0.40361,0.4408,0.1614,1.4,3.0851,0.0016,0.2044,-0.0074,-0.3601,0.3458,-0.5574,0.5811],[0.40818,0.44778,0.1892,1.4421,3.1962,0.0002,0.2005,-0.0008,-0.3459,0.3328,-0.5342,0.5605],[0.42092,0.46365,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579],[0.45248,0.48,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579],[0.7285,0.48,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579],[0.74799,0.50384,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579],[0.75464,0.52286,0.2037,1.4149,3.1589,0.0004,0.2019,-0.0036,-0.3518,0.3373,-0.5428,0.5686],[0.75789,0.53346,0.2283,1.3378,3.0339,0.0013,0.2067,-0.0124,-0.3714,0.353,-0.5725,0.5959],[0.76046,0.54185,0.2532,1.2548,2.8946,0.0025,0.2123,-0.0226,-0.3956,0.3721,-0.6092,0.6291],[0.76271,0.54917,0.2763,1.1732,2.7519,0.0037,0.2184,-0.0334,-0.4233,0.3939,-0.6513,0.6667],[0.76476,0.55584,0.2967,1.0953,2.6101,0.005,0.2248,-0.0446,-0.4542,0.4183,-0.699,0.7083],[0.76667,0.56208,0.3142,1.0223,2.4711,0.0063,0.2315,-0.0561,-0.461,0.4472,-0.7316,0.7332],[0.7685,0.56803,0.3289,0.9546,2.3361,0.0076,0.2385,-0.0677,-0.461,0.461,-0.7477,0.7393],[0.77025,0.57376,0.3407,0.8922,2.2058,0.009,0.2456,-0.0794,-0.461,0.461,-0.7542,0.7329],[0.77197,0.57935,0.3499,0.8352,2.0806,0.0105,0.2529,-0.0912,-0.461,0.461,-0.7639,0.7231],[0.77366,0.58485,0.3566,0.7835,1.9607,0.0119,0.2605,-0.103,-0.461,0.461,-0.7767,0.7103],[0.77533,0.5903,0.3609,0.7367,1.8462,0.0134,0.2682,-0.1148,-0.461,0.461,-0.804,0.6831],[0.777,0.59575,0.363,0.6948,1.7372,0.0149,0.2761,-0.1266,-0.461,0.461,-0.8267,0.6604],[0.77869,0.60124,0.363,0.6574,1.6337,0.0165,0.2843,-0.1384,-0.461,0.461,-0.8554,0.6317],[0.7804,0.60682,0.361,0.6244,1.5358,0.0181,0.2928,-0.1501,-0.461,0.461,-0.8419,0.6452],[0.78216,0.61255,0.357,0.5957,1.4435,0.0197,0.3016,-0.1617,-0.461,0.461,-0.8274,0.6596],[0.78398,0.6185,0.3511,0.571,1.357,0.0214,0.3107,-0.1732,-0.461,0.461,-0.8402,0.6468],[0.7859,0.62476,0.3432,0.5505,1.2767,0.0231,0.3204,-0.1845,-0.461,0.461,-0.8292,0.6578],[0.78797,0.63149,0.3328,0.5344,1.2033,0.025,0.3306,-0.1956,-0.461,0.461,-0.8187,0.6684],[0.79023,0.63887,0.3194,0.5231,1.1385,0.0269,0.3417,-0.2062,-0.461,0.461,-0.8094,0.6777],[0.79277,0.64713,0.3018,0.518,1.0865,0.029,0.3537,-0.2159,-0.461,0.461,-0.7995,0.6875],[0.79544,0.65585,0.2789,0.5209,1.0536,0.031,0.3662,-0.2234,-0.461,0.461,-0.7931,0.6939],[0.79775,0.66335,0.2514,0.5298,1.0306,0.0332,0.3788,-0.2287,-0.461,0.461,-0.7893,0.6977],[0.79976,0.66992,0.222,0.5416,1.0121,0.0353,0.3911,-0.2327,-0.461,0.461,-0.7868,0.7003],[0.80159,0.67588,0.1918,0.5551,0.9962,0.0373,0.4032,-0.2358,-0.461,0.461,-0.7852,0.7019],[0.8033,0.68145,0.1612,0.5696,0.9818,0.0394,0.4151,-0.2384,-0.461,0.461,-0.7844,0.7027],[0.80492,0.68674,0.1306,0.5847,0.9683,0.0414,0.4268,-0.2405,-0.461,0.461,-0.7842,0.7028],[0.80649,0.69184,0.1002,0.6002,0.9554,0.0434,0.4383,-0.2422,-0.461,0.461,-0.7847,0.7024],[0.80801,0.6968,0.0699,0.616,0.9427,0.0453,0.4496,-0.2436,-0.461,0.461,-0.7857,0.7013],[0.80951,0.70169,0.0399,0.632,0.9301,0.0472,0.4608,-0.2447,-0.461,0.461,-0.7874,0.6997],[0.81099,0.70653,0.0103,0.6479,0.9175,0.049,0.4717,-0.2456,-0.461,0.461,-0.7895,0.6975],[0.81248,0.71137,-0.0189,0.6639,0.9048,0.0508,0.4825,-0.2463,-0.461,0.461,-0.7923,0.6948],[0.81398,0.71625,-0.0476,0.6797,0.892,0.0525,0.4931,-0.2468,-0.461,0.461,-0.7955,0.6915],[0.8155,0.72122,-0.0759,0.6954,0.879,0.0542,0.5034,-0.2471,-0.461,0.461,-0.7993,0.6878],[0.81706,0.72632,-0.1036,0.7107,0.8658,0.0558,0.5135,-0.2472,-0.461,0.461,-0.8035,0.6836],[0.81869,0.73162,-0.1307,0.7257,0.8525,0.0573,0.5233,-0.247,-0.461,0.461,-0.8081,0.6789],[0.82041,0.73721,-0.1572,0.7402,0.8391,0.0587,0.5328,-0.2467,-0.461,0.461,-0.8132,0.6739],[0.82226,0.74324,-0.183,0.754,0.8257,0.0599,0.5417,-0.2462,-0.461,0.461,-0.8183,0.6687],[0.82432,0.74996,-0.208,0.7665,0.8127,0.0609,0.55,-0.2453,-0.461,0.461,-0.8234,0.6636],[0.82676,0.75791,-0.2317,0.777,0.8006,0.0615,0.5571,-0.244,-0.461,0.461,-0.828,0.6591],[0.83012,0.76886,-0.253,0.7823,0.7914,0.0611,0.5613,-0.2418,-0.461,0.461,-0.8302,0.6569],[0.83459,0.78345,-0.2579,0.7695,0.7977,0.0581,0.5552,-0.2382,-0.461,0.461,-0.8242,0.6628],[0.83734,0.79241,-0.2487,0.75,0.8177,0.0545,0.5446,-0.2355,-0.461,0.461,-0.8183,0.6687],[0.83948,0.79939,-0.236,0.7298,0.8411,0.0509,0.5332,-0.2331,-0.461,0.461,-0.8137,0.6733],[0.84135,0.80546,-0.2213,0.7092,0.8663,0.0473,0.5215,-0.2308,-0.461,0.461,-0.8104,0.6766],[0.84305,0.81102,-0.2051,0.6882,0.8927,0.0437,0.5094,-0.2285,-0.461,0.461,-0.808,0.6791],[0.84466,0.81625,-0.1875,0.6669,0.9201,0.0401,0.4972,-0.2262,-0.461,0.461,-0.8065,0.6805],[0.8462,0.82128,-0.1687,0.6454,0.9485,0.0365,0.4847,-0.2237,-0.461,0.461,-0.8059,0.6812],[0.84771,0.82619,-0.1489,0.6237,0.9778,0.033,0.4721,-0.2212,-0.461,0.461,-0.8061,0.681],[0.8492,0.83105,-0.1279,0.6017,1.0082,0.0294,0.4592,-0.2185,-0.461,0.461,-0.8069,0.6801],[0.85069,0.8359,-0.106,0.5796,1.0397,0.0258,0.4462,-0.2156,-0.461,0.461,-0.8086,0.6785],[0.85219,0.8408,-0.0832,0.5574,1.0725,0.0222,0.4329,-0.2125,-0.461,0.461,-0.8111,0.676],[0.85373,0.84581,-0.0597,0.5352,1.1069,0.0187,0.4194,-0.2092,-0.461,0.461,-0.8246,0.6624],[0.85532,0.85101,-0.0355,0.5132,1.1434,0.0151,0.4056,-0.2055,-0.461,0.461,-0.8522,0.6349],[0.857,0.85649,-0.011,0.4917,1.1826,0.0116,0.3915,-0.2013,-0.461,0.461,-0.88,0.607],[0.85881,0.86238,0.0133,0.471,1.2255,0.0081,0.3771,-0.1966,-0.461,0.461,-0.8593,0.6278],[0.86081,0.86889,0.0364,0.4521,1.274,0.0046,0.3623,-0.1909,-0.461,0.461,-0.861,0.6261],[0.86311,0.87638,0.0556,0.4371,1.3307,0.0014,0.3471,-0.184,-0.461,0.461,-0.8556,0.6315],[0.8657,0.88484,0.0649,0.4311,1.3993,-0.0013,0.3325,-0.1751,-0.461,0.461,-0.8439,0.6431],[0.86804,0.89245,0.0625,0.4366,1.4799,-0.003,0.3197,-0.1651,-0.461,0.461,-0.8528,0.6343],[0.87009,0.89915,0.0521,0.4503,1.5665,-0.0041,0.3084,-0.1547,-0.461,0.461,-0.8623,0.6247],[0.87196,0.90523,0.0358,0.4704,1.6571,-0.0048,0.2983,-0.1442,-0.461,0.461,-0.8501,0.6369],[0.87371,0.91092,0.0143,0.4959,1.7511,-0.0052,0.2889,-0.1337,-0.461,0.461,-0.8099,0.6772],[0.87537,0.91634,-0.012,0.5265,1.8481,-0.0054,0.2802,-0.1233,-0.461,0.461,-0.792,0.6951],[0.87697,0.92157,-0.0429,0.562,1.9479,-0.0055,0.272,-0.1128,-0.461,0.461,-0.7636,0.7235],[0.87855,0.92669,-0.0783,0.6024,2.0503,-0.0054,0.2642,-0.1024,-0.461,0.461,-0.754,0.7331],[0.8801,0.93176,-0.1183,0.6478,2.1551,-0.0052,0.2567,-0.0921,-0.461,0.461,-0.7466,0.7405],[0.88165,0.93681,-0.163,0.6982,2.2619,-0.0049,0.2496,-0.0818,-0.461,0.461,-0.741,0.746],[0.88321,0.94191,-0.2122,0.7537,2.3706,-0.0045,0.2427,-0.0715,-0.461,0.461,-0.7368,0.7502],[0.8848,0.94709,-0.2661,0.8144,2.4808,-0.004,0.2361,-0.0613,-0.461,0.461,-0.7338,0.7532],[0.88644,0.95242,-0.3246,0.8801,2.5919,-0.0035,0.2297,-0.0513,-0.4377,0.461,-0.7129,0.7365],[0.88815,0.95798,-0.3876,0.9509,2.7034,-0.003,0.2236,-0.0414,-0.4064,0.448,-0.6759,0.7022],[0.89003,0.96388,-0.4545,1.0262,2.8144,-0.0024,0.2178,-0.0317,-0.382,0.4237,-0.6359,0.6636],[0.89226,0.97027,-0.5247,1.1054,2.9235,-0.0017,0.2123,-0.0222,-0.3637,0.4018,-0.6031,0.6315],[0.89508,0.97748,-0.5964,1.1865,3.0285,-0.0011,0.2073,-0.0133,-0.3477,0.3823,-0.5747,0.6028],[0.89923,0.98627,-0.6657,1.2651,3.124,-0.0004,0.2028,-0.0052,-0.3353,0.3658,-0.5516,0.5792],[0.91402,1.0,-0.7123,1.3179,3.1852,0.0,0.2,0.0,-0.328,0.3558,-0.5379,0.5649],[2,1,-0.7071,1.5118,3.1115,0.0,0.2,0.0,-0.3321,0.3536,-0.5417,0.5643],[2,1,-0.7005,1.7629,2.9949,0.0,0.2,0.0,-0.3375,0.3507,-0.5419,0.5681],[2,1,-0.6935,2.0422,2.8334,0.0,0.2,0.0,-0.3436,0.3472,-0.5428,0.5714],[2,1,-0.6865,2.3244,2.6303,0.0,0.2,0.0,-0.3496,0.3436,-0.5456,0.5725],[2,1,-0.6785,2.6052,2.3785,0.0,0.2,0.0,-0.3578,0.3401,-0.5497,0.576],[2,1,-0.6682,2.866,2.0853,0.0,0.2,0.0,-0.3665,0.3443,-0.5556,0.591],[2,1,-0.6533,3.106,1.7409,0.0,0.2,0.0,-0.3767,0.3473,-0.5604,0.6074]],"far":{"cols":16,"w":256,"h":413,"span":[[0.8257,1.3135],[0.8232,1.3203],[0.8198,1.3369],[0.8154,1.3604],[0.8105,1.3809],[0.8062,1.4072],[0.8008,1.4375],[0.7954,1.4707],[0.79,1.5078],[0.7842,1.5488],[0.7788,1.5938],[0.7729,1.6426],[0.7676,1.6973],[0.7617,1.7588],[0.7563,1.8271],[0.7505,1.9023],[0.7451,1.9844],[0.7393,2.0762],[0.7266,2.1758],[0.7285,2.2812],[0.7212,2.3926],[0.7095,2.5059],[0.7041,2.6309],[0.7017,2.7676],[0.6963,2.9199],[0.6899,3.0898],[0.6865,3.207],[0.6855,3.3477],[0.6929,3.4395],[0.6792,3.3965],[0.6724,3.4062],[0.6797,3.3887],[0.6655,3.4219],[0.6719,3.4863],[0.6689,3.3457],[0.668,3.4102],[0.6699,3.5586],[0.665,3.7168],[0.6641,3.5352],[0.6577,3.5156],[0.6597,3.5],[0.6602,3.5215],[0.6553,3.5977],[0.6484,3.4922],[0.6543,3.1328],[0.6538,3.0527],[0.6465,3.082],[0.647,3.041],[0.6494,2.9277],[0.6436,2.9746],[0.6436,3.1035],[0.6479,3.2441],[0.6396,3.4023],[0.6362,3.5781],[0.6382,3.3906],[0.6411,3.2422],[0.6377,3.2383],[0.6401,3.1719],[0.6416,3.0566],[0.6431,3.0469],[0.6436,2.8066],[0.646,2.7109],[0.6455,2.6426],[0.647,2.5957],[0.6523,2.5488],[0.6504,2.502],[0.6562,2.4609],[0.6523,2.3965],[0.6562,2.3359],[0.6543,2.2637],[0.6646,2.1387],[0.6621,2.1191],[0.6729,2.0938],[0.6709,2.1016],[0.667,2.1133],[0.6768,2.1191],[0.6777,2.1152],[0.6772,2.1094],[0.6812,2.1211],[0.686,2.3398],[0.6914,2.2383],[0.6968,2.1602],[0.7021,2.0703],[0.708,2.1172],[0.7144,2.1953],[0.7212,2.2344],[0.7285,2.2324],[0.7344,2.252],[0.7412,2.1738],[0.7471,2.0469],[0.7539,1.9375],[0.7603,1.8447],[0.7666,1.7637],[0.7734,1.6934],[0.7793,1.6318],[0.7861,1.5781],[0.793,1.5312],[0.7988,1.4883],[0.8052,1.4512],[0.8101,1.418],[0.8154,1.3877],[0.8208,1.3613],[0.8262,1.3379],[0.8311,1.3203],[0.8315,1.3174],[0.832,1.3174],[0.832,1.3174],[0.833,1.3174],[0.8325,1.3281],[0.8267,1.3535],[0.8218,1.3857],[0.8135,1.4238],[0.8042,1.4688],[0.7979,1.5195],[0.7881,1.5801],[0.7778,1.6514],[0.7681,1.7324],[0.7627,1.8311],[0.7534,1.9463],[0.7422,2.0859],[0.731,2.2559],[0.7188,2.4707],[0.7012,2.7285],[0.6948,2.9102],[0.6802,2.9941],[0.6704,2.8555],[0.6621,2.9375],[0.6562,2.9082],[0.6519,3.082],[0.6489,2.9863],[0.645,2.8984],[0.6431,2.6797],[0.6475,2.4492],[0.6411,2.3945],[0.6387,2.3223],[0.6484,2.2402],[0.647,2.1621],[0.6436,2.0859],[0.644,1.9512],[0.6401,2.041],[0.6382,2.0547],[0.6396,2.0625],[0.6396,2.0703],[0.6387,2.123],[0.6416,2.1855],[0.6343,2.2383],[0.6309,2.2891],[0.6353,2.3125],[0.626,2.2949],[0.6387,2.2715],[0.6304,2.2227],[0.6318,2.2676],[0.6348,2.293],[0.6382,2.2363],[0.6387,2.1797],[0.6445,2.3105],[0.644,2.3594],[0.646,2.4082],[0.6533,2.3242],[0.6509,2.4258],[0.6562,2.5449],[0.6592,2.6973],[0.6709,2.9023],[0.668,3.0234],[0.6797,3.4121],[0.6846,3.248],[0.6938,3.0957],[0.7041,2.7637],[0.7124,2.5039],[0.7207,2.2969],[0.729,2.1309],[0.7329,1.9922],[0.7432,1.8809],[0.7578,1.7871],[0.7612,1.7051],[0.7681,1.6357],[0.7788,1.5752],[0.792,1.5225],[0.7949,1.4746],[0.8047,1.4355],[0.811,1.3994],[0.8203,1.3691],[0.8257,1.3447],[0.8301,1.3301],[0.8413,1.3164],[0.8574,1.2988],[0.8735,1.3027],[0.8921,1.3154],[0.9131,1.332],[0.937,1.3506],[0.9595,1.3721]]}}`)},airport:{m:160,wide:JSON.parse(`{"n":[174,134],"ar":1.77778,"fx":0.64,"d":3.15,"pitch":[0.3999,0.4806,0.5715,0.6686,0.7735,0.8852,1.0003],"frames":[[0.10405,0.0,-1.0992,1.4784,2.5998,0.0,0.08,0.0,-0.5292,0.5244,-0.2801,0.2531],[0.12703,0.01012,-1.0902,1.4556,2.5755,0.0016,0.0798,-0.0013,-0.5344,0.529,-0.2834,0.2547],[0.13444,0.0177,-1.0723,1.4117,2.5286,0.0046,0.0796,-0.0039,-0.5447,0.5383,-0.2901,0.2579],[0.13948,0.02405,-1.0506,1.3606,2.4735,0.0081,0.0792,-0.007,-0.5574,0.5497,-0.2984,0.2618],[0.14342,0.02969,-1.0266,1.3066,2.4145,0.0119,0.0789,-0.0104,-0.5717,0.5626,-0.3079,0.2661],[0.14671,0.03486,-1.0011,1.2516,2.3536,0.0157,0.0786,-0.0141,-0.5873,0.5769,-0.3185,0.2706],[0.14957,0.03969,-0.9746,1.1966,2.2919,0.0196,0.0783,-0.0179,-0.604,0.5923,-0.3299,0.2754],[0.15213,0.04428,-0.9473,1.1424,2.2301,0.0235,0.0779,-0.0219,-0.6218,0.6089,-0.3424,0.2804],[0.15448,0.04866,-0.9194,1.0894,2.1687,0.0274,0.0776,-0.026,-0.6407,0.6266,-0.3558,0.2855],[0.15674,0.05289,-0.8912,1.0378,2.108,0.0312,0.0774,-0.0301,-0.6608,0.6454,-0.3703,0.2906],[0.15894,0.057,-0.8627,0.9878,2.0483,0.0349,0.0771,-0.0344,-0.6825,0.665,-0.3859,0.296],[0.16108,0.06101,-0.834,0.9396,1.9896,0.0385,0.0769,-0.0387,-0.7056,0.6859,-0.4028,0.3013],[0.16319,0.06494,-0.8053,0.8932,1.9322,0.042,0.0767,-0.043,-0.73,0.7081,-0.4209,0.3068],[0.16525,0.0688,-0.7765,0.8486,1.8762,0.0453,0.0765,-0.0475,-0.7455,0.7216,-0.4301,0.3123],[0.1673,0.07262,-0.7478,0.806,1.8216,0.0485,0.0763,-0.0519,-0.7522,0.726,-0.4301,0.3179],[0.16932,0.0764,-0.7193,0.7652,1.7686,0.0515,0.0762,-0.0565,-0.7586,0.7305,-0.4301,0.3235],[0.17133,0.08016,-0.6908,0.7264,1.7171,0.0543,0.0761,-0.061,-0.7651,0.7352,-0.4301,0.3291],[0.17333,0.0839,-0.6626,0.6895,1.6672,0.0568,0.0761,-0.0656,-0.773,0.7383,-0.4301,0.3347],[0.17533,0.08763,-0.6346,0.6544,1.619,0.0592,0.0761,-0.0703,-0.792,0.7304,-0.4301,0.3403],[0.17733,0.09137,-0.6068,0.6212,1.5726,0.0612,0.0761,-0.0749,-0.8136,0.7199,-0.4301,0.3459],[0.17933,0.09511,-0.5794,0.5899,1.5281,0.063,0.0762,-0.0796,-0.838,0.7063,-0.4301,0.3514],[0.18134,0.09886,-0.5523,0.5605,1.4854,0.0644,0.0764,-0.0843,-0.8634,0.6916,-0.4301,0.3568],[0.18335,0.10263,-0.5257,0.533,1.4448,0.0655,0.0766,-0.089,-0.8897,0.6758,-0.4301,0.3621],[0.18538,0.10641,-0.4995,0.5073,1.4063,0.0661,0.0769,-0.0937,-0.9168,0.6589,-0.4301,0.3672],[0.18742,0.11022,-0.4737,0.4836,1.3701,0.0664,0.0772,-0.0984,-0.9455,0.6424,-0.4301,0.3734],[0.18946,0.11404,-0.4486,0.4618,1.3363,0.0661,0.0776,-0.103,-0.9769,0.6279,-0.4301,0.382],[0.19151,0.11786,-0.4241,0.442,1.305,0.0653,0.0781,-0.1076,-1.0081,0.6132,-0.4301,0.3903],[0.19355,0.12169,-0.4003,0.4242,1.2765,0.064,0.0787,-0.112,-1.0384,0.5988,-0.4301,0.3984],[0.19559,0.12549,-0.3773,0.4084,1.2509,0.0621,0.0794,-0.1163,-1.0671,0.5852,-0.4301,0.406],[0.1976,0.12926,-0.3552,0.3946,1.2283,0.0597,0.0801,-0.1205,-1.1006,0.5799,-0.4337,0.4167],[0.1995,0.13281,-0.3338,0.3826,1.2085,0.0565,0.0809,-0.1245,-1.1199,0.5799,-0.4352,0.4249],[0.20126,0.13609,-0.3129,0.3719,1.1906,0.0528,0.0817,-0.1282,-1.1199,0.5799,-0.432,0.4281],[0.2029,0.13917,-0.2926,0.3621,1.1742,0.0487,0.0825,-0.1319,-1.1199,0.5799,-0.4301,0.4301],[0.20446,0.14208,-0.2729,0.3532,1.1588,0.0443,0.0833,-0.1354,-1.1199,0.5799,-0.4301,0.4301],[0.20595,0.14485,-0.2537,0.345,1.1441,0.0396,0.0841,-0.1389,-1.1199,0.5799,-0.4301,0.4301],[0.20737,0.14752,-0.2351,0.3373,1.1301,0.0348,0.085,-0.1422,-1.1199,0.5799,-0.4301,0.4301],[0.20875,0.15009,-0.217,0.3301,1.1165,0.0298,0.0858,-0.1455,-1.1199,0.5799,-0.4301,0.4301],[0.21009,0.15259,-0.1993,0.3233,1.1032,0.0247,0.0867,-0.1487,-1.1199,0.5799,-0.4301,0.4301],[0.21139,0.15502,-0.1821,0.3169,1.0902,0.0195,0.0875,-0.1519,-1.1199,0.5799,-0.4301,0.4301],[0.21266,0.1574,-0.1653,0.3109,1.0773,0.0142,0.0884,-0.155,-1.1199,0.5799,-0.4301,0.4301],[0.21391,0.15973,-0.1489,0.3051,1.0645,0.0089,0.0892,-0.1581,-1.1199,0.5799,-0.4301,0.4301],[0.21514,0.16202,-0.133,0.2996,1.0518,0.0035,0.0901,-0.1612,-1.1199,0.5799,-0.4301,0.4301],[0.21634,0.16428,-0.1174,0.2944,1.0391,-0.0019,0.091,-0.1642,-1.1199,0.5799,-0.4301,0.4301],[0.21754,0.16652,-0.1023,0.2894,1.0264,-0.0074,0.0919,-0.1672,-1.1199,0.5799,-0.4301,0.4301],[0.21872,0.16873,-0.0875,0.2846,1.0136,-0.0129,0.0927,-0.1702,-1.1199,0.5799,-0.4301,0.4301],[0.2199,0.17093,-0.0731,0.28,1.0008,-0.0184,0.0936,-0.1732,-1.1199,0.5799,-0.4301,0.4301],[0.22107,0.17311,-0.059,0.2755,0.9879,-0.0238,0.0945,-0.1762,-1.1199,0.5799,-0.4301,0.4301],[0.22223,0.17529,-0.0453,0.2712,0.9749,-0.0293,0.0954,-0.1791,-1.1199,0.5799,-0.4301,0.4301],[0.22339,0.17746,-0.032,0.2671,0.9618,-0.0348,0.0963,-0.1821,-1.1199,0.5799,-0.4301,0.4301],[0.22456,0.17963,-0.0191,0.2631,0.9486,-0.0403,0.0973,-0.185,-1.1199,0.5799,-0.4301,0.4301],[0.22572,0.18181,-0.0064,0.2593,0.9353,-0.0457,0.0982,-0.188,-1.1199,0.5799,-0.4301,0.4301],[0.2269,0.184,0.0058,0.2556,0.9218,-0.0511,0.0991,-0.1909,-1.1199,0.5799,-0.4301,0.4301],[0.22808,0.18621,0.0178,0.252,0.9081,-0.0565,0.1001,-0.1939,-1.1199,0.5799,-0.4301,0.4301],[0.22927,0.18843,0.0293,0.2485,0.8943,-0.0619,0.101,-0.1968,-1.1199,0.5799,-0.4301,0.4301],[0.23047,0.19068,0.0406,0.2451,0.8803,-0.0671,0.102,-0.1998,-1.1199,0.5799,-0.4301,0.4301],[0.23169,0.19296,0.0515,0.2418,0.8662,-0.0724,0.103,-0.2028,-1.1199,0.5799,-0.4301,0.4301],[0.23293,0.19528,0.062,0.2386,0.8518,-0.0775,0.104,-0.2058,-1.1199,0.5799,-0.4301,0.4301],[0.2342,0.19765,0.0722,0.2355,0.8373,-0.0826,0.1051,-0.2089,-1.1199,0.5799,-0.4301,0.4301],[0.23549,0.20007,0.0821,0.2325,0.8225,-0.0876,0.1061,-0.2119,-1.1199,0.5799,-0.4301,0.4301],[0.23683,0.20256,0.0916,0.2295,0.8075,-0.0924,0.1072,-0.2151,-1.1199,0.5799,-0.4301,0.4301],[0.2382,0.20514,0.1008,0.2267,0.7922,-0.0971,0.1083,-0.2182,-1.1199,0.5799,-0.4301,0.4301],[0.23964,0.20781,0.1095,0.2239,0.7766,-0.1017,0.1094,-0.2215,-1.1199,0.5799,-0.4301,0.4301],[0.24114,0.21062,0.118,0.2211,0.7607,-0.106,0.1106,-0.2248,-1.1199,0.5799,-0.4301,0.4301],[0.24272,0.21358,0.126,0.2184,0.7444,-0.1101,0.1118,-0.2282,-1.1199,0.5799,-0.4301,0.4301],[0.24442,0.21675,0.1336,0.2158,0.7277,-0.1139,0.1131,-0.2318,-1.1199,0.5799,-0.4301,0.4301],[0.24627,0.22021,0.1407,0.2132,0.7104,-0.1171,0.1145,-0.2356,-1.1199,0.5799,-0.4301,0.4301],[0.24833,0.22406,0.1472,0.2106,0.6925,-0.1197,0.116,-0.2396,-1.1199,0.5799,-0.4301,0.4301],[0.2507,0.22849,0.153,0.208,0.6736,-0.1212,0.1176,-0.2439,-1.1199,0.5799,-0.4301,0.4301],[0.25353,0.23379,0.1574,0.2055,0.6538,-0.1206,0.1195,-0.2488,-1.1199,0.5799,-0.4301,0.4301],[0.25676,0.23981,0.1593,0.2032,0.6349,-0.1168,0.1215,-0.2538,-1.1199,0.5799,-0.4301,0.4301],[0.25969,0.24529,0.1583,0.2012,0.6196,-0.1106,0.1233,-0.258,-1.1199,0.5799,-0.4301,0.4301],[0.26217,0.24992,0.1559,0.1997,0.608,-0.1037,0.1248,-0.2613,-1.1199,0.5799,-0.4301,0.4301],[0.26432,0.25395,0.1529,0.1985,0.5988,-0.0964,0.1261,-0.2641,-1.1199,0.5799,-0.4301,0.4301],[0.26626,0.25757,0.1494,0.1975,0.5912,-0.089,0.1273,-0.2664,-1.1199,0.5799,-0.4301,0.4301],[0.26804,0.2609,0.1458,0.1967,0.5845,-0.0815,0.1284,-0.2685,-1.1199,0.5799,-0.4301,0.4301],[0.26971,0.26402,0.1421,0.1961,0.5787,-0.074,0.1293,-0.2703,-1.1199,0.5799,-0.4301,0.4301],[0.27129,0.26697,0.1383,0.1956,0.5734,-0.0665,0.1302,-0.272,-1.1199,0.5799,-0.4301,0.4301],[0.2728,0.26978,0.1345,0.1953,0.5685,-0.0589,0.1311,-0.2735,-1.1199,0.5799,-0.4301,0.4301],[0.27424,0.27249,0.1307,0.195,0.564,-0.0514,0.1319,-0.2749,-1.1199,0.5799,-0.4301,0.4301],[0.27564,0.27511,0.1269,0.1949,0.5598,-0.0438,0.1327,-0.2763,-1.1199,0.5799,-0.4301,0.4301],[0.27701,0.27765,0.1232,0.1949,0.5557,-0.0362,0.1335,-0.2775,-1.1199,0.5799,-0.4301,0.4301],[0.27834,0.28014,0.1195,0.1949,0.5518,-0.0287,0.1343,-0.2787,-1.1199,0.5799,-0.4301,0.4301],[0.27964,0.28257,0.1159,0.1951,0.5481,-0.0211,0.135,-0.2799,-1.1199,0.5799,-0.4301,0.4301],[0.28092,0.28497,0.1123,0.1953,0.5445,-0.0136,0.1357,-0.2809,-1.1199,0.5799,-0.4301,0.4301],[0.28218,0.28733,0.1088,0.1956,0.5409,-0.006,0.1364,-0.282,-1.1199,0.5799,-0.4301,0.4301],[0.28343,0.28967,0.1054,0.196,0.5374,0.0016,0.1371,-0.283,-1.1199,0.5799,-0.4301,0.4301],[0.28467,0.29198,0.1021,0.1966,0.534,0.0091,0.1378,-0.284,-1.1199,0.5799,-0.4301,0.4301],[0.2859,0.29428,0.0988,0.1972,0.5306,0.0166,0.1384,-0.2849,-1.1199,0.5799,-0.4301,0.4301],[0.28713,0.29657,0.0957,0.1979,0.5273,0.0242,0.1391,-0.2858,-1.1199,0.5799,-0.4301,0.4301],[0.28835,0.29886,0.0926,0.1987,0.524,0.0317,0.1398,-0.2867,-1.1199,0.5799,-0.4301,0.4301],[0.28958,0.30115,0.0896,0.1996,0.5207,0.0392,0.1404,-0.2876,-1.1199,0.5799,-0.4301,0.4301],[0.29081,0.30344,0.0867,0.2006,0.5174,0.0467,0.1411,-0.2885,-1.1199,0.5799,-0.4301,0.4301],[0.29204,0.30575,0.0839,0.2017,0.5142,0.0542,0.1417,-0.2893,-1.1199,0.5799,-0.4301,0.4301],[0.29329,0.30808,0.0812,0.203,0.5109,0.0617,0.1424,-0.2902,-1.1199,0.5799,-0.4301,0.4301],[0.29454,0.31042,0.0786,0.2044,0.5077,0.0692,0.143,-0.291,-1.1199,0.5799,-0.4301,0.4301],[0.29582,0.3128,0.0762,0.2059,0.5045,0.0767,0.1437,-0.2919,-1.1199,0.5799,-0.4301,0.4301],[0.29711,0.31522,0.0738,0.2076,0.5013,0.0842,0.1444,-0.2927,-1.1199,0.5799,-0.4301,0.4301],[0.29843,0.31769,0.0716,0.2095,0.4982,0.0916,0.1451,-0.2936,-1.1199,0.5799,-0.4301,0.4301],[0.29978,0.32021,0.0696,0.2116,0.4951,0.0991,0.1457,-0.2945,-1.1199,0.5799,-0.4301,0.4301],[0.30116,0.3228,0.0677,0.2139,0.4921,0.1065,0.1465,-0.2954,-1.1199,0.5799,-0.4301,0.4301],[0.30259,0.32547,0.066,0.2165,0.4891,0.1139,0.1472,-0.2963,-1.1199,0.5799,-0.4301,0.4301],[0.30408,0.32825,0.0645,0.2193,0.4863,0.1213,0.1479,-0.2973,-1.1199,0.5799,-0.4301,0.4301],[0.30563,0.33115,0.0632,0.2226,0.4835,0.1286,0.1487,-0.2983,-1.1199,0.5799,-0.4301,0.4301],[0.30727,0.33421,0.0622,0.2263,0.481,0.136,0.1495,-0.2994,-1.1199,0.5799,-0.4301,0.4301],[0.30899,0.33743,0.0615,0.2306,0.4787,0.1432,0.1504,-0.3005,-1.1199,0.5799,-0.4301,0.4301],[0.31068,0.34059,0.061,0.2353,0.4765,0.1505,0.1513,-0.3019,-1.1199,0.5799,-0.4301,0.4301],[0.31232,0.34366,0.0606,0.2405,0.4746,0.1578,0.1523,-0.3035,-1.1199,0.5799,-0.4301,0.4301],[0.31393,0.34665,0.0603,0.2461,0.4728,0.1652,0.1533,-0.3052,-1.1199,0.5799,-0.4301,0.4301],[0.31549,0.34958,0.0601,0.2521,0.4712,0.1726,0.1544,-0.307,-1.1199,0.5799,-0.4301,0.4301],[0.31704,0.35247,0.0599,0.2583,0.4697,0.18,0.1555,-0.3089,-1.1199,0.5799,-0.4301,0.4301],[0.31857,0.35533,0.0598,0.2649,0.4684,0.1875,0.1565,-0.3108,-1.1199,0.5799,-0.4301,0.4301],[0.32008,0.35816,0.0596,0.2717,0.4673,0.1949,0.1577,-0.3128,-1.1199,0.5799,-0.4301,0.4301],[0.32159,0.36098,0.0594,0.2788,0.4664,0.2022,0.1588,-0.3149,-1.1199,0.5799,-0.4301,0.4301],[0.3231,0.3638,0.0593,0.2862,0.4657,0.2096,0.1599,-0.3169,-1.1199,0.5799,-0.4301,0.4301],[0.32461,0.36662,0.059,0.2939,0.4652,0.2169,0.161,-0.3189,-1.1199,0.5799,-0.4301,0.4301],[0.32613,0.36946,0.0587,0.3018,0.465,0.2242,0.1621,-0.3209,-1.1199,0.5799,-0.4301,0.4301],[0.32767,0.37233,0.0584,0.3101,0.4651,0.2314,0.1632,-0.3228,-1.1199,0.5799,-0.4301,0.4301],[0.32923,0.37524,0.0579,0.3186,0.4655,0.2385,0.1643,-0.3246,-1.1199,0.5799,-0.4301,0.4301],[0.33081,0.3782,0.0574,0.3274,0.4663,0.2456,0.1654,-0.3264,-1.1199,0.5799,-0.4301,0.4301],[0.33243,0.38123,0.0567,0.3366,0.4676,0.2525,0.1664,-0.328,-1.1199,0.5799,-0.4301,0.4301],[0.33409,0.38434,0.0559,0.3461,0.4693,0.2594,0.1674,-0.3294,-1.1199,0.5799,-0.4301,0.4301],[0.33581,0.38754,0.0548,0.3561,0.4717,0.266,0.1683,-0.3307,-1.1199,0.5799,-0.4301,0.4301],[0.33759,0.39088,0.0536,0.3664,0.4749,0.2725,0.1692,-0.3316,-1.1199,0.5799,-0.4301,0.4301],[0.33946,0.39436,0.0521,0.3772,0.479,0.2786,0.17,-0.3323,-1.1199,0.5799,-0.4301,0.4301],[0.34143,0.39805,0.0502,0.3884,0.4844,0.2845,0.1706,-0.3324,-1.1199,0.5799,-0.4301,0.4301],[0.34353,0.40198,0.0479,0.4003,0.4913,0.2898,0.1711,-0.332,-1.1199,0.5799,-0.4301,0.4301],[0.34579,0.4062,0.0451,0.4127,0.5002,0.2944,0.1714,-0.3307,-1.1199,0.5799,-0.4301,0.4301],[0.34823,0.41076,0.0416,0.4255,0.5118,0.2979,0.1713,-0.3284,-1.1199,0.5799,-0.4301,0.4301],[0.3508,0.41556,0.0375,0.4383,0.5265,0.2999,0.1709,-0.3247,-1.1199,0.5799,-0.4301,0.4301],[0.35337,0.42037,0.0328,0.4501,0.544,0.2999,0.1699,-0.3195,-1.1199,0.5799,-0.4301,0.4301],[0.3556,0.42453,0.0272,0.461,0.5662,0.2977,0.1685,-0.3133,-1.1199,0.5799,-0.4301,0.4301],[0.35744,0.42797,0.0209,0.4715,0.5922,0.294,0.1669,-0.3067,-1.1199,0.5799,-0.4301,0.4301],[0.35905,0.43098,0.0143,0.4818,0.6205,0.2895,0.1652,-0.2999,-1.1199,0.5799,-0.4301,0.4301],[0.36051,0.43371,0.0076,0.4922,0.6505,0.2845,0.1634,-0.293,-1.1199,0.5799,-0.4301,0.4301],[0.36187,0.43625,0.0008,0.5028,0.6821,0.2791,0.1615,-0.286,-1.1199,0.5799,-0.4301,0.4301],[0.36314,0.43863,-0.006,0.5135,0.715,0.2734,0.1596,-0.2789,-1.1199,0.5799,-0.4301,0.4301],[0.36436,0.4409,-0.0128,0.5246,0.7492,0.2674,0.1577,-0.2717,-1.1199,0.5799,-0.4301,0.4301],[0.36553,0.44309,-0.0195,0.536,0.7848,0.2612,0.1557,-0.2644,-1.1199,0.5799,-0.4301,0.4301],[0.36666,0.4452,-0.026,0.5478,0.8217,0.2548,0.1537,-0.2571,-1.1199,0.5799,-0.4301,0.4301],[0.36776,0.44726,-0.0325,0.56,0.86,0.2483,0.1517,-0.2497,-1.1199,0.5799,-0.4301,0.4301],[0.36884,0.44928,-0.0387,0.5727,0.8996,0.2416,0.1496,-0.2423,-1.1199,0.5799,-0.4301,0.4301],[0.3699,0.45126,-0.0447,0.5858,0.9406,0.2347,0.1475,-0.2348,-1.1199,0.5799,-0.4301,0.4301],[0.37094,0.45321,-0.0505,0.5995,0.9831,0.2277,0.1454,-0.2272,-1.1199,0.5799,-0.4301,0.4301],[0.37198,0.45514,-0.056,0.6137,1.027,0.2206,0.1432,-0.2195,-1.1199,0.5799,-0.4316,0.4285],[0.373,0.45705,-0.0613,0.6285,1.0724,0.2134,0.1411,-0.2118,-1.1199,0.5799,-0.4359,0.4242],[0.37402,0.45895,-0.0661,0.6439,1.1194,0.206,0.1389,-0.2041,-1.1199,0.5799,-0.4401,0.42],[0.37503,0.46084,-0.0706,0.66,1.1681,0.1985,0.1367,-0.1962,-1.1199,0.5799,-0.4443,0.4159],[0.37604,0.46273,-0.0747,0.6768,1.2183,0.1909,0.1344,-0.1883,-1.1199,0.5799,-0.4484,0.4118],[0.37705,0.46462,-0.0783,0.6942,1.2703,0.1833,0.1322,-0.1804,-1.1199,0.5799,-0.4524,0.4077],[0.37806,0.46652,-0.0815,0.7124,1.324,0.1755,0.1299,-0.1724,-1.0359,0.5799,-0.4351,0.3825],[0.37908,0.46842,-0.084,0.7314,1.3795,0.1676,0.1276,-0.1643,-0.9817,0.5987,-0.4301,0.3696],[0.38011,0.47033,-0.086,0.7512,1.4369,0.1596,0.1253,-0.1562,-0.9437,0.6213,-0.4301,0.3619],[0.38114,0.47226,-0.0874,0.7718,1.4962,0.1516,0.1229,-0.1481,-0.9089,0.641,-0.4301,0.3542],[0.38218,0.47421,-0.088,0.7933,1.5575,0.1434,0.1206,-0.1399,-0.8765,0.6586,-0.4301,0.3467],[0.38323,0.47617,-0.0879,0.8157,1.6207,0.1352,0.1182,-0.1317,-0.8573,0.6631,-0.4301,0.3393],[0.3843,0.47817,-0.087,0.839,1.686,0.1269,0.1158,-0.1234,-0.8395,0.6665,-0.4301,0.332],[0.38539,0.4802,-0.0853,0.8633,1.7534,0.1185,0.1134,-0.1151,-0.8228,0.6689,-0.4301,0.3248],[0.38649,0.48227,-0.0826,0.8886,1.8229,0.1101,0.111,-0.1067,-0.8073,0.6704,-0.4301,0.3177],[0.38762,0.48438,-0.0789,0.915,1.8946,0.1016,0.1086,-0.0983,-0.7926,0.6713,-0.4301,0.3107],[0.38878,0.48654,-0.0742,0.9424,1.9685,0.0931,0.1062,-0.0899,-0.7788,0.6715,-0.4301,0.3038],[0.38997,0.48876,-0.0684,0.9708,2.0445,0.0845,0.1037,-0.0815,-0.7658,0.6712,-0.4301,0.2971],[0.3912,0.49106,-0.0615,1.0003,2.1227,0.0759,0.1013,-0.0731,-0.7421,0.6592,-0.4187,0.2904],[0.39247,0.49344,-0.0533,1.0309,2.203,0.0673,0.0989,-0.0647,-0.7052,0.6329,-0.3932,0.2839],[0.3938,0.49592,-0.0439,1.0625,2.2853,0.0586,0.0964,-0.0563,-0.6701,0.6092,-0.3698,0.2776],[0.39519,0.49852,-0.0332,1.0951,2.3695,0.05,0.094,-0.048,-0.638,0.5876,-0.3489,0.2713],[0.39666,0.50128,-0.0212,1.1287,2.4553,0.0415,0.0916,-0.0397,-0.6096,0.5688,-0.331,0.2653],[0.39825,0.50424,-0.0079,1.163,2.5425,0.033,0.0892,-0.0315,-0.5831,0.5511,-0.3146,0.2594],[0.39998,0.50747,0.0066,1.1978,2.6302,0.0246,0.0869,-0.0235,-0.5585,0.5346,-0.2995,0.2537],[0.40192,0.5111,0.0221,1.2327,2.7175,0.0165,0.0846,-0.0157,-0.5359,0.5194,-0.2857,0.2483],[0.40421,0.51537,0.038,1.2666,2.8018,0.0088,0.0825,-0.0084,-0.5159,0.5053,-0.2735,0.2433],[0.40738,0.52104,0.0529,1.2967,2.8763,0.0022,0.0806,-0.0021,-0.4994,0.4936,-0.2635,0.239],[0.41458,0.53249,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4941,0.49,-0.2604,0.2376],[0.42603,0.5466,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4941,0.49,-0.2604,0.2376],[0.45248,0.56,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4941,0.49,-0.2604,0.2376],[0.7285,0.56,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4941,0.49,-0.2604,0.2376],[0.74616,0.57655,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4941,0.49,-0.2604,0.2376],[0.75292,0.59165,0.0489,1.2983,2.8827,-0.0006,0.0806,-0.0016,-0.4972,0.4934,-0.2627,0.2386],[0.75557,0.59884,0.0103,1.2619,2.8041,-0.0031,0.0831,-0.0088,-0.5109,0.5087,-0.2731,0.2429],[0.75748,0.60411,-0.0328,1.2204,2.7128,-0.006,0.0861,-0.0174,-0.5277,0.5278,-0.2862,0.2479],[0.75909,0.60855,-0.0759,1.1777,2.6177,-0.0091,0.0893,-0.0264,-0.5462,0.5492,-0.3009,0.2535],[0.76052,0.6125,-0.1174,1.1354,2.5216,-0.0124,0.0926,-0.0358,-0.5662,0.5726,-0.317,0.2592],[0.76184,0.61612,-0.1569,1.0939,2.4259,-0.0157,0.0959,-0.0453,-0.5889,0.5989,-0.3358,0.2653],[0.76306,0.6195,-0.1941,1.0537,2.3312,-0.019,0.0993,-0.055,-0.6139,0.6294,-0.3577,0.2714],[0.76422,0.6227,-0.2289,1.0149,2.2381,-0.0223,0.1027,-0.0647,-0.6406,0.6626,-0.3817,0.2778],[0.76533,0.62576,-0.2612,0.9775,2.1469,-0.0257,0.1061,-0.0745,-0.6694,0.6984,-0.4079,0.2842],[0.7664,0.62871,-0.2911,0.9416,2.0577,-0.0291,0.1096,-0.0843,-0.6942,0.7304,-0.4301,0.2908],[0.76744,0.63157,-0.3187,0.9072,1.9707,-0.0324,0.113,-0.0941,-0.6971,0.7407,-0.4301,0.2975],[0.76845,0.63435,-0.344,0.8742,1.8859,-0.0358,0.1164,-0.1039,-0.7,0.7513,-0.4301,0.3043],[0.76944,0.63708,-0.3671,0.8428,1.8035,-0.0391,0.1197,-0.1137,-0.7084,0.7565,-0.4301,0.3112],[0.77041,0.63975,-0.3882,0.8128,1.7234,-0.0425,0.1231,-0.1234,-0.7271,0.7516,-0.4301,0.3182],[0.77136,0.64239,-0.4073,0.7841,1.6456,-0.0458,0.1265,-0.1331,-0.7467,0.7458,-0.4301,0.3252],[0.77231,0.64501,-0.4245,0.7568,1.5702,-0.0491,0.1298,-0.1428,-0.7675,0.7392,-0.4301,0.3323],[0.77325,0.6476,-0.44,0.7308,1.4971,-0.0523,0.1331,-0.1524,-0.7895,0.7314,-0.4301,0.3395],[0.77419,0.65018,-0.4538,0.7059,1.4263,-0.0556,0.1364,-0.162,-0.8128,0.7223,-0.4301,0.3467],[0.77512,0.65275,-0.466,0.6823,1.3578,-0.0588,0.1396,-0.1715,-0.8378,0.7117,-0.4301,0.354],[0.77606,0.65533,-0.4767,0.6598,1.2916,-0.062,0.1429,-0.181,-0.8646,0.6993,-0.4301,0.3613],[0.777,0.65793,-0.486,0.6383,1.2276,-0.0652,0.146,-0.1904,-0.8937,0.6847,-0.4301,0.3686],[0.77794,0.66054,-0.4939,0.6179,1.1657,-0.0683,0.1492,-0.1997,-0.9255,0.6674,-0.4301,0.376],[0.7789,0.66319,-0.5006,0.5984,1.106,-0.0714,0.1523,-0.209,-0.9606,0.6469,-0.4301,0.3834],[0.77988,0.66588,-0.5061,0.5798,1.0485,-0.0745,0.1554,-0.2181,-0.9997,0.6222,-0.4301,0.3907],[0.78088,0.66862,-0.5104,0.562,0.993,-0.0775,0.1584,-0.2272,-1.0441,0.5924,-0.4301,0.398],[0.7819,0.67145,-0.5136,0.5449,0.9396,-0.0805,0.1613,-0.2362,-1.119,0.5799,-0.4422,0.4175],[0.78296,0.67436,-0.5156,0.5286,0.8882,-0.0834,0.1642,-0.245,-1.0726,0.6045,-0.4301,0.4186],[0.78406,0.67741,-0.5165,0.5129,0.8389,-0.0862,0.167,-0.2538,-1.1199,0.5799,-0.4307,0.4294],[0.78522,0.68062,-0.5163,0.4977,0.7918,-0.089,0.1698,-0.2624,-1.1199,0.5799,-0.4301,0.4301],[0.78647,0.68405,-0.5148,0.4829,0.7468,-0.0917,0.1724,-0.2708,-1.1199,0.5799,-0.4301,0.4301],[0.78783,0.6878,-0.5118,0.4684,0.7044,-0.0943,0.1749,-0.2789,-1.1199,0.5799,-0.4301,0.4301],[0.78936,0.69201,-0.5069,0.4539,0.6651,-0.0966,0.1772,-0.2868,-1.1199,0.5799,-0.4301,0.4301],[0.79115,0.69697,-0.4991,0.4392,0.6304,-0.0987,0.179,-0.2938,-1.1199,0.5799,-0.4301,0.4301],[0.79335,0.70303,-0.4866,0.4242,0.6058,-0.0999,0.18,-0.2991,-1.1199,0.5799,-0.4301,0.4301],[0.79566,0.7094,-0.4681,0.4106,0.5988,-0.0999,0.1794,-0.3003,-1.1199,0.5799,-0.4301,0.4301],[0.79743,0.71427,-0.4472,0.3991,0.6,-0.0995,0.1778,-0.2983,-1.1119,0.588,-0.4301,0.4301],[0.79888,0.71826,-0.426,0.3889,0.604,-0.099,0.1759,-0.2952,-1.1199,0.5799,-0.4301,0.4301],[0.80014,0.72175,-0.4047,0.3796,0.6093,-0.0984,0.1739,-0.2913,-1.1199,0.5799,-0.4301,0.4301],[0.80129,0.72492,-0.3833,0.3708,0.6153,-0.0977,0.1716,-0.287,-1.1199,0.5799,-0.4301,0.4301],[0.80235,0.72785,-0.362,0.3624,0.6217,-0.097,0.1694,-0.2823,-1.1199,0.5799,-0.4301,0.4301],[0.80336,0.73062,-0.3406,0.3544,0.6283,-0.0962,0.167,-0.2775,-1.1199,0.5799,-0.4301,0.4301],[0.80431,0.73325,-0.3193,0.3465,0.6349,-0.0953,0.1646,-0.2725,-1.1199,0.5799,-0.4301,0.4301],[0.80522,0.73577,-0.298,0.3389,0.6414,-0.0944,0.1622,-0.2673,-1.1199,0.5799,-0.4301,0.4301],[0.80611,0.73821,-0.2767,0.3314,0.6477,-0.0935,0.1597,-0.262,-1.1199,0.5799,-0.4301,0.4301],[0.80697,0.74058,-0.2554,0.3241,0.6539,-0.0925,0.1572,-0.2567,-1.1199,0.5799,-0.4301,0.4301],[0.80781,0.7429,-0.2341,0.3169,0.6599,-0.0914,0.1547,-0.2512,-1.1199,0.5799,-0.4301,0.4301],[0.80863,0.74517,-0.2129,0.3099,0.6656,-0.0903,0.1521,-0.2457,-1.1199,0.5799,-0.4301,0.4301],[0.80944,0.74741,-0.1917,0.3029,0.671,-0.0891,0.1496,-0.2401,-1.1199,0.5799,-0.4301,0.4301],[0.81024,0.74961,-0.1705,0.296,0.6762,-0.0879,0.147,-0.2345,-1.1199,0.5799,-0.4301,0.4301],[0.81104,0.7518,-0.1494,0.2892,0.681,-0.0866,0.1444,-0.2289,-1.1199,0.5799,-0.4301,0.4301],[0.81182,0.75397,-0.1284,0.2824,0.6856,-0.0852,0.1418,-0.2232,-1.1199,0.5799,-0.4301,0.4301],[0.81261,0.75613,-0.1074,0.2758,0.6898,-0.0838,0.1392,-0.2175,-1.1199,0.5799,-0.4301,0.4301],[0.81339,0.75828,-0.0864,0.2691,0.6937,-0.0823,0.1366,-0.2118,-1.1199,0.5799,-0.4301,0.4301],[0.81417,0.76044,-0.0656,0.2626,0.6973,-0.0807,0.134,-0.2061,-1.1199,0.5799,-0.4301,0.4301],[0.81496,0.76261,-0.0448,0.256,0.7005,-0.079,0.1313,-0.2003,-1.1199,0.5799,-0.4301,0.4301],[0.81575,0.76479,-0.0241,0.2495,0.7034,-0.0773,0.1287,-0.1946,-1.1199,0.5799,-0.4301,0.4301],[0.81654,0.76699,-0.0035,0.2431,0.706,-0.0755,0.1261,-0.1889,-1.1199,0.5799,-0.4301,0.4301],[0.81735,0.76921,0.0171,0.2366,0.7082,-0.0735,0.1234,-0.1832,-1.1199,0.5799,-0.4301,0.4301],[0.81817,0.77147,0.0375,0.2302,0.7101,-0.0714,0.1208,-0.1775,-1.1199,0.5799,-0.4301,0.4301],[0.81901,0.77377,0.0579,0.2238,0.7117,-0.0692,0.1181,-0.1718,-1.1199,0.5799,-0.4301,0.4301],[0.81986,0.77613,0.0782,0.2175,0.7129,-0.0669,0.1155,-0.1662,-1.1199,0.5799,-0.4301,0.4301],[0.82074,0.77855,0.0983,0.2111,0.7138,-0.0644,0.1128,-0.1606,-1.1199,0.5799,-0.4301,0.4301],[0.82165,0.78106,0.1184,0.2047,0.7144,-0.0616,0.1102,-0.1551,-1.1199,0.5799,-0.4301,0.4301],[0.82259,0.78366,0.1383,0.1983,0.7147,-0.0587,0.1075,-0.1496,-1.1199,0.5799,-0.4301,0.4301],[0.82358,0.78639,0.1581,0.192,0.7147,-0.0555,0.1049,-0.1443,-1.1199,0.5799,-0.4301,0.4301],[0.82463,0.78928,0.1778,0.1855,0.7144,-0.0519,0.1022,-0.1391,-1.1199,0.5799,-0.4301,0.4301],[0.82575,0.79238,0.1974,0.1791,0.7139,-0.0479,0.0996,-0.1341,-1.1199,0.5799,-0.4301,0.4301],[0.82699,0.79578,0.2168,0.1725,0.713,-0.0433,0.0971,-0.1294,-1.1199,0.5799,-0.4301,0.4301],[0.82837,0.79961,0.2359,0.1659,0.712,-0.0378,0.0946,-0.1251,-1.1199,0.5799,-0.4301,0.4301],[0.83001,0.80413,0.2546,0.1592,0.7108,-0.0309,0.0922,-0.1216,-1.1199,0.5799,-0.4301,0.4301],[0.83212,0.80993,0.2716,0.1525,0.7096,-0.0215,0.0902,-0.12,-1.1199,0.5799,-0.4301,0.4301],[0.83443,0.81631,0.2817,0.1473,0.7092,-0.0094,0.0894,-0.1221,-1.1199,0.5799,-0.4301,0.4301],[0.83613,0.82101,0.2846,0.1443,0.7098,0.0014,0.0895,-0.1263,-1.1199,0.5799,-0.4301,0.4301],[0.83753,0.82486,0.2844,0.1424,0.7107,0.0112,0.0901,-0.1311,-1.1199,0.5799,-0.4301,0.4301],[0.83875,0.82823,0.2825,0.1412,0.7118,0.0205,0.0908,-0.1363,-1.1199,0.5799,-0.4301,0.4301],[0.83987,0.83131,0.2793,0.1403,0.7129,0.0293,0.0917,-0.1416,-1.1199,0.5799,-0.4841,0.376],[0.84091,0.83417,0.2752,0.1398,0.714,0.0379,0.0927,-0.1471,-1.1199,0.5799,-0.4856,0.3746],[0.84189,0.83689,0.2704,0.1395,0.7152,0.0463,0.0938,-0.1527,-1.1199,0.5799,-0.4872,0.373],[0.84284,0.83949,0.265,0.1394,0.7162,0.0545,0.0949,-0.1583,-1.1199,0.5799,-0.4887,0.3715],[0.84375,0.84201,0.259,0.1394,0.7173,0.0626,0.096,-0.164,-1.1199,0.5799,-0.4902,0.37],[0.84464,0.84446,0.2526,0.1397,0.7182,0.0706,0.0972,-0.1697,-1.1199,0.5799,-0.4917,0.3685],[0.84551,0.84687,0.2457,0.1401,0.7191,0.0784,0.0985,-0.1754,-1.1199,0.5799,-0.4925,0.3677],[0.84637,0.84924,0.2384,0.1406,0.7199,0.0861,0.0997,-0.1812,-1.1199,0.5799,-0.493,0.3671],[0.84722,0.85159,0.2307,0.1412,0.7207,0.0938,0.101,-0.1869,-1.1199,0.5799,-0.4936,0.3665],[0.84807,0.85392,0.2226,0.142,0.7214,0.1014,0.1023,-0.1927,-1.1199,0.5799,-0.4942,0.366],[0.84892,0.85626,0.2143,0.1429,0.722,0.1089,0.1036,-0.1984,-1.1199,0.5799,-0.4948,0.3654],[0.84977,0.85861,0.2056,0.144,0.7226,0.1163,0.1049,-0.2041,-1.1199,0.5799,-0.4953,0.3648],[0.85062,0.86097,0.1965,0.1452,0.7233,0.1237,0.1063,-0.2097,-1.1199,0.5799,-0.496,0.3641],[0.85149,0.86337,0.1872,0.1465,0.7239,0.131,0.1076,-0.2153,-1.1199,0.5799,-0.4966,0.3635],[0.85238,0.86581,0.1776,0.148,0.7246,0.1382,0.109,-0.2209,-1.1199,0.5799,-0.4974,0.3628],[0.85329,0.86831,0.1677,0.1497,0.7254,0.1454,0.1103,-0.2264,-1.1199,0.5799,-0.4981,0.3621],[0.85422,0.87089,0.1575,0.1516,0.7264,0.1525,0.1117,-0.2317,-1.1199,0.5799,-0.4989,0.3612],[0.85519,0.87357,0.147,0.1537,0.7277,0.1596,0.113,-0.237,-1.1199,0.5799,-0.4998,0.3604],[0.85621,0.87639,0.1362,0.1561,0.7294,0.1665,0.1143,-0.2421,-1.1199,0.5799,-0.5007,0.3595],[0.8573,0.87938,0.1252,0.1589,0.7318,0.1734,0.1156,-0.2469,-1.1199,0.5799,-0.5018,0.3583],[0.85848,0.88263,0.1139,0.1621,0.7351,0.1801,0.1169,-0.2515,-1.1199,0.5799,-0.5032,0.3569],[0.85979,0.88624,0.1024,0.1661,0.7399,0.1866,0.118,-0.2556,-1.1199,0.5799,-0.5049,0.3553],[0.86131,0.89045,0.0909,0.171,0.7475,0.1928,0.1191,-0.2589,-1.1199,0.5799,-0.5071,0.3531],[0.86324,0.89578,0.0799,0.178,0.7606,0.1982,0.1199,-0.2605,-1.1199,0.5799,-0.5102,0.35],[0.86567,0.90247,0.0724,0.1887,0.7874,0.2007,0.1198,-0.2578,-1.1199,0.5799,-0.5151,0.345],[0.86752,0.90756,0.0692,0.2006,0.8265,0.1988,0.1191,-0.252,-1.1199,0.5799,-0.521,0.3392],[0.86897,0.91156,0.0682,0.2129,0.869,0.1953,0.1182,-0.2453,-1.1199,0.5799,-0.5265,0.3336],[0.87021,0.91499,0.0686,0.2255,0.9135,0.1911,0.1172,-0.2382,-1.1199,0.5799,-0.5315,0.3286],[0.87134,0.91809,0.0703,0.2388,0.9598,0.1863,0.1162,-0.2309,-1.1199,0.5799,-0.5362,0.324],[0.87238,0.92096,0.0731,0.2528,1.0078,0.1811,0.1151,-0.2234,-1.1199,0.5799,-0.5403,0.3198],[0.87336,0.92366,0.077,0.2675,1.0574,0.1756,0.1139,-0.2158,-1.1199,0.5799,-0.4301,0.4301],[0.87429,0.92624,0.0821,0.2832,1.1086,0.17,0.1128,-0.208,-1.1199,0.5799,-0.4301,0.4301],[0.87519,0.92873,0.0884,0.2998,1.1614,0.1641,0.1116,-0.2001,-1.1199,0.5799,-0.4301,0.4301],[0.87607,0.93115,0.0959,0.3174,1.216,0.158,0.1103,-0.1921,-1.1199,0.5799,-0.439,0.4211],[0.87693,0.93351,0.1048,0.3361,1.2721,0.1518,0.1091,-0.1841,-1.1199,0.5799,-0.431,0.4292],[0.87777,0.93584,0.1151,0.356,1.33,0.1455,0.1078,-0.1759,-1.1199,0.5799,-0.4453,0.4149],[0.8786,0.93813,0.1268,0.3771,1.3896,0.139,0.1065,-0.1677,-1.0989,0.5799,-0.4527,0.3968],[0.87943,0.94041,0.14,0.3995,1.451,0.1324,0.1053,-0.1593,-1.0092,0.5799,-0.4414,0.3627],[0.88025,0.94267,0.1549,0.4234,1.5141,0.1257,0.1039,-0.1509,-0.9312,0.5799,-0.4319,0.3328],[0.88107,0.94493,0.1716,0.4486,1.579,0.1189,0.1026,-0.1425,-0.8752,0.5925,-0.4301,0.3126],[0.88189,0.9472,0.19,0.4754,1.6457,0.112,0.1013,-0.1339,-0.8284,0.6064,-0.4301,0.296],[0.88272,0.94948,0.2103,0.5039,1.7142,0.1051,0.0999,-0.1254,-0.7905,0.6145,-0.4301,0.2809],[0.88355,0.95177,0.2327,0.534,1.7845,0.098,0.0986,-0.1167,-0.7662,0.6118,-0.4301,0.2672],[0.88439,0.9541,0.2572,0.5659,1.8566,0.0909,0.0972,-0.108,-0.7448,0.6086,-0.4301,0.2548],[0.88525,0.95646,0.2838,0.5997,1.9305,0.0837,0.0958,-0.0993,-0.7252,0.6057,-0.4301,0.2434],[0.88612,0.95887,0.3128,0.6354,2.0061,0.0764,0.0944,-0.0905,-0.7006,0.5963,-0.4232,0.233],[0.88702,0.96133,0.3442,0.6732,2.0834,0.0691,0.093,-0.0817,-0.6603,0.5699,-0.399,0.2235],[0.88794,0.96387,0.378,0.7129,2.1623,0.0618,0.0916,-0.0729,-0.6234,0.546,-0.377,0.2147],[0.8889,0.96649,0.4143,0.7549,2.2428,0.0544,0.0902,-0.0641,-0.5896,0.524,-0.3568,0.2067],[0.88995,0.96922,0.4533,0.7989,2.3246,0.047,0.0888,-0.0553,-0.5585,0.5038,-0.3384,0.1992],[0.8911,0.97209,0.4947,0.845,2.4075,0.0396,0.0874,-0.0465,-0.53,0.4853,-0.3214,0.1923],[0.89238,0.97514,0.5386,0.8931,2.4914,0.0322,0.086,-0.0378,-0.5029,0.4691,-0.3059,0.186],[0.89387,0.97843,0.5849,0.9431,2.5756,0.0249,0.0847,-0.0292,-0.4782,0.454,-0.2916,0.1801],[0.89564,0.98206,0.633,0.9944,2.6594,0.0177,0.0833,-0.0207,-0.4558,0.4401,-0.2786,0.1748],[0.89792,0.98624,0.6822,1.0462,2.7414,0.0108,0.082,-0.0126,-0.4356,0.4274,-0.2668,0.1699],[0.90133,0.99144,0.73,1.096,2.818,0.0043,0.0808,-0.005,-0.4181,0.4163,-0.2566,0.1657],[0.91402,1.0,0.7634,1.1305,2.8699,0.0,0.08,0.0,-0.407,0.4091,-0.2501,0.1629],[2,1,0.6985,1.3065,2.8161,0.0,0.08,0.0,-0.4172,0.4195,-0.2652,0.1582],[2,1,0.5941,1.5363,2.7293,0.0,0.08,0.0,-0.4267,0.4273,-0.2828,0.1493],[2,1,0.4526,1.7838,2.6105,0.0,0.08,0.0,-0.4515,0.4468,-0.2988,0.1558],[2,1,0.2731,2.0327,2.4566,0.0,0.08,0.0,-0.4864,0.4767,-0.3108,0.1765],[2,1,0.0458,2.2808,2.2532,0.0,0.08,0.0,-0.5218,0.5152,-0.3269,0.1978],[2,1,-0.24,2.5182,1.9799,0.0,0.08,0.0,-0.5477,0.549,-0.3378,0.2172],[2,1,-0.6125,2.7311,1.5871,0.0,0.08,0.0,-0.5753,0.5845,-0.3506,0.2363]],"far":{"cols":16,"w":512,"h":288,"span":[[0.7881,1.3594],[0.7866,1.3662],[0.7842,1.3809],[0.7812,1.3984],[0.7764,1.4189],[0.772,1.4424],[0.7671,1.4678],[0.7627,1.4971],[0.7578,1.5273],[0.7529,1.5615],[0.748,1.5996],[0.7437,1.6406],[0.7368,1.6855],[0.7319,1.7354],[0.7275,1.7891],[0.7227,1.8486],[0.7158,1.915],[0.7104,1.9893],[0.7056,2.0703],[0.7007,2.1426],[0.6958,2.1797],[0.6909,2.25],[0.6846,2.3105],[0.6802,2.3418],[0.6758,2.377],[0.6724,2.4824],[0.6685,2.5156],[0.6646,2.5449],[0.6587,2.5723],[0.6558,2.6133],[0.6528,2.6426],[0.6475,2.6504],[0.645,2.6602],[0.6421,2.6777],[0.6382,2.6934],[0.6367,2.707],[0.6343,2.7207],[0.6294,2.7344],[0.6279,2.748],[0.625,2.6289],[0.6289,2.6367],[0.623,2.7031],[0.6255,2.7715],[0.6182,2.8438],[0.6167,2.918],[0.6182,2.998],[0.6147,3.082],[0.6167,3.168],[0.6128,3.166],[0.6123,3.168],[0.6162,3.1602],[0.6143,3.0469],[0.6118,2.9863],[0.6138,2.6992],[0.6147,2.7012],[0.6128,2.7363],[0.6138,2.8164],[0.6133,2.8848],[0.6113,2.8652],[0.6133,2.7402],[0.6147,2.7773],[0.6108,2.8164],[0.6128,2.8574],[0.6143,2.9043],[0.604,2.8809],[0.6074,2.8535],[0.6074,2.8438],[0.6104,3.0098],[0.6074,2.748],[0.6079,2.7012],[0.605,2.7754],[0.5928,2.6191],[0.5986,2.6055],[0.5879,2.6387],[0.5913,2.6602],[0.5845,2.6836],[0.5889,2.5312],[0.583,2.5137],[0.5928,2.498],[0.5869,2.4961],[0.5806,2.5469],[0.5752,2.5801],[0.5796,2.5234],[0.5786,2.5371],[0.5747,2.5625],[0.5732,2.3594],[0.5737,2.3711],[0.5718,2.3848],[0.5684,2.3984],[0.5674,2.4023],[0.5723,2.3828],[0.5718,2.3887],[0.5698,2.3984],[0.5684,2.4043],[0.5684,2.4102],[0.5674,2.416],[0.5669,2.4199],[0.5669,2.4258],[0.5679,2.4297],[0.5688,2.4336],[0.5664,2.4355],[0.5649,2.4375],[0.5654,2.4395],[0.5659,2.4375],[0.5679,2.4336],[0.5703,2.4316],[0.5723,2.4258],[0.5737,2.4473],[0.5771,2.4707],[0.5791,2.4961],[0.5815,2.5195],[0.5874,2.543],[0.582,2.5625],[0.5938,2.584],[0.5889,2.6016],[0.6011,2.6191],[0.5962,2.6309],[0.5991,2.6426],[0.6035,2.6504],[0.605,2.6504],[0.6079,2.6504],[0.6147,2.6426],[0.6172,2.6309],[0.6196,2.6113],[0.6245,2.582],[0.626,2.543],[0.6304,2.4922],[0.6353,2.4297],[0.6377,2.3555],[0.6396,2.3203],[0.6431,2.2949],[0.644,2.3105],[0.6455,2.1953],[0.6489,2.1562],[0.6514,2.0527],[0.6558,1.9609],[0.6567,1.8779],[0.6582,1.8037],[0.6621,1.793],[0.6665,1.7988],[0.6719,1.7998],[0.6768,1.8135],[0.6797,1.8525],[0.6831,1.8896],[0.6855,1.9385],[0.6924,2.0527],[0.6948,2.0117],[0.6978,1.9189],[0.6997,1.9111],[0.7036,1.8799],[0.71,1.8779],[0.7144,1.8867],[0.7183,1.9688],[0.7217,1.916],[0.7256,1.8994],[0.7295,1.8809],[0.7329,1.8545],[0.7383,1.8076],[0.7466,1.751],[0.7495,1.7031],[0.7529,1.6553],[0.7598,1.6113],[0.7637,1.5723],[0.7661,1.5361],[0.7754,1.5039],[0.7759,1.4746],[0.7798,1.4482],[0.7871,1.4238],[0.7778,1.4023],[0.7935,1.3838],[0.7871,1.3682],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7871,1.3672],[0.7925,1.3838],[0.7861,1.4053],[0.7837,1.4287],[0.7808,1.457],[0.7754,1.4883],[0.7651,1.5234],[0.7598,1.5615],[0.7686,1.6045],[0.7671,1.6514],[0.7725,1.7041],[0.7397,1.7598],[0.7793,1.8271],[0.7734,1.877],[0.7666,1.917],[0.7598,1.9219],[0.7563,1.9424],[0.7534,1.9404],[0.7402,1.9678],[0.7358,1.9795],[0.7383,1.9473],[0.7451,2.0508],[0.7554,2.1699],[0.7324,2.3066],[0.7451,2.4668],[0.7427,2.6582],[0.7319,2.8867],[0.7305,3.166],[0.7261,3.4785],[0.7217,3.7129],[0.7139,3.8535],[0.71,3.7988],[0.7021,1.917],[0.6963,1.9736],[0.6987,1.9834],[0.6899,1.9648],[0.6904,1.9346],[0.6606,1.9014],[0.6353,1.8887],[0.6362,1.8721],[0.6504,1.8535],[0.6499,1.833],[0.6621,1.8457],[0.6509,1.8682],[0.6475,1.8906],[0.688,1.915],[0.6919,1.9404],[0.6865,1.9658],[0.6943,1.9932],[0.6899,2.0215],[0.6963,2.0527],[0.6982,2.084],[0.6953,2.1172],[0.6899,2.1504],[0.6865,2.1875],[0.6816,2.2266],[0.6772,2.2656],[0.6758,2.3086],[0.6709,2.3535],[0.667,3.125],[0.6611,3.0918],[0.6572,4.1914],[0.6562,4.043],[0.647,5.8398],[0.6421,6.0391],[0.6406,6.1289],[0.6357,6.1523],[0.6304,6.1094],[0.627,4.3672],[0.623,4.6094],[0.6226,3.3203],[0.7505,3.2969],[0.7603,3.3516],[0.7661,3.3867],[0.772,3.4121],[0.7783,3.7793],[0.7832,3.8027],[0.8037,3.8223],[0.8076,3.8398],[0.8301,3.8555],[0.8296,3.8633],[0.8477,3.8652],[0.8486,3.8652],[0.8608,3.8613],[0.9194,1477.0],[0.8896,3.8496],[0.8984,3.8398],[0.897,3.8281],[0.897,3.8164],[0.8818,3.8047],[0.8818,3.7949],[0.8813,3.7793],[0.8877,3.7539],[0.8638,3.7344],[0.8745,3.8242],[0.8662,3.9688],[0.8706,4.6641],[0.8638,4.6484],[0.8521,4.3125],[0.854,4.0469],[0.8633,3.5273],[0.8604,3.5098],[0.856,5.5977],[0.8618,4.7344],[0.8594,4.6172],[0.8604,4.0391],[0.8511,3.5508],[0.8594,3.1777],[0.8623,2.8848],[0.8794,2.7676],[0.8701,2.7988],[0.874,2.8789],[0.8779,2.6758],[0.8701,2.5859],[0.8555,2.4707],[0.8628,2.3301],[0.8613,2.1992],[0.8452,2.0859],[0.8506,1.9873],[0.8438,1.9014],[0.8374,1.8252],[0.8442,1.7578],[0.8423,1.6982],[0.8369,1.6445],[0.8442,1.5977],[0.8359,1.5547],[0.8433,1.5156],[0.8364,1.4805],[0.8394,1.4492],[0.8379,1.4219],[0.8296,1.3984],[0.8418,1.3838],[0.8306,1.3682],[0.7998,1.3447],[0.7993,1.3154],[0.8076,1.2812],[0.8096,1.2412],[0.8262,1.2393],[0.8384,1.2832]]}}`),tall:JSON.parse(`{"n":[108,86],"ar":0.62,"fx":0.5,"d":3.15,"pitch":[0.3991,0.4788,0.5701,0.6684,0.7734,0.8843,1.0],"frames":[[0.10405,0.0,-1.0992,1.4784,2.5998,0.0,0.08,0.0,-0.3303,0.3255,-0.5423,0.5153],[0.13155,0.01448,-1.0832,1.4355,2.5563,0.0031,0.0797,-0.0026,-0.3375,0.3316,-0.5547,0.5245],[0.14001,0.02477,-1.0538,1.3614,2.4805,0.0086,0.0792,-0.0074,-0.3508,0.3429,-0.5776,0.5413],[0.14579,0.03337,-1.0191,1.2798,2.3956,0.0146,0.0787,-0.013,-0.3668,0.3568,-0.6056,0.5615],[0.15034,0.04105,-0.9812,1.197,2.3076,0.0208,0.0782,-0.0191,-0.3849,0.3727,-0.6376,0.5842],[0.15421,0.04815,-0.9414,1.1155,2.2192,0.027,0.0777,-0.0255,-0.4046,0.3904,-0.6732,0.609],[0.1578,0.05486,-0.9002,1.037,2.1318,0.033,0.0772,-0.0321,-0.4266,0.4104,-0.7134,0.6365],[0.16124,0.0613,-0.8581,0.962,2.0463,0.0388,0.0769,-0.039,-0.4527,0.4333,-0.7604,0.6687],[0.16458,0.06755,-0.8155,0.8909,1.9634,0.0443,0.0765,-0.046,-0.461,0.4582,-0.7955,0.687],[0.16786,0.07367,-0.7725,0.8242,1.8835,0.0493,0.0763,-0.0532,-0.461,0.461,-0.8076,0.6794],[0.17109,0.07971,-0.7294,0.7617,1.8069,0.054,0.0761,-0.0605,-0.461,0.461,-0.8189,0.6681],[0.1743,0.08571,-0.6863,0.7037,1.734,0.058,0.0761,-0.0679,-0.461,0.461,-0.832,0.655],[0.17751,0.0917,-0.6434,0.6502,1.6651,0.0614,0.0761,-0.0754,-0.461,0.461,-0.847,0.64],[0.18072,0.09771,-0.601,0.6012,1.6005,0.064,0.0763,-0.0829,-0.461,0.461,-0.8643,0.6227],[0.18396,0.10375,-0.559,0.5568,1.5407,0.0657,0.0767,-0.0904,-0.461,0.461,-0.8841,0.603],[0.18721,0.10983,-0.5179,0.5172,1.4863,0.0664,0.0772,-0.0979,-0.461,0.461,-0.9063,0.5808],[0.19047,0.11593,-0.4778,0.4825,1.4379,0.0658,0.0779,-0.1053,-0.461,0.461,-0.9302,0.5568],[0.19372,0.12201,-0.439,0.453,1.3962,0.0639,0.0787,-0.1124,-0.461,0.461,-0.9279,0.5592],[0.19693,0.12801,-0.402,0.4288,1.3618,0.0606,0.0798,-0.1191,-0.461,0.461,-0.9234,0.5636],[0.19994,0.13362,-0.3664,0.4093,1.3344,0.0557,0.0811,-0.1254,-0.461,0.461,-0.9196,0.5675],[0.2026,0.13859,-0.3319,0.3928,1.3113,0.0495,0.0823,-0.1312,-0.461,0.461,-0.916,0.571],[0.20503,0.14314,-0.2985,0.3784,1.2906,0.0426,0.0836,-0.1367,-0.461,0.461,-0.9126,0.5744],[0.20729,0.14737,-0.2661,0.3656,1.2714,0.0351,0.0849,-0.142,-0.461,0.461,-0.9094,0.5777],[0.20944,0.15137,-0.2347,0.354,1.2531,0.0272,0.0863,-0.1471,-0.461,0.461,-0.9062,0.5808],[0.21149,0.1552,-0.2043,0.3434,1.2352,0.0191,0.0876,-0.1521,-0.461,0.461,-0.903,0.5841],[0.21347,0.1589,-0.1747,0.3336,1.2175,0.0108,0.0889,-0.157,-0.461,0.461,-0.8998,0.5873],[0.21539,0.1625,-0.1461,0.3244,1.1998,0.0023,0.0903,-0.1618,-0.461,0.461,-0.8965,0.5905],[0.21728,0.16603,-0.1183,0.3159,1.1819,-0.0062,0.0917,-0.1666,-0.461,0.461,-0.8932,0.5939],[0.21913,0.1695,-0.0913,0.3078,1.1638,-0.0148,0.093,-0.1713,-0.461,0.461,-0.8897,0.5973],[0.22097,0.17293,-0.0651,0.3002,1.1453,-0.0234,0.0945,-0.1759,-0.461,0.461,-0.8862,0.6008],[0.2228,0.17635,-0.0397,0.293,1.1264,-0.032,0.0959,-0.1806,-0.461,0.461,-0.8826,0.6045],[0.22463,0.17977,-0.0151,0.2862,1.1071,-0.0406,0.0973,-0.1852,-0.461,0.461,-0.8788,0.6083],[0.22647,0.1832,0.0087,0.2796,1.0872,-0.0492,0.0988,-0.1898,-0.461,0.461,-0.8748,0.6123],[0.22832,0.18667,0.0317,0.2734,1.0668,-0.0576,0.1003,-0.1945,-0.461,0.461,-0.8706,0.6164],[0.23021,0.1902,0.0539,0.2674,1.0459,-0.066,0.1018,-0.1992,-0.461,0.461,-0.8663,0.6208],[0.23214,0.1938,0.0752,0.2617,1.0244,-0.0742,0.1034,-0.2039,-0.461,0.461,-0.8617,0.6253],[0.23412,0.19751,0.0958,0.2562,1.0022,-0.0823,0.105,-0.2087,-0.461,0.461,-0.8569,0.6301],[0.23618,0.20136,0.1155,0.2508,0.9793,-0.0901,0.1067,-0.2136,-0.461,0.461,-0.8519,0.6352],[0.23835,0.2054,0.1343,0.2457,0.9558,-0.0976,0.1084,-0.2186,-0.461,0.461,-0.8466,0.6405],[0.24065,0.20971,0.1521,0.2407,0.9313,-0.1047,0.1102,-0.2237,-0.461,0.461,-0.8409,0.6462],[0.24316,0.21441,0.169,0.2358,0.9059,-0.1112,0.1122,-0.2292,-0.461,0.461,-0.835,0.6521],[0.24599,0.21968,0.1846,0.2309,0.8793,-0.1167,0.1143,-0.235,-0.461,0.461,-0.8287,0.6584],[0.24934,0.22594,0.1986,0.2261,0.8509,-0.1205,0.1167,-0.2415,-0.461,0.461,-0.822,0.6651],[0.25372,0.23414,0.2093,0.2213,0.8203,-0.1205,0.1196,-0.2491,-0.461,0.461,-0.8152,0.6719],[0.25897,0.24394,0.211,0.2169,0.7928,-0.1124,0.1229,-0.257,-0.461,0.461,-0.8101,0.6769],[0.26303,0.25154,0.2054,0.2138,0.7759,-0.1009,0.1254,-0.2625,-0.461,0.461,-0.8079,0.6791],[0.2663,0.25765,0.1976,0.2117,0.7646,-0.0888,0.1273,-0.2665,-0.461,0.461,-0.807,0.68],[0.26914,0.26296,0.1887,0.2102,0.756,-0.0766,0.129,-0.2697,-0.461,0.461,-0.8068,0.6803],[0.27172,0.26777,0.1795,0.2092,0.7491,-0.0644,0.1305,-0.2724,-0.461,0.461,-0.8069,0.6801],[0.27411,0.27224,0.17,0.2085,0.743,-0.0521,0.1319,-0.2748,-0.461,0.461,-0.8072,0.6798],[0.27638,0.27648,0.1604,0.2082,0.7376,-0.0398,0.1332,-0.277,-0.461,0.461,-0.8077,0.6794],[0.27855,0.28054,0.1509,0.2082,0.7326,-0.0274,0.1344,-0.2789,-0.461,0.461,-0.8082,0.6789],[0.28066,0.28448,0.1414,0.2084,0.7277,-0.0151,0.1356,-0.2807,-0.461,0.461,-0.8087,0.6784],[0.28272,0.28832,0.132,0.209,0.723,-0.0028,0.1367,-0.2824,-0.461,0.461,-0.8091,0.6779],[0.28474,0.2921,0.1228,0.2098,0.7184,0.0095,0.1378,-0.284,-0.461,0.461,-0.8096,0.6775],[0.28674,0.29585,0.1137,0.211,0.7137,0.0218,0.1389,-0.2855,-0.461,0.461,-0.81,0.6771],[0.28874,0.29959,0.1048,0.2125,0.709,0.0341,0.14,-0.287,-0.461,0.461,-0.8103,0.6767],[0.29075,0.30333,0.0962,0.2143,0.7042,0.0464,0.141,-0.2884,-0.461,0.461,-0.8105,0.6765],[0.29277,0.30711,0.0878,0.2165,0.6994,0.0586,0.1421,-0.2898,-0.461,0.461,-0.8107,0.6763],[0.29482,0.31095,0.0798,0.2191,0.6945,0.0709,0.1432,-0.2912,-0.461,0.461,-0.8108,0.6762],[0.29692,0.31487,0.0721,0.2223,0.6895,0.0831,0.1443,-0.2926,-0.461,0.461,-0.8109,0.6762],[0.29909,0.31892,0.0648,0.2259,0.6845,0.0953,0.1454,-0.294,-0.461,0.461,-0.8108,0.6762],[0.30134,0.32313,0.0579,0.2303,0.6795,0.1074,0.1465,-0.2955,-0.461,0.461,-0.8107,0.6763],[0.30372,0.32758,0.0517,0.2356,0.6746,0.1195,0.1477,-0.297,-0.461,0.461,-0.8106,0.6764],[0.30627,0.33235,0.0463,0.242,0.6699,0.1316,0.149,-0.2987,-0.461,0.461,-0.8106,0.6764],[0.30905,0.33754,0.0418,0.25,0.6656,0.1434,0.1504,-0.3006,-0.461,0.461,-0.8107,0.6763],[0.31179,0.34265,0.0381,0.2596,0.6616,0.1554,0.152,-0.3029,-0.461,0.461,-0.811,0.676],[0.31441,0.34756,0.0347,0.2704,0.6579,0.1675,0.1536,-0.3057,-0.461,0.461,-0.8115,0.6756],[0.31696,0.35232,0.0315,0.2823,0.6545,0.1797,0.1554,-0.3088,-0.461,0.461,-0.8122,0.6749],[0.31946,0.35699,0.0286,0.2951,0.6514,0.1918,0.1572,-0.312,-0.461,0.461,-0.8131,0.6739],[0.32193,0.36162,0.0257,0.3088,0.6487,0.2039,0.159,-0.3153,-0.461,0.461,-0.8144,0.6727],[0.32441,0.36624,0.0228,0.3233,0.6464,0.2159,0.1609,-0.3186,-0.461,0.461,-0.816,0.671],[0.3269,0.3709,0.0199,0.3386,0.6447,0.2278,0.1627,-0.3218,-0.461,0.461,-0.818,0.669],[0.32944,0.37564,0.017,0.3548,0.6437,0.2395,0.1645,-0.3249,-0.461,0.461,-0.8206,0.6665],[0.33205,0.38052,0.0138,0.3718,0.6435,0.2509,0.1662,-0.3276,-0.461,0.461,-0.8236,0.6635],[0.33476,0.38559,0.0105,0.3897,0.6446,0.262,0.1678,-0.33,-0.461,0.461,-0.8273,0.6598],[0.33763,0.39094,0.0068,0.4087,0.6472,0.2726,0.1692,-0.3317,-0.461,0.461,-0.8317,0.6554],[0.34071,0.3967,0.0027,0.4289,0.6522,0.2824,0.1704,-0.3324,-0.461,0.461,-0.8369,0.6501],[0.34409,0.40303,-0.0022,0.4505,0.6608,0.291,0.1712,-0.3318,-0.461,0.461,-0.8433,0.6438],[0.34791,0.41015,-0.008,0.4734,0.6748,0.2976,0.1714,-0.3288,-0.461,0.461,-0.8507,0.6363],[0.3521,0.41799,-0.0148,0.4961,0.6966,0.3002,0.1704,-0.3223,-0.461,0.461,-0.8589,0.6282],[0.35593,0.42516,-0.0228,0.5161,0.7299,0.2971,0.1683,-0.3122,-0.461,0.461,-0.8677,0.6193],[0.35885,0.4306,-0.0323,0.5349,0.775,0.2901,0.1654,-0.3008,-0.461,0.461,-0.8776,0.6095],[0.36129,0.43516,-0.042,0.5535,0.8259,0.2815,0.1624,-0.289,-0.461,0.461,-0.8873,0.5998],[0.36346,0.43923,-0.0517,0.5724,0.8808,0.2718,0.1591,-0.277,-0.461,0.461,-0.8931,0.594],[0.36547,0.44299,-0.061,0.5921,0.9393,0.2615,0.1558,-0.2648,-0.461,0.461,-0.8986,0.5885],[0.36737,0.44653,-0.0698,0.6125,1.0013,0.2507,0.1524,-0.2524,-0.461,0.461,-0.9041,0.5829],[0.36919,0.44992,-0.0781,0.634,1.0667,0.2394,0.1489,-0.2398,-0.461,0.461,-0.9096,0.5775],[0.37095,0.45322,-0.0856,0.6567,1.1355,0.2277,0.1454,-0.2272,-0.461,0.461,-0.915,0.5721],[0.37267,0.45643,-0.0921,0.6806,1.2078,0.2157,0.1418,-0.2143,-0.461,0.461,-0.9203,0.5667],[0.37437,0.45961,-0.0977,0.7059,1.2838,0.2034,0.1381,-0.2013,-0.461,0.461,-0.9256,0.5615],[0.37605,0.46276,-0.1021,0.7327,1.3636,0.1909,0.1344,-0.1882,-0.461,0.461,-0.9307,0.5563],[0.37773,0.4659,-0.1051,0.7611,1.4472,0.178,0.1306,-0.175,-0.461,0.461,-0.9358,0.5512],[0.37942,0.46905,-0.1066,0.7913,1.5348,0.1649,0.1268,-0.1617,-0.461,0.461,-0.9408,0.5462],[0.38112,0.47223,-0.1064,0.8232,1.6265,0.1517,0.123,-0.1482,-0.461,0.461,-0.9235,0.5636],[0.38285,0.47546,-0.1044,0.8571,1.7225,0.1382,0.1191,-0.1346,-0.461,0.461,-0.8916,0.5955],[0.38461,0.47875,-0.1002,0.893,1.8228,0.1245,0.1152,-0.121,-0.461,0.461,-0.865,0.6221],[0.38641,0.48212,-0.0938,0.931,1.9276,0.1107,0.1112,-0.1073,-0.461,0.457,-0.8393,0.6413],[0.38828,0.48561,-0.0849,0.9711,2.0368,0.0967,0.1072,-0.0935,-0.461,0.4343,-0.8021,0.6419],[0.39022,0.48924,-0.0734,1.0135,2.1504,0.0827,0.1032,-0.0798,-0.461,0.4132,-0.769,0.641],[0.39226,0.49306,-0.059,1.058,2.2682,0.0686,0.0993,-0.066,-0.461,0.3949,-0.7407,0.6398],[0.39445,0.49713,-0.0416,1.1046,2.3898,0.0546,0.0953,-0.0524,-0.4322,0.3791,-0.6931,0.6155],[0.39682,0.50157,-0.0211,1.1531,2.5145,0.0406,0.0914,-0.0389,-0.4029,0.3645,-0.6492,0.5885],[0.39948,0.50654,0.0021,1.2027,2.6408,0.0269,0.0875,-0.0257,-0.3765,0.3512,-0.6099,0.5639],[0.40264,0.51245,0.0275,1.2522,2.7652,0.0138,0.0839,-0.0132,-0.3536,0.3393,-0.5758,0.5419],[0.40713,0.52062,0.0522,1.2966,2.8759,0.0025,0.0807,-0.0024,-0.3358,0.3298,-0.5491,0.5244],[0.41957,0.53926,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207],[0.45247,0.56,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207],[0.7285,0.56,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207],[0.7502,0.58499,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207],[0.75559,0.59891,0.0099,1.2666,2.8152,-0.0031,0.0832,-0.0089,-0.3416,0.3394,-0.5641,0.5342],[0.75841,0.60666,-0.0575,1.2085,2.6889,-0.0077,0.0879,-0.0224,-0.3567,0.3582,-0.5973,0.5557],[0.76068,0.61292,-0.124,1.1492,2.5564,-0.0127,0.093,-0.0369,-0.3736,0.3803,-0.6358,0.5802],[0.76267,0.61841,-0.1863,1.0913,2.4233,-0.0179,0.0982,-0.0518,-0.3921,0.4052,-0.6802,0.6057],[0.76449,0.62343,-0.2437,1.0357,2.2918,-0.0231,0.1035,-0.067,-0.4125,0.4355,-0.7328,0.635],[0.76619,0.62813,-0.2957,0.9828,2.1633,-0.0284,0.1089,-0.0823,-0.4345,0.461,-0.7847,0.6596],[0.76781,0.6326,-0.3426,0.9328,2.0382,-0.0337,0.1142,-0.0977,-0.4583,0.461,-0.8197,0.6629],[0.76938,0.63691,-0.3843,0.8857,1.9172,-0.0389,0.1195,-0.1131,-0.461,0.461,-0.8404,0.6466],[0.7709,0.64112,-0.4211,0.8414,1.8003,-0.0442,0.1248,-0.1284,-0.461,0.461,-0.8625,0.6245],[0.7724,0.64524,-0.4534,0.7998,1.6877,-0.0494,0.1301,-0.1437,-0.461,0.461,-0.8903,0.5968],[0.77388,0.64933,-0.4814,0.7608,1.5795,-0.0545,0.1353,-0.1589,-0.461,0.461,-0.9236,0.5635],[0.77536,0.65342,-0.5054,0.7243,1.4758,-0.0596,0.1405,-0.174,-0.461,0.461,-0.9457,0.5413],[0.77685,0.65753,-0.5256,0.69,1.3765,-0.0647,0.1456,-0.189,-0.461,0.461,-0.9413,0.5458],[0.77836,0.6617,-0.5424,0.6579,1.2817,-0.0697,0.1506,-0.2038,-0.461,0.461,-0.9368,0.5502],[0.77992,0.66598,-0.5557,0.6276,1.1912,-0.0746,0.1555,-0.2185,-0.461,0.461,-0.9324,0.5547],[0.78153,0.67042,-0.5659,0.5991,1.1052,-0.0794,0.1603,-0.2329,-0.461,0.461,-0.9279,0.5591],[0.78323,0.67511,-0.5729,0.5721,1.0237,-0.0841,0.1649,-0.2472,-0.461,0.461,-0.9235,0.5635],[0.78506,0.68017,-0.5765,0.5462,0.947,-0.0886,0.1694,-0.2612,-0.461,0.461,-0.9193,0.5678],[0.78711,0.68582,-0.5764,0.521,0.8755,-0.093,0.1736,-0.2748,-0.461,0.461,-0.9127,0.5743],[0.78954,0.69252,-0.571,0.4959,0.8113,-0.0969,0.1774,-0.2876,-0.461,0.461,-0.9048,0.5822],[0.7927,0.70124,-0.5561,0.4699,0.763,-0.0997,0.1799,-0.298,-0.461,0.461,-0.8971,0.59],[0.79615,0.71074,-0.5258,0.4471,0.7542,-0.0998,0.1791,-0.3,-0.461,0.461,-0.892,0.5951],[0.79856,0.71738,-0.4896,0.4292,0.7617,-0.0991,0.1764,-0.296,-0.461,0.461,-0.8878,0.5993],[0.80048,0.72269,-0.4524,0.4136,0.7727,-0.0982,0.1732,-0.2901,-0.461,0.461,-0.8838,0.6033],[0.80216,0.72732,-0.4149,0.3993,0.7849,-0.0971,0.1698,-0.2832,-0.461,0.461,-0.88,0.6071],[0.80369,0.73153,-0.377,0.3858,0.7972,-0.0959,0.1662,-0.2758,-0.461,0.461,-0.8762,0.6109],[0.80511,0.73545,-0.339,0.3728,0.8093,-0.0945,0.1625,-0.268,-0.461,0.461,-0.8724,0.6146],[0.80646,0.73918,-0.3008,0.3603,0.8209,-0.0931,0.1587,-0.2599,-0.461,0.461,-0.8687,0.6183],[0.80776,0.74276,-0.2626,0.3481,0.8318,-0.0915,0.1548,-0.2515,-0.461,0.461,-0.8655,0.6216],[0.80902,0.74624,-0.2243,0.3362,0.8419,-0.0897,0.1509,-0.2431,-0.461,0.461,-0.8636,0.6234],[0.81025,0.74964,-0.1861,0.3245,0.8512,-0.0878,0.147,-0.2344,-0.461,0.461,-0.863,0.624],[0.81147,0.753,-0.1479,0.313,0.8594,-0.0858,0.143,-0.2258,-0.461,0.461,-0.8634,0.6236],[0.81268,0.75632,-0.1097,0.3017,0.8668,-0.0836,0.139,-0.217,-0.461,0.461,-0.8647,0.6223],[0.81388,0.75965,-0.0717,0.2904,0.8731,-0.0813,0.1349,-0.2082,-0.461,0.461,-0.8667,0.6204],[0.81509,0.76298,-0.0338,0.2793,0.8785,-0.0787,0.1309,-0.1994,-0.461,0.461,-0.8692,0.6179],[0.81632,0.76636,0.0039,0.2683,0.8828,-0.076,0.1268,-0.1905,-0.461,0.461,-0.872,0.615],[0.81756,0.76979,0.0414,0.2574,0.8861,-0.073,0.1227,-0.1817,-0.461,0.461,-0.8751,0.612],[0.81884,0.77331,0.0786,0.2464,0.8885,-0.0697,0.1186,-0.1729,-0.461,0.461,-0.8783,0.6088],[0.82016,0.77696,0.1155,0.2355,0.8898,-0.066,0.1145,-0.1643,-0.461,0.461,-0.8814,0.6056],[0.82154,0.78078,0.1522,0.2246,0.8903,-0.062,0.1104,-0.1557,-0.461,0.461,-0.8827,0.6044],[0.82302,0.78483,0.1884,0.2137,0.8898,-0.0573,0.1064,-0.1473,-0.461,0.461,-0.8811,0.606],[0.82461,0.78923,0.2243,0.2026,0.8884,-0.052,0.1023,-0.1392,-0.461,0.461,-0.8795,0.6075],[0.82639,0.79415,0.2596,0.1914,0.8863,-0.0455,0.0983,-0.1315,-0.461,0.461,-0.8805,0.6066],[0.8285,0.79996,0.2939,0.1799,0.8836,-0.0373,0.0944,-0.1248,-0.461,0.461,-0.89,0.5971],[0.8313,0.80769,0.3259,0.168,0.8808,-0.0252,0.0908,-0.1202,-0.461,0.461,-0.9342,0.5528],[0.83489,0.81759,0.3423,0.1581,0.8802,-0.0066,0.0893,-0.1231,-0.461,0.461,-0.978,0.5091],[0.83732,0.82427,0.3408,0.1535,0.8824,0.0097,0.09,-0.1303,-0.461,0.461,-0.9791,0.508],[0.83923,0.82956,0.3335,0.1509,0.885,0.0243,0.0912,-0.1385,-0.461,0.461,-0.9804,0.5066],[0.84091,0.83418,0.3231,0.1493,0.8878,0.038,0.0927,-0.1471,-0.461,0.461,-0.982,0.505],[0.84244,0.83841,0.3106,0.1484,0.8904,0.0511,0.0944,-0.156,-0.461,0.461,-0.9836,0.5034],[0.84389,0.84239,0.2966,0.1481,0.8927,0.0638,0.0962,-0.1649,-0.461,0.461,-0.985,0.502],[0.84527,0.84622,0.2813,0.1482,0.8947,0.0763,0.0981,-0.1739,-0.461,0.461,-0.9858,0.5013],[0.84662,0.84994,0.2649,0.1487,0.8964,0.0884,0.1001,-0.1829,-0.461,0.461,-0.9865,0.5005],[0.84796,0.85361,0.2476,0.1496,0.8978,0.1004,0.1021,-0.1919,-0.461,0.461,-0.9873,0.4998],[0.84928,0.85728,0.2294,0.1509,0.8989,0.1121,0.1042,-0.2009,-0.461,0.461,-0.9881,0.499],[0.85062,0.86097,0.2103,0.1525,0.8997,0.1237,0.1063,-0.2097,-0.461,0.461,-0.9889,0.4982],[0.85199,0.86473,0.1906,0.1546,0.9004,0.1351,0.1084,-0.2185,-0.461,0.461,-0.9897,0.4973],[0.8534,0.86862,0.1701,0.1572,0.9012,0.1463,0.1105,-0.227,-0.461,0.461,-0.9906,0.4964],[0.85488,0.8727,0.1491,0.1603,0.9021,0.1573,0.1126,-0.2353,-0.461,0.461,-0.9916,0.4954],[0.85647,0.87708,0.1274,0.1643,0.9038,0.1682,0.1146,-0.2432,-0.461,0.461,-0.9927,0.4943],[0.85822,0.88192,0.1053,0.1693,0.9068,0.1787,0.1166,-0.2506,-0.461,0.461,-0.9941,0.493],[0.86028,0.88759,0.083,0.176,0.913,0.1888,0.1184,-0.2568,-0.461,0.461,-0.9959,0.4912],[0.86301,0.89512,0.0617,0.1866,0.9272,0.1977,0.1198,-0.2605,-0.461,0.461,-0.9987,0.4883],[0.86663,0.90512,0.0502,0.2061,0.9713,0.2001,0.1195,-0.2552,-0.461,0.461,-1.0041,0.4829],[0.8691,0.91192,0.0496,0.2282,1.0373,0.1949,0.1181,-0.2446,-0.461,0.461,-1.0103,0.4768],[0.87102,0.91722,0.0534,0.2512,1.1087,0.1877,0.1165,-0.2331,-0.461,0.461,-1.0157,0.4714],[0.87269,0.92182,0.0606,0.2757,1.1839,0.1794,0.1147,-0.221,-0.461,0.461,-1.0205,0.4666],[0.87421,0.92602,0.0709,0.3022,1.2625,0.1705,0.1129,-0.2087,-0.461,0.461,-1.0247,0.4624],[0.87564,0.92997,0.0843,0.3308,1.3445,0.161,0.1109,-0.1961,-0.461,0.461,-1.0284,0.4587],[0.87701,0.93374,0.101,0.3619,1.4298,0.1512,0.109,-0.1833,-0.461,0.461,-1.0317,0.4554],[0.87834,0.93741,0.1212,0.3956,1.5185,0.141,0.107,-0.1703,-0.461,0.461,-1.0088,0.4782],[0.87965,0.94101,0.145,0.4322,1.6104,0.1306,0.1049,-0.1571,-0.461,0.461,-0.9748,0.5122],[0.88094,0.94459,0.1728,0.4719,1.7056,0.12,0.1028,-0.1438,-0.461,0.461,-0.9473,0.5398],[0.88224,0.94816,0.2048,0.515,1.804,0.1091,0.1007,-0.1303,-0.461,0.461,-0.9244,0.5626],[0.88355,0.95176,0.2412,0.5617,1.9056,0.098,0.0986,-0.1168,-0.461,0.461,-0.9051,0.582],[0.88488,0.95543,0.2823,0.6121,2.0102,0.0868,0.0964,-0.1031,-0.461,0.461,-0.8492,0.6379],[0.88624,0.95919,0.3285,0.6666,2.1177,0.0754,0.0943,-0.0894,-0.461,0.442,-0.8131,0.6433],[0.88765,0.96309,0.3798,0.7253,2.2279,0.064,0.0921,-0.0756,-0.461,0.4198,-0.7868,0.6339],[0.88916,0.96718,0.4364,0.7883,2.3403,0.0525,0.0899,-0.0618,-0.4596,0.3997,-0.762,0.6239],[0.89088,0.97155,0.4983,0.8555,2.4544,0.0409,0.0877,-0.0481,-0.4265,0.3819,-0.7142,0.5895],[0.89291,0.97633,0.5652,0.9266,2.5692,0.0295,0.0855,-0.0346,-0.3968,0.3676,-0.6729,0.5601],[0.8955,0.98178,0.6362,1.0006,2.6829,0.0182,0.0834,-0.0213,-0.3703,0.3544,-0.6356,0.5333],[0.89931,0.98851,0.7084,1.0747,2.7915,0.0076,0.0814,-0.0089,-0.3474,0.3425,-0.6029,0.5097],[0.91402,1.0,0.7634,1.1305,2.8699,0.0,0.08,0.0,-0.3321,0.3342,-0.5809,0.4937],[2,1,0.6654,1.3041,2.8251,0.0,0.08,0.0,-0.3297,0.332,-0.5874,0.4798],[2,1,0.4859,1.5313,2.7532,0.0,0.08,0.0,-0.3302,0.3283,-0.5992,0.4629],[2,1,0.1926,1.7802,2.6448,0.0,0.08,0.0,-0.3312,0.3229,-0.5972,0.4579],[2,1,-0.2918,2.0322,2.4548,0.0,0.08,0.0,-0.3241,0.3251,-0.5932,0.4539],[2,1,-2.1543,2.2805,-0.6629,0.0,0.08,0.0,-0.3261,0.3301,-0.5916,0.4667],[2,1,-1.9082,2.5165,-0.5872,0.0,0.08,0.0,-0.3244,0.3301,-0.5847,0.4709],[2,1,-1.6267,2.7306,-0.5006,0.0,0.08,0.0,-0.3225,0.3298,-0.5752,0.477]],"far":{"cols":16,"w":256,"h":413,"span":[[0.7891,1.3594],[0.7856,1.3721],[0.7812,1.3975],[0.7749,1.4287],[0.769,1.4658],[0.7617,1.5088],[0.7544,1.5576],[0.7485,1.6133],[0.7393,1.6768],[0.7319,1.749],[0.7261,1.832],[0.7178,1.9277],[0.7114,2.0371],[0.7046,2.1602],[0.6982,2.3008],[0.6943,2.459],[0.688,2.6309],[0.6792,2.8125],[0.6792,2.9922],[0.6768,3.1621],[0.666,3.3223],[0.6646,3.4785],[0.6592,3.5703],[0.6558,3.7441],[0.6553,3.8887],[0.6582,4.0742],[0.6479,4.1797],[0.6494,4.3203],[0.6504,4.4297],[0.6445,4.5547],[0.6489,4.6016],[0.6436,4.6328],[0.6484,4.9023],[0.6436,4.6602],[0.6455,4.6758],[0.646,4.6836],[0.6475,4.6836],[0.646,4.6836],[0.6499,4.6758],[0.6489,4.6641],[0.6519,4.6484],[0.6416,4.6328],[0.6455,4.6094],[0.6406,4.5742],[0.6421,4.5352],[0.647,4.5039],[0.6431,4.4805],[0.6299,4.4609],[0.6382,4.4883],[0.6318,4.4961],[0.625,4.5742],[0.6304,4.6406],[0.6265,4.6953],[0.6235,4.7344],[0.6226,4.7422],[0.6187,4.6914],[0.6167,4.6289],[0.6206,4.3438],[0.6235,4.043],[0.624,3.9883],[0.624,3.9238],[0.6216,3.8613],[0.6157,3.8672],[0.6172,3.8145],[0.6182,3.7266],[0.626,3.6309],[0.627,3.5254],[0.6313,3.4219],[0.6348,3.3711],[0.6382,3.2207],[0.6431,3.1211],[0.6465,3.0195],[0.6421,2.9102],[0.6523,2.8359],[0.6602,2.7676],[0.6558,2.7324],[0.6621,2.7148],[0.6689,2.6445],[0.6763,2.5586],[0.6758,2.5234],[0.6772,2.5156],[0.6821,2.6211],[0.6826,2.5566],[0.6909,2.5664],[0.689,2.7148],[0.6929,2.7832],[0.6943,2.6602],[0.6978,2.6934],[0.707,2.7891],[0.709,2.8164],[0.709,2.7266],[0.7173,2.584],[0.7236,2.375],[0.7295,2.1992],[0.7344,2.0527],[0.7456,1.9326],[0.752,1.8301],[0.7598,1.7422],[0.7666,1.668],[0.7681,1.6045],[0.7822,1.5488],[0.7837,1.5],[0.7695,1.458],[0.7769,1.4229],[0.7974,1.3926],[0.7876,1.3682],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.8027,1.3818],[0.7993,1.4121],[0.8018,1.4492],[0.7969,1.4922],[0.7935,1.543],[0.7856,1.6016],[0.7935,1.6689],[0.7905,1.7461],[0.7822,1.8438],[0.7769,1.96],[0.7705,2.0977],[0.7622,2.2656],[0.7568,2.4727],[0.769,2.7305],[0.7739,2.8848],[0.7461,2.9336],[0.7515,2.9141],[0.7446,2.8945],[0.7378,2.8906],[0.7407,2.8379],[0.73,2.834],[0.73,2.8809],[0.7295,2.9355],[0.6606,2.9902],[0.6362,3.0469],[0.7173,3.1055],[0.7271,3.168],[0.7271,3.2324],[0.7207,3.3027],[0.7261,3.3926],[0.7314,3.5273],[0.728,3.8711],[0.7383,4.1367],[0.7275,4.3398],[0.7261,4.5352],[0.7217,4.7578],[0.7114,5.0039],[0.708,5.3242],[0.7031,5.1094],[0.6943,4.75],[0.6904,4.9453],[0.6797,5.168],[0.6738,5.4336],[0.6675,5.7969],[0.6641,6.4414],[0.772,7.1016],[0.8389,7.3125],[0.8472,7.4492],[0.8389,7.5508],[0.8584,7.6211],[0.8818,7.6641],[0.8789,7.6875],[0.8838,7.6953],[0.9062,7.6836],[0.9058,7.6602],[0.9287,7.625],[0.9219,7.5781],[0.9155,7.5117],[0.9053,7.4336],[0.896,7.332],[0.8862,7.2148],[0.8818,7.0586],[0.873,6.8359],[0.8818,6.5078],[0.8774,6.2539],[0.8828,5.9375],[0.8867,5.2773],[0.8745,4.4492],[0.873,3.7441],[0.8857,3.1895],[0.8833,2.7949],[0.8828,2.502],[0.8589,2.2793],[0.8599,2.1016],[0.8643,1.959],[0.8667,1.8457],[0.8584,1.75],[0.8462,1.6689],[0.8555,1.5996],[0.8472,1.54],[0.8438,1.4893],[0.8516,1.4443],[0.8398,1.4072],[0.8462,1.3838],[0.8262,1.3691],[0.7983,1.3457],[0.8008,1.3135],[0.8076,1.2705],[0.8086,1.3369],[0.8228,1.3301],[0.8423,1.3164]]}}`)},metro:{m:60,wide:JSON.parse(`{"n":[170,124],"ar":1.77778,"fx":0.64,"d":3.1,"pitch":[0.2098,0.3151,0.434,0.5646,0.7032,0.8481,1.0029],"frames":[[0.10405,0.0,-0.8899,0.6369,2.8767,0.0,-0.1,0.0,-0.5052,0.4704,-0.2438,0.2499],[0.12893,0.00844,-0.8989,0.6237,2.8404,-0.0077,-0.0995,0.0006,-0.5085,0.4769,-0.2467,0.252],[0.13622,0.01411,-0.9129,0.6018,2.7799,-0.0208,-0.0987,0.0016,-0.5141,0.4878,-0.2515,0.2555],[0.14113,0.01875,-0.9272,0.5775,2.7129,-0.0356,-0.0978,0.0028,-0.5206,0.5005,-0.2572,0.2595],[0.14497,0.02283,-0.9409,0.5525,2.6433,-0.0512,-0.0969,0.004,-0.5276,0.5142,-0.2633,0.2639],[0.14818,0.02655,-0.9535,0.5272,2.573,-0.0673,-0.096,0.0053,-0.535,0.5289,-0.2698,0.2686],[0.15097,0.03001,-0.9649,0.5022,2.5029,-0.0837,-0.0952,0.0066,-0.5427,0.5441,-0.2765,0.2735],[0.15348,0.03329,-0.9752,0.4775,2.4335,-0.1003,-0.0944,0.0079,-0.5506,0.5601,-0.2836,0.2785],[0.15584,0.03643,-0.9841,0.4533,2.3653,-0.1171,-0.0937,0.0092,-0.5588,0.5768,-0.291,0.2836],[0.15811,0.03946,-0.9918,0.4297,2.2985,-0.1339,-0.093,0.0105,-0.5671,0.5939,-0.2987,0.2888],[0.16033,0.0424,-0.9983,0.4067,2.2332,-0.1507,-0.0924,0.0118,-0.5755,0.6115,-0.3066,0.294],[0.16249,0.04528,-1.0035,0.3844,2.1697,-0.1675,-0.0918,0.0131,-0.5839,0.6296,-0.3147,0.2993],[0.16461,0.0481,-1.0074,0.3627,2.1079,-0.1842,-0.0913,0.0143,-0.5924,0.6482,-0.3231,0.3047],[0.1667,0.05088,-1.0102,0.3417,2.048,-0.2009,-0.0909,0.0156,-0.6009,0.6672,-0.3316,0.3101],[0.16877,0.05363,-1.0117,0.3214,1.99,-0.2173,-0.0906,0.0169,-0.6094,0.6867,-0.3403,0.3156],[0.17082,0.05636,-1.012,0.3017,1.9339,-0.2337,-0.0903,0.0181,-0.6179,0.7068,-0.3493,0.321],[0.17286,0.05908,-1.0111,0.2827,1.8799,-0.2498,-0.0902,0.0193,-0.6265,0.7275,-0.3586,0.3265],[0.17491,0.0618,-1.009,0.2644,1.8279,-0.2657,-0.0902,0.0205,-0.6349,0.7486,-0.368,0.3321],[0.17695,0.06452,-1.0055,0.2466,1.778,-0.2812,-0.0903,0.0217,-0.6432,0.7703,-0.3776,0.3376],[0.17901,0.06725,-1.0007,0.2295,1.7302,-0.2965,-0.0905,0.0228,-0.6602,0.7836,-0.3874,0.3432],[0.18107,0.06999,-0.9946,0.2131,1.6846,-0.3113,-0.0909,0.0239,-0.6775,0.797,-0.3972,0.3489],[0.18315,0.07276,-0.9869,0.1972,1.6413,-0.3256,-0.0914,0.0249,-0.6957,0.8115,-0.4072,0.3555],[0.18525,0.07555,-0.9777,0.1819,1.6003,-0.3393,-0.0921,0.0259,-0.7148,0.8264,-0.4172,0.3627],[0.18736,0.07836,-0.9669,0.1673,1.5619,-0.3524,-0.093,0.0268,-0.7341,0.8408,-0.4271,0.3699],[0.18949,0.08119,-0.9543,0.1533,1.526,-0.3646,-0.0941,0.0277,-0.7467,0.8482,-0.4301,0.377],[0.19163,0.08404,-0.9398,0.1399,1.4929,-0.3758,-0.0954,0.0285,-0.7563,0.8524,-0.4301,0.3839],[0.19378,0.0869,-0.9233,0.1272,1.4627,-0.386,-0.0969,0.0291,-0.7658,0.8563,-0.4301,0.3907],[0.19593,0.08976,-0.9048,0.1152,1.4355,-0.3949,-0.0987,0.0297,-0.7752,0.8599,-0.4301,0.3973],[0.19807,0.0926,-0.8842,0.1039,1.4113,-0.4024,-0.1007,0.0301,-0.7845,0.8631,-0.4301,0.4037],[0.20004,0.09522,-0.8618,0.0934,1.39,-0.4089,-0.1029,0.0305,-0.7935,0.8661,-0.4301,0.4097],[0.20185,0.09763,-0.8384,0.0834,1.3707,-0.4148,-0.1052,0.0308,-0.802,0.869,-0.4301,0.4155],[0.20355,0.09989,-0.8145,0.074,1.3529,-0.4201,-0.1075,0.031,-0.8104,0.8716,-0.4301,0.421],[0.20515,0.10202,-0.7904,0.065,1.336,-0.4249,-0.1099,0.0311,-0.8191,0.8736,-0.4301,0.4265],[0.20668,0.10405,-0.7662,0.0563,1.3198,-0.4294,-0.1123,0.0313,-0.8259,0.8739,-0.4301,0.4301],[0.20815,0.106,-0.7422,0.0479,1.3041,-0.4336,-0.1148,0.0314,-0.829,0.8708,-0.4301,0.4301],[0.20957,0.1079,-0.7184,0.0398,1.2888,-0.4376,-0.1173,0.0315,-0.832,0.8678,-0.4301,0.4301],[0.21095,0.10973,-0.6949,0.032,1.2737,-0.4413,-0.1198,0.0316,-0.8349,0.865,-0.4301,0.4301],[0.2123,0.11153,-0.6716,0.0243,1.2587,-0.4448,-0.1224,0.0316,-0.8376,0.8622,-0.4301,0.4301],[0.21362,0.11329,-0.6488,0.0168,1.2438,-0.4481,-0.125,0.0316,-0.841,0.8589,-0.4301,0.4301],[0.21492,0.11501,-0.6262,0.0095,1.229,-0.4512,-0.1276,0.0317,-0.8444,0.8555,-0.4301,0.4301],[0.2162,0.11672,-0.6041,0.0024,1.2141,-0.4542,-0.1302,0.0317,-0.8476,0.8522,-0.4301,0.4301],[0.21747,0.1184,-0.5825,-0.0047,1.1993,-0.4571,-0.1328,0.0317,-0.8507,0.8492,-0.4301,0.4301],[0.21873,0.12008,-0.5612,-0.0115,1.1843,-0.4598,-0.1354,0.0316,-0.8537,0.8462,-0.4301,0.4301],[0.21998,0.12174,-0.5404,-0.0183,1.1693,-0.4624,-0.1381,0.0316,-0.8566,0.8433,-0.4301,0.4301],[0.22122,0.12339,-0.52,-0.025,1.1541,-0.4648,-0.1408,0.0316,-0.8594,0.8405,-0.4301,0.4301],[0.22247,0.12505,-0.5002,-0.0315,1.1389,-0.4671,-0.1435,0.0315,-0.862,0.8378,-0.4301,0.4301],[0.22371,0.1267,-0.4807,-0.038,1.1235,-0.4694,-0.1462,0.0315,-0.8645,0.8353,-0.4301,0.4301],[0.22496,0.12836,-0.4618,-0.0444,1.1081,-0.4715,-0.1489,0.0314,-0.8669,0.8329,-0.4301,0.4301],[0.22622,0.13003,-0.4434,-0.0507,1.0925,-0.4735,-0.1516,0.0314,-0.8692,0.8306,-0.4301,0.4301],[0.22748,0.13172,-0.4254,-0.0569,1.0767,-0.4753,-0.1544,0.0313,-0.8715,0.8283,-0.4301,0.4301],[0.22876,0.13342,-0.408,-0.0631,1.0609,-0.4771,-0.1572,0.0312,-0.8736,0.8263,-0.4301,0.4301],[0.23006,0.13515,-0.3911,-0.0692,1.0449,-0.4787,-0.1599,0.0312,-0.8756,0.8242,-0.4301,0.4301],[0.23138,0.13691,-0.3747,-0.0753,1.0287,-0.4803,-0.1628,0.0311,-0.8775,0.8223,-0.4301,0.4301],[0.23273,0.1387,-0.3588,-0.0814,1.0125,-0.4817,-0.1656,0.031,-0.8793,0.8205,-0.4301,0.4301],[0.23412,0.14054,-0.3434,-0.0874,0.9961,-0.4829,-0.1685,0.0309,-0.8812,0.8187,-0.4301,0.4301],[0.23555,0.14244,-0.3286,-0.0934,0.9796,-0.484,-0.1714,0.0308,-0.8829,0.8169,-0.4301,0.4301],[0.23702,0.14441,-0.3144,-0.0994,0.9629,-0.485,-0.1743,0.0307,-0.8846,0.8152,-0.4301,0.4301],[0.23857,0.14646,-0.3007,-0.1054,0.9462,-0.4858,-0.1773,0.0306,-0.8863,0.8135,-0.4301,0.4301],[0.24019,0.14862,-0.2877,-0.1114,0.9293,-0.4864,-0.1803,0.0305,-0.8881,0.8117,-0.4301,0.4301],[0.24192,0.15091,-0.2753,-0.1175,0.9122,-0.4867,-0.1834,0.0304,-0.8901,0.8098,-0.4301,0.4301],[0.24379,0.1534,-0.2637,-0.1237,0.895,-0.4867,-0.1866,0.0303,-0.8922,0.8076,-0.4301,0.4301],[0.24586,0.15615,-0.2531,-0.13,0.8777,-0.4863,-0.1899,0.0302,-0.8947,0.8051,-0.4301,0.4301],[0.24823,0.1593,-0.2436,-0.1366,0.8601,-0.4853,-0.1933,0.0301,-0.8979,0.8019,-0.4301,0.4301],[0.25112,0.16315,-0.2361,-0.1435,0.8424,-0.4833,-0.1968,0.03,-0.9024,0.7974,-0.4301,0.4301],[0.25491,0.1682,-0.2332,-0.1509,0.826,-0.4792,-0.2005,0.03,-0.9099,0.79,-0.4301,0.4301],[0.25817,0.17253,-0.2384,-0.1558,0.8165,-0.4738,-0.2029,0.03,-0.9196,0.7802,-0.4301,0.4301],[0.26053,0.17566,-0.2465,-0.1588,0.8113,-0.4688,-0.2042,0.03,-0.9291,0.7707,-0.4301,0.4301],[0.26248,0.17826,-0.2554,-0.161,0.8079,-0.464,-0.205,0.03,-0.9385,0.7613,-0.4301,0.4301],[0.26419,0.18054,-0.2648,-0.1626,0.8054,-0.4592,-0.2056,0.03,-0.9481,0.7517,-0.4301,0.4301],[0.26575,0.18261,-0.2743,-0.164,0.8033,-0.4546,-0.2061,0.03,-0.9577,0.7422,-0.4301,0.4301],[0.2672,0.18454,-0.284,-0.165,0.8015,-0.4499,-0.2064,0.03,-0.9676,0.7322,-0.4301,0.4301],[0.26857,0.18636,-0.2937,-0.1659,0.7999,-0.4454,-0.2066,0.03,-0.9775,0.7223,-0.4301,0.4301],[0.26987,0.18809,-0.3034,-0.1666,0.7983,-0.4408,-0.2067,0.03,-0.9878,0.712,-0.4301,0.4301],[0.27112,0.18975,-0.313,-0.1672,0.7967,-0.4362,-0.2068,0.03,-0.9984,0.7014,-0.4301,0.4301],[0.27233,0.19136,-0.3226,-0.1677,0.7951,-0.4317,-0.2068,0.03,-1.0091,0.6907,-0.4301,0.4301],[0.27351,0.19293,-0.3321,-0.1682,0.7934,-0.4271,-0.2068,0.03,-1.0203,0.6796,-0.4301,0.4301],[0.27466,0.19446,-0.3416,-0.1685,0.7916,-0.4226,-0.2067,0.03,-1.0317,0.6682,-0.4301,0.4301],[0.27579,0.19596,-0.3509,-0.1688,0.7897,-0.418,-0.2066,0.03,-1.0434,0.6564,-0.4301,0.4301],[0.2769,0.19743,-0.3601,-0.169,0.7876,-0.4134,-0.2065,0.03,-1.0557,0.6442,-0.4301,0.4301],[0.27799,0.19889,-0.3692,-0.1691,0.7855,-0.4088,-0.2064,0.03,-1.0682,0.6316,-0.4301,0.4301],[0.27908,0.20033,-0.3781,-0.1692,0.7832,-0.4041,-0.2062,0.03,-1.0813,0.6186,-0.4301,0.4301],[0.28015,0.20176,-0.3869,-0.1693,0.7807,-0.3994,-0.206,0.03,-1.0948,0.605,-0.4301,0.4301],[0.28123,0.20319,-0.3955,-0.1693,0.7781,-0.3947,-0.2058,0.03,-1.1088,0.591,-0.4301,0.4301],[0.2823,0.20462,-0.4039,-0.1693,0.7754,-0.39,-0.2055,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.28337,0.20604,-0.4122,-0.1692,0.7725,-0.3852,-0.2053,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.28444,0.20747,-0.4202,-0.1692,0.7695,-0.3804,-0.205,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.28553,0.20891,-0.428,-0.169,0.7663,-0.3755,-0.2047,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.28662,0.21036,-0.4356,-0.1689,0.763,-0.3705,-0.2044,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.28772,0.21183,-0.4429,-0.1687,0.7596,-0.3655,-0.2041,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.28884,0.21332,-0.4499,-0.1685,0.756,-0.3604,-0.2038,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.28999,0.21484,-0.4565,-0.1683,0.7523,-0.3552,-0.2035,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.29115,0.21639,-0.4629,-0.168,0.7485,-0.3499,-0.2032,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.29235,0.21799,-0.4688,-0.1678,0.7446,-0.3445,-0.2028,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.29359,0.21964,-0.4743,-0.1675,0.7407,-0.3389,-0.2025,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.29488,0.22135,-0.4792,-0.1672,0.7367,-0.3332,-0.2021,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.29623,0.22315,-0.4836,-0.1668,0.7327,-0.3273,-0.2018,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.29766,0.22505,-0.4872,-0.1665,0.7287,-0.3211,-0.2014,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.29921,0.2271,-0.4899,-0.1661,0.7248,-0.3146,-0.2011,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.3009,0.22936,-0.4913,-0.1657,0.7211,-0.3075,-0.2007,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.30283,0.23193,-0.4909,-0.1653,0.7177,-0.2998,-0.2004,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.3052,0.23508,-0.4872,-0.1648,0.715,-0.2907,-0.2001,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.30836,0.23927,-0.4762,-0.1644,0.7144,-0.2796,-0.2,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.31089,0.24264,-0.462,-0.1641,0.7165,-0.271,-0.2001,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.31294,0.24536,-0.4471,-0.164,0.7197,-0.2642,-0.2002,0.0299,-1.1199,0.5799,-0.4301,0.4301],[0.31472,0.24774,-0.4318,-0.1638,0.7235,-0.2583,-0.2004,0.0299,-1.1199,0.5799,-0.4301,0.4301],[0.31634,0.24989,-0.4162,-0.1638,0.7276,-0.2529,-0.2007,0.0298,-1.1199,0.5799,-0.4301,0.4301],[0.31785,0.2519,-0.4004,-0.1637,0.7318,-0.248,-0.2009,0.0297,-1.1199,0.5799,-0.4301,0.4301],[0.31927,0.25379,-0.3843,-0.1636,0.7361,-0.2433,-0.2011,0.0297,-1.1199,0.5799,-0.4301,0.4301],[0.32063,0.25559,-0.3681,-0.1634,0.7404,-0.2389,-0.2013,0.0296,-1.1199,0.5799,-0.4301,0.4301],[0.32193,0.25733,-0.3517,-0.1633,0.7448,-0.2347,-0.2016,0.0295,-1.1199,0.5799,-0.4301,0.4301],[0.3232,0.25901,-0.3351,-0.1632,0.749,-0.2306,-0.2018,0.0295,-1.1199,0.5799,-0.4301,0.4301],[0.32443,0.26065,-0.3183,-0.163,0.7532,-0.2266,-0.202,0.0294,-1.1199,0.5799,-0.4301,0.4301],[0.32564,0.26226,-0.3013,-0.1628,0.7573,-0.2228,-0.2022,0.0294,-1.1199,0.5799,-0.4301,0.4301],[0.32683,0.26384,-0.2843,-0.1626,0.7614,-0.219,-0.2024,0.0293,-1.1199,0.5799,-0.4301,0.4301],[0.32801,0.26541,-0.267,-0.1623,0.7653,-0.2153,-0.2026,0.0292,-1.1199,0.5799,-0.4301,0.4301],[0.32917,0.26695,-0.2496,-0.162,0.7691,-0.2116,-0.2028,0.0292,-1.1199,0.5799,-0.4301,0.4301],[0.33033,0.26849,-0.232,-0.1617,0.7727,-0.208,-0.203,0.0291,-1.1199,0.5799,-0.4301,0.4301],[0.33148,0.27003,-0.2144,-0.1613,0.7763,-0.2044,-0.2031,0.0291,-1.1199,0.5799,-0.4301,0.4301],[0.33264,0.27156,-0.1965,-0.1609,0.7797,-0.2008,-0.2033,0.0291,-1.1199,0.5799,-0.4301,0.4301],[0.33379,0.2731,-0.1786,-0.1605,0.7831,-0.1973,-0.2034,0.029,-1.1199,0.5799,-0.4301,0.4301],[0.33496,0.27465,-0.1605,-0.1599,0.7863,-0.1937,-0.2035,0.029,-1.1199,0.5799,-0.4301,0.4301],[0.33614,0.27622,-0.1422,-0.1593,0.7895,-0.1901,-0.2036,0.029,-1.1199,0.5799,-0.4301,0.4301],[0.33733,0.2778,-0.1239,-0.1587,0.7925,-0.1865,-0.2036,0.029,-1.1199,0.5799,-0.4301,0.4301],[0.33854,0.27941,-0.1054,-0.1579,0.7956,-0.1828,-0.2036,0.029,-1.1199,0.5799,-0.4301,0.4301],[0.33978,0.28106,-0.0868,-0.1571,0.7986,-0.1791,-0.2036,0.029,-1.1199,0.5799,-0.4301,0.4301],[0.34105,0.28275,-0.068,-0.1561,0.8016,-0.1753,-0.2035,0.029,-1.1199,0.5799,-0.4301,0.4301],[0.34236,0.28449,-0.0492,-0.155,0.8047,-0.1714,-0.2034,0.029,-1.1199,0.5799,-0.4301,0.4301],[0.34372,0.2863,-0.0302,-0.1538,0.808,-0.1673,-0.2032,0.0291,-1.1199,0.5799,-0.4301,0.4301],[0.34515,0.2882,-0.0112,-0.1524,0.8115,-0.1631,-0.2029,0.0292,-1.1199,0.5799,-0.4301,0.4301],[0.34666,0.29021,0.008,-0.1507,0.8154,-0.1587,-0.2026,0.0293,-1.1088,0.591,-0.4301,0.4301],[0.34828,0.29236,0.0272,-0.1487,0.82,-0.154,-0.2021,0.0294,-1.0966,0.6032,-0.4301,0.4301],[0.35005,0.29473,0.0464,-0.1463,0.8255,-0.1489,-0.2015,0.0296,-1.0849,0.6149,-0.4301,0.4301],[0.35206,0.29739,0.0654,-0.1433,0.8325,-0.1432,-0.2006,0.0298,-1.0739,0.6259,-0.4301,0.4301],[0.35438,0.30047,0.0839,-0.1392,0.8431,-0.1366,-0.1993,0.0302,-1.0634,0.6364,-0.4301,0.4301],[0.35667,0.30352,0.1012,-0.1337,0.8621,-0.1298,-0.1976,0.0307,-1.0516,0.6482,-0.4301,0.4301],[0.35875,0.30629,0.1164,-0.1273,0.8873,-0.1234,-0.1957,0.0312,-1.0395,0.6604,-0.4301,0.4301],[0.36063,0.3088,0.1297,-0.1204,0.9167,-0.1175,-0.1937,0.0318,-1.0274,0.6724,-0.4301,0.4301],[0.36237,0.3111,0.1416,-0.1131,0.9492,-0.112,-0.1916,0.0324,-1.0156,0.6843,-0.4301,0.4301],[0.36398,0.31325,0.1523,-0.1053,0.9843,-0.1067,-0.1895,0.033,-1.0041,0.6958,-0.4301,0.4301],[0.36551,0.31528,0.1619,-0.0972,1.0219,-0.1018,-0.1875,0.0336,-0.9927,0.7072,-0.4301,0.4301],[0.36696,0.31721,0.1706,-0.0887,1.0618,-0.097,-0.1854,0.0342,-0.9815,0.7184,-0.4301,0.4301],[0.36836,0.31908,0.1783,-0.0798,1.104,-0.0923,-0.1833,0.0348,-0.9706,0.7293,-0.4301,0.4301],[0.36972,0.32088,0.1853,-0.0705,1.1485,-0.0879,-0.1812,0.0354,-0.9596,0.7402,-0.4301,0.4301],[0.37105,0.32264,0.1913,-0.0607,1.1953,-0.0835,-0.1791,0.036,-0.9489,0.7509,-0.4301,0.4301],[0.37234,0.32436,0.1965,-0.0505,1.2444,-0.0793,-0.177,0.0366,-0.9383,0.7615,-0.4301,0.4301],[0.37361,0.32606,0.2008,-0.0398,1.2959,-0.0751,-0.1749,0.0372,-0.9279,0.772,-0.4301,0.4301],[0.37487,0.32773,0.2042,-0.0286,1.3499,-0.071,-0.1727,0.0378,-0.9175,0.7823,-0.4301,0.4301],[0.37611,0.32938,0.2066,-0.0168,1.4063,-0.067,-0.1706,0.0384,-0.9073,0.7925,-0.4301,0.4301],[0.37735,0.33102,0.208,-0.0045,1.4653,-0.0631,-0.1685,0.039,-0.8972,0.8026,-0.4301,0.4301],[0.37858,0.33266,0.2082,0.0084,1.527,-0.0592,-0.1664,0.0396,-0.8873,0.8125,-0.4301,0.4301],[0.3798,0.33429,0.2073,0.0219,1.5914,-0.0554,-0.1643,0.0402,-0.8775,0.8223,-0.4301,0.4301],[0.38104,0.33593,0.2052,0.0361,1.6585,-0.0517,-0.1622,0.0408,-0.8496,0.8137,-0.4116,0.4301],[0.38227,0.33757,0.2017,0.0509,1.7285,-0.048,-0.1601,0.0414,-0.8072,0.7902,-0.3938,0.4146],[0.38352,0.33923,0.1968,0.0665,1.8014,-0.0444,-0.158,0.042,-0.7665,0.7681,-0.3769,0.3996],[0.38477,0.3409,0.1905,0.0827,1.8773,-0.0408,-0.1559,0.0426,-0.7275,0.7474,-0.3611,0.3852],[0.38605,0.34259,0.1826,0.0998,1.9562,-0.0373,-0.1538,0.0432,-0.6901,0.7279,-0.3462,0.3714],[0.38734,0.34432,0.1729,0.1177,2.0382,-0.0338,-0.1517,0.0438,-0.6543,0.7096,-0.3321,0.358],[0.38867,0.34608,0.1616,0.1363,2.1233,-0.0304,-0.1496,0.0444,-0.6209,0.6911,-0.3187,0.3452],[0.39003,0.34789,0.1483,0.1558,2.2116,-0.027,-0.1475,0.045,-0.6021,0.6603,-0.306,0.3328],[0.39143,0.34975,0.1331,0.1762,2.3029,-0.0237,-0.1454,0.0456,-0.5838,0.6313,-0.2939,0.321],[0.39289,0.35169,0.1158,0.1974,2.3973,-0.0204,-0.1434,0.0462,-0.5658,0.6041,-0.2824,0.3096],[0.39441,0.35371,0.0964,0.2195,2.4946,-0.0172,-0.1413,0.0468,-0.5483,0.5786,-0.2715,0.2987],[0.39602,0.35586,0.0748,0.2425,2.5948,-0.0141,-0.1393,0.0473,-0.5314,0.5548,-0.2613,0.2883],[0.39775,0.35815,0.051,0.2662,2.6973,-0.011,-0.1373,0.0479,-0.5155,0.5328,-0.2521,0.2784],[0.39964,0.36067,0.0251,0.2905,2.8016,-0.008,-0.1354,0.0485,-0.5002,0.5123,-0.2433,0.269],[0.40179,0.36352,-0.0026,0.3153,2.9064,-0.0052,-0.1335,0.049,-0.4856,0.4933,-0.2352,0.2602],[0.40439,0.36698,-0.0313,0.3397,3.009,-0.0025,-0.1317,0.0495,-0.4721,0.4762,-0.2277,0.2521],[0.40846,0.37209,-0.0577,0.3611,3.0983,-0.0003,-0.1302,0.0499,-0.4608,0.4622,-0.2216,0.2455],[0.42116,0.38513,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.4595,0.4605,-0.2209,0.2446],[0.45248,0.3985,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.4595,0.4605,-0.2209,0.2446],[0.7285,0.3985,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.4595,0.4605,-0.2209,0.2446],[0.74373,0.41533,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.4595,0.4605,-0.2209,0.2446],[0.75028,0.43293,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.4595,0.4605,-0.2209,0.2446],[0.75392,0.4454,-0.0709,0.3519,3.0607,0.0031,-0.1308,0.0498,-0.4676,0.4657,-0.2242,0.2481],[0.75601,0.45325,-0.0878,0.3299,2.9704,0.0091,-0.1324,0.0494,-0.4834,0.4756,-0.2306,0.2546],[0.7577,0.45962,-0.1051,0.3057,2.87,0.016,-0.1342,0.0489,-0.5022,0.487,-0.2382,0.2623],[0.75917,0.46518,-0.1214,0.281,2.7665,0.0234,-0.1361,0.0484,-0.5233,0.4993,-0.2467,0.2707],[0.76051,0.47022,-0.1361,0.2564,2.6628,0.0312,-0.1381,0.0479,-0.5464,0.5122,-0.256,0.2797],[0.76175,0.4749,-0.1489,0.2324,2.5604,0.0392,-0.1401,0.0474,-0.5716,0.5257,-0.2662,0.2891],[0.76292,0.4793,-0.1598,0.2091,2.4602,0.0475,-0.1422,0.0468,-0.5986,0.5393,-0.277,0.2989],[0.76403,0.48348,-0.1688,0.1867,2.3627,0.0558,-0.1443,0.0462,-0.6275,0.5532,-0.2884,0.309],[0.76509,0.4875,-0.1758,0.1651,2.2683,0.0644,-0.1464,0.0457,-0.6584,0.567,-0.3006,0.3195],[0.76612,0.49138,-0.1811,0.1445,2.1771,0.073,-0.1485,0.0451,-0.6913,0.5808,-0.3134,0.3303],[0.76712,0.49514,-0.1846,0.1247,2.0892,0.0817,-0.1506,0.0446,-0.7264,0.5945,-0.327,0.3414],[0.76809,0.49881,-0.1864,0.1059,2.0047,0.0905,-0.1528,0.044,-0.7639,0.6078,-0.3413,0.3528],[0.76905,0.5024,-0.1867,0.088,1.9237,0.0994,-0.1549,0.0434,-0.8038,0.6207,-0.3564,0.3644],[0.76998,0.50593,-0.1856,0.071,1.8459,0.1083,-0.157,0.0428,-0.8465,0.6331,-0.3724,0.3763],[0.7709,0.5094,-0.1831,0.0548,1.7715,0.1173,-0.1591,0.0423,-0.892,0.6447,-0.3893,0.3884],[0.77181,0.51283,-0.1794,0.0394,1.7004,0.1264,-0.1613,0.0417,-0.9408,0.6554,-0.4069,0.4008],[0.77271,0.51622,-0.1746,0.0247,1.6324,0.1355,-0.1634,0.0411,-0.9942,0.6662,-0.4257,0.4145],[0.77361,0.51959,-0.1686,0.0108,1.5675,0.1447,-0.1655,0.0405,-1.0393,0.6605,-0.4301,0.4301],[0.7745,0.52294,-0.1617,-0.0023,1.5057,0.1539,-0.1676,0.04,-1.073,0.6268,-0.4301,0.4301],[0.77538,0.52629,-0.1539,-0.0149,1.4468,0.1632,-0.1697,0.0394,-1.11,0.5898,-0.4301,0.4301],[0.77627,0.52963,-0.1452,-0.0267,1.3907,0.1725,-0.1717,0.0388,-1.1199,0.5799,-0.4301,0.4301],[0.77716,0.53298,-0.1358,-0.038,1.3374,0.1819,-0.1738,0.0382,-1.1199,0.5799,-0.4301,0.4301],[0.77805,0.53634,-0.1257,-0.0487,1.2868,0.1914,-0.1758,0.0377,-1.1199,0.5799,-0.4301,0.4301],[0.77895,0.53973,-0.1149,-0.0588,1.2388,0.2009,-0.1778,0.0371,-1.1199,0.5799,-0.4301,0.4301],[0.77986,0.54315,-0.1035,-0.0684,1.1933,0.2104,-0.1798,0.0365,-1.1199,0.5799,-0.4301,0.4301],[0.78078,0.54662,-0.0916,-0.0775,1.1503,0.2201,-0.1817,0.036,-1.1199,0.5799,-0.4301,0.4301],[0.78171,0.55014,-0.0791,-0.0861,1.1097,0.2298,-0.1837,0.0354,-1.1199,0.5799,-0.4301,0.4301],[0.78267,0.55375,-0.066,-0.0943,1.0714,0.2396,-0.1856,0.0348,-1.1199,0.5799,-0.4301,0.4301],[0.78365,0.55745,-0.0525,-0.1021,1.0356,0.2496,-0.1875,0.0343,-1.1199,0.5799,-0.4301,0.4301],[0.78466,0.56126,-0.0384,-0.1094,1.002,0.2597,-0.1893,0.0337,-1.1199,0.5799,-0.4301,0.4301],[0.78571,0.56523,-0.0238,-0.1163,0.971,0.27,-0.1911,0.0332,-1.1199,0.5799,-0.4301,0.4301],[0.78682,0.5694,-0.0086,-0.1229,0.9424,0.2805,-0.1929,0.0326,-1.1199,0.5799,-0.4301,0.4301],[0.78799,0.57382,0.0073,-0.129,0.9166,0.2913,-0.1945,0.0321,-1.1199,0.5799,-0.4301,0.4301],[0.78925,0.57858,0.0241,-0.1347,0.894,0.3025,-0.1962,0.0316,-1.1199,0.5799,-0.4301,0.4301],[0.79064,0.58379,0.0419,-0.1398,0.8753,0.3141,-0.1977,0.031,-1.1199,0.5799,-0.4301,0.4301],[0.79217,0.58957,0.0608,-0.1442,0.8623,0.3261,-0.1989,0.0305,-1.1199,0.5799,-0.4301,0.4301],[0.79379,0.59569,0.08,-0.1475,0.8575,0.3377,-0.1999,0.0301,-1.1199,0.5799,-0.4301,0.4301],[0.79533,0.60149,0.0986,-0.1493,0.8597,0.348,-0.2003,0.0298,-1.1199,0.5799,-0.4301,0.4301],[0.7967,0.60666,0.1182,-0.1505,0.8629,0.3573,-0.2004,0.0295,-1.1199,0.5799,-0.4301,0.4301],[0.79796,0.6114,0.1384,-0.1511,0.8665,0.366,-0.2003,0.0293,-1.1199,0.5799,-0.4301,0.4301],[0.79913,0.61582,0.1592,-0.1515,0.8703,0.3742,-0.1999,0.0292,-1.1199,0.5799,-0.4301,0.4301],[0.80024,0.62001,0.1803,-0.1515,0.8743,0.3821,-0.1995,0.0291,-1.1199,0.5799,-0.4301,0.4301],[0.8013,0.62401,0.2018,-0.1513,0.8783,0.3896,-0.1989,0.029,-1.1199,0.5799,-0.4301,0.4301],[0.80233,0.62786,0.2236,-0.151,0.8823,0.3969,-0.1983,0.0289,-1.1199,0.5799,-0.4301,0.4301],[0.80332,0.63159,0.2457,-0.1505,0.8862,0.4039,-0.1975,0.0288,-1.1199,0.5799,-0.4301,0.4301],[0.80428,0.63522,0.268,-0.1499,0.89,0.4108,-0.1967,0.0288,-1.1199,0.5799,-0.4301,0.4301],[0.80522,0.63878,0.2905,-0.1491,0.8935,0.4174,-0.1959,0.0288,-1.1199,0.5799,-0.4301,0.4301],[0.80615,0.64226,0.3132,-0.1483,0.8969,0.424,-0.195,0.0288,-1.1199,0.5799,-0.4301,0.4301],[0.80706,0.6457,0.336,-0.1473,0.9001,0.4304,-0.1941,0.0288,-1.1199,0.5799,-0.4301,0.4301],[0.80796,0.64909,0.359,-0.1463,0.9031,0.4366,-0.1931,0.0288,-1.1199,0.5799,-0.4301,0.4301],[0.80885,0.65245,0.3821,-0.1452,0.9058,0.4428,-0.1921,0.0288,-1.1199,0.5799,-0.4301,0.4301],[0.80974,0.65579,0.4053,-0.1441,0.9082,0.4488,-0.1911,0.0288,-1.1199,0.5799,-0.4301,0.4301],[0.81062,0.65912,0.4286,-0.1428,0.9104,0.4547,-0.19,0.0288,-1.1199,0.5799,-0.4301,0.4301],[0.8115,0.66244,0.452,-0.1416,0.9123,0.4606,-0.189,0.0289,-1.1199,0.5799,-0.4301,0.4301],[0.81238,0.66576,0.4755,-0.1403,0.9138,0.4663,-0.1879,0.0289,-1.1199,0.5799,-0.4301,0.4301],[0.81326,0.6691,0.499,-0.1389,0.9151,0.472,-0.1868,0.029,-1.1199,0.5799,-0.4301,0.4301],[0.81415,0.67245,0.5226,-0.1375,0.9161,0.4775,-0.1856,0.029,-1.1199,0.5799,-0.4301,0.4301],[0.81505,0.67583,0.5461,-0.136,0.9168,0.483,-0.1845,0.0291,-1.1199,0.5799,-0.4301,0.4301],[0.81596,0.67924,0.5697,-0.1346,0.9171,0.4884,-0.1834,0.0291,-1.1199,0.5799,-0.4301,0.4301],[0.81687,0.68271,0.5932,-0.1331,0.9172,0.4938,-0.1822,0.0292,-1.1199,0.5799,-0.4301,0.4301],[0.81781,0.68623,0.6167,-0.1315,0.917,0.499,-0.1811,0.0292,-1.1199,0.5799,-0.4301,0.4301],[0.81876,0.68983,0.6401,-0.13,0.9164,0.5042,-0.1799,0.0293,-1.1199,0.5799,-0.4301,0.4301],[0.81974,0.69351,0.6634,-0.1284,0.9156,0.5093,-0.1788,0.0294,-1.1199,0.5799,-0.4301,0.4301],[0.82075,0.69731,0.6866,-0.1268,0.9146,0.5143,-0.1776,0.0295,-1.1199,0.5799,-0.4301,0.4301],[0.82179,0.70124,0.7096,-0.1252,0.9133,0.5192,-0.1765,0.0295,-1.1199,0.5799,-0.4301,0.4301],[0.82288,0.70534,0.7323,-0.1235,0.9118,0.524,-0.1754,0.0296,-1.1199,0.5799,-0.4301,0.4301],[0.82402,0.70965,0.7548,-0.1219,0.9101,0.5287,-0.1743,0.0297,-1.1199,0.5799,-0.4301,0.4301],[0.82524,0.71424,0.777,-0.1203,0.9084,0.5333,-0.1732,0.0298,-1.1199,0.5799,-0.4301,0.4301],[0.82656,0.71921,0.7985,-0.1187,0.9067,0.5377,-0.1722,0.0298,-1.1199,0.5799,-0.4301,0.4301],[0.82802,0.72471,0.8194,-0.1172,0.9051,0.542,-0.1713,0.0299,-1.1199,0.5799,-0.4301,0.4301],[0.8297,0.73107,0.8391,-0.1157,0.9042,0.5459,-0.1705,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.83183,0.73909,0.8563,-0.1145,0.9046,0.5494,-0.17,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.83505,0.75122,0.8666,-0.1139,0.9096,0.5518,-0.1704,0.03,-1.1199,0.5799,-0.4301,0.4301],[0.83818,0.76302,0.8618,-0.1146,0.9191,0.5519,-0.1719,0.0298,-1.1199,0.5799,-0.4301,0.4301],[0.84053,0.77189,0.8499,-0.1158,0.9287,0.5505,-0.1736,0.0296,-1.1199,0.5799,-0.4301,0.4301],[0.84253,0.77941,0.8351,-0.117,0.9382,0.5484,-0.1753,0.0294,-1.1199,0.5799,-0.4301,0.4301],[0.84432,0.78618,0.8185,-0.1182,0.9476,0.5456,-0.177,0.0293,-1.1199,0.5799,-0.4301,0.4301],[0.84599,0.79248,0.8008,-0.1193,0.9568,0.5424,-0.1787,0.0292,-1.1199,0.5799,-0.4301,0.4301],[0.84757,0.79844,0.7821,-0.1204,0.966,0.5387,-0.1803,0.029,-1.1199,0.5799,-0.4301,0.4301],[0.8491,0.8042,0.7628,-0.1213,0.9751,0.5346,-0.1819,0.0289,-1.1199,0.5799,-0.4301,0.4301],[0.85059,0.80981,0.7429,-0.1221,0.9841,0.5299,-0.1833,0.0289,-1.1199,0.5799,-0.4301,0.4301],[0.85205,0.81533,0.7227,-0.1228,0.9931,0.5249,-0.1847,0.0288,-1.1199,0.5799,-0.4301,0.4301],[0.85351,0.82082,0.7021,-0.1232,1.0022,0.5193,-0.186,0.0288,-1.1199,0.5799,-0.4301,0.4301],[0.85497,0.82632,0.6814,-0.1234,1.0115,0.5131,-0.1872,0.0288,-1.1199,0.5799,-0.4301,0.4301],[0.85645,0.83189,0.6606,-0.1233,1.0209,0.5063,-0.1882,0.0289,-1.1199,0.5799,-0.4301,0.4301],[0.85795,0.83756,0.6398,-0.1229,1.0308,0.4988,-0.1891,0.029,-1.1199,0.5799,-0.4301,0.4301],[0.8595,0.8434,0.6193,-0.1221,1.0412,0.4904,-0.1898,0.0291,-1.1199,0.5799,-0.4301,0.4301],[0.86111,0.84948,0.5993,-0.1207,1.0524,0.481,-0.1902,0.0293,-1.1199,0.5799,-0.4301,0.4301],[0.86281,0.85589,0.5801,-0.1187,1.0646,0.4703,-0.1903,0.0296,-1.1199,0.5799,-0.4301,0.4301],[0.86461,0.86267,0.5625,-0.1158,1.0784,0.4581,-0.1899,0.0301,-1.1199,0.5799,-0.4301,0.4301],[0.86623,0.86879,0.5477,-0.1117,1.0983,0.4448,-0.1891,0.0306,-1.1199,0.5799,-0.4301,0.4301],[0.86763,0.87404,0.5352,-0.1068,1.1238,0.4313,-0.1881,0.0311,-1.1199,0.5799,-0.4301,0.4301],[0.86887,0.87873,0.5242,-0.1014,1.1531,0.4178,-0.1869,0.0317,-1.1199,0.5799,-0.4301,0.4301],[0.87002,0.88305,0.5143,-0.0955,1.1855,0.4041,-0.1856,0.0323,-1.1199,0.5799,-0.4301,0.4301],[0.8711,0.88712,0.5054,-0.0891,1.2207,0.3904,-0.1842,0.0329,-1.1199,0.5799,-0.4301,0.4301],[0.87212,0.89099,0.4973,-0.0823,1.2584,0.3766,-0.1828,0.0335,-1.1199,0.5799,-0.4301,0.4301],[0.87311,0.89472,0.4901,-0.0751,1.2987,0.3627,-0.1813,0.0342,-1.1199,0.5799,-0.4301,0.4301],[0.87408,0.89835,0.4836,-0.0674,1.3415,0.3487,-0.1797,0.0348,-1.103,0.5968,-0.4301,0.4301],[0.87502,0.9019,0.478,-0.0593,1.3868,0.3347,-0.1782,0.0355,-1.0784,0.6215,-0.4301,0.4301],[0.87594,0.90539,0.4732,-0.0507,1.4347,0.3205,-0.1766,0.0361,-1.0543,0.6455,-0.4301,0.4301],[0.87686,0.90883,0.4692,-0.0416,1.4853,0.3063,-0.1749,0.0368,-1.0311,0.6688,-0.4301,0.4301],[0.87776,0.91225,0.4661,-0.0319,1.5387,0.2919,-0.1732,0.0374,-1.0047,0.6876,-0.4263,0.4301],[0.87867,0.91566,0.4639,-0.0217,1.5949,0.2775,-0.1715,0.0381,-0.9743,0.6884,-0.4113,0.4301],[0.87957,0.91907,0.4627,-0.011,1.6541,0.263,-0.1698,0.0388,-0.9359,0.6793,-0.3967,0.4206],[0.88048,0.92248,0.4626,0.0004,1.7163,0.2485,-0.168,0.0395,-0.8959,0.6666,-0.3826,0.4081],[0.88139,0.92592,0.4637,0.0124,1.7816,0.2338,-0.1662,0.0402,-0.8572,0.6538,-0.3688,0.3958],[0.88231,0.92939,0.4659,0.0251,1.8502,0.2192,-0.1644,0.0409,-0.8199,0.6405,-0.3555,0.3835],[0.88324,0.9329,0.4694,0.0385,1.9221,0.2044,-0.1626,0.0416,-0.7839,0.6272,-0.3426,0.3715],[0.88419,0.93647,0.4743,0.0526,1.9975,0.1896,-0.1607,0.0423,-0.7493,0.6135,-0.3301,0.3595],[0.88515,0.94011,0.4806,0.0675,2.0763,0.1749,-0.1588,0.043,-0.7162,0.5998,-0.3181,0.3478],[0.88614,0.94383,0.4885,0.0831,2.1587,0.1601,-0.157,0.0437,-0.6843,0.586,-0.3064,0.3364],[0.88716,0.94767,0.4979,0.0995,2.2446,0.1453,-0.1551,0.0444,-0.6538,0.5722,-0.2952,0.3251],[0.88821,0.95164,0.509,0.1168,2.334,0.1306,-0.1532,0.0451,-0.6241,0.5589,-0.2845,0.3142],[0.88934,0.95577,0.5219,0.1348,2.4267,0.116,-0.1513,0.0458,-0.5959,0.5458,-0.2742,0.3035],[0.89058,0.96011,0.5364,0.1535,2.5226,0.1015,-0.1494,0.0465,-0.5691,0.5328,-0.2644,0.2932],[0.89197,0.96471,0.5527,0.1729,2.621,0.0873,-0.1476,0.0472,-0.5438,0.5201,-0.2551,0.2833],[0.89358,0.96966,0.5706,0.1929,2.7212,0.0734,-0.1457,0.0479,-0.5202,0.5077,-0.2463,0.2738],[0.8955,0.9751,0.5898,0.213,2.8219,0.06,-0.144,0.0485,-0.4983,0.4957,-0.2381,0.2649],[0.89798,0.98131,0.6097,0.2329,2.9201,0.0474,-0.1423,0.0491,-0.4785,0.4846,-0.2307,0.2567],[0.90164,0.98887,0.6288,0.251,3.0094,0.0364,-0.1409,0.0497,-0.4618,0.4749,-0.2243,0.2496],[0.91402,1.0,0.6407,0.2619,3.0626,0.03,-0.14,0.05,-0.4523,0.4693,-0.2208,0.2456],[2,1,0.5943,0.5056,3.029,0.03,-0.14,0.05,-0.4637,0.4774,-0.2194,0.2568],[2,1,0.5185,0.8208,2.9566,0.03,-0.14,0.05,-0.4789,0.4876,-0.2152,0.2739],[2,1,0.4144,1.1636,2.8362,0.03,-0.14,0.05,-0.4926,0.4946,-0.2073,0.2922],[2,1,0.2802,1.5186,2.657,0.03,-0.14,0.05,-0.5066,0.5005,-0.1951,0.3145],[2,1,0.1181,1.8647,2.413,0.03,-0.14,0.05,-0.5231,0.5054,-0.1785,0.342],[2,1,-0.0695,2.1851,2.0979,0.03,-0.14,0.05,-0.5377,0.5091,-0.163,0.3667],[2,1,-0.2894,2.4734,1.6865,0.03,-0.14,0.05,-0.5637,0.5195,-0.1635,0.3846]],"far":{"cols":16,"w":512,"h":288,"span":[[0.8042,1.1934],[0.811,1.1963],[0.8101,1.2012],[0.8027,1.2061],[0.7983,1.2119],[0.7905,1.2178],[0.7856,1.2236],[0.7788,1.2295],[0.771,1.2354],[0.7637,1.2402],[0.7573,1.2461],[0.749,1.252],[0.7417,1.2578],[0.7354,1.2637],[0.7256,1.2705],[0.7188,1.2764],[0.7109,1.2832],[0.7007,1.2891],[0.6973,1.2939],[0.689,1.2998],[0.6797,1.3047],[0.6704,1.3096],[0.6631,1.3145],[0.6558,1.3174],[0.6479,1.3203],[0.6382,1.3223],[0.6338,1.3242],[0.6245,1.3242],[0.6206,1.3232],[0.6167,1.3213],[0.6074,1.3184],[0.604,1.3135],[0.6045,1.3096],[0.6006,1.3037],[0.5942,1.2979],[0.5894,1.293],[0.5859,1.2949],[0.5854,1.2969],[0.5806,1.2988],[0.5757,1.3008],[0.5767,1.3037],[0.5728,1.3057],[0.5718,1.3086],[0.5684,1.3115],[0.5679,1.3135],[0.5669,1.3164],[0.5703,1.3213],[0.5723,1.3281],[0.5718,1.3369],[0.5713,1.3447],[0.5728,1.3535],[0.5718,1.3633],[0.5708,1.373],[0.5786,1.3828],[0.5776,1.3945],[0.5762,1.4043],[0.5649,1.4268],[0.5596,1.4521],[0.5586,1.4775],[0.5415,1.5029],[0.5547,1.5283],[0.5405,1.5527],[0.5332,1.5771],[0.5381,1.5977],[0.5303,1.6084],[0.521,1.5996],[0.5195,1.584],[0.5195,1.5664],[0.5122,1.5723],[0.5024,1.5791],[0.5098,1.584],[0.5215,1.5879],[0.5884,1.5898],[0.5801,1.5918],[0.5786,1.5928],[0.5747,1.5938],[0.5708,1.5947],[0.564,1.5938],[0.5615,1.5957],[0.5596,1.5947],[0.5527,1.5957],[0.5557,1.5957],[0.5493,1.5947],[0.5474,1.5977],[0.5459,1.6055],[0.5444,1.6143],[0.543,1.623],[0.5415,1.6318],[0.5444,1.6406],[0.5493,1.6504],[0.5435,1.6602],[0.5435,1.6689],[0.5488,1.6787],[0.5522,1.6885],[0.5552,1.6982],[0.5454,1.708],[0.5498,1.7178],[0.5566,1.7285],[0.5586,1.7373],[0.562,1.7471],[0.5586,1.7559],[0.5508,1.7617],[0.5557,1.7617],[0.5493,1.7588],[0.5513,1.7529],[0.5386,1.7461],[0.5396,1.7373],[0.541,1.7275],[0.542,1.7178],[0.5435,1.7061],[0.5449,1.6943],[0.5464,1.6816],[0.5474,1.668],[0.48,1.6543],[0.4761,1.6396],[0.4734,1.626],[0.4792,1.6113],[0.4712,1.5986],[0.4868,1.5869],[0.4707,1.582],[0.4727,1.5762],[0.469,1.5693],[0.4712,1.5625],[0.4727,1.5537],[0.4763,1.5449],[0.4766,1.5352],[0.4775,1.5254],[0.4758,1.5146],[0.4792,1.5029],[0.4812,1.4912],[0.4822,1.4795],[0.4863,1.4932],[0.4856,1.5039],[0.4934,1.5107],[0.5005,1.5107],[0.5034,1.5039],[0.5161,1.4941],[0.5215,1.4814],[0.5273,1.4688],[0.5396,1.4541],[0.5469,1.4385],[0.5542,1.4229],[0.5679,1.4082],[0.5762,1.3926],[0.585,1.3994],[0.5913,1.3721],[0.603,1.3428],[0.6138,1.3164],[0.6201,1.333],[0.6328,1.3105],[0.6392,1.2852],[0.6543,1.2607],[0.6577,1.2393],[0.6704,1.2188],[0.6758,1.2002],[0.6895,1.1836],[0.6997,1.168],[0.707,1.1533],[0.7007,1.1406],[0.7129,1.1279],[0.7251,1.1172],[0.7358,1.1064],[0.7236,1.1016],[0.7324,1.0967],[0.7417,1.0928],[0.7617,1.0889],[0.7544,1.0859],[0.7573,1.083],[0.7598,1.083],[0.7598,1.083],[0.7598,1.083],[0.7598,1.083],[0.7598,1.082],[0.7563,1.084],[0.7529,1.0869],[0.7632,1.0918],[0.7559,1.0977],[0.7456,1.1064],[0.7437,1.1162],[0.7505,1.126],[0.7349,1.1377],[0.7334,1.1514],[0.7085,1.165],[0.7227,1.1807],[0.7246,1.1973],[0.7002,1.2158],[0.6968,1.2363],[0.6968,1.2578],[0.688,1.2822],[0.6841,1.3086],[0.6665,1.3379],[0.6689,1.373],[0.6641,1.4111],[0.6577,1.4453],[0.6528,1.4863],[0.6465,1.4941],[0.6387,1.4707],[0.6323,1.5127],[0.6255,1.5586],[0.6201,1.6064],[0.6182,1.6055],[0.606,1.6279],[0.6025,1.6494],[0.6025,1.6689],[0.5962,1.6885],[0.5889,1.7051],[0.5864,1.7227],[0.5791,1.7295],[0.5815,1.7324],[0.5771,1.7246],[0.5728,1.708],[0.5674,1.6865],[0.5684,1.668],[0.5635,1.6445],[0.5601,1.6182],[0.5488,1.5889],[0.5464,1.5615],[0.564,1.5537],[0.5649,1.5449],[0.5586,1.5361],[0.5547,1.5264],[0.5513,1.5156],[0.5479,1.5049],[0.5444,1.4941],[0.5405,1.4834],[0.5361,1.4717],[0.5254,1.4629],[0.5249,1.4551],[0.5234,1.4521],[0.5308,1.4473],[0.5757,1.4414],[0.5796,1.4365],[0.5835,1.4307],[0.585,1.4258],[0.5835,1.417],[0.5854,1.4092],[0.5757,1.4062],[0.5747,1.4092],[0.5684,1.4238],[0.5254,1.4404],[0.4963,1.4541],[0.4851,1.4688],[0.4819,1.4824],[0.4849,1.4951],[0.4851,1.5059],[0.4863,1.5088],[0.4888,1.4971],[0.4917,1.4824],[0.4937,1.4668],[0.564,1.4512],[0.5703,1.4355],[0.5776,1.4229],[0.585,1.4229],[0.5908,1.4189],[0.5962,1.4072],[0.603,1.4053],[0.604,1.4023],[0.6016,1.3994],[0.5854,1.3926],[0.5962,1.3418],[0.5576,1.2949],[0.5576,1.2852],[0.5513,1.2773],[0.5571,1.2695],[0.5635,1.2627],[0.5708,1.2549],[0.5776,1.248],[0.5854,1.2412],[0.5933,1.2354],[0.5981,1.2285],[0.6079,1.2236],[0.6157,1.2168],[0.623,1.2109],[0.6328,1.2051],[0.6401,1.2002],[0.6479,1.1943],[0.6558,1.1885],[0.6616,1.1836],[0.6577,1.1787],[0.668,1.1738],[0.6758,1.1699],[0.6855,1.166],[0.688,1.1611],[0.6997,1.1572],[0.7095,1.1533],[0.7173,1.1494],[0.7285,1.1455],[0.7329,1.1426],[0.7432,1.1387],[0.7456,1.1357],[0.7573,1.1328],[0.7651,1.1299],[0.771,1.1279],[0.7734,1.126],[0.771,1.1221],[0.7749,1.1211],[0.7861,1.1182],[0.7935,1.1123],[0.8164,1.1016],[0.8442,1.1123],[0.8682,1.1445]]}}`),tall:JSON.parse(`{"n":[106,78],"ar":0.62,"fx":0.5,"d":3.1,"pitch":[0.2085,0.3123,0.4318,0.5625,0.7023,0.8486,1.0],"frames":[[0.10405,0.0,-0.8899,0.6369,2.8767,0.0,-0.1,0.0,-0.3673,0.3325,-0.5614,0.5675],[0.13335,0.0117,-0.9083,0.6137,2.8147,-0.0146,-0.0991,0.0011,-0.3702,0.3416,-0.5717,0.5764],[0.14158,0.01921,-0.9336,0.5786,2.7205,-0.0372,-0.0977,0.0029,-0.3751,0.3559,-0.5883,0.5907],[0.1472,0.02538,-0.9579,0.5413,2.62,-0.0621,-0.0963,0.0049,-0.3803,0.3722,-0.6069,0.6068],[0.15164,0.03087,-0.9796,0.5038,2.5186,-0.088,-0.095,0.0069,-0.3857,0.3898,-0.6268,0.624],[0.15546,0.03594,-0.9984,0.467,2.4186,-0.1144,-0.0938,0.009,-0.3912,0.4083,-0.6477,0.6418],[0.15907,0.04074,-1.014,0.4313,2.3212,-0.1411,-0.0927,0.011,-0.3966,0.4278,-0.6695,0.6601],[0.16254,0.04535,-1.0264,0.3968,2.2269,-0.1679,-0.0918,0.0131,-0.4019,0.4482,-0.6921,0.6789],[0.16592,0.04985,-1.0356,0.3637,2.1364,-0.1947,-0.0911,0.0151,-0.407,0.461,-0.7086,0.6914],[0.16925,0.05428,-1.0416,0.3319,2.0499,-0.2212,-0.0905,0.0172,-0.412,0.461,-0.7148,0.6932],[0.17256,0.05868,-1.0441,0.3016,1.9678,-0.2474,-0.0902,0.0191,-0.4166,0.461,-0.7209,0.6946],[0.17588,0.06309,-1.0431,0.2726,1.8902,-0.2731,-0.0902,0.0211,-0.421,0.461,-0.7269,0.6956],[0.17922,0.06753,-1.0382,0.2451,1.8176,-0.298,-0.0905,0.0229,-0.425,0.461,-0.7327,0.6963],[0.1826,0.07203,-1.0292,0.2189,1.7503,-0.3219,-0.0912,0.0247,-0.4286,0.461,-0.7383,0.6965],[0.18603,0.07659,-1.0156,0.1942,1.6891,-0.3443,-0.0924,0.0263,-0.4317,0.461,-0.7432,0.6966],[0.1895,0.0812,-0.997,0.1712,1.6345,-0.3646,-0.0941,0.0277,-0.4344,0.461,-0.7468,0.6973],[0.19298,0.08583,-0.9728,0.1499,1.5875,-0.3823,-0.0963,0.0289,-0.4384,0.461,-0.7515,0.6992],[0.19644,0.09044,-0.9429,0.1305,1.5485,-0.3968,-0.0991,0.0298,-0.444,0.461,-0.7572,0.7024],[0.19971,0.09479,-0.9074,0.1131,1.5176,-0.4079,-0.1025,0.0304,-0.45,0.461,-0.763,0.7064],[0.20256,0.09857,-0.8684,0.0975,1.4921,-0.417,-0.1061,0.0308,-0.4557,0.461,-0.7684,0.7101],[0.20512,0.10198,-0.8282,0.083,1.4696,-0.4248,-0.1099,0.0311,-0.4609,0.461,-0.7737,0.7131],[0.20749,0.10513,-0.7875,0.0695,1.4487,-0.4318,-0.1137,0.0313,-0.461,0.461,-0.7741,0.713],[0.20973,0.10811,-0.747,0.0566,1.4285,-0.438,-0.1176,0.0315,-0.461,0.461,-0.7736,0.7135],[0.21187,0.11096,-0.7068,0.0442,1.4087,-0.4437,-0.1216,0.0316,-0.461,0.461,-0.7721,0.7149],[0.21394,0.11371,-0.6672,0.0323,1.3889,-0.4489,-0.1256,0.0316,-0.461,0.461,-0.7709,0.7162],[0.21596,0.11639,-0.6282,0.0208,1.3689,-0.4537,-0.1297,0.0317,-0.461,0.461,-0.7696,0.7175],[0.21794,0.11902,-0.5901,0.0096,1.3485,-0.4581,-0.1338,0.0317,-0.461,0.461,-0.7681,0.719],[0.21989,0.12162,-0.5528,-0.0012,1.3277,-0.4622,-0.1379,0.0316,-0.461,0.461,-0.7664,0.7207],[0.22183,0.12421,-0.5165,-0.0119,1.3065,-0.466,-0.1421,0.0316,-0.461,0.461,-0.7643,0.7227],[0.22378,0.12679,-0.4812,-0.0223,1.2847,-0.4695,-0.1463,0.0315,-0.461,0.461,-0.7634,0.7237],[0.22573,0.12939,-0.4469,-0.0326,1.2623,-0.4727,-0.1506,0.0314,-0.461,0.461,-0.7623,0.7247],[0.22771,0.13202,-0.4138,-0.0427,1.2394,-0.4757,-0.1549,0.0313,-0.461,0.461,-0.7767,0.7104],[0.22973,0.13471,-0.3817,-0.0527,1.2159,-0.4783,-0.1592,0.0312,-0.461,0.461,-0.7774,0.7096],[0.2318,0.13746,-0.3508,-0.0626,1.1918,-0.4807,-0.1637,0.0311,-0.461,0.461,-0.7779,0.7091],[0.23395,0.14032,-0.3212,-0.0724,1.1672,-0.4828,-0.1681,0.0309,-0.461,0.461,-0.7786,0.7084],[0.2362,0.14331,-0.2929,-0.0822,1.142,-0.4845,-0.1727,0.0308,-0.461,0.461,-0.7791,0.708],[0.23859,0.1465,-0.266,-0.0921,1.1162,-0.4858,-0.1774,0.0306,-0.461,0.461,-0.7795,0.7076],[0.2412,0.14996,-0.2406,-0.1021,1.0899,-0.4866,-0.1822,0.0305,-0.461,0.461,-0.7772,0.7098],[0.24413,0.15386,-0.2172,-0.1124,1.063,-0.4867,-0.1872,0.0303,-0.461,0.461,-0.8151,0.672],[0.24764,0.15852,-0.1964,-0.1232,1.0355,-0.4856,-0.1925,0.0301,-0.461,0.461,-0.8182,0.6688],[0.25251,0.16501,-0.1811,-0.1354,1.0076,-0.482,-0.1983,0.03,-0.461,0.461,-0.8127,0.6743],[0.25836,0.17278,-0.1869,-0.1457,0.9904,-0.4735,-0.203,0.03,-0.461,0.461,-0.8066,0.6805],[0.26187,0.17746,-0.2042,-0.1503,0.9855,-0.4655,-0.2048,0.03,-0.461,0.461,-0.8038,0.6833],[0.26462,0.18111,-0.2234,-0.1532,0.9834,-0.458,-0.2058,0.03,-0.461,0.461,-0.8018,0.6852],[0.267,0.18427,-0.2433,-0.1552,0.9821,-0.4506,-0.2063,0.03,-0.461,0.461,-0.7625,0.7245],[0.26915,0.18713,-0.2636,-0.1567,0.9811,-0.4433,-0.2067,0.03,-0.461,0.461,-0.7648,0.7223],[0.27116,0.1898,-0.2839,-0.1578,0.98,-0.4361,-0.2068,0.03,-0.461,0.461,-0.7672,0.7198],[0.27306,0.19234,-0.3043,-0.1586,0.9786,-0.4289,-0.2068,0.03,-0.461,0.461,-0.7697,0.7174],[0.27489,0.19477,-0.3245,-0.1592,0.9768,-0.4216,-0.2067,0.03,-0.461,0.461,-0.77,0.717],[0.27667,0.19713,-0.3444,-0.1597,0.9746,-0.4143,-0.2065,0.03,-0.461,0.461,-0.7698,0.7173],[0.27841,0.19945,-0.3642,-0.16,0.9718,-0.407,-0.2063,0.03,-0.461,0.461,-0.7695,0.7176],[0.28013,0.20174,-0.3835,-0.1601,0.9685,-0.3995,-0.206,0.03,-0.461,0.461,-0.7691,0.7179],[0.28184,0.20401,-0.4025,-0.1602,0.9647,-0.392,-0.2056,0.03,-0.461,0.461,-0.7689,0.7181],[0.28355,0.20628,-0.421,-0.1601,0.9603,-0.3844,-0.2052,0.03,-0.461,0.461,-0.7693,0.7178],[0.28527,0.20858,-0.4389,-0.1599,0.9553,-0.3766,-0.2048,0.03,-0.461,0.461,-0.7514,0.7356],[0.28702,0.2109,-0.4562,-0.1597,0.9499,-0.3687,-0.2043,0.03,-0.461,0.461,-0.7548,0.7323],[0.28881,0.21328,-0.4727,-0.1594,0.9439,-0.3605,-0.2038,0.03,-0.461,0.461,-0.758,0.7291],[0.29066,0.21573,-0.4884,-0.159,0.9375,-0.3522,-0.2033,0.03,-0.461,0.461,-0.7613,0.7257],[0.29258,0.2183,-0.5029,-0.1586,0.9307,-0.3435,-0.2028,0.03,-0.461,0.461,-0.7656,0.7214],[0.29462,0.22101,-0.5162,-0.158,0.9236,-0.3344,-0.2022,0.03,-0.461,0.461,-0.7678,0.7192],[0.29683,0.22395,-0.5277,-0.1574,0.9164,-0.3247,-0.2016,0.03,-0.461,0.461,-0.7678,0.7193],[0.2993,0.22723,-0.5368,-0.1568,0.9091,-0.3142,-0.2011,0.03,-0.461,0.461,-0.7694,0.7177],[0.30224,0.23114,-0.5418,-0.156,0.9024,-0.3021,-0.2005,0.03,-0.461,0.461,-0.7674,0.7196],[0.30639,0.23666,-0.5367,-0.1551,0.8976,-0.2864,-0.2001,0.03,-0.461,0.461,-0.7646,0.7224],[0.3111,0.24292,-0.5115,-0.1545,0.9005,-0.2703,-0.2001,0.03,-0.461,0.461,-0.7639,0.7232],[0.31426,0.24712,-0.4829,-0.1541,0.9071,-0.2598,-0.2004,0.0299,-0.461,0.461,-0.7649,0.7221],[0.31687,0.25059,-0.4532,-0.1539,0.9145,-0.2512,-0.2007,0.0298,-0.461,0.461,-0.7668,0.7203],[0.31919,0.25368,-0.4227,-0.1537,0.9222,-0.2436,-0.2011,0.0297,-0.461,0.461,-0.769,0.7181],[0.32133,0.25653,-0.3915,-0.1534,0.9298,-0.2366,-0.2015,0.0296,-0.461,0.461,-0.7686,0.7185],[0.32335,0.25921,-0.3599,-0.1531,0.9371,-0.2301,-0.2018,0.0295,-0.461,0.461,-0.7637,0.7234],[0.32529,0.26179,-0.3277,-0.1527,0.9441,-0.2239,-0.2022,0.0294,-0.461,0.461,-0.7595,0.7276],[0.32717,0.26429,-0.2951,-0.1523,0.9506,-0.218,-0.2025,0.0293,-0.461,0.461,-0.7554,0.7317],[0.32901,0.26674,-0.2621,-0.1517,0.9567,-0.2121,-0.2028,0.0292,-0.461,0.461,-0.751,0.7361],[0.33084,0.26917,-0.2288,-0.1511,0.9623,-0.2064,-0.2031,0.0291,-0.461,0.461,-0.7469,0.7401],[0.33265,0.27159,-0.1951,-0.1503,0.9674,-0.2008,-0.2033,0.0291,-0.461,0.461,-0.7448,0.7423],[0.33448,0.27402,-0.1611,-0.1494,0.972,-0.1952,-0.2035,0.029,-0.461,0.461,-0.744,0.743],[0.33633,0.27648,-0.1269,-0.1484,0.9762,-0.1895,-0.2036,0.029,-0.461,0.461,-0.7454,0.7416],[0.33822,0.27899,-0.0924,-0.1471,0.98,-0.1837,-0.2036,0.029,-0.461,0.461,-0.7469,0.7401],[0.34018,0.28159,-0.0576,-0.1456,0.9836,-0.1779,-0.2036,0.029,-0.461,0.461,-0.7485,0.7385],[0.34222,0.28431,-0.0227,-0.1438,0.9871,-0.1718,-0.2034,0.029,-0.461,0.461,-0.75,0.7371],[0.34439,0.2872,0.0123,-0.1415,0.9907,-0.1653,-0.2031,0.0291,-0.461,0.461,-0.7507,0.7363],[0.34676,0.29034,0.0474,-0.1387,0.9949,-0.1584,-0.2026,0.0293,-0.461,0.461,-0.7512,0.7358],[0.34943,0.2939,0.0824,-0.135,1.0006,-0.1507,-0.2017,0.0295,-0.461,0.461,-0.7534,0.7336],[0.35269,0.29823,0.1168,-0.1297,1.0098,-0.1414,-0.2003,0.0299,-0.461,0.461,-0.7558,0.7312],[0.35662,0.30346,0.1489,-0.1205,1.0346,-0.1299,-0.1976,0.0307,-0.461,0.461,-0.7577,0.7294],[0.36014,0.30815,0.1745,-0.1082,1.0809,-0.119,-0.1942,0.0317,-0.461,0.461,-0.7552,0.7319],[0.36314,0.31213,0.1941,-0.0944,1.1379,-0.1095,-0.1906,0.0327,-0.461,0.461,-0.7519,0.7351],[0.3658,0.31567,0.2094,-0.0797,1.2021,-0.1008,-0.187,0.0337,-0.461,0.461,-0.7486,0.7384],[0.36825,0.31892,0.2213,-0.064,1.2723,-0.0927,-0.1835,0.0347,-0.461,0.461,-0.7458,0.7412],[0.37054,0.32198,0.2302,-0.0472,1.3481,-0.0852,-0.1799,0.0357,-0.461,0.461,-0.7417,0.7454],[0.37274,0.3249,0.2361,-0.0294,1.4295,-0.0779,-0.1763,0.0368,-0.461,0.461,-0.7384,0.7487],[0.37487,0.32773,0.2392,-0.0103,1.5166,-0.071,-0.1727,0.0378,-0.461,0.461,-0.7358,0.7512],[0.37696,0.3305,0.2392,0.0101,1.6094,-0.0643,-0.1692,0.0388,-0.461,0.461,-0.7338,0.7533],[0.37902,0.33325,0.2359,0.0319,1.7081,-0.0579,-0.1656,0.0398,-0.461,0.461,-0.7322,0.7548],[0.38107,0.33598,0.2292,0.0552,1.8129,-0.0516,-0.1621,0.0408,-0.461,0.461,-0.731,0.756],[0.38314,0.33873,0.2188,0.08,1.9238,-0.0455,-0.1586,0.0418,-0.461,0.461,-0.7302,0.7569],[0.38523,0.34151,0.2043,0.1066,2.0409,-0.0395,-0.1551,0.0428,-0.461,0.461,-0.7298,0.7573],[0.38737,0.34436,0.1856,0.1348,2.1644,-0.0337,-0.1516,0.0438,-0.461,0.461,-0.7296,0.7575],[0.38959,0.3473,0.1622,0.165,2.2942,-0.0281,-0.1482,0.0448,-0.461,0.461,-0.7295,0.7576],[0.39191,0.35038,0.1339,0.1969,2.4301,-0.0226,-0.1447,0.0458,-0.4413,0.461,-0.7137,0.7416],[0.39438,0.35367,0.1005,0.2307,2.5717,-0.0173,-0.1414,0.0468,-0.4208,0.4499,-0.6883,0.716],[0.39708,0.35727,0.0618,0.2662,2.7182,-0.0121,-0.1381,0.0477,-0.4013,0.4201,-0.649,0.6759],[0.40018,0.36139,0.0183,0.303,2.8675,-0.0072,-0.1349,0.0486,-0.3829,0.3936,-0.6133,0.639],[0.40408,0.36658,-0.0284,0.3397,3.0141,-0.0028,-0.1319,0.0495,-0.366,0.3705,-0.5818,0.6062],[0.41353,0.37782,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865],[0.45248,0.3985,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865],[0.7285,0.3985,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865],[0.74729,0.42411,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865],[0.75399,0.44567,-0.0716,0.3525,3.0658,0.0033,-0.1309,0.0498,-0.3626,0.3606,-0.5713,0.5952],[0.75708,0.45728,-0.0996,0.3197,2.9379,0.0133,-0.1335,0.0491,-0.3839,0.372,-0.5976,0.6217],[0.75947,0.4663,-0.1275,0.2834,2.7947,0.0251,-0.1365,0.0483,-0.4108,0.3856,-0.6301,0.6544],[0.76154,0.4741,-0.152,0.2472,2.6496,0.0378,-0.1397,0.0474,-0.4419,0.4003,-0.6673,0.6909],[0.76341,0.48116,-0.1722,0.2122,2.5071,0.0511,-0.1431,0.0466,-0.461,0.4156,-0.6957,0.7182],[0.76516,0.48773,-0.1878,0.1788,2.3695,0.0649,-0.1465,0.0457,-0.461,0.4314,-0.7093,0.73],[0.76681,0.49395,-0.1989,0.1473,2.2377,0.0789,-0.1499,0.0447,-0.461,0.4475,-0.7236,0.7417],[0.76839,0.49992,-0.2059,0.1178,2.1124,0.0932,-0.1534,0.0438,-0.461,0.461,-0.7361,0.7509],[0.76992,0.50571,-0.209,0.0901,1.9938,0.1078,-0.1569,0.0429,-0.461,0.461,-0.7383,0.7488],[0.77142,0.51136,-0.2084,0.0644,1.8819,0.1225,-0.1604,0.0419,-0.461,0.461,-0.7409,0.7461],[0.7729,0.51693,-0.2046,0.0404,1.7767,0.1374,-0.1638,0.041,-0.461,0.461,-0.7442,0.7428],[0.77436,0.52244,-0.1977,0.0181,1.6781,0.1525,-0.1673,0.04,-0.461,0.461,-0.7478,0.7393],[0.77582,0.52794,-0.1882,-0.0026,1.5858,0.1678,-0.1707,0.0391,-0.461,0.461,-0.75,0.737],[0.77729,0.53346,-0.1762,-0.0219,1.4999,0.1833,-0.1741,0.0382,-0.461,0.461,-0.7528,0.7342],[0.77877,0.53904,-0.162,-0.0397,1.42,0.1989,-0.1774,0.0372,-0.461,0.461,-0.7564,0.7307],[0.78027,0.54473,-0.1457,-0.0562,1.3461,0.2148,-0.1807,0.0363,-0.461,0.461,-0.7607,0.7264],[0.78183,0.55057,-0.1274,-0.0715,1.278,0.231,-0.1839,0.0353,-0.461,0.461,-0.7626,0.7244],[0.78344,0.55666,-0.1073,-0.0857,1.2157,0.2475,-0.1871,0.0344,-0.461,0.461,-0.7671,0.7199],[0.78515,0.56309,-0.0852,-0.0987,1.1595,0.2645,-0.1902,0.0335,-0.461,0.461,-0.7713,0.7157],[0.78699,0.57003,-0.0609,-0.1107,1.1099,0.2821,-0.1931,0.0326,-0.461,0.461,-0.7724,0.7147],[0.78903,0.57774,-0.0339,-0.1215,1.0681,0.3005,-0.1959,0.0316,-0.461,0.461,-0.7728,0.7142],[0.7914,0.58667,-0.0032,-0.1308,1.0378,0.3202,-0.1983,0.0308,-0.461,0.461,-0.7722,0.7149],[0.79402,0.59656,0.0299,-0.1371,1.0279,0.3392,-0.2,0.03,-0.461,0.461,-0.7696,0.7175],[0.79635,0.60535,0.0632,-0.1399,1.0331,0.3549,-0.2004,0.0296,-0.461,0.461,-0.7676,0.7195],[0.79834,0.61284,0.0991,-0.1412,1.0399,0.3687,-0.2002,0.0293,-0.461,0.461,-0.7648,0.7222],[0.80013,0.61958,0.1365,-0.1417,1.0471,0.3813,-0.1995,0.0291,-0.461,0.461,-0.761,0.7261],[0.80179,0.62582,0.1749,-0.1415,1.0543,0.393,-0.1986,0.0289,-0.461,0.461,-0.7594,0.7276],[0.80335,0.63171,0.2143,-0.1409,1.0613,0.4041,-0.1975,0.0288,-0.461,0.461,-0.7585,0.7285],[0.80484,0.63735,0.2543,-0.1399,1.0678,0.4148,-0.1963,0.0288,-0.461,0.461,-0.7549,0.7322],[0.80629,0.64281,0.2948,-0.1386,1.0737,0.425,-0.1949,0.0288,-0.461,0.461,-0.7534,0.7337],[0.8077,0.64814,0.3358,-0.1371,1.079,0.4349,-0.1934,0.0288,-0.461,0.461,-0.7521,0.7349],[0.80909,0.65337,0.3772,-0.1354,1.0834,0.4444,-0.1918,0.0288,-0.461,0.461,-0.7509,0.7361],[0.81047,0.65855,0.4188,-0.1336,1.0871,0.4537,-0.1902,0.0288,-0.461,0.461,-0.7499,0.7372],[0.81184,0.66371,0.4607,-0.1316,1.0899,0.4628,-0.1886,0.0289,-0.461,0.461,-0.7488,0.7382],[0.81321,0.66888,0.5027,-0.1294,1.0917,0.4716,-0.1868,0.0289,-0.461,0.461,-0.7498,0.7372],[0.81459,0.67409,0.5447,-0.1272,1.0927,0.4802,-0.1851,0.029,-0.461,0.461,-0.7506,0.7364],[0.81599,0.67936,0.5867,-0.1249,1.0927,0.4886,-0.1833,0.0291,-0.461,0.461,-0.7514,0.7357],[0.81742,0.68475,0.6286,-0.1224,1.0918,0.4969,-0.1816,0.0292,-0.461,0.461,-0.7525,0.7345],[0.81889,0.6903,0.6702,-0.12,1.0901,0.5049,-0.1798,0.0293,-0.461,0.461,-0.7538,0.7333],[0.82042,0.69606,0.7115,-0.1174,1.0875,0.5127,-0.178,0.0294,-0.461,0.461,-0.7547,0.7323],[0.82202,0.70212,0.7522,-0.1148,1.0841,0.5203,-0.1762,0.0295,-0.461,0.461,-0.7556,0.7315],[0.82374,0.7086,0.7922,-0.1122,1.0802,0.5276,-0.1745,0.0297,-0.461,0.461,-0.7578,0.7292],[0.82562,0.71569,0.8311,-0.1097,1.0758,0.5346,-0.1729,0.0298,-0.461,0.461,-0.7599,0.7272],[0.82777,0.72378,0.8683,-0.1071,1.0715,0.5413,-0.1715,0.0299,-0.461,0.461,-0.7611,0.7259],[0.83043,0.7338,0.902,-0.1048,1.0684,0.5473,-0.1703,0.03,-0.461,0.461,-0.7599,0.7272],[0.83471,0.74993,0.9245,-0.1035,1.0716,0.5516,-0.1703,0.03,-0.461,0.461,-0.758,0.7291],[0.83927,0.76713,0.9127,-0.1046,1.086,0.5514,-0.1726,0.0297,-0.461,0.461,-0.7554,0.7316],[0.84245,0.77914,0.8874,-0.1064,1.1011,0.5485,-0.1753,0.0295,-0.461,0.461,-0.7533,0.7338],[0.84515,0.78931,0.8572,-0.1082,1.1161,0.5441,-0.1778,0.0292,-0.461,0.461,-0.751,0.7361],[0.84761,0.79857,0.8244,-0.1099,1.1307,0.5386,-0.1803,0.029,-0.461,0.461,-0.7473,0.7397],[0.84993,0.80733,0.7899,-0.1112,1.1451,0.532,-0.1827,0.0289,-0.461,0.461,-0.744,0.7431],[0.85219,0.81586,0.7543,-0.1122,1.1593,0.5243,-0.1849,0.0288,-0.461,0.461,-0.7419,0.7452],[0.85445,0.82435,0.7181,-0.1126,1.1735,0.5154,-0.1868,0.0288,-0.461,0.461,-0.7398,0.7472],[0.85674,0.83298,0.6817,-0.1125,1.188,0.5049,-0.1884,0.0289,-0.461,0.461,-0.7379,0.7491],[0.85912,0.84196,0.6458,-0.1114,1.2032,0.4926,-0.1896,0.0291,-0.461,0.461,-0.7362,0.7509],[0.86167,0.85157,0.6111,-0.109,1.2201,0.4776,-0.1903,0.0294,-0.461,0.461,-0.7346,0.7525],[0.86449,0.86222,0.5798,-0.1045,1.2397,0.4589,-0.19,0.03,-0.461,0.461,-0.7338,0.7532],[0.86707,0.87194,0.5555,-0.0971,1.2737,0.437,-0.1885,0.0309,-0.461,0.461,-0.7335,0.7535],[0.86916,0.87984,0.5368,-0.0877,1.3207,0.4143,-0.1865,0.0319,-0.461,0.461,-0.7333,0.7538],[0.87101,0.88678,0.5214,-0.077,1.376,0.3915,-0.1843,0.0329,-0.461,0.461,-0.7332,0.7539],[0.8727,0.89317,0.5087,-0.0652,1.438,0.3685,-0.1819,0.0339,-0.461,0.461,-0.7333,0.7538],[0.8743,0.89921,0.4982,-0.0522,1.5063,0.3454,-0.1794,0.035,-0.461,0.461,-0.7331,0.7539],[0.87585,0.90503,0.4901,-0.038,1.5808,0.322,-0.1767,0.036,-0.461,0.461,-0.7315,0.7555],[0.87735,0.91071,0.4842,-0.0226,1.6615,0.2984,-0.174,0.0371,-0.461,0.461,-0.7302,0.7568],[0.87884,0.91633,0.4808,-0.0059,1.7488,0.2747,-0.1712,0.0382,-0.461,0.461,-0.7292,0.7578],[0.88033,0.92193,0.4799,0.0122,1.8427,0.2508,-0.1683,0.0394,-0.461,0.461,-0.7285,0.7586],[0.88183,0.92758,0.4819,0.0318,1.9436,0.2268,-0.1653,0.0405,-0.461,0.461,-0.7281,0.759],[0.88335,0.93331,0.487,0.0531,2.0516,0.2027,-0.1623,0.0417,-0.461,0.4601,-0.7272,0.7585],[0.88491,0.93918,0.4954,0.0759,2.1668,0.1786,-0.1593,0.0428,-0.461,0.4453,-0.7152,0.7465],[0.88652,0.94527,0.5073,0.1005,2.2894,0.1545,-0.1562,0.044,-0.461,0.4309,-0.7038,0.7348],[0.88821,0.95165,0.5231,0.1268,2.4191,0.1306,-0.1532,0.0451,-0.461,0.4176,-0.6934,0.7237],[0.8901,0.95844,0.5427,0.1548,2.5552,0.107,-0.1501,0.0463,-0.4455,0.4044,-0.6708,0.7001],[0.89233,0.96585,0.5662,0.1841,2.6962,0.084,-0.1471,0.0474,-0.4127,0.3915,-0.6345,0.6627],[0.89518,0.97422,0.5929,0.2141,2.8388,0.062,-0.1443,0.0484,-0.3835,0.3792,-0.6016,0.6286],[0.89937,0.98441,0.621,0.2429,2.9744,0.0423,-0.1416,0.0494,-0.3588,0.3681,-0.5734,0.5991],[0.91402,1.0,0.6407,0.2619,3.0626,0.03,-0.14,0.05,-0.3442,0.3612,-0.5564,0.5813],[2,1,0.558,0.5016,3.0366,0.03,-0.14,0.05,-0.348,0.3595,-0.5517,0.5893],[2,1,0.4145,0.8124,2.9749,0.03,-0.14,0.05,-0.3538,0.3562,-0.5426,0.6025],[2,1,0.2017,1.1574,2.8602,0.03,-0.14,0.05,-0.361,0.3504,-0.5292,0.6182],[2,1,-0.0892,1.5133,2.6696,0.03,-0.14,0.05,-0.3712,0.3418,-0.5147,0.6353],[2,1,-0.4752,1.8624,2.3619,0.03,-0.14,0.05,-0.3847,0.3304,-0.505,0.6485],[2,1,-1.0312,2.186,1.8032,0.03,-0.14,0.05,-0.3896,0.2883,-0.4884,0.6051],[2,1,-1.5888,2.4686,-0.3801,0.03,-0.14,0.05,-0.3996,0.1743,-0.4977,0.4281]],"far":{"cols":16,"w":256,"h":413,"span":[[0.8135,1.1943],[0.8081,1.1982],[0.8042,1.2061],[0.7949,1.2129],[0.79,1.2207],[0.7759,1.2285],[0.7646,1.2363],[0.7549,1.2441],[0.7495,1.251],[0.7324,1.2598],[0.7188,1.2666],[0.7114,1.2744],[0.6987,1.2803],[0.6875,1.2861],[0.6738,1.29],[0.6655,1.293],[0.6543,1.293],[0.6436,1.292],[0.6382,1.2871],[0.6279,1.2803],[0.6235,1.2725],[0.6226,1.2637],[0.6157,1.2559],[0.6118,1.2568],[0.6089,1.2578],[0.605,1.2598],[0.604,1.2617],[0.6011,1.2637],[0.5996,1.2656],[0.5981,1.2686],[0.604,1.2764],[0.603,1.2852],[0.6133,1.2949],[0.6279,1.3047],[0.6313,1.3154],[0.5967,1.3262],[0.6006,1.3369],[0.5952,1.3496],[0.584,1.3662],[0.5806,1.3818],[0.5859,1.4004],[0.5698,1.4141],[0.5664,1.417],[0.5562,1.4209],[0.5601,1.4258],[0.5513,1.4277],[0.5449,1.4287],[0.5532,1.4277],[0.5605,1.4277],[0.5542,1.4268],[0.5469,1.4268],[0.542,1.4258],[0.5366,1.4248],[0.5312,1.4307],[0.5264,1.4395],[0.5225,1.4473],[0.519,1.4551],[0.5146,1.4639],[0.5107,1.4727],[0.5078,1.4814],[0.5054,1.4902],[0.5063,1.499],[0.5024,1.5078],[0.5049,1.5156],[0.5054,1.5176],[0.5107,1.5137],[0.5122,1.5078],[0.5161,1.5],[0.5195,1.4912],[0.5234,1.4805],[0.5269,1.4688],[0.5391,1.4561],[0.5264,1.4434],[0.5356,1.4307],[0.5366,1.4199],[0.5249,1.416],[0.5205,1.4111],[0.5239,1.4033],[0.5234,1.3955],[0.5239,1.3867],[0.5303,1.377],[0.5347,1.3662],[0.5337,1.3672],[0.5352,1.3779],[0.5474,1.3779],[0.5591,1.3652],[0.5713,1.3467],[0.5752,1.3271],[0.5952,1.3066],[0.6069,1.2861],[0.6206,1.2656],[0.6318,1.2461],[0.6411,1.2266],[0.6572,1.208],[0.6738,1.2051],[0.688,1.1816],[0.6953,1.1611],[0.7114,1.1426],[0.7197,1.1367],[0.7266,1.1182],[0.748,1.1035],[0.7524,1.0957],[0.7466,1.0908],[0.7793,1.0859],[0.7593,1.083],[0.7593,1.083],[0.7593,1.083],[0.7593,1.082],[0.7827,1.084],[0.7808,1.0889],[0.7446,1.0977],[0.7319,1.1104],[0.7544,1.126],[0.7261,1.1436],[0.7368,1.1484],[0.7344,1.1641],[0.7358,1.1855],[0.7021,1.21],[0.7075,1.2119],[0.6904,1.2295],[0.6812,1.2471],[0.6763,1.2656],[0.6704,1.2852],[0.6626,1.3037],[0.6562,1.3223],[0.647,1.3408],[0.6416,1.3594],[0.6333,1.3857],[0.6597,1.4131],[0.6606,1.4375],[0.6616,1.4482],[0.6641,1.4453],[0.667,1.4414],[0.6714,1.4355],[0.6719,1.4287],[0.6748,1.4199],[0.5825,1.4111],[0.5854,1.4004],[0.5918,1.3896],[0.5854,1.3779],[0.5801,1.3662],[0.5732,1.3555],[0.5664,1.3506],[0.5601,1.3457],[0.541,1.3398],[0.6011,1.334],[0.5933,1.3252],[0.6113,1.3193],[0.6118,1.3252],[0.6016,1.3428],[0.5352,1.3604],[0.5303,1.377],[0.5283,1.3926],[0.5269,1.3994],[0.5327,1.3867],[0.5991,1.3701],[0.6035,1.3535],[0.6123,1.3379],[0.6211,1.3379],[0.627,1.3281],[0.6211,1.3262],[0.6177,1.3232],[0.5825,1.293],[0.5693,1.2402],[0.5864,1.2305],[0.5947,1.2217],[0.6045,1.2129],[0.6147,1.2051],[0.624,1.1982],[0.6367,1.1904],[0.645,1.1846],[0.6592,1.1787],[0.6709,1.1729],[0.6797,1.168],[0.689,1.1631],[0.6953,1.1572],[0.7056,1.1523],[0.7104,1.1475],[0.7295,1.1436],[0.7388,1.1387],[0.7451,1.1348],[0.7598,1.1318],[0.769,1.1279],[0.7744,1.126],[0.7749,1.1182],[0.7734,1.1104],[0.7788,1.0967],[0.7974,1.0947],[0.8242,1.1309],[0.856,1.2021],[0.875,1.4189]]}}`)},tower:{m:78,wide:JSON.parse(`{"n":[170,124],"ar":1.77778,"fx":0.64,"d":3.65,"pitch":[0.254,0.3514,0.4671,0.5891,0.7198,0.8564,1.0028],"frames":[[0.10405,0.0,-1.2426,1.2583,3.3012,0.0,0.32,0.0,-0.5212,0.5165,-0.3009,0.2242],[0.12778,0.01001,-1.2344,1.2344,3.2558,0.0054,0.3159,-0.0006,-0.5297,0.5221,-0.3046,0.2277],[0.13491,0.01694,-1.2194,1.1929,3.1768,0.0148,0.3088,-0.0018,-0.5451,0.5323,-0.3113,0.2339],[0.13971,0.02262,-1.2014,1.1466,3.088,0.0256,0.3008,-0.0031,-0.5634,0.5444,-0.3194,0.2411],[0.14344,0.02761,-1.1814,1.0987,2.9955,0.0371,0.2923,-0.0045,-0.5838,0.5578,-0.3286,0.2491],[0.14656,0.03214,-1.1598,1.0505,2.9019,0.049,0.2835,-0.006,-0.6065,0.5727,-0.3386,0.2581],[0.14925,0.03635,-1.1368,1.0027,2.8085,0.0612,0.2746,-0.0076,-0.6314,0.5894,-0.3494,0.2683],[0.15165,0.04031,-1.1128,0.9558,2.7161,0.0734,0.2656,-0.0091,-0.658,0.6071,-0.3612,0.279],[0.15384,0.04409,-1.0878,0.9101,2.6254,0.0858,0.2566,-0.0107,-0.6865,0.6259,-0.3739,0.2902],[0.15593,0.04771,-1.062,0.8656,2.5365,0.0982,0.2477,-0.0124,-0.7168,0.646,-0.3878,0.3018],[0.15795,0.05121,-1.0354,0.8225,2.4499,0.1106,0.2388,-0.014,-0.7493,0.6672,-0.4027,0.3141],[0.15991,0.05462,-1.0083,0.7809,2.3655,0.123,0.23,-0.0157,-0.7844,0.6894,-0.4189,0.3269],[0.16183,0.05794,-0.9806,0.7407,2.2835,0.1354,0.2213,-0.0173,-0.8155,0.7067,-0.4301,0.3402],[0.1637,0.06119,-0.9524,0.7019,2.2039,0.1476,0.2127,-0.019,-0.8367,0.7128,-0.4301,0.354],[0.16555,0.0644,-0.9238,0.6646,2.1268,0.1598,0.2043,-0.0207,-0.8594,0.7183,-0.4301,0.3683],[0.16737,0.06756,-0.895,0.6288,2.0521,0.1719,0.1959,-0.0224,-0.8837,0.7234,-0.4301,0.3832],[0.16917,0.07069,-0.8658,0.5944,1.9798,0.1839,0.1878,-0.0242,-0.9099,0.7276,-0.4301,0.3985],[0.17096,0.0738,-0.8365,0.5613,1.91,0.1957,0.1798,-0.0259,-0.938,0.7309,-0.4301,0.4144],[0.17275,0.07689,-0.8069,0.5297,1.8424,0.2075,0.172,-0.0276,-0.9746,0.7252,-0.4301,0.4301],[0.17453,0.07999,-0.7773,0.4993,1.7772,0.219,0.1644,-0.0294,-1.0032,0.6966,-0.4301,0.4301],[0.17632,0.08309,-0.7475,0.4703,1.7142,0.2304,0.1571,-0.0312,-1.0358,0.664,-0.4301,0.4301],[0.17812,0.08622,-0.7177,0.4425,1.6534,0.2416,0.15,-0.033,-1.0729,0.6269,-0.4301,0.4301],[0.17994,0.08937,-0.6879,0.416,1.5948,0.2527,0.1431,-0.0347,-1.1158,0.584,-0.4301,0.4301],[0.18178,0.09256,-0.658,0.3908,1.5382,0.2635,0.1366,-0.0366,-1.1199,0.5799,-0.4301,0.4301],[0.18365,0.09581,-0.6281,0.3668,1.4837,0.2741,0.1303,-0.0384,-1.1199,0.5799,-0.4301,0.4301],[0.18556,0.09913,-0.5983,0.344,1.4311,0.2844,0.1245,-0.0403,-1.1199,0.5799,-0.4301,0.4301],[0.18754,0.10255,-0.5684,0.3225,1.3805,0.2944,0.1191,-0.0422,-1.1199,0.5799,-0.4301,0.4301],[0.18958,0.1061,-0.5386,0.3022,1.3317,0.3041,0.1141,-0.0441,-1.1199,0.5799,-0.4301,0.4301],[0.19172,0.10981,-0.5088,0.2832,1.2848,0.3133,0.1098,-0.0461,-1.1199,0.5799,-0.4301,0.4301],[0.19398,0.11373,-0.4789,0.2657,1.2397,0.3221,0.1063,-0.0481,-1.1199,0.5799,-0.4301,0.4301],[0.1964,0.11794,-0.4489,0.2498,1.1965,0.3302,0.1037,-0.0502,-1.1199,0.5799,-0.4301,0.4301],[0.19898,0.12242,-0.419,0.2357,1.1549,0.3374,0.1023,-0.0524,-1.1199,0.5799,-0.4301,0.4301],[0.20153,0.12684,-0.39,0.2226,1.113,0.3438,0.1018,-0.0547,-1.1199,0.5799,-0.4301,0.4301],[0.20402,0.13117,-0.362,0.2106,1.0711,0.3495,0.1021,-0.057,-1.1199,0.5799,-0.4301,0.4301],[0.20648,0.13543,-0.3349,0.1997,1.0298,0.3546,0.103,-0.0594,-1.1199,0.5799,-0.4301,0.4301],[0.2089,0.13963,-0.3087,0.1899,0.9893,0.3591,0.1046,-0.0618,-1.1199,0.5799,-0.4301,0.4301],[0.21129,0.14377,-0.2834,0.1813,0.95,0.3632,0.1067,-0.0643,-1.1199,0.5799,-0.4301,0.4301],[0.21366,0.14788,-0.259,0.1737,0.912,0.3668,0.1094,-0.0668,-1.1199,0.5799,-0.4301,0.4301],[0.21601,0.15196,-0.2354,0.1673,0.8755,0.37,0.1124,-0.0693,-1.1199,0.5799,-0.4301,0.4301],[0.21835,0.15603,-0.2126,0.1619,0.8407,0.3728,0.1159,-0.0718,-1.1199,0.5799,-0.4301,0.4301],[0.22068,0.16008,-0.1905,0.1575,0.8077,0.3754,0.1197,-0.0743,-1.1199,0.5799,-0.4301,0.4301],[0.22302,0.16413,-0.1693,0.1541,0.7764,0.3777,0.1239,-0.0768,-1.1199,0.5799,-0.4301,0.4301],[0.22536,0.1682,-0.1487,0.1516,0.7471,0.3798,0.1284,-0.0793,-1.1199,0.5799,-0.4301,0.4301],[0.22772,0.17229,-0.1288,0.15,0.7197,0.3817,0.1332,-0.0818,-1.1199,0.5799,-0.4301,0.4301],[0.2301,0.17642,-0.1095,0.1493,0.6944,0.3833,0.1382,-0.0842,-1.1199,0.5799,-0.4301,0.4301],[0.2325,0.18059,-0.0908,0.1495,0.6713,0.3849,0.1434,-0.0866,-1.1199,0.5799,-0.4301,0.4301],[0.23494,0.18481,-0.0727,0.1504,0.6505,0.3864,0.1489,-0.0889,-1.1199,0.5799,-0.4301,0.4301],[0.2374,0.18908,-0.0551,0.152,0.6322,0.3877,0.1545,-0.0912,-1.1199,0.5799,-0.4301,0.4301],[0.23988,0.19339,-0.0382,0.1544,0.6166,0.389,0.1602,-0.0934,-1.1199,0.5799,-0.4301,0.4301],[0.24237,0.19771,-0.0218,0.1574,0.6039,0.3903,0.166,-0.0955,-1.1199,0.5799,-0.4301,0.4301],[0.24485,0.20201,-0.0061,0.161,0.5944,0.3916,0.1717,-0.0974,-1.1199,0.5799,-0.4301,0.4301],[0.24729,0.20624,0.0089,0.165,0.5882,0.3928,0.1771,-0.0991,-1.1199,0.5799,-0.4301,0.4301],[0.24966,0.21036,0.0232,0.1693,0.5852,0.3941,0.1824,-0.1006,-1.1199,0.5799,-0.4301,0.4301],[0.25195,0.21434,0.0369,0.1738,0.5854,0.3955,0.1872,-0.1019,-1.1199,0.5799,-0.4301,0.4301],[0.25414,0.21814,0.0499,0.1785,0.5886,0.3969,0.1917,-0.1029,-1.1199,0.5799,-0.4301,0.4301],[0.25617,0.22165,0.063,0.1832,0.5936,0.3982,0.1958,-0.1037,-1.1199,0.5799,-0.4301,0.4301],[0.25798,0.22481,0.0768,0.1879,0.5991,0.3992,0.1994,-0.1043,-1.1199,0.5799,-0.4301,0.4301],[0.25966,0.22771,0.0911,0.1925,0.6048,0.4,0.2029,-0.1046,-1.1199,0.5799,-0.4301,0.4301],[0.26122,0.23043,0.1058,0.1971,0.6105,0.4007,0.2061,-0.1049,-1.1199,0.5799,-0.4301,0.4301],[0.26271,0.23301,0.1208,0.2017,0.6162,0.4012,0.2093,-0.105,-1.1199,0.5799,-0.4301,0.4301],[0.26413,0.23548,0.1361,0.2063,0.6218,0.4017,0.2123,-0.105,-1.1199,0.5799,-0.4301,0.4301],[0.2655,0.23786,0.1517,0.211,0.6272,0.4021,0.2152,-0.105,-1.1199,0.5799,-0.4301,0.4301],[0.26683,0.24016,0.1675,0.2156,0.6324,0.4024,0.2181,-0.1049,-1.1199,0.5799,-0.4301,0.4301],[0.26812,0.2424,0.1834,0.2203,0.6373,0.4027,0.2209,-0.1048,-1.1199,0.5799,-0.4301,0.4301],[0.26938,0.24459,0.1995,0.2251,0.642,0.403,0.2237,-0.1046,-1.1199,0.5799,-0.4301,0.4301],[0.27062,0.24675,0.2158,0.2299,0.6464,0.4032,0.2265,-0.1044,-1.1199,0.5799,-0.4301,0.4301],[0.27185,0.24886,0.2321,0.2347,0.6504,0.4033,0.2292,-0.1042,-1.1199,0.5799,-0.4301,0.4301],[0.27305,0.25095,0.2486,0.2396,0.6542,0.4035,0.2319,-0.1039,-1.1199,0.5799,-0.4301,0.4301],[0.27424,0.25302,0.2651,0.2445,0.6576,0.4036,0.2346,-0.1036,-1.1199,0.5799,-0.4301,0.4301],[0.27543,0.25508,0.2817,0.2495,0.6607,0.4037,0.2374,-0.1034,-1.1199,0.5799,-0.4301,0.4301],[0.2766,0.25712,0.2983,0.2546,0.6634,0.4038,0.2401,-0.1031,-1.1199,0.5799,-0.4301,0.4301],[0.27778,0.25916,0.315,0.2597,0.6657,0.4039,0.2428,-0.1028,-1.1199,0.5799,-0.4301,0.4301],[0.27895,0.26119,0.3316,0.265,0.6677,0.404,0.2456,-0.1024,-1.1199,0.5799,-0.4301,0.4301],[0.28012,0.26323,0.3483,0.2703,0.6694,0.404,0.2483,-0.1021,-1.1199,0.5799,-0.4301,0.4301],[0.2813,0.26527,0.3649,0.2757,0.6706,0.4041,0.2511,-0.1018,-1.1199,0.5799,-0.4301,0.4301],[0.28249,0.26733,0.3815,0.2812,0.6715,0.4042,0.254,-0.1015,-1.1199,0.5799,-0.4301,0.4301],[0.28368,0.26941,0.398,0.2869,0.672,0.4042,0.2569,-0.1012,-1.1199,0.5799,-0.4301,0.4301],[0.28489,0.2715,0.4144,0.2926,0.6721,0.4043,0.2598,-0.1009,-1.1199,0.5799,-0.4301,0.4301],[0.28612,0.27363,0.4307,0.2986,0.6719,0.4043,0.2628,-0.1006,-1.1199,0.5799,-0.4301,0.4301],[0.28736,0.27579,0.4468,0.3046,0.6713,0.4044,0.2659,-0.1003,-1.1199,0.5799,-0.4301,0.4301],[0.28863,0.27799,0.4628,0.3109,0.6704,0.4045,0.2691,-0.1001,-1.1199,0.5799,-0.4301,0.4301],[0.28993,0.28025,0.4785,0.3173,0.6691,0.4046,0.2723,-0.0999,-1.1199,0.5799,-0.4301,0.4301],[0.29127,0.28257,0.494,0.324,0.6674,0.4048,0.2757,-0.0997,-1.1199,0.5799,-0.4301,0.4301],[0.29265,0.28497,0.5092,0.331,0.6654,0.4049,0.2792,-0.0995,-1.1199,0.5799,-0.4301,0.4301],[0.29408,0.28746,0.5241,0.3382,0.6631,0.4051,0.2829,-0.0995,-1.1199,0.5799,-0.4301,0.4301],[0.29559,0.29006,0.5385,0.3459,0.6605,0.4054,0.2868,-0.0994,-1.1199,0.5799,-0.4301,0.4301],[0.29718,0.29282,0.5524,0.354,0.6577,0.4057,0.291,-0.0995,-1.1199,0.5799,-0.4301,0.4301],[0.29888,0.29577,0.5657,0.3627,0.6545,0.4061,0.2955,-0.0996,-1.1199,0.5799,-0.4301,0.4301],[0.30072,0.29898,0.578,0.3722,0.6512,0.4067,0.3004,-0.1,-1.1199,0.5799,-0.4301,0.4301],[0.30279,0.30256,0.5889,0.3828,0.6478,0.4074,0.306,-0.1005,-1.1199,0.5799,-0.4301,0.4301],[0.30517,0.30669,0.5977,0.395,0.6443,0.4084,0.3125,-0.1014,-1.1199,0.5799,-0.4301,0.4301],[0.30796,0.31154,0.6023,0.4092,0.6413,0.4098,0.3203,-0.1028,-1.1199,0.5799,-0.4301,0.4301],[0.31064,0.31619,0.6007,0.4234,0.6392,0.412,0.3282,-0.1048,-1.1199,0.5799,-0.4301,0.4301],[0.3128,0.31994,0.5955,0.4357,0.6374,0.4145,0.3351,-0.107,-1.1199,0.5799,-0.4301,0.4301],[0.31464,0.32313,0.5886,0.4468,0.6357,0.4173,0.3415,-0.1092,-1.1199,0.5799,-0.4301,0.4301],[0.31628,0.32598,0.5806,0.457,0.634,0.42,0.3474,-0.1113,-1.1199,0.5799,-0.4301,0.4301],[0.31779,0.3286,0.572,0.4667,0.6323,0.4228,0.353,-0.1135,-1.1199,0.5799,-0.4301,0.4301],[0.3192,0.33105,0.5628,0.4759,0.6304,0.4256,0.3583,-0.1157,-1.1199,0.5799,-0.4301,0.4301],[0.32054,0.33338,0.5533,0.4848,0.6284,0.4283,0.3635,-0.1178,-1.1199,0.5799,-0.4301,0.4301],[0.32183,0.33561,0.5433,0.4934,0.6263,0.431,0.3686,-0.1199,-1.1199,0.5799,-0.4301,0.4301],[0.32307,0.33776,0.5331,0.5017,0.6239,0.4337,0.3735,-0.122,-1.1199,0.5799,-0.4301,0.4301],[0.32428,0.33986,0.5227,0.5098,0.6214,0.4363,0.3783,-0.124,-1.1199,0.5799,-0.4301,0.4301],[0.32547,0.34192,0.5121,0.5178,0.6187,0.4388,0.383,-0.1261,-1.1199,0.5799,-0.4301,0.4301],[0.32663,0.34393,0.5012,0.5256,0.6157,0.4413,0.3876,-0.1281,-1.1199,0.5799,-0.4301,0.4301],[0.32778,0.34593,0.4902,0.5332,0.6125,0.4437,0.3922,-0.1301,-1.1199,0.5799,-0.4301,0.4301],[0.32892,0.3479,0.4791,0.5408,0.6092,0.4461,0.3966,-0.1321,-1.1199,0.5799,-0.4301,0.4301],[0.33005,0.34987,0.4678,0.5482,0.6056,0.4483,0.401,-0.134,-1.1199,0.5799,-0.4301,0.4301],[0.33118,0.35183,0.4563,0.5555,0.6018,0.4505,0.4054,-0.1359,-1.1199,0.5799,-0.4301,0.4301],[0.33231,0.3538,0.4447,0.5627,0.5977,0.4526,0.4097,-0.1378,-1.1199,0.5799,-0.4301,0.4301],[0.33345,0.35578,0.433,0.5698,0.5935,0.4545,0.4139,-0.1396,-1.1199,0.5799,-0.4301,0.4301],[0.33461,0.35778,0.4211,0.5768,0.589,0.4563,0.4181,-0.1414,-1.1199,0.5799,-0.4301,0.4301],[0.33577,0.3598,0.4092,0.5838,0.5843,0.458,0.4222,-0.1432,-1.1199,0.5799,-0.4301,0.4301],[0.33696,0.36186,0.397,0.5906,0.5794,0.4595,0.4263,-0.1449,-1.1199,0.5799,-0.4301,0.4301],[0.33817,0.36397,0.3847,0.5974,0.5743,0.4608,0.4304,-0.1465,-1.1199,0.5799,-0.4301,0.4301],[0.33942,0.36614,0.3722,0.6042,0.5691,0.4618,0.4343,-0.1481,-1.1199,0.5799,-0.4301,0.4301],[0.34071,0.36838,0.3595,0.6108,0.5636,0.4626,0.4382,-0.1496,-1.1199,0.5799,-0.4301,0.4301],[0.34206,0.37071,0.3466,0.6174,0.5581,0.4631,0.4421,-0.151,-1.1199,0.5799,-0.4301,0.4301],[0.34347,0.37316,0.3333,0.6239,0.5524,0.4632,0.4458,-0.1522,-1.1199,0.5799,-0.4301,0.4301],[0.34497,0.37575,0.3198,0.6303,0.5468,0.4627,0.4495,-0.1533,-1.1199,0.5799,-0.4301,0.4301],[0.34657,0.37854,0.3058,0.6366,0.5412,0.4616,0.4529,-0.1542,-1.1199,0.5799,-0.4301,0.4301],[0.3483,0.38155,0.2915,0.6426,0.5359,0.4596,0.4562,-0.1548,-1.1199,0.5799,-0.4301,0.4301],[0.3502,0.38484,0.2768,0.6482,0.5313,0.4564,0.4591,-0.1549,-1.1199,0.5799,-0.4301,0.4301],[0.35229,0.38846,0.262,0.6532,0.5279,0.4515,0.4613,-0.1544,-1.1199,0.5799,-0.4301,0.4301],[0.35454,0.39237,0.2466,0.6574,0.5283,0.4443,0.4626,-0.153,-1.1199,0.5799,-0.4301,0.4301],[0.35659,0.39593,0.2298,0.6616,0.5382,0.4353,0.4625,-0.1507,-1.1199,0.5799,-0.4301,0.4301],[0.35835,0.39898,0.213,0.6658,0.5541,0.4258,0.4615,-0.148,-1.1199,0.5799,-0.4301,0.4301],[0.35988,0.40163,0.1967,0.6699,0.5734,0.4162,0.46,-0.1452,-1.1199,0.5799,-0.4301,0.4301],[0.36126,0.40402,0.1806,0.674,0.5952,0.4066,0.4581,-0.1422,-1.1199,0.5799,-0.4301,0.4301],[0.36253,0.40623,0.1647,0.6782,0.619,0.3971,0.456,-0.1392,-1.1199,0.5799,-0.4301,0.4301],[0.36372,0.4083,0.1489,0.6825,0.6446,0.3875,0.4538,-0.1362,-1.1199,0.5799,-0.4301,0.4301],[0.36485,0.41026,0.1331,0.6869,0.6719,0.378,0.4513,-0.1331,-1.1199,0.5799,-0.4301,0.4301],[0.36594,0.41215,0.1173,0.6915,0.7009,0.3684,0.4488,-0.13,-1.1199,0.5799,-0.4301,0.4301],[0.36698,0.41397,0.1015,0.6963,0.7315,0.3588,0.4462,-0.1268,-1.1199,0.5799,-0.4301,0.4301],[0.368,0.41574,0.0857,0.7013,0.7638,0.3492,0.4434,-0.1236,-1.1199,0.5799,-0.4301,0.4301],[0.369,0.41746,0.0697,0.7065,0.7979,0.3395,0.4406,-0.1203,-1.1199,0.5799,-0.4301,0.4301],[0.36998,0.41916,0.0537,0.712,0.8338,0.3298,0.4376,-0.117,-1.1199,0.5799,-0.4301,0.4301],[0.37094,0.42083,0.0376,0.7178,0.8716,0.32,0.4346,-0.1137,-1.1199,0.5799,-0.4301,0.4301],[0.37189,0.42248,0.0214,0.7239,0.9114,0.3101,0.4316,-0.1103,-1.1199,0.5799,-0.4301,0.4301],[0.37283,0.42411,0.0051,0.7303,0.9532,0.3002,0.4284,-0.1069,-1.1199,0.5799,-0.4301,0.4301],[0.37376,0.42573,-0.0112,0.737,0.9971,0.2902,0.4252,-0.1035,-1.1199,0.5799,-0.4301,0.4301],[0.37469,0.42734,-0.0277,0.7442,1.0433,0.2801,0.4219,-0.1,-1.1199,0.5799,-0.4301,0.4301],[0.37562,0.42895,-0.0441,0.7517,1.0918,0.27,0.4186,-0.0965,-1.1199,0.5799,-0.4301,0.4301],[0.37654,0.43056,-0.0606,0.7596,1.1429,0.2598,0.4152,-0.0929,-1.1199,0.5799,-0.4301,0.4301],[0.37747,0.43216,-0.0771,0.7679,1.1965,0.2496,0.4117,-0.0893,-1.1199,0.5799,-0.4301,0.4301],[0.3784,0.43377,-0.0936,0.7767,1.2528,0.2393,0.4082,-0.0857,-1.1199,0.5799,-0.4301,0.4301],[0.37933,0.43539,-0.1101,0.786,1.312,0.2289,0.4046,-0.0821,-1.1199,0.5799,-0.4301,0.4301],[0.38027,0.43702,-0.1265,0.7958,1.3742,0.2184,0.401,-0.0784,-1.1199,0.5799,-0.4301,0.4301],[0.38121,0.43866,-0.1428,0.806,1.4396,0.2079,0.3973,-0.0747,-1.0937,0.6061,-0.4301,0.4301],[0.38217,0.44032,-0.159,0.8169,1.5082,0.1973,0.3936,-0.071,-1.0723,0.6275,-0.4301,0.4301],[0.38313,0.44199,-0.175,0.8282,1.5804,0.1867,0.3898,-0.0672,-1.0476,0.6465,-0.4301,0.4272],[0.38411,0.44368,-0.1908,0.8402,1.6561,0.1761,0.386,-0.0634,-1.0139,0.6473,-0.4301,0.4105],[0.3851,0.4454,-0.2063,0.8528,1.7356,0.1653,0.3821,-0.0596,-0.9718,0.658,-0.4301,0.3946],[0.38611,0.44715,-0.2215,0.866,1.8191,0.1546,0.3782,-0.0558,-0.9324,0.6673,-0.4301,0.3794],[0.38713,0.44893,-0.2363,0.8799,1.9067,0.1438,0.3743,-0.0519,-0.8893,0.6815,-0.4301,0.3648],[0.38818,0.45075,-0.2506,0.8945,1.9986,0.1329,0.3703,-0.048,-0.8487,0.6943,-0.4301,0.3508],[0.38926,0.45262,-0.2644,0.9097,2.095,0.1221,0.3663,-0.0441,-0.8243,0.6921,-0.4301,0.3373],[0.39036,0.45453,-0.2776,0.9257,2.196,0.1112,0.3623,-0.0402,-0.8016,0.6892,-0.4301,0.3243],[0.3915,0.45651,-0.2901,0.9424,2.3017,0.1003,0.3583,-0.0363,-0.7807,0.6856,-0.4301,0.3119],[0.39268,0.45855,-0.3019,0.9598,2.4124,0.0894,0.3542,-0.0324,-0.7611,0.6816,-0.4301,0.3],[0.3939,0.46068,-0.3127,0.978,2.5279,0.0785,0.3501,-0.0285,-0.7431,0.6772,-0.4301,0.2886],[0.39519,0.46291,-0.3225,0.9969,2.6484,0.0677,0.346,-0.0246,-0.726,0.6727,-0.4301,0.2777],[0.39655,0.46527,-0.3313,1.0165,2.7739,0.0569,0.3419,-0.0207,-0.696,0.6534,-0.4155,0.2673],[0.398,0.46778,-0.3388,1.0367,2.9039,0.0462,0.3379,-0.0168,-0.6521,0.6194,-0.3861,0.2573],[0.39957,0.47052,-0.345,1.0575,3.0382,0.0357,0.3338,-0.013,-0.6121,0.5882,-0.3595,0.2479],[0.40132,0.47355,-0.3498,1.0787,3.1756,0.0254,0.3299,-0.0092,-0.5761,0.5598,-0.3357,0.2391],[0.40334,0.47706,-0.3531,1.0999,3.314,0.0154,0.326,-0.0056,-0.544,0.5345,-0.3145,0.2312],[0.40594,0.48147,-0.3549,1.1203,3.4477,0.0062,0.3224,-0.0023,-0.5161,0.5124,-0.2963,0.2241],[0.41114,0.48961,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4984,0.4983,-0.2849,0.2195],[0.42363,0.50519,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4984,0.4983,-0.2849,0.2195],[0.45247,0.52,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4984,0.4983,-0.2849,0.2195],[0.7285,0.52,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4984,0.4983,-0.2849,0.2195],[0.7458,0.53734,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4984,0.4983,-0.2849,0.2195],[0.75274,0.55404,-0.3521,1.1284,3.5205,0.0002,0.3196,-0.0012,-0.5016,0.5014,-0.2869,0.2207],[0.75582,0.56311,-0.3337,1.0925,3.402,0.0011,0.3172,-0.0085,-0.5215,0.5213,-0.2996,0.2281],[0.75804,0.5698,-0.3123,1.0492,3.2585,0.0024,0.3142,-0.0175,-0.5486,0.5482,-0.3166,0.2384],[0.75992,0.57546,-0.2909,1.0045,3.1091,0.0037,0.311,-0.0273,-0.5807,0.5799,-0.3368,0.2505],[0.7616,0.58052,-0.2704,0.9601,2.9598,0.0052,0.3075,-0.0374,-0.6171,0.6158,-0.3599,0.264],[0.76315,0.58517,-0.251,0.9169,2.8132,0.0067,0.304,-0.0477,-0.6579,0.656,-0.3861,0.2788],[0.7646,0.58954,-0.2329,0.8752,2.6708,0.0082,0.3004,-0.0581,-0.7035,0.7009,-0.4159,0.2948],[0.76598,0.59369,-0.2162,0.8353,2.5334,0.0098,0.2967,-0.0686,-0.7352,0.7317,-0.4301,0.3122],[0.76731,0.59768,-0.2008,0.7972,2.4012,0.0114,0.293,-0.079,-0.7543,0.7497,-0.4301,0.331],[0.76859,0.60153,-0.1866,0.7609,2.2746,0.0131,0.2893,-0.0894,-0.7749,0.769,-0.4301,0.3512],[0.76984,0.60529,-0.1737,0.7265,2.1535,0.0147,0.2856,-0.0998,-0.8173,0.7697,-0.4301,0.373],[0.77106,0.60897,-0.1619,0.6938,2.0379,0.0164,0.2818,-0.11,-0.8649,0.7684,-0.4301,0.3965],[0.77226,0.61259,-0.1513,0.6629,1.9277,0.0181,0.278,-0.1201,-0.9178,0.7656,-0.4301,0.4217],[0.77345,0.61617,-0.1417,0.6336,1.8228,0.0199,0.2742,-0.1301,-0.9583,0.7415,-0.4301,0.4301],[0.77464,0.61973,-0.1331,0.6059,1.7231,0.0217,0.2704,-0.1399,-0.9963,0.7035,-0.4301,0.4301],[0.77582,0.62328,-0.1255,0.5797,1.6283,0.0234,0.2666,-0.1495,-1.0356,0.6643,-0.4301,0.4301],[0.777,0.62683,-0.1187,0.5549,1.5384,0.0253,0.2628,-0.1589,-1.0758,0.624,-0.4301,0.4301],[0.77819,0.6304,-0.1129,0.5314,1.4531,0.0271,0.2589,-0.1681,-1.116,0.5838,-0.4301,0.4301],[0.77939,0.63402,-0.1079,0.5091,1.3724,0.029,0.2551,-0.1771,-1.1199,0.5799,-0.4301,0.4301],[0.78061,0.6377,-0.1038,0.488,1.296,0.0309,0.2512,-0.1857,-1.1199,0.5799,-0.4301,0.4301],[0.78186,0.64145,-0.1006,0.4679,1.224,0.0329,0.2474,-0.194,-1.1199,0.5799,-0.4301,0.4301],[0.78314,0.64532,-0.0984,0.4489,1.1562,0.0349,0.2435,-0.2019,-1.1199,0.5799,-0.4301,0.4301],[0.78448,0.64934,-0.0972,0.4308,1.0928,0.037,0.2396,-0.2094,-1.1199,0.5799,-0.4301,0.4301],[0.78588,0.65356,-0.0972,0.4136,1.0338,0.0392,0.2358,-0.2162,-1.1199,0.5799,-0.4301,0.4301],[0.78737,0.65804,-0.0986,0.3973,0.9797,0.0415,0.2319,-0.2223,-1.1199,0.5799,-0.4301,0.4301],[0.78897,0.66285,-0.102,0.3819,0.9312,0.0439,0.228,-0.2273,-1.1199,0.5799,-0.4301,0.4301],[0.79072,0.6681,-0.108,0.3674,0.89,0.0464,0.2241,-0.2308,-1.1199,0.5799,-0.4301,0.4301],[0.79261,0.67381,-0.1177,0.3546,0.8592,0.049,0.2205,-0.2321,-1.1199,0.5799,-0.4301,0.4301],[0.79455,0.67964,-0.1316,0.3443,0.843,0.0515,0.2174,-0.2304,-1.1199,0.5799,-0.4301,0.4301],[0.79623,0.6847,-0.1479,0.3362,0.8345,0.0537,0.2146,-0.2261,-1.1199,0.5799,-0.4301,0.4301],[0.79768,0.68906,-0.1651,0.3292,0.8284,0.0555,0.212,-0.2205,-1.1199,0.5799,-0.4301,0.4301],[0.79899,0.69299,-0.1826,0.323,0.8236,0.0572,0.2095,-0.2141,-1.1199,0.5799,-0.4301,0.4301],[0.80019,0.6966,-0.2003,0.3173,0.8198,0.0588,0.207,-0.2071,-1.1199,0.5799,-0.4301,0.4301],[0.80132,0.7,-0.218,0.3121,0.8165,0.0602,0.2046,-0.1997,-1.1199,0.5799,-0.4301,0.4301],[0.80239,0.70322,-0.2356,0.3071,0.8136,0.0616,0.2023,-0.192,-1.1199,0.5799,-0.4301,0.4301],[0.80341,0.70631,-0.2531,0.3024,0.811,0.0629,0.2001,-0.184,-1.1199,0.5799,-0.4301,0.4301],[0.80441,0.70929,-0.2704,0.2979,0.8084,0.0642,0.198,-0.1758,-1.1199,0.5799,-0.4301,0.4301],[0.80537,0.71218,-0.2875,0.2936,0.806,0.0655,0.1959,-0.1675,-1.1199,0.5799,-0.4301,0.4301],[0.80631,0.71501,-0.3045,0.2895,0.8036,0.0667,0.1938,-0.1589,-1.1199,0.5799,-0.4301,0.4301],[0.80723,0.71778,-0.3212,0.2855,0.8011,0.0679,0.1919,-0.1503,-1.1199,0.5799,-0.4301,0.4301],[0.80814,0.72051,-0.3376,0.2816,0.7986,0.0691,0.19,-0.1415,-1.1199,0.5799,-0.4301,0.4301],[0.80903,0.72321,-0.3538,0.2779,0.7961,0.0703,0.1882,-0.1326,-1.1199,0.5799,-0.4301,0.4301],[0.80992,0.72589,-0.3697,0.2742,0.7935,0.0715,0.1864,-0.1237,-1.1199,0.5799,-0.4301,0.4301],[0.81081,0.72855,-0.3853,0.2706,0.7908,0.0727,0.1848,-0.1147,-1.1199,0.5799,-0.4301,0.4301],[0.81169,0.7312,-0.4007,0.2671,0.788,0.0738,0.1832,-0.1056,-1.1199,0.5799,-0.4301,0.4301],[0.81257,0.73385,-0.4157,0.2637,0.7851,0.075,0.1817,-0.0964,-1.1199,0.5799,-0.4301,0.4301],[0.81346,0.73652,-0.4304,0.2604,0.7821,0.0762,0.1803,-0.0872,-1.1199,0.5799,-0.4301,0.4301],[0.81435,0.7392,-0.4448,0.2571,0.779,0.0774,0.1789,-0.0779,-1.1199,0.5799,-0.4301,0.4301],[0.81525,0.7419,-0.4588,0.2539,0.7758,0.0786,0.1777,-0.0686,-1.1199,0.5799,-0.4301,0.4301],[0.81616,0.74464,-0.4725,0.2508,0.7726,0.0799,0.1766,-0.0593,-1.1199,0.5799,-0.4301,0.4301],[0.81708,0.74743,-0.4858,0.2477,0.7693,0.0811,0.1757,-0.0499,-1.1199,0.5799,-0.4301,0.4301],[0.81803,0.75028,-0.4987,0.2447,0.7659,0.0824,0.1749,-0.0405,-1.1199,0.5799,-0.4301,0.4301],[0.819,0.7532,-0.5112,0.2417,0.7624,0.0838,0.1742,-0.0311,-1.1199,0.5799,-0.4301,0.4301],[0.82,0.75621,-0.5233,0.2388,0.759,0.0852,0.1738,-0.0217,-1.1199,0.5799,-0.4301,0.4301],[0.82104,0.75934,-0.5348,0.2359,0.7555,0.0866,0.1736,-0.0122,-1.1199,0.5799,-0.4301,0.4301],[0.82213,0.76262,-0.5459,0.2331,0.7521,0.0881,0.1736,-0.0028,-1.1199,0.5799,-0.4301,0.4301],[0.82329,0.76609,-0.5563,0.2303,0.7489,0.0898,0.174,0.0066,-1.1199,0.5799,-0.4301,0.4301],[0.82452,0.76981,-0.566,0.2276,0.7458,0.0915,0.1748,0.0159,-1.1199,0.5799,-0.4301,0.4301],[0.82588,0.77388,-0.5748,0.225,0.7431,0.0934,0.1763,0.0251,-1.1199,0.5799,-0.4301,0.4301],[0.8274,0.77846,-0.5824,0.2224,0.741,0.0956,0.1786,0.0341,-1.1199,0.5799,-0.4301,0.4301],[0.82919,0.78386,-0.588,0.22,0.7399,0.0982,0.1823,0.0425,-1.1199,0.5799,-0.4301,0.4301],[0.83141,0.79054,-0.5896,0.218,0.7412,0.1015,0.1885,0.0493,-1.1199,0.5799,-0.4301,0.4301],[0.83374,0.79753,-0.5851,0.217,0.7464,0.1051,0.1974,0.0518,-1.1199,0.5799,-0.4301,0.4301],[0.83557,0.80305,-0.5796,0.2168,0.7553,0.1085,0.2069,0.0508,-1.1199,0.5799,-0.4301,0.4301],[0.8371,0.80765,-0.5738,0.2169,0.7659,0.1117,0.2163,0.0482,-1.1199,0.5799,-0.4301,0.4301],[0.83845,0.8117,-0.5679,0.2171,0.7776,0.1147,0.2256,0.0447,-1.1199,0.5799,-0.4301,0.4301],[0.83968,0.8154,-0.5618,0.2172,0.7902,0.1175,0.2348,0.0407,-1.1199,0.5799,-0.4301,0.4301],[0.84082,0.81885,-0.5554,0.2174,0.8034,0.1203,0.2439,0.0363,-1.1199,0.5799,-0.4301,0.4301],[0.84191,0.82211,-0.5487,0.2175,0.8173,0.123,0.253,0.0316,-1.1199,0.5799,-0.4301,0.4301],[0.84295,0.82523,-0.5417,0.2174,0.8317,0.1255,0.262,0.0267,-1.1199,0.5799,-0.4301,0.4301],[0.84395,0.82825,-0.5344,0.2173,0.8467,0.1281,0.2709,0.0216,-1.1199,0.5799,-0.4301,0.4301],[0.84492,0.83118,-0.5267,0.217,0.8623,0.1305,0.2797,0.0164,-1.1199,0.5799,-0.4301,0.4301],[0.84588,0.83405,-0.5186,0.2166,0.8785,0.1328,0.2885,0.011,-1.1199,0.5799,-0.4301,0.4301],[0.84682,0.83688,-0.5101,0.2161,0.8953,0.1351,0.2972,0.0056,-1.1199,0.5799,-0.4301,0.4301],[0.84774,0.83967,-0.5012,0.2154,0.9126,0.1373,0.3058,0.0001,-1.1199,0.5799,-0.4301,0.4301],[0.84866,0.84243,-0.4918,0.2146,0.9307,0.1394,0.3144,-0.0054,-1.1199,0.5799,-0.4301,0.4301],[0.84958,0.84519,-0.4819,0.2136,0.9493,0.1415,0.3228,-0.0109,-1.1199,0.5799,-0.4301,0.4301],[0.85049,0.84794,-0.4715,0.2125,0.9687,0.1435,0.3312,-0.0165,-1.1199,0.5799,-0.4301,0.4301],[0.85141,0.85069,-0.4606,0.2112,0.9888,0.1453,0.3395,-0.022,-1.1199,0.5799,-0.4301,0.4301],[0.85233,0.85347,-0.4492,0.2098,1.0097,0.1471,0.3477,-0.0275,-1.1199,0.5799,-0.4301,0.4301],[0.85326,0.85626,-0.4372,0.2082,1.0315,0.1487,0.3558,-0.033,-1.1199,0.5799,-0.4301,0.4301],[0.8542,0.8591,-0.4246,0.2065,1.0542,0.1503,0.3637,-0.0384,-1.1199,0.5799,-0.4301,0.4301],[0.85516,0.86198,-0.4115,0.2047,1.0779,0.1517,0.3715,-0.0437,-1.1199,0.5799,-0.4301,0.4301],[0.85614,0.86492,-0.3977,0.2028,1.1027,0.1529,0.3791,-0.0489,-1.1199,0.5799,-0.4301,0.4301],[0.85714,0.86793,-0.3833,0.2008,1.1288,0.154,0.3865,-0.0539,-1.1199,0.5799,-0.4301,0.4301],[0.85817,0.87103,-0.3683,0.1988,1.1562,0.1549,0.3936,-0.0587,-1.1199,0.5799,-0.4301,0.4301],[0.85924,0.87425,-0.3527,0.1969,1.1853,0.1555,0.4004,-0.0632,-1.1199,0.5799,-0.4301,0.4301],[0.86035,0.8776,-0.3365,0.1952,1.2163,0.1558,0.4068,-0.0674,-1.1199,0.5799,-0.4332,0.427],[0.86152,0.88112,-0.3197,0.1937,1.2495,0.1558,0.4127,-0.0712,-1.1199,0.5799,-0.4366,0.4235],[0.86276,0.88485,-0.3025,0.1927,1.2854,0.1553,0.418,-0.0743,-1.1199,0.5799,-0.44,0.4202],[0.86409,0.88884,-0.285,0.1925,1.3246,0.1543,0.4223,-0.0767,-1.1199,0.5799,-0.4432,0.417],[0.86546,0.89298,-0.2677,0.1935,1.3683,0.1524,0.4254,-0.078,-1.1199,0.5799,-0.4464,0.4138],[0.86677,0.8969,-0.2506,0.1959,1.4172,0.1497,0.4271,-0.0785,-1.1199,0.5799,-0.4495,0.4107],[0.868,0.90061,-0.2333,0.1997,1.4699,0.1465,0.4277,-0.0783,-1.1199,0.5799,-0.4526,0.4076],[0.86916,0.90411,-0.2157,0.2048,1.5254,0.1427,0.4275,-0.0776,-1.1199,0.5799,-0.4556,0.4045],[0.87027,0.90744,-0.1975,0.2111,1.5831,0.1387,0.4265,-0.0765,-1.1199,0.5799,-0.4586,0.4015],[0.87133,0.91063,-0.1784,0.2187,1.6428,0.1343,0.425,-0.075,-1.1199,0.5799,-0.4616,0.3986],[0.87236,0.91372,-0.1582,0.2276,1.7044,0.1298,0.423,-0.0733,-1.1199,0.5799,-0.4646,0.3956],[0.87336,0.91673,-0.1367,0.2378,1.7678,0.125,0.4206,-0.0713,-1.0622,0.5799,-0.4529,0.378],[0.87433,0.91966,-0.1139,0.2495,1.8328,0.1202,0.4178,-0.0692,-0.9984,0.5799,-0.4398,0.3589],[0.87529,0.92254,-0.0896,0.2627,1.8995,0.1151,0.4148,-0.0668,-0.9401,0.588,-0.4301,0.3432],[0.87624,0.92539,-0.0636,0.2774,1.9678,0.11,0.4115,-0.0643,-0.9047,0.6116,-0.4301,0.3372],[0.87717,0.9282,-0.0358,0.2938,2.0376,0.1047,0.408,-0.0617,-0.8722,0.632,-0.4301,0.3311],[0.8781,0.931,-0.0062,0.3119,2.1088,0.0994,0.4042,-0.0589,-0.8428,0.6495,-0.4301,0.325],[0.87903,0.93378,0.0254,0.3318,2.1815,0.0939,0.4003,-0.0561,-0.8153,0.6648,-0.4301,0.3189],[0.87995,0.93657,0.059,0.3536,2.2556,0.0884,0.3962,-0.0531,-0.7898,0.6782,-0.4301,0.3128],[0.88088,0.93937,0.0947,0.3774,2.331,0.0829,0.3919,-0.05,-0.776,0.68,-0.4301,0.3067],[0.88182,0.94218,0.1327,0.4032,2.4077,0.0772,0.3875,-0.0468,-0.7645,0.6794,-0.4301,0.3006],[0.88277,0.94503,0.1729,0.4312,2.4856,0.0715,0.3829,-0.0436,-0.7535,0.6782,-0.4301,0.2944],[0.88372,0.94791,0.2155,0.4614,2.5645,0.0658,0.3782,-0.0403,-0.7389,0.6727,-0.4261,0.2882],[0.8847,0.95085,0.2604,0.494,2.6445,0.06,0.3734,-0.0369,-0.711,0.6532,-0.4083,0.282],[0.8857,0.95385,0.3077,0.5289,2.7253,0.0541,0.3685,-0.0335,-0.6847,0.6346,-0.3917,0.2758],[0.88672,0.95693,0.3575,0.5663,2.8068,0.0483,0.3635,-0.03,-0.6598,0.6168,-0.3764,0.2697],[0.88778,0.96011,0.4096,0.6062,2.889,0.0424,0.3585,-0.0265,-0.6361,0.5998,-0.362,0.2634],[0.88889,0.96342,0.464,0.6486,2.9715,0.0366,0.3533,-0.0229,-0.6137,0.5835,-0.3485,0.2573],[0.89012,0.9669,0.5205,0.6934,3.054,0.0307,0.3482,-0.0193,-0.5923,0.5679,-0.3359,0.2512],[0.89149,0.97058,0.579,0.7406,3.1362,0.0249,0.343,-0.0157,-0.572,0.5529,-0.324,0.2452],[0.89306,0.97455,0.639,0.7899,3.2176,0.0191,0.3377,-0.0121,-0.5529,0.5386,-0.313,0.2393],[0.89495,0.97893,0.6998,0.8407,3.2973,0.0135,0.3326,-0.0086,-0.5348,0.5251,-0.3028,0.2336],[0.89737,0.98394,0.7601,0.892,3.3738,0.0081,0.3276,-0.0052,-0.5183,0.5126,-0.2934,0.2282],[0.90098,0.99015,0.8167,0.9409,3.4435,0.0032,0.323,-0.002,-0.5036,0.5015,-0.2853,0.2233],[0.91402,1.0,0.8536,0.9735,3.4881,0.0,0.32,0.0,-0.4945,0.4945,-0.2803,0.2202],[2,1,0.8379,1.2373,3.4321,0.0,0.32,0.0,-0.5136,0.5136,-0.3003,0.2194],[2,1,0.8098,1.5764,3.3299,0.0,0.32,0.0,-0.5351,0.535,-0.3223,0.2192],[2,1,0.7657,1.9637,3.1677,0.0,0.32,0.0,-0.5546,0.5547,-0.3452,0.2161],[2,1,0.7074,2.348,2.9512,0.0,0.32,0.0,-0.5661,0.566,-0.3632,0.2096],[2,1,0.6326,2.7262,2.6707,0.0,0.32,0.0,-0.5663,0.5664,-0.3744,0.1987],[2,1,0.5422,3.0776,2.329,0.0,0.32,0.0,-0.5552,0.5552,-0.3787,0.1831],[2,1,0.4336,3.3968,1.9151,0.0,0.32,0.0,-0.5633,0.5633,-0.3747,0.1953]],"far":{"cols":16,"w":512,"h":288,"span":[[0.751,1.4023],[0.7485,1.4131],[0.7437,1.4316],[0.7441,1.4541],[0.7393,1.4795],[0.7334,1.5088],[0.7266,1.541],[0.7285,1.5771],[0.7227,1.6162],[0.7178,1.6602],[0.7129,1.708],[0.709,1.7617],[0.7051,1.8213],[0.6948,1.8877],[0.6948,1.9619],[0.6851,2.0449],[0.688,2.1406],[0.6782,2.25],[0.6792,2.375],[0.6738,2.5156],[0.6685,2.5605],[0.6631,2.6094],[0.6572,2.6562],[0.6509,2.7109],[0.6572,2.877],[0.6499,2.9766],[0.6416,3.0859],[0.6338,3.2695],[0.6431,3.418],[0.6294,3.6602],[0.6831,4.0781],[0.6133,4.3438],[0.6118,4.8672],[0.603,5.4219],[0.6128,5.75],[0.5991,5.957],[0.5894,3.5957],[0.6445,3.5801],[0.6392,3.9727],[0.646,3.9648],[0.6421,3.9121],[0.5981,3.8262],[0.6392,3.7266],[0.6235,3.7305],[0.5303,3.2031],[0.54,3.4082],[0.5317,3.6602],[0.519,3.8691],[0.5127,3.7871],[0.5073,3.2402],[0.5044,3.0703],[0.5073,2.5195],[0.4973,2.5664],[0.4966,2.6172],[0.5117,2.5801],[0.4883,2.5371],[0.5083,2.5332],[0.502,2.5137],[0.4985,1.9922],[0.4841,2.0],[0.4819,1.9326],[0.4802,1.9248],[0.4778,1.916],[0.4766,1.9053],[0.4634,1.8945],[0.4736,1.8818],[0.4622,1.8691],[0.4609,1.8535],[0.4534,1.8389],[0.4524,1.8232],[0.4526,2.3184],[0.4526,2.3887],[0.4434,2.3789],[0.4373,2.3203],[0.4375,2.2637],[0.429,2.207],[0.4297,1.6973],[0.4236,1.6777],[0.4316,1.6582],[0.4578,1.6387],[0.4487,1.6201],[0.4434,1.6006],[0.4358,1.5811],[0.4309,1.5615],[0.4263,1.5439],[0.4124,1.5254],[0.4146,1.5195],[0.4072,1.5332],[0.4036,1.5459],[0.4053,1.5488],[0.3994,1.5352],[0.4016,1.5098],[0.4026,1.5098],[0.4031,1.5059],[0.4031,1.502],[0.4028,1.4961],[0.4092,1.4902],[0.4087,1.4834],[0.4128,1.4775],[0.4121,1.4697],[0.4175,1.4629],[0.4209,1.4561],[0.4199,1.4541],[0.4243,1.4541],[0.4272,1.4531],[0.4307,1.4502],[0.4348,1.4629],[0.4343,1.4375],[0.4253,1.4307],[0.4282,1.4238],[0.4321,1.417],[0.4351,1.415],[0.4387,1.4189],[0.4453,1.4395],[0.4482,1.46],[0.4517,1.4795],[0.4573,1.5],[0.4607,1.5166],[0.467,1.5322],[0.4299,1.543],[0.4292,1.5488],[0.4292,1.5439],[0.4302,1.5244],[0.4319,1.498],[0.4346,1.5039],[0.4382,1.5352],[0.4441,1.585],[0.4504,1.6475],[0.4563,1.7236],[0.4634,1.8145],[0.4668,1.8711],[0.4731,1.8008],[0.481,1.7441],[0.4844,1.6865],[0.4924,1.6328],[0.4995,1.583],[0.5493,1.5371],[0.5537,1.4951],[0.5576,1.457],[0.5669,1.4229],[0.5713,1.3906],[0.5791,1.3604],[0.6221,1.4629],[0.6294,1.5605],[0.6362,1.5645],[0.6426,1.5186],[0.6494,1.4756],[0.6577,1.4912],[0.665,1.5479],[0.6738,1.5918],[0.6802,1.6641],[0.6875,1.7275],[0.6953,1.7344],[0.7075,1.709],[0.7109,1.6934],[0.7173,1.7139],[0.7285,1.7197],[0.7314,1.7578],[0.7397,1.7559],[0.7505,1.6973],[0.7573,1.6455],[0.7622,1.5986],[0.772,1.5566],[0.7725,1.5186],[0.7827,1.4854],[0.7886,1.4561],[0.7935,1.4307],[0.7964,1.4141],[0.7964,1.4141],[0.7964,1.4141],[0.7964,1.4141],[0.7964,1.4141],[0.7925,1.418],[0.7935,1.4434],[0.7881,1.4785],[0.7798,1.5195],[0.7739,1.5684],[0.772,1.624],[0.7622,1.6885],[0.7603,1.7637],[0.7505,1.8506],[0.7427,1.9541],[0.7358,2.0137],[0.7383,2.0],[0.73,1.9854],[0.7227,2.0488],[0.7065,2.0508],[0.71,2.1699],[0.7026,2.2383],[0.6963,2.2891],[0.6885,2.3047],[0.6719,2.2559],[0.6826,2.1035],[0.6729,2.1523],[0.6665,2.0938],[0.6655,2.127],[0.6572,1.9082],[0.6543,1.8975],[0.646,1.9619],[0.6416,2.002],[0.7173,1.8828],[0.707,2.0332],[0.6973,1.915],[0.6851,1.9307],[0.6846,1.9463],[0.6758,1.9609],[0.6636,1.9766],[0.6553,1.9912],[0.6416,2.0059],[0.6416,2.0215],[0.6328,2.0371],[0.6201,2.0527],[0.6201,2.0684],[0.6108,2.084],[0.6016,2.0996],[0.6006,2.1133],[0.5869,2.1289],[0.5859,2.1445],[0.5757,2.1582],[0.5747,2.1738],[0.5537,2.1934],[0.5034,2.2012],[0.4998,2.2168],[0.4971,2.2383],[0.4836,2.2422],[0.4902,2.2559],[0.4841,2.2715],[0.4919,2.2852],[0.4854,2.3242],[0.4871,2.3496],[0.49,2.3555],[0.4871,2.3574],[0.4785,2.3535],[0.4902,2.3359],[0.4802,2.3027],[0.4822,2.2715],[0.543,2.2441],[0.5483,2.2363],[0.5459,2.2246],[0.5537,2.2051],[0.5552,3.1621],[0.5581,3.2832],[0.5566,3.2676],[0.5664,3.2129],[0.5703,3.1465],[0.5674,3.0918],[0.5723,3.0273],[0.5767,2.9609],[0.5815,2.9082],[0.5894,2.8457],[0.5923,2.7812],[0.5952,3.0469],[0.5562,3.1328],[0.6064,3.0664],[0.6074,3.2832],[0.6499,3.2324],[0.6597,3.4883],[0.6548,3.5527],[0.665,3.6465],[0.6753,3.6562],[0.6797,3.627],[0.6846,3.6504],[0.688,3.5801],[0.6924,3.4238],[0.6958,3.2246],[0.6992,3.041],[0.7051,3.0391],[0.7085,3.1152],[0.7119,3.1797],[0.7202,3.0215],[0.7227,2.8359],[0.7261,2.7617],[0.729,2.7207],[0.7305,2.6621],[0.7329,2.5117],[0.7358,2.3789],[0.7388,2.2695],[0.7441,2.1641],[0.7446,2.0723],[0.7534,1.9902],[0.7515,1.917],[0.7578,1.8516],[0.77,1.792],[0.7764,1.7393],[0.7847,1.6924],[0.7949,1.6494],[0.8047,1.6094],[0.8154,1.5742],[0.8267,1.542],[0.8296,1.5117],[0.7905,1.4854],[0.793,1.4609],[0.7969,1.4414],[0.7974,1.4287],[0.7979,1.4043],[0.7983,1.3701],[0.7539,1.3242],[0.7598,1.2744],[0.7671,1.2188],[0.7812,1.2129],[0.7983,1.2236]]}}`),tall:JSON.parse(`{"n":[106,78],"ar":0.62,"fx":0.5,"d":3.65,"pitch":[0.2532,0.3519,0.4658,0.5876,0.7201,0.8568,1.0014],"frames":[[0.10405,0.0,-1.2426,1.2583,3.3012,0.0,0.32,0.0,-0.3458,0.341,-0.5923,0.5156],[0.13185,0.01374,-1.2302,1.2164,3.2251,0.0099,0.3125,-0.0012,-0.357,0.3469,-0.606,0.5293],[0.13985,0.0228,-1.2084,1.1502,3.1041,0.026,0.3005,-0.0032,-0.3761,0.3569,-0.6296,0.5527],[0.14528,0.03023,-1.1822,1.0796,2.9738,0.0439,0.2873,-0.0054,-0.3989,0.3687,-0.6579,0.5802],[0.14953,0.03679,-1.1528,1.0087,2.8417,0.0625,0.2736,-0.0077,-0.4246,0.382,-0.6892,0.6118],[0.15311,0.04281,-1.1208,0.9394,2.7113,0.0816,0.2597,-0.0102,-0.4531,0.3966,-0.724,0.6465],[0.15635,0.04844,-1.0865,0.8724,2.5841,0.1008,0.2459,-0.0127,-0.461,0.4127,-0.7438,0.6654],[0.15944,0.0538,-1.0504,0.8083,2.4609,0.12,0.2321,-0.0153,-0.461,0.4301,-0.7587,0.6786],[0.16242,0.05898,-1.0128,0.7471,2.3422,0.1393,0.2186,-0.0179,-0.461,0.4506,-0.7767,0.6937],[0.16533,0.06401,-0.9738,0.6889,2.2284,0.1584,0.2053,-0.0205,-0.461,0.461,-0.7874,0.6997],[0.16817,0.06896,-0.9338,0.6338,2.1194,0.1773,0.1923,-0.0232,-0.461,0.461,-0.7908,0.6962],[0.17099,0.07385,-0.8928,0.5818,2.0153,0.1959,0.1797,-0.0259,-0.461,0.461,-0.7958,0.6912],[0.17381,0.07873,-0.851,0.5326,1.9161,0.2143,0.1675,-0.0287,-0.461,0.461,-0.8029,0.6842],[0.17664,0.08364,-0.8087,0.4864,1.8216,0.2324,0.1558,-0.0315,-0.461,0.461,-0.8128,0.6742],[0.1795,0.08862,-0.7658,0.443,1.7318,0.2501,0.1447,-0.0343,-0.461,0.461,-0.8268,0.6603],[0.18244,0.09371,-0.7225,0.4025,1.6465,0.2673,0.1343,-0.0372,-0.461,0.461,-0.8466,0.6405],[0.18549,0.099,-0.6789,0.3647,1.5656,0.284,0.1247,-0.0402,-0.461,0.461,-0.8539,0.6331],[0.18869,0.10456,-0.6348,0.3298,1.4891,0.3,0.1162,-0.0433,-0.461,0.461,-0.8404,0.6467],[0.19214,0.11055,-0.5903,0.2979,1.4171,0.3151,0.1091,-0.0464,-0.461,0.461,-0.8266,0.6605],[0.19597,0.11719,-0.5452,0.2697,1.3498,0.3289,0.104,-0.0498,-0.461,0.461,-0.8127,0.6744],[0.20022,0.12456,-0.5002,0.2455,1.2865,0.3406,0.1019,-0.0535,-0.461,0.461,-0.7991,0.6879],[0.2044,0.13182,-0.4575,0.2239,1.2228,0.3503,0.1022,-0.0574,-0.461,0.461,-0.7855,0.7015],[0.20851,0.13896,-0.4171,0.205,1.1599,0.3584,0.1043,-0.0614,-0.461,0.461,-0.7718,0.7152],[0.21257,0.146,-0.3786,0.1889,1.0992,0.3652,0.1081,-0.0656,-0.461,0.461,-0.7583,0.7287],[0.2166,0.15298,-0.3418,0.1757,1.0417,0.3707,0.1133,-0.0699,-0.461,0.461,-0.7451,0.742],[0.22061,0.15996,-0.3065,0.1653,0.9883,0.3753,0.1196,-0.0742,-0.461,0.461,-0.7435,0.7435],[0.22465,0.16697,-0.2724,0.1578,0.9394,0.3792,0.127,-0.0785,-0.461,0.461,-0.7435,0.7435],[0.22873,0.17405,-0.2394,0.153,0.8959,0.3824,0.1353,-0.0828,-0.461,0.461,-0.7435,0.7435],[0.23287,0.18123,-0.2074,0.1509,0.8584,0.3851,0.1443,-0.087,-0.461,0.461,-0.7435,0.7435],[0.23705,0.18848,-0.1762,0.1512,0.8279,0.3875,0.1537,-0.0909,-0.461,0.461,-0.7435,0.7435],[0.24121,0.19571,-0.1461,0.1539,0.8056,0.3897,0.1633,-0.0945,-0.461,0.461,-0.7435,0.7435],[0.24526,0.20274,-0.1173,0.1585,0.7921,0.3918,0.1726,-0.0977,-0.461,0.461,-0.7435,0.7435],[0.24911,0.2094,-0.0901,0.1645,0.7874,0.3938,0.1812,-0.1002,-0.461,0.461,-0.7435,0.7435],[0.25269,0.21561,-0.0642,0.1714,0.7906,0.396,0.1888,-0.1022,-0.461,0.461,-0.7435,0.7435],[0.25594,0.22126,-0.0387,0.1789,0.8001,0.398,0.1953,-0.1037,-0.461,0.461,-0.7435,0.7435],[0.2587,0.22605,-0.0115,0.1865,0.8113,0.3995,0.2009,-0.1044,-0.461,0.461,-0.7435,0.7435],[0.26115,0.2303,0.0172,0.1941,0.8228,0.4006,0.206,-0.1049,-0.461,0.461,-0.7435,0.7435],[0.2634,0.2342,0.0468,0.2019,0.8341,0.4015,0.2107,-0.105,-0.461,0.461,-0.7435,0.7435],[0.26551,0.23786,0.0773,0.2097,0.8449,0.4021,0.2152,-0.105,-0.461,0.461,-0.7435,0.7435],[0.26751,0.24135,0.1084,0.2177,0.855,0.4026,0.2196,-0.1048,-0.461,0.461,-0.7435,0.7435],[0.26945,0.2447,0.1401,0.2257,0.8643,0.403,0.2238,-0.1046,-0.461,0.461,-0.7435,0.7435],[0.27132,0.24796,0.1721,0.234,0.8726,0.4033,0.228,-0.1043,-0.461,0.461,-0.7435,0.7435],[0.27316,0.25115,0.2045,0.2424,0.88,0.4035,0.2322,-0.1039,-0.461,0.461,-0.7435,0.7435],[0.27497,0.25428,0.2371,0.2509,0.8864,0.4037,0.2363,-0.1035,-0.461,0.461,-0.7435,0.7435],[0.27676,0.25739,0.2698,0.2597,0.8917,0.4038,0.2404,-0.103,-0.461,0.461,-0.7435,0.7435],[0.27855,0.26049,0.3027,0.2687,0.8959,0.4039,0.2446,-0.1025,-0.461,0.461,-0.7435,0.7435],[0.28033,0.26359,0.3355,0.2779,0.8991,0.404,0.2488,-0.1021,-0.461,0.461,-0.7435,0.7435],[0.28213,0.26671,0.3683,0.2874,0.9011,0.4041,0.2531,-0.1016,-0.461,0.461,-0.7435,0.7435],[0.28395,0.26987,0.4009,0.2973,0.902,0.4042,0.2575,-0.1011,-0.461,0.461,-0.7435,0.7435],[0.28581,0.27309,0.4332,0.3075,0.9018,0.4043,0.2621,-0.1007,-0.461,0.461,-0.7435,0.7435],[0.28771,0.27639,0.4651,0.3181,0.9005,0.4044,0.2668,-0.1003,-0.461,0.461,-0.7435,0.7435],[0.28967,0.2798,0.4965,0.3292,0.8981,0.4046,0.2717,-0.0999,-0.461,0.461,-0.7435,0.7435],[0.29173,0.28337,0.5272,0.341,0.8947,0.4048,0.2769,-0.0996,-0.461,0.461,-0.7435,0.7435],[0.2939,0.28713,0.5571,0.3536,0.8903,0.4051,0.2825,-0.0995,-0.461,0.461,-0.7435,0.7435],[0.29623,0.29118,0.5856,0.3672,0.885,0.4055,0.2885,-0.0994,-0.461,0.461,-0.7435,0.7435],[0.29881,0.29565,0.6125,0.3823,0.879,0.4061,0.2953,-0.0996,-0.461,0.461,-0.7435,0.7435],[0.30177,0.30079,0.6365,0.3997,0.8723,0.407,0.3032,-0.1002,-0.461,0.461,-0.7435,0.7435],[0.30544,0.30716,0.6549,0.4211,0.8657,0.4085,0.3133,-0.1015,-0.461,0.461,-0.7435,0.7435],[0.30995,0.31499,0.6582,0.4474,0.861,0.4113,0.326,-0.1042,-0.461,0.461,-0.7435,0.7435],[0.31342,0.32102,0.6464,0.4699,0.8588,0.4154,0.3372,-0.1077,-0.461,0.461,-0.7435,0.7435],[0.31615,0.32575,0.6296,0.4889,0.857,0.4198,0.3469,-0.1112,-0.461,0.461,-0.7435,0.7435],[0.31851,0.32985,0.6104,0.5061,0.8552,0.4242,0.3557,-0.1146,-0.461,0.461,-0.7435,0.7435],[0.32066,0.33357,0.5897,0.5222,0.853,0.4285,0.364,-0.118,-0.461,0.461,-0.7435,0.7435],[0.32266,0.33705,0.568,0.5374,0.8503,0.4328,0.3718,-0.1213,-0.461,0.461,-0.7435,0.7435],[0.32457,0.34036,0.5454,0.5519,0.847,0.4369,0.3794,-0.1245,-0.461,0.461,-0.7435,0.7435],[0.32641,0.34356,0.5223,0.566,0.843,0.4409,0.3868,-0.1277,-0.461,0.461,-0.7435,0.7435],[0.32822,0.34669,0.4986,0.5797,0.8383,0.4447,0.3939,-0.1309,-0.461,0.461,-0.7435,0.7435],[0.33,0.34978,0.4744,0.593,0.8329,0.4482,0.4008,-0.1339,-0.461,0.461,-0.7435,0.7435],[0.33177,0.35286,0.4499,0.606,0.8268,0.4516,0.4076,-0.1369,-0.461,0.461,-0.7435,0.7435],[0.33355,0.35595,0.425,0.6187,0.82,0.4547,0.4143,-0.1398,-0.461,0.461,-0.7435,0.7435],[0.33536,0.35908,0.3997,0.6312,0.8124,0.4574,0.4208,-0.1426,-0.461,0.461,-0.7435,0.7435],[0.33721,0.36229,0.3741,0.6435,0.8042,0.4597,0.4272,-0.1452,-0.461,0.461,-0.7435,0.7435],[0.33912,0.36562,0.3481,0.6556,0.7952,0.4616,0.4334,-0.1477,-0.461,0.461,-0.7435,0.7435],[0.34113,0.3691,0.3217,0.6675,0.7857,0.4628,0.4395,-0.15,-0.461,0.461,-0.7435,0.7435],[0.34327,0.37282,0.2948,0.6791,0.7757,0.4632,0.4453,-0.1521,-0.461,0.461,-0.7435,0.7435],[0.34561,0.37687,0.2672,0.6905,0.7654,0.4623,0.4509,-0.1537,-0.461,0.461,-0.7435,0.7435],[0.34822,0.38141,0.239,0.7015,0.7554,0.4597,0.456,-0.1548,-0.461,0.461,-0.7435,0.7435],[0.35125,0.38666,0.2104,0.7115,0.7469,0.4541,0.4603,-0.1548,-0.461,0.461,-0.7435,0.7435],[0.35481,0.39284,0.1816,0.7198,0.7452,0.4433,0.4627,-0.1528,-0.461,0.461,-0.7435,0.7435],[0.35809,0.39854,0.1499,0.7284,0.7686,0.4272,0.4617,-0.1485,-0.461,0.461,-0.7435,0.7435],[0.36075,0.40315,0.1194,0.7367,0.8062,0.4102,0.4588,-0.1434,-0.461,0.461,-0.7435,0.7435],[0.36302,0.40709,0.0902,0.745,0.8514,0.3932,0.4551,-0.138,-0.461,0.461,-0.7596,0.7275],[0.36506,0.41063,0.0618,0.7535,0.9022,0.3762,0.4509,-0.1325,-0.461,0.461,-0.7786,0.7084],[0.36695,0.4139,0.0338,0.7624,0.958,0.3592,0.4463,-0.1269,-0.461,0.461,-0.7965,0.6905],[0.36873,0.417,0.0062,0.7718,1.0187,0.3421,0.4413,-0.1212,-0.461,0.461,-0.8133,0.6737],[0.37045,0.41997,-0.0212,0.7817,1.0844,0.325,0.4362,-0.1154,-0.461,0.461,-0.8292,0.6579],[0.37211,0.42286,-0.0484,0.7923,1.1552,0.3078,0.4308,-0.1095,-0.461,0.461,-0.844,0.643],[0.37374,0.42569,-0.0754,0.8036,1.2315,0.2904,0.4253,-0.1035,-0.461,0.461,-0.8581,0.629],[0.37535,0.42848,-0.1021,0.8157,1.3135,0.273,0.4196,-0.0975,-0.461,0.461,-0.8713,0.6157],[0.37695,0.43125,-0.1284,0.8287,1.4016,0.2554,0.4137,-0.0914,-0.461,0.461,-0.8838,0.6033],[0.37854,0.43402,-0.1543,0.8426,1.4962,0.2377,0.4076,-0.0852,-0.461,0.461,-0.8955,0.5915],[0.38014,0.4368,-0.1796,0.8575,1.5976,0.2198,0.4015,-0.0789,-0.461,0.461,-0.9067,0.5803],[0.38176,0.4396,-0.2042,0.8735,1.7064,0.2019,0.3952,-0.0726,-0.461,0.461,-0.9172,0.5698],[0.3834,0.44245,-0.2278,0.8905,1.823,0.1838,0.3888,-0.0662,-0.461,0.461,-0.9272,0.5599],[0.38507,0.44534,-0.2504,0.9088,1.9478,0.1657,0.3823,-0.0597,-0.461,0.461,-0.9366,0.5504],[0.38678,0.44832,-0.2716,0.9282,2.0813,0.1475,0.3757,-0.0532,-0.461,0.461,-0.9329,0.5541],[0.38855,0.45138,-0.2911,0.9489,2.2239,0.1292,0.369,-0.0467,-0.461,0.461,-0.897,0.5901],[0.39038,0.45457,-0.3088,0.9708,2.376,0.111,0.3622,-0.0401,-0.461,0.461,-0.8678,0.6193],[0.39231,0.45792,-0.3243,0.9941,2.5378,0.0927,0.3554,-0.0336,-0.461,0.4478,-0.8337,0.6321],[0.39437,0.46149,-0.3371,1.0186,2.7093,0.0745,0.3486,-0.027,-0.461,0.4241,-0.7964,0.6312],[0.39659,0.46535,-0.3471,1.0442,2.8903,0.0566,0.3418,-0.0205,-0.4423,0.4022,-0.7484,0.6136],[0.39907,0.46965,-0.3538,1.0708,3.0793,0.0389,0.3351,-0.0141,-0.4079,0.3821,-0.6919,0.5823],[0.40198,0.47469,-0.3569,1.0977,3.2731,0.0219,0.3285,-0.008,-0.3777,0.3642,-0.6424,0.5541],[0.40587,0.48137,-0.3565,1.1235,3.4604,0.0064,0.3225,-0.0023,-0.3524,0.3485,-0.601,0.5294],[0.41711,0.49776,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198],[0.45247,0.52,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198],[0.7285,0.52,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198],[0.74997,0.5467,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198],[0.75608,0.56389,-0.3334,1.0925,3.407,0.0013,0.3169,-0.0094,-0.3572,0.3569,-0.6114,0.5404],[0.75947,0.57409,-0.3009,1.0267,3.196,0.0034,0.3118,-0.0248,-0.3834,0.3828,-0.6583,0.5774],[0.76224,0.58243,-0.2694,0.9592,2.9772,0.0058,0.3061,-0.0416,-0.4156,0.4141,-0.7159,0.6223],[0.7647,0.58982,-0.2408,0.8939,2.7633,0.0083,0.3002,-0.0588,-0.4534,0.4508,-0.7842,0.6741],[0.76696,0.59664,-0.2153,0.8322,2.5588,0.011,0.294,-0.0763,-0.461,0.461,-0.8092,0.6778],[0.76911,0.60309,-0.193,0.7745,2.3655,0.0137,0.2878,-0.0937,-0.461,0.461,-0.8234,0.6637],[0.77117,0.6093,-0.1739,0.7209,2.184,0.0166,0.2814,-0.1109,-0.461,0.461,-0.8424,0.6446],[0.77318,0.61536,-0.1577,0.6713,2.0146,0.0195,0.2751,-0.1278,-0.461,0.461,-0.8709,0.6161],[0.77518,0.62135,-0.1443,0.6255,1.857,0.0225,0.2687,-0.1443,-0.461,0.461,-0.8905,0.5966],[0.77717,0.62734,-0.1336,0.5832,1.7109,0.0255,0.2622,-0.1603,-0.461,0.461,-0.8691,0.618],[0.77919,0.63342,-0.1255,0.5441,1.576,0.0287,0.2557,-0.1756,-0.461,0.461,-0.8455,0.6415],[0.78126,0.63965,-0.12,0.508,1.4521,0.032,0.2492,-0.1901,-0.461,0.461,-0.8208,0.6662],[0.78342,0.64617,-0.1175,0.4746,1.3393,0.0354,0.2427,-0.2036,-0.461,0.461,-0.8001,0.6869],[0.78573,0.65311,-0.1186,0.4437,1.2382,0.039,0.2362,-0.2155,-0.461,0.461,-0.782,0.7051],[0.78825,0.6607,-0.1245,0.4154,1.1508,0.0428,0.2297,-0.2253,-0.461,0.461,-0.7573,0.7298],[0.79108,0.66919,-0.1376,0.3901,1.0825,0.0469,0.2234,-0.2313,-0.461,0.461,-0.745,0.7421],[0.79413,0.67836,-0.1614,0.3701,1.0453,0.051,0.218,-0.231,-0.461,0.461,-0.7519,0.7351],[0.79674,0.68622,-0.193,0.3565,1.0325,0.0543,0.2137,-0.2244,-0.461,0.461,-0.7435,0.7435],[0.79887,0.69262,-0.2267,0.3455,1.024,0.0571,0.2097,-0.2148,-0.461,0.461,-0.7435,0.7435],[0.80073,0.69824,-0.261,0.336,1.0175,0.0595,0.2059,-0.2037,-0.461,0.461,-0.7435,0.7435],[0.80244,0.70338,-0.2953,0.3275,1.0117,0.0617,0.2022,-0.1916,-0.461,0.461,-0.7435,0.7435],[0.80404,0.7082,-0.3293,0.3197,1.0062,0.0638,0.1987,-0.1789,-0.461,0.461,-0.7435,0.7435],[0.80557,0.71279,-0.3629,0.3123,1.0007,0.0657,0.1954,-0.1656,-0.461,0.461,-0.7435,0.7435],[0.80704,0.71723,-0.396,0.3054,0.995,0.0677,0.1923,-0.152,-0.461,0.461,-0.7435,0.7435],[0.80848,0.72155,-0.4283,0.2988,0.9889,0.0696,0.1893,-0.1381,-0.461,0.461,-0.7435,0.7435],[0.8099,0.72581,-0.46,0.2924,0.9824,0.0715,0.1865,-0.1239,-0.461,0.461,-0.7435,0.7435],[0.8113,0.73003,-0.4908,0.2862,0.9755,0.0733,0.1839,-0.1096,-0.461,0.461,-0.7435,0.7435],[0.8127,0.73425,-0.5208,0.2803,0.9682,0.0752,0.1815,-0.095,-0.461,0.461,-0.7435,0.7435],[0.81412,0.73851,-0.5499,0.2745,0.9604,0.0771,0.1793,-0.0803,-0.461,0.461,-0.7435,0.7435],[0.81555,0.74282,-0.578,0.2688,0.9522,0.079,0.1774,-0.0655,-0.461,0.461,-0.7435,0.7435],[0.81702,0.74723,-0.605,0.2632,0.9436,0.081,0.1758,-0.0506,-0.461,0.461,-0.7435,0.7435],[0.81854,0.7518,-0.6309,0.2577,0.9347,0.0831,0.1745,-0.0356,-0.461,0.461,-0.7435,0.7435],[0.82013,0.75658,-0.6555,0.2523,0.9257,0.0853,0.1737,-0.0205,-0.461,0.461,-0.7435,0.7435],[0.82182,0.76167,-0.6786,0.2469,0.9166,0.0877,0.1736,-0.0055,-0.461,0.461,-0.7435,0.7435],[0.82366,0.76722,-0.7,0.2414,0.9077,0.0903,0.1742,0.0095,-0.461,0.461,-0.7435,0.7435],[0.82575,0.77349,-0.7191,0.2359,0.8996,0.0932,0.1761,0.0243,-0.461,0.461,-0.7435,0.7435],[0.82827,0.78107,-0.7344,0.2301,0.8933,0.0969,0.1802,0.0384,-0.461,0.461,-0.7435,0.7435],[0.83167,0.79132,-0.7404,0.224,0.8926,0.1019,0.1894,0.0499,-0.461,0.461,-0.7435,0.7435],[0.83508,0.80157,-0.7308,0.2196,0.9047,0.1075,0.2041,0.0513,-0.461,0.461,-0.7435,0.7435],[0.83755,0.809,-0.7183,0.2164,0.924,0.1126,0.2193,0.0472,-0.461,0.461,-0.7457,0.7414],[0.8396,0.81516,-0.7045,0.2137,0.946,0.1173,0.2342,0.041,-0.461,0.461,-0.7606,0.7264],[0.84142,0.82065,-0.6897,0.211,0.9699,0.1218,0.2489,0.0338,-0.461,0.461,-0.775,0.712],[0.8431,0.82571,-0.6736,0.2083,0.9953,0.1259,0.2634,0.0259,-0.461,0.461,-0.7888,0.6982],[0.8447,0.8305,-0.6565,0.2054,1.022,0.1299,0.2776,0.0176,-0.461,0.461,-0.802,0.6851],[0.84623,0.83511,-0.638,0.2023,1.0499,0.1337,0.2917,0.009,-0.461,0.461,-0.8146,0.6724],[0.84772,0.83959,-0.6183,0.199,1.0791,0.1373,0.3056,0.0003,-0.461,0.461,-0.8292,0.6579],[0.84919,0.84401,-0.5972,0.1954,1.1096,0.1406,0.3192,-0.0086,-0.461,0.461,-0.846,0.6411],[0.85065,0.84841,-0.5747,0.1917,1.1415,0.1438,0.3327,-0.0174,-0.461,0.461,-0.8631,0.624],[0.85211,0.85281,-0.5507,0.1877,1.1749,0.1467,0.3458,-0.0262,-0.461,0.461,-0.8791,0.6079],[0.85359,0.85727,-0.5252,0.1836,1.21,0.1493,0.3587,-0.0349,-0.461,0.461,-0.8903,0.5967],[0.85511,0.86182,-0.4981,0.1795,1.247,0.1516,0.3711,-0.0434,-0.461,0.461,-0.8962,0.5909],[0.85666,0.8665,-0.4694,0.1753,1.2864,0.1535,0.3831,-0.0515,-0.461,0.461,-0.9025,0.5846],[0.85828,0.87138,-0.4391,0.1715,1.3285,0.1549,0.3944,-0.0592,-0.461,0.461,-0.9163,0.5708],[0.86,0.87653,-0.4072,0.1681,1.3742,0.1557,0.4049,-0.0661,-0.461,0.461,-0.9206,0.5664],[0.86184,0.88206,-0.374,0.1658,1.4245,0.1557,0.4142,-0.0721,-0.461,0.461,-0.9247,0.5624],[0.86386,0.88814,-0.3399,0.1655,1.4811,0.1545,0.4217,-0.0764,-0.461,0.461,-0.9285,0.5585],[0.86599,0.89456,-0.3062,0.1688,1.5479,0.1514,0.4263,-0.0783,-0.461,0.461,-0.9321,0.5549],[0.86796,0.90047,-0.2729,0.1762,1.626,0.1466,0.4277,-0.0783,-0.461,0.461,-0.9357,0.5514],[0.86976,0.90589,-0.2391,0.1871,1.7108,0.1406,0.427,-0.0771,-0.461,0.461,-0.9391,0.5479],[0.87143,0.91094,-0.2038,0.2014,1.8006,0.1339,0.4248,-0.0749,-0.461,0.461,-0.9378,0.5492],[0.87303,0.91573,-0.1661,0.219,1.8943,0.1267,0.4214,-0.072,-0.461,0.461,-0.9096,0.5775],[0.87456,0.92033,-0.1255,0.2401,1.9916,0.119,0.4172,-0.0686,-0.461,0.461,-0.8884,0.5986],[0.87604,0.9248,-0.0814,0.2648,2.092,0.1111,0.4122,-0.0649,-0.461,0.461,-0.87,0.6171],[0.87751,0.9292,-0.0334,0.2934,2.1954,0.1028,0.4066,-0.0607,-0.461,0.461,-0.8539,0.6331],[0.87895,0.93356,0.0187,0.3262,2.3014,0.0944,0.4006,-0.0563,-0.461,0.461,-0.84,0.647],[0.8804,0.93791,0.0754,0.3633,2.4098,0.0858,0.3941,-0.0516,-0.461,0.461,-0.8278,0.6592],[0.88186,0.9423,0.1368,0.4051,2.5204,0.077,0.3873,-0.0467,-0.461,0.461,-0.8172,0.6699],[0.88334,0.94675,0.2032,0.4517,2.6327,0.0681,0.3801,-0.0416,-0.461,0.461,-0.8079,0.6791],[0.88485,0.95131,0.2746,0.5035,2.7466,0.0591,0.3727,-0.0364,-0.461,0.4512,-0.7927,0.6786],[0.88642,0.95603,0.351,0.5605,2.8614,0.05,0.365,-0.031,-0.461,0.4304,-0.7697,0.668],[0.88807,0.96097,0.4324,0.623,2.9767,0.0409,0.3571,-0.0255,-0.4452,0.4115,-0.7365,0.6452],[0.88988,0.96625,0.5183,0.6909,3.0916,0.0318,0.3491,-0.02,-0.4192,0.3943,-0.6972,0.6149],[0.89204,0.97201,0.608,0.7636,3.2051,0.0228,0.341,-0.0144,-0.3956,0.3786,-0.6617,0.5871],[0.89478,0.97855,0.6998,0.8402,3.3152,0.014,0.333,-0.0089,-0.3745,0.3645,-0.6302,0.5619],[0.89882,0.98661,0.7895,0.917,3.4176,0.0057,0.3254,-0.0037,-0.3562,0.3523,-0.603,0.5397],[0.91402,1.0,0.8536,0.9735,3.4881,0.0,0.32,0.0,-0.3442,0.3443,-0.5853,0.5252],[2,1,0.8465,1.2342,3.4308,0.0,0.32,0.0,-0.3435,0.3434,-0.5943,0.5136],[2,1,0.8326,1.578,3.3237,0.0,0.32,0.0,-0.3394,0.3394,-0.5993,0.4954],[2,1,0.8107,1.9592,3.1588,0.0,0.32,0.0,-0.3346,0.3346,-0.6048,0.4745],[2,1,0.7799,2.3434,2.936,0.0,0.32,0.0,-0.3295,0.3296,-0.6099,0.4533],[2,1,0.7375,2.727,2.6429,0.0,0.32,0.0,-0.3245,0.3245,-0.6143,0.4325],[2,1,0.6836,3.0785,2.2904,0.0,0.32,0.0,-0.3197,0.3198,-0.6172,0.4143],[2,1,0.6155,3.3941,1.8691,0.0,0.32,0.0,-0.3154,0.3153,-0.5998,0.4174]],"far":{"cols":16,"w":256,"h":413,"span":[[0.749,1.4023],[0.751,1.4199],[0.7432,1.4512],[0.7446,1.4883],[0.7344,1.5322],[0.7236,1.583],[0.7261,1.6416],[0.7109,1.709],[0.707,1.7881],[0.707,1.8789],[0.6987,1.9863],[0.7119,2.1133],[0.6924,2.2656],[0.6831,2.4531],[0.6729,2.6836],[0.6733,2.9785],[0.665,3.3652],[0.6592,3.8887],[0.6948,4.6172],[0.6519,5.1055],[0.7114,5.2031],[0.6978,5.4727],[0.6885,5.5078],[0.6831,6.2148],[0.6772,6.2461],[0.6465,7.3633],[0.6597,9.4062],[0.6528,5.7539],[0.6445,5.5586],[0.6553,5.3047],[0.6523,4.9961],[0.6465,4.7266],[0.6411,4.875],[0.6304,4.957],[0.6201,4.0742],[0.5483,3.918],[0.5405,3.7754],[0.5518,3.6445],[0.5474,3.5293],[0.5439,3.4902],[0.5298,3.4805],[0.5278,3.4785],[0.5151,3.4648],[0.5156,3.4355],[0.5151,3.3965],[0.5151,3.3438],[0.5029,3.2363],[0.4941,3.1348],[0.4961,3.1504],[0.4854,3.1738],[0.4785,3.125],[0.4895,2.9824],[0.5293,2.8672],[0.5381,2.7852],[0.5298,2.6777],[0.4893,2.5566],[0.4915,2.459],[0.4834,2.3828],[0.4849,2.2461],[0.4854,2.127],[0.4983,2.0859],[0.4976,2.0176],[0.5264,1.958],[0.5293,1.9385],[0.5337,1.9238],[0.4937,1.9082],[0.4995,1.8926],[0.5034,1.8545],[0.502,1.8135],[0.5117,1.7754],[0.5146,1.7402],[0.5239,1.707],[0.5283,1.7119],[0.541,1.7432],[0.562,1.7764],[0.4917,1.8125],[0.4958,1.8457],[0.5015,1.8652],[0.4993,1.8555],[0.5059,1.793],[0.5151,1.7158],[0.519,1.6406],[0.5278,1.5723],[0.5396,1.6826],[0.5894,1.7607],[0.5952,1.7988],[0.6045,1.8574],[0.6455,2.0684],[0.6577,2.123],[0.6655,2.2969],[0.6772,2.2461],[0.6787,2.2871],[0.6938,2.3945],[0.7041,2.3164],[0.7124,2.1387],[0.7217,1.9951],[0.729,1.877],[0.7466,1.7773],[0.7485,1.6934],[0.7583,1.6221],[0.7681,1.5605],[0.7842,1.5088],[0.791,1.4639],[0.793,1.4277],[0.8027,1.4141],[0.8027,1.4141],[0.8027,1.4141],[0.8027,1.4141],[0.7979,1.4434],[0.7915,1.4971],[0.7837,1.5664],[0.7769,1.6523],[0.7676,1.7588],[0.7549,1.8926],[0.7422,2.0625],[0.7314,2.2852],[0.7324,2.584],[0.7241,3.002],[0.7144,3.1172],[0.7051,3.0508],[0.6982,3.1465],[0.6982,3.5117],[0.688,3.5762],[0.7617,3.3574],[0.7427,3.5254],[0.7378,3.5449],[0.7236,3.1328],[0.7134,3.1895],[0.6978,3.2422],[0.688,3.2871],[0.6743,4.0742],[0.6631,4.4766],[0.6528,4.6328],[0.6377,4.707],[0.6372,4.7734],[0.6245,4.8516],[0.6021,4.8906],[0.5894,4.8359],[0.5879,4.7422],[0.541,4.7891],[0.5342,4.8555],[0.5425,4.9219],[0.5308,4.9023],[0.5278,4.918],[0.5347,4.8789],[0.5361,4.8555],[0.54,4.8945],[0.5918,4.875],[0.5923,4.8281],[0.5981,4.75],[0.5991,4.832],[0.6074,4.8867],[0.6128,4.9375],[0.6152,4.9961],[0.6182,5.0703],[0.6274,5.2344],[0.6289,5.5078],[0.6362,5.4414],[0.647,5.3984],[0.6807,5.6172],[0.6953,5.8945],[0.7007,6.1445],[0.7061,6.2344],[0.7114,5.5352],[0.7153,4.9023],[0.7192,4.3203],[0.7256,3.7578],[0.7319,3.3145],[0.7417,2.9668],[0.7407,2.6875],[0.7471,2.4609],[0.7505,2.2773],[0.7559,2.1328],[0.7588,2.0098],[0.7612,1.9062],[0.7778,1.8174],[0.7964,1.7393],[0.814,1.6738],[0.8159,1.6152],[0.8315,1.5654],[0.832,1.5205],[0.8477,1.4814],[0.7949,1.4492],[0.7954,1.4287],[0.7979,1.4053],[0.7993,1.3691],[0.7539,1.3252],[0.7573,1.2754],[0.7681,1.2188],[0.7808,1.2236],[0.7983,1.2373]]}}`)},bridge:{m:240,wide:JSON.parse(`{"n":[170,124],"ar":1.77778,"fx":0.64,"d":3.35,"pitch":[0.3254,0.4171,0.5176,0.6283,0.7464,0.8746,1.0045],"frames":[[0.10405,0.0,1.1045,1.3201,2.9343,0.0,0.14,0.0,-0.3987,0.4013,-0.2667,0.1381],[0.12041,0.00836,1.0901,1.303,2.9123,-0.004,0.1404,0.0,-0.4006,0.4055,-0.2695,0.1385],[0.12559,0.01448,1.0628,1.2709,2.8705,-0.0116,0.1413,0.0,-0.4044,0.4139,-0.2749,0.1392],[0.12908,0.01956,1.0312,1.2339,2.8218,-0.0206,0.1424,0.0,-0.409,0.424,-0.2816,0.1399],[0.1318,0.02403,0.9974,1.195,2.7696,-0.0303,0.1435,0.0,-0.4138,0.4355,-0.289,0.1408],[0.13406,0.02811,0.9626,1.1555,2.7157,-0.0405,0.1448,0.0,-0.419,0.4483,-0.297,0.1418],[0.13602,0.03189,0.9274,1.116,2.661,-0.051,0.1461,0.0,-0.4246,0.462,-0.3057,0.143],[0.13776,0.03546,0.892,1.0771,2.606,-0.0617,0.1475,0.0,-0.4303,0.4767,-0.3148,0.1441],[0.13933,0.03885,0.8568,1.039,2.5511,-0.0726,0.1489,0.0,-0.4363,0.4922,-0.3245,0.1453],[0.14078,0.04211,0.822,1.0018,2.4967,-0.0835,0.1503,0.0,-0.4425,0.5086,-0.3347,0.1466],[0.14218,0.04525,0.7875,0.9657,2.4427,-0.0946,0.1518,0.0,-0.4488,0.5261,-0.3454,0.1479],[0.14353,0.04829,0.7535,0.9308,2.3895,-0.1056,0.1533,0.0,-0.4553,0.5443,-0.3566,0.1492],[0.14484,0.05126,0.7201,0.8971,2.3371,-0.1167,0.1548,0.0,-0.462,0.5638,-0.3686,0.1505],[0.14613,0.05416,0.6873,0.8647,2.2856,-0.1278,0.1564,0.0,-0.469,0.5846,-0.3814,0.1518],[0.14739,0.05701,0.6552,0.8335,2.2349,-0.1389,0.158,0.0,-0.4762,0.6066,-0.3949,0.153],[0.14864,0.05981,0.6237,0.8035,2.1853,-0.1499,0.1597,0.0,-0.4837,0.6297,-0.4092,0.1543],[0.14986,0.06257,0.5929,0.7747,2.1367,-0.1609,0.1613,0.0,-0.4914,0.6541,-0.4241,0.1555],[0.15108,0.06531,0.5627,0.7472,2.0891,-0.1719,0.1631,0.0,-0.4967,0.6629,-0.4301,0.1567],[0.15228,0.06802,0.5333,0.7208,2.0425,-0.1828,0.1648,0.0,-0.5015,0.6606,-0.4301,0.1579],[0.15348,0.07072,0.5046,0.6957,1.9969,-0.1936,0.1666,0.0,-0.5062,0.6581,-0.4301,0.1591],[0.15467,0.0734,0.4766,0.6717,1.9524,-0.2043,0.1684,0.0,-0.511,0.6556,-0.4301,0.1603],[0.15586,0.07609,0.4493,0.6488,1.909,-0.215,0.1702,0.0,-0.5159,0.653,-0.4301,0.1614],[0.15705,0.07877,0.4227,0.627,1.8665,-0.2255,0.1721,0.0,-0.5208,0.6502,-0.4301,0.1625],[0.15825,0.08147,0.3969,0.6063,1.8252,-0.236,0.174,0.0,-0.5258,0.6473,-0.4301,0.1636],[0.15945,0.08418,0.3718,0.5867,1.7848,-0.2463,0.176,0.0,-0.5309,0.6443,-0.4301,0.1646],[0.16066,0.08691,0.3475,0.568,1.7455,-0.2565,0.178,0.0,-0.5361,0.641,-0.4301,0.1656],[0.16189,0.08968,0.324,0.5505,1.7071,-0.2666,0.18,0.0,-0.5413,0.6377,-0.4301,0.1665],[0.16314,0.09249,0.3012,0.5339,1.6698,-0.2765,0.1822,0.0,-0.5466,0.634,-0.4301,0.1674],[0.16441,0.09536,0.2793,0.5183,1.6335,-0.2862,0.1844,0.0,-0.5521,0.6302,-0.4301,0.1682],[0.16571,0.09828,0.2582,0.5037,1.5981,-0.2958,0.1866,0.0,-0.5577,0.6261,-0.4301,0.169],[0.16704,0.1013,0.238,0.49,1.5638,-0.3051,0.189,0.0,-0.5634,0.6217,-0.4301,0.1696],[0.16842,0.10441,0.2188,0.4774,1.5304,-0.3142,0.1915,0.0,-0.5691,0.6171,-0.4301,0.1702],[0.16986,0.10765,0.2007,0.4659,1.4981,-0.323,0.1941,0.0,-0.5749,0.6122,-0.4301,0.1706],[0.17138,0.11106,0.1839,0.4554,1.4668,-0.3314,0.1968,0.0,-0.5809,0.607,-0.4301,0.171],[0.17298,0.11469,0.1685,0.4462,1.4367,-0.3394,0.1997,0.0,-0.5941,0.6084,-0.4301,0.1784],[0.17465,0.11844,0.155,0.4382,1.4074,-0.3469,0.2029,0.0,-0.6078,0.6098,-0.4301,0.186],[0.17629,0.12215,0.143,0.431,1.3786,-0.3543,0.2062,0.0,-0.622,0.6107,-0.4301,0.1937],[0.17792,0.1258,0.1326,0.4247,1.3505,-0.3615,0.2097,0.0,-0.6365,0.6114,-0.4301,0.2013],[0.17951,0.12941,0.1233,0.4192,1.323,-0.3684,0.2133,0.0,-0.6516,0.6114,-0.4301,0.209],[0.18109,0.13297,0.115,0.4144,1.2961,-0.3751,0.2169,0.0,-0.6672,0.611,-0.4301,0.2167],[0.18266,0.13649,0.1076,0.4102,1.2699,-0.3816,0.2207,0.0,-0.6833,0.6098,-0.4301,0.2243],[0.18421,0.13999,0.1008,0.4065,1.2444,-0.3879,0.2246,0.0,-0.7001,0.6079,-0.4301,0.2318],[0.18575,0.14346,0.0945,0.4034,1.2195,-0.3939,0.2285,0.0,-0.7178,0.6052,-0.4301,0.2394],[0.18729,0.14693,0.0887,0.4008,1.1952,-0.3998,0.2325,0.0,-0.7354,0.6027,-0.4301,0.247],[0.18882,0.15039,0.0832,0.3986,1.1714,-0.4055,0.2365,0.0,-0.7538,0.5994,-0.4301,0.2547],[0.19037,0.15387,0.0779,0.3968,1.1482,-0.411,0.2406,0.0,-0.77,0.5984,-0.4301,0.2623],[0.19192,0.15737,0.0727,0.3954,1.1256,-0.4162,0.2447,0.0,-0.7889,0.5948,-0.4301,0.2701],[0.19349,0.16091,0.0676,0.3943,1.1034,-0.4214,0.249,0.0,-0.8113,0.5876,-0.4301,0.2778],[0.19508,0.1645,0.0624,0.3935,1.0818,-0.4263,0.2532,0.0,-0.8349,0.5799,-0.4302,0.2858],[0.19671,0.16816,0.0571,0.393,1.0606,-0.431,0.2576,0.0,-0.8683,0.5799,-0.4347,0.2982],[0.19837,0.17191,0.0517,0.3929,1.0399,-0.4356,0.262,0.0,-0.8544,0.5915,-0.4301,0.3016],[0.20009,0.17578,0.046,0.3929,1.0196,-0.4399,0.2665,0.0,-0.8701,0.5919,-0.4301,0.3097],[0.20187,0.17979,0.0399,0.3933,0.9998,-0.444,0.271,0.0,-0.8916,0.5869,-0.4301,0.3181],[0.20372,0.18398,0.0333,0.3939,0.9805,-0.4478,0.2757,0.0,-0.9141,0.5811,-0.4301,0.3265],[0.20569,0.1884,0.026,0.3947,0.9618,-0.4513,0.2804,0.0,-0.9428,0.5799,-0.4327,0.3378],[0.20777,0.1931,0.0178,0.3958,0.9437,-0.4545,0.2852,0.0,-0.9748,0.5799,-0.4364,0.3504],[0.21,0.19812,0.0086,0.3971,0.9267,-0.4571,0.29,0.0,-0.9861,0.5799,-0.4347,0.3578],[0.21235,0.20342,-0.0019,0.3985,0.9113,-0.459,0.2948,0.0,-1.0215,0.5799,-0.4392,0.3711],[0.21475,0.20884,-0.0135,0.4,0.8984,-0.4599,0.2991,0.0,-1.0569,0.5799,-0.4439,0.3844],[0.21708,0.21408,-0.0255,0.4017,0.8881,-0.4599,0.303,0.0,-1.0562,0.5799,-0.4392,0.3887],[0.21926,0.21899,-0.0373,0.4038,0.879,-0.4591,0.3068,0.0,-0.9983,0.6155,-0.4301,0.3865],[0.2213,0.22361,-0.0488,0.4064,0.8709,-0.4577,0.3103,0.0,-1.0085,0.616,-0.4301,0.3919],[0.22324,0.22796,-0.0598,0.4091,0.8638,-0.4558,0.3135,0.0,-1.0241,0.6081,-0.4301,0.3958],[0.22507,0.2321,-0.0704,0.4119,0.8574,-0.4534,0.3166,0.0,-1.0385,0.5985,-0.4301,0.3983],[0.22682,0.23604,-0.0806,0.4147,0.8518,-0.4508,0.3195,0.0,-1.0514,0.5877,-0.4301,0.3994],[0.2285,0.23982,-0.0904,0.4175,0.8467,-0.4479,0.3222,0.0,-1.0674,0.5799,-0.4318,0.4018],[0.23011,0.24346,-0.0997,0.4202,0.8421,-0.4447,0.3247,0.0,-1.0914,0.5799,-0.4372,0.4085],[0.23167,0.24698,-0.1087,0.4228,0.8381,-0.4413,0.327,0.0,-1.0332,0.6121,-0.4301,0.4025],[0.23318,0.25038,-0.1174,0.4253,0.8344,-0.4378,0.3291,0.0,-1.0445,0.6033,-0.4301,0.4037],[0.23465,0.2537,-0.1257,0.4277,0.8312,-0.4341,0.331,0.0,-1.0556,0.5946,-0.4301,0.4049],[0.23608,0.25692,-0.1337,0.4299,0.8283,-0.4302,0.3328,0.0,-1.0668,0.5856,-0.4301,0.4061],[0.23748,0.26007,-0.1414,0.432,0.8257,-0.4262,0.3345,0.0,-1.0813,0.5799,-0.4318,0.4088],[0.23885,0.26316,-0.1488,0.4339,0.8235,-0.4221,0.3359,0.0,-1.1013,0.5799,-0.4362,0.4145],[0.24019,0.26618,-0.1559,0.4357,0.8216,-0.4179,0.3372,0.0,-1.0746,0.5846,-0.4301,0.4095],[0.2415,0.26914,-0.1628,0.4372,0.82,-0.4136,0.3384,0.0,-1.0885,0.5799,-0.4319,0.4124],[0.2428,0.27206,-0.1695,0.4386,0.8187,-0.4092,0.3393,0.0,-1.1068,0.5799,-0.4358,0.4177],[0.24407,0.27492,-0.1759,0.4397,0.8176,-0.4048,0.3402,0.0,-1.0635,0.6026,-0.4301,0.413],[0.24532,0.27775,-0.1822,0.4407,0.8168,-0.4002,0.3408,0.0,-1.0728,0.596,-0.4301,0.4144],[0.24656,0.28053,-0.1882,0.4415,0.8163,-0.3956,0.3413,0.0,-1.0817,0.5897,-0.4301,0.4157],[0.24778,0.28328,-0.194,0.442,0.8161,-0.3909,0.3416,0.0,-1.0906,0.5834,-0.4301,0.417],[0.24898,0.28599,-0.1997,0.4424,0.8161,-0.3862,0.3418,0.0,-1.0975,0.5799,-0.4303,0.4186],[0.25017,0.28868,-0.2052,0.4425,0.8164,-0.3814,0.3418,0.0,-1.113,0.5799,-0.4335,0.4232],[0.25135,0.29133,-0.2106,0.4424,0.817,-0.3765,0.3417,0.0,-1.1199,0.5799,-0.4345,0.4256],[0.25251,0.29396,-0.2158,0.442,0.8178,-0.3716,0.3414,0.0,-1.1199,0.5799,-0.4338,0.4264],[0.25367,0.29656,-0.2209,0.4414,0.8189,-0.3667,0.3409,0.0,-1.1199,0.5799,-0.433,0.4271],[0.25481,0.29913,-0.2259,0.4406,0.8203,-0.3617,0.3403,0.0,-1.1008,0.5903,-0.4301,0.4257],[0.25593,0.30165,-0.2308,0.4395,0.8219,-0.3567,0.3395,0.0,-1.1096,0.5847,-0.4301,0.4273],[0.25699,0.30404,-0.2359,0.4381,0.8236,-0.3517,0.3385,0.0,-1.1195,0.5799,-0.4304,0.4295],[0.258,0.30632,-0.2412,0.4364,0.8252,-0.3467,0.3375,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.25897,0.30851,-0.2466,0.4346,0.8267,-0.3417,0.3363,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.2599,0.31062,-0.252,0.4325,0.8282,-0.3367,0.3351,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.26081,0.31267,-0.2576,0.4303,0.8296,-0.3316,0.3338,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.2617,0.31467,-0.2632,0.428,0.831,-0.3266,0.3325,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.26257,0.31662,-0.2689,0.4256,0.8322,-0.3216,0.3311,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.26342,0.31853,-0.2746,0.4231,0.8333,-0.3165,0.3296,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.26425,0.32042,-0.2803,0.4205,0.8344,-0.3114,0.3281,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.26508,0.32228,-0.286,0.4179,0.8353,-0.3064,0.3266,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.26589,0.32412,-0.2918,0.4151,0.8362,-0.3013,0.325,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.2667,0.32594,-0.2975,0.4124,0.8369,-0.2961,0.3233,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.2675,0.32774,-0.3033,0.4096,0.8375,-0.291,0.3216,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.2683,0.32954,-0.309,0.4067,0.838,-0.2858,0.3199,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.26909,0.33133,-0.3146,0.4038,0.8384,-0.2807,0.3182,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.26989,0.33312,-0.3203,0.4009,0.8387,-0.2754,0.3164,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.27068,0.33491,-0.3259,0.3979,0.8389,-0.2702,0.3145,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.27147,0.3367,-0.3314,0.395,0.839,-0.2649,0.3127,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.27227,0.33849,-0.3369,0.392,0.839,-0.2596,0.3107,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.27307,0.3403,-0.3423,0.389,0.8389,-0.2543,0.3088,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.27388,0.34211,-0.3476,0.386,0.8388,-0.2489,0.3068,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.27469,0.34395,-0.3528,0.383,0.8385,-0.2435,0.3048,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.27551,0.3458,-0.3579,0.38,0.8381,-0.238,0.3027,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.27635,0.34768,-0.3629,0.3771,0.8377,-0.2325,0.3006,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.27719,0.34959,-0.3677,0.3741,0.8372,-0.227,0.2984,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.27806,0.35154,-0.3724,0.3712,0.8367,-0.2213,0.2962,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.27894,0.35353,-0.3768,0.3683,0.8361,-0.2156,0.2939,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.27984,0.35556,-0.3811,0.3655,0.8355,-0.2098,0.2915,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.28078,0.35766,-0.3851,0.3628,0.8349,-0.204,0.2891,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.28174,0.35983,-0.3888,0.3601,0.8343,-0.198,0.2866,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.28274,0.36209,-0.3922,0.3576,0.8337,-0.1919,0.2841,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.28379,0.36445,-0.3951,0.3551,0.8333,-0.1856,0.2814,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.28489,0.36695,-0.3975,0.3529,0.833,-0.1792,0.2786,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.28608,0.36961,-0.3992,0.3509,0.8329,-0.1726,0.2757,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.28736,0.3725,-0.4,0.3493,0.8331,-0.1657,0.2726,0.0,-1.1199,0.5799,-0.4411,0.4191],[0.28877,0.37568,-0.3995,0.3481,0.8341,-0.1585,0.2693,0.0,-1.1199,0.5799,-0.457,0.4032],[0.29022,0.37895,-0.3985,0.3481,0.8406,-0.1511,0.2657,0.0,-1.1199,0.5799,-0.4606,0.3996],[0.29154,0.38194,-0.3974,0.3494,0.8534,-0.1442,0.2622,0.0,-1.1199,0.5799,-0.4614,0.3988],[0.29274,0.38463,-0.3964,0.3516,0.8702,-0.138,0.2588,0.0,-1.1199,0.5799,-0.4633,0.3968],[0.29383,0.38709,-0.3955,0.3546,0.89,-0.1323,0.2556,0.0,-1.1199,0.5799,-0.4661,0.394],[0.29484,0.38937,-0.3946,0.3582,0.9122,-0.127,0.2525,0.0,-1.1199,0.5799,-0.4694,0.3907],[0.29579,0.39152,-0.3938,0.3625,0.9363,-0.122,0.2495,0.0,-1.1199,0.5799,-0.4731,0.3871],[0.2967,0.39356,-0.3929,0.3673,0.9623,-0.1172,0.2466,0.0,-1.1199,0.5799,-0.477,0.3832],[0.29757,0.39552,-0.392,0.3727,0.9899,-0.1127,0.2438,0.0,-1.1199,0.5799,-0.4811,0.3791],[0.29841,0.3974,-0.391,0.3786,1.0192,-0.1083,0.241,0.0,-1.1199,0.5799,-0.4852,0.375],[0.29922,0.39923,-0.3899,0.3852,1.0502,-0.104,0.2383,0.0,-1.1199,0.5799,-0.4894,0.3707],[0.30001,0.40102,-0.3886,0.3923,1.0827,-0.0999,0.2356,0.0,-1.1199,0.5799,-0.4937,0.3665],[0.30078,0.40276,-0.3873,0.4,1.1168,-0.0959,0.233,0.0,-1.1199,0.5799,-0.4979,0.3623],[0.30154,0.40447,-0.3857,0.4084,1.1525,-0.092,0.2303,0.0,-1.109,0.5799,-0.4992,0.3554],[0.30229,0.40615,-0.384,0.4175,1.1899,-0.0882,0.2277,0.0,-1.046,0.5799,-0.4874,0.3353],[0.30302,0.40781,-0.382,0.4272,1.2289,-0.0845,0.2252,0.0,-0.9885,0.5799,-0.477,0.3167],[0.30375,0.40945,-0.3797,0.4376,1.2695,-0.0809,0.2226,0.0,-0.9364,0.5799,-0.4677,0.2996],[0.30447,0.41108,-0.3772,0.4488,1.3119,-0.0773,0.2201,0.0,-0.8895,0.5799,-0.4597,0.2838],[0.30519,0.41269,-0.3743,0.4607,1.356,-0.0738,0.2176,0.0,-0.8468,0.5799,-0.4527,0.2692],[0.3059,0.4143,-0.3711,0.4735,1.402,-0.0703,0.2152,0.0,-0.8076,0.5799,-0.4465,0.2556],[0.30661,0.4159,-0.3675,0.487,1.4497,-0.067,0.2127,0.0,-0.7724,0.5799,-0.4412,0.2431],[0.30732,0.41749,-0.3634,0.5015,1.4993,-0.0636,0.2103,0.0,-0.7396,0.5799,-0.4364,0.2313],[0.30803,0.41909,-0.3589,0.5169,1.5508,-0.0603,0.2078,0.0,-0.7087,0.5799,-0.4319,0.2201],[0.30873,0.42069,-0.3539,0.5332,1.6043,-0.0571,0.2054,0.0,-0.684,0.5842,-0.4301,0.2117],[0.30945,0.42229,-0.3483,0.5505,1.6598,-0.0539,0.2031,0.0,-0.6657,0.5931,-0.4301,0.2069],[0.31016,0.4239,-0.3422,0.5688,1.7173,-0.0508,0.2007,0.0,-0.6483,0.6014,-0.4301,0.2023],[0.31088,0.42552,-0.3354,0.5883,1.7769,-0.0476,0.1983,0.0,-0.6316,0.6091,-0.4301,0.1977],[0.3116,0.42715,-0.328,0.6088,1.8386,-0.0446,0.196,0.0,-0.6155,0.616,-0.4301,0.1931],[0.31234,0.4288,-0.3198,0.6305,1.9025,-0.0416,0.1937,0.0,-0.6,0.6223,-0.4301,0.1885],[0.31308,0.43047,-0.3109,0.6534,1.9686,-0.0386,0.1914,0.0,-0.5865,0.6268,-0.4301,0.1839],[0.31383,0.43217,-0.3012,0.6775,2.0369,-0.0357,0.1891,0.0,-0.5846,0.6198,-0.4301,0.1793],[0.31459,0.43389,-0.2906,0.7029,2.1075,-0.0328,0.1868,0.0,-0.5824,0.613,-0.4301,0.1749],[0.31537,0.43565,-0.2792,0.7296,2.1804,-0.0299,0.1846,0.0,-0.5801,0.6066,-0.4301,0.1704],[0.31617,0.43744,-0.2668,0.7577,2.2556,-0.0271,0.1823,0.0,-0.561,0.5838,-0.4133,0.166],[0.31699,0.43929,-0.2534,0.7872,2.333,-0.0243,0.1801,0.0,-0.5402,0.5598,-0.395,0.1617],[0.31783,0.44119,-0.239,0.8181,2.4127,-0.0216,0.1779,0.0,-0.5206,0.537,-0.3778,0.1574],[0.3187,0.44315,-0.2235,0.8503,2.4945,-0.019,0.1758,0.0,-0.502,0.5154,-0.3616,0.1532],[0.31961,0.4452,-0.207,0.884,2.5785,-0.0163,0.1736,0.0,-0.4844,0.4949,-0.3463,0.1492],[0.32056,0.44735,-0.1894,0.9191,2.6644,-0.0138,0.1715,0.0,-0.4675,0.4756,-0.332,0.1452],[0.32157,0.44962,-0.1707,0.9554,2.752,-0.0113,0.1695,0.0,-0.4515,0.4575,-0.3186,0.1413],[0.32265,0.45206,-0.151,0.9929,2.8409,-0.0088,0.1674,0.0,-0.4364,0.4403,-0.3061,0.1376],[0.32384,0.45473,-0.1304,1.0312,2.9304,-0.0065,0.1655,0.0,-0.4221,0.4244,-0.2944,0.134],[0.32517,0.45773,-0.1092,1.0699,3.0194,-0.0042,0.1636,0.0,-0.4088,0.4097,-0.2836,0.1306],[0.32676,0.4613,-0.088,1.1078,3.1054,-0.0022,0.1619,0.0,-0.3967,0.3964,-0.2739,0.1274],[0.32904,0.46615,-0.069,1.1413,3.1804,-0.0004,0.1604,0.0,-0.3868,0.3854,-0.266,0.1248],[0.33453,0.47649,-0.064,1.15,3.1997,0.0,0.16,0.0,-0.3844,0.3827,-0.2641,0.1241],[0.34286,0.4886,-0.064,1.15,3.1997,0.0,0.16,0.0,-0.3844,0.3827,-0.2641,0.1241],[0.36197,0.5,-0.064,1.15,3.1997,0.0,0.16,0.0,-0.3844,0.3827,-0.2641,0.1241],[0.79638,0.5,-0.064,1.15,3.1997,0.0,0.16,0.0,-0.3844,0.3827,-0.2641,0.1241],[0.80937,0.51828,-0.064,1.15,3.1997,0.0,0.16,0.0,-0.3844,0.3827,-0.2641,0.1241],[0.81444,0.53533,-0.0551,1.1423,3.1829,-0.0005,0.1602,0.0,-0.3863,0.385,-0.2657,0.1246],[0.81644,0.54357,-0.0105,1.1031,3.0961,-0.003,0.1614,0.0,-0.3968,0.3973,-0.2746,0.1272],[0.81787,0.54955,0.0396,1.0577,2.9937,-0.0059,0.1628,0.0,-0.4108,0.4136,-0.2858,0.1314],[0.81907,0.55459,0.089,1.0112,2.8866,-0.009,0.1643,0.0,-0.4265,0.4322,-0.2984,0.1361],[0.82014,0.55908,0.136,0.9653,2.7782,-0.0122,0.1659,0.0,-0.4435,0.4523,-0.3122,0.1411],[0.82112,0.56321,0.1798,0.9207,2.6702,-0.0154,0.1675,0.0,-0.4617,0.4742,-0.3273,0.1463],[0.82204,0.56708,0.2201,0.8776,2.5634,-0.0187,0.1692,0.0,-0.4813,0.4981,-0.3438,0.1517],[0.82292,0.57076,0.2569,0.8363,2.4586,-0.0219,0.1709,0.0,-0.503,0.5237,-0.3622,0.1573],[0.82376,0.57429,0.29,0.7968,2.356,-0.0252,0.1727,0.0,-0.5262,0.5511,-0.3821,0.1631],[0.82457,0.5777,0.3197,0.7592,2.2559,-0.0284,0.1744,0.0,-0.551,0.5805,-0.4035,0.169],[0.82537,0.58103,0.3459,0.7235,2.1585,-0.0315,0.1762,0.0,-0.5772,0.6124,-0.4269,0.1751],[0.82614,0.58429,0.3688,0.6897,2.0639,-0.0347,0.178,0.0,-0.5832,0.6249,-0.4301,0.1812],[0.8269,0.58749,0.3887,0.6576,1.9722,-0.0378,0.1798,0.0,-0.5863,0.6343,-0.4301,0.1876],[0.82766,0.59066,0.4055,0.6273,1.8835,-0.0409,0.1817,0.0,-0.6034,0.6298,-0.4301,0.1939],[0.82841,0.59381,0.4196,0.5986,1.7977,-0.0439,0.1835,0.0,-0.6241,0.622,-0.4301,0.2005],[0.82916,0.59694,0.431,0.5716,1.715,-0.0468,0.1854,0.0,-0.6464,0.6127,-0.4301,0.207],[0.8299,0.60008,0.4399,0.5462,1.6351,-0.0497,0.1873,0.0,-0.6702,0.6021,-0.4301,0.2137],[0.83065,0.60323,0.4465,0.5222,1.5583,-0.0525,0.1892,0.0,-0.6976,0.5918,-0.4301,0.2224],[0.83141,0.60641,0.4509,0.4996,1.4843,-0.0552,0.1912,0.0,-0.7299,0.5819,-0.4301,0.2337],[0.83218,0.60963,0.4533,0.4784,1.4132,-0.0578,0.1931,0.0,-0.7789,0.5799,-0.4358,0.2518],[0.83296,0.61292,0.4537,0.4585,1.345,-0.0603,0.1951,0.0,-0.8396,0.5799,-0.4444,0.2739],[0.83376,0.61628,0.4523,0.4398,1.2796,-0.0626,0.1972,0.0,-0.9056,0.5799,-0.4538,0.2979],[0.83458,0.61974,0.4492,0.4222,1.217,-0.0648,0.1992,0.0,-0.9776,0.5799,-0.4639,0.3242],[0.83544,0.62334,0.4446,0.4057,1.1571,-0.0668,0.2013,0.0,-1.0563,0.5799,-0.4749,0.353],[0.83634,0.62711,0.4383,0.3902,1.0999,-0.0686,0.2035,0.0,-1.1199,0.5799,-0.4813,0.3789],[0.83729,0.63112,0.4306,0.3757,1.0455,-0.0701,0.2057,0.0,-1.1199,0.5799,-0.4705,0.3897],[0.83832,0.63544,0.4213,0.362,0.994,-0.0711,0.2081,0.0,-1.1199,0.5799,-0.4762,0.384],[0.83946,0.64021,0.4104,0.3493,0.9457,-0.0716,0.2105,0.0,-1.1199,0.5799,-0.4952,0.3649],[0.84075,0.64562,0.3978,0.3374,0.9017,-0.0712,0.213,0.0,-1.1199,0.5799,-0.4914,0.3687],[0.84224,0.65189,0.3832,0.3267,0.8647,-0.0694,0.2157,0.0,-1.1199,0.5799,-0.488,0.3721],[0.84389,0.65881,0.3677,0.3183,0.8413,-0.0654,0.2182,0.0,-1.1199,0.5799,-0.4855,0.3746],[0.84538,0.66506,0.3542,0.3136,0.8363,-0.0599,0.22,0.0,-1.1199,0.5799,-0.4846,0.3756],[0.84654,0.66994,0.3414,0.3112,0.84,-0.054,0.2212,0.0,-1.1199,0.5799,-0.4842,0.376],[0.84749,0.67392,0.3279,0.3096,0.8447,-0.0478,0.2222,0.0,-1.1199,0.5799,-0.4836,0.3766],[0.84832,0.6774,0.3139,0.3085,0.8499,-0.0415,0.223,0.0,-1.1199,0.5799,-0.4829,0.3773],[0.84907,0.68054,0.2995,0.3077,0.8551,-0.0352,0.2237,0.0,-1.1199,0.5799,-0.482,0.3782],[0.84976,0.68345,0.2849,0.3071,0.8602,-0.0288,0.2243,0.0,-1.1199,0.5799,-0.481,0.3791],[0.85041,0.68619,0.27,0.3066,0.8651,-0.0224,0.2249,0.0,-1.1199,0.5799,-0.48,0.3802],[0.85103,0.68878,0.255,0.3063,0.8697,-0.016,0.2254,0.0,-1.1199,0.5799,-0.4789,0.3813],[0.85162,0.69127,0.2398,0.3061,0.874,-0.0095,0.2259,0.0,-1.1199,0.5799,-0.4776,0.3825],[0.85219,0.69366,0.2245,0.3059,0.8779,-0.0031,0.2263,0.0,-1.1199,0.5799,-0.4635,0.3967],[0.85274,0.69597,0.209,0.3059,0.8813,0.0034,0.2267,0.0,-1.1199,0.5799,-0.4587,0.4014],[0.85328,0.69822,0.1934,0.3058,0.8843,0.0098,0.2271,0.0,-1.1199,0.5799,-0.4583,0.4018],[0.8538,0.70042,0.1778,0.3059,0.8869,0.0163,0.2275,0.0,-1.1199,0.5799,-0.452,0.4082],[0.85431,0.70257,0.1621,0.306,0.889,0.0227,0.2278,0.0,-1.1199,0.5799,-0.4493,0.4108],[0.85481,0.70468,0.1463,0.3061,0.8906,0.0291,0.2282,0.0,-1.1199,0.5799,-0.4486,0.4115],[0.85531,0.70675,0.1304,0.3062,0.8917,0.0356,0.2285,0.0,-1.1199,0.5799,-0.4485,0.4116],[0.8558,0.7088,0.1146,0.3064,0.8923,0.042,0.2288,0.0,-1.1199,0.5799,-0.4505,0.4096],[0.85628,0.71083,0.0987,0.3066,0.8924,0.0484,0.2291,0.0,-1.1199,0.5799,-0.4525,0.4076],[0.85676,0.71283,0.0828,0.3068,0.892,0.0549,0.2293,0.0,-1.1199,0.5799,-0.4544,0.4058],[0.85723,0.71483,0.0669,0.3071,0.8911,0.0613,0.2296,0.0,-1.1199,0.5799,-0.4562,0.4039],[0.8577,0.7168,0.0511,0.3073,0.8897,0.0677,0.2298,0.0,-1.1199,0.5799,-0.4547,0.4055],[0.85817,0.71877,0.0353,0.3076,0.8878,0.074,0.23,0.0,-1.1199,0.5799,-0.452,0.4082],[0.85864,0.72074,0.0196,0.3079,0.8853,0.0804,0.2303,0.0,-1.1199,0.5799,-0.4491,0.4111],[0.85911,0.7227,0.0039,0.3082,0.8823,0.0868,0.2305,0.0,-1.1199,0.5799,-0.446,0.4141],[0.85957,0.72466,-0.0117,0.3085,0.8789,0.0931,0.2307,0.0,-1.1199,0.5799,-0.4428,0.4174],[0.86004,0.72663,-0.0272,0.3088,0.8748,0.0994,0.2308,0.0,-1.1199,0.5799,-0.4393,0.4209],[0.86051,0.7286,-0.0425,0.3091,0.8703,0.1057,0.231,0.0,-1.1199,0.5799,-0.4357,0.4245],[0.86098,0.73058,-0.0578,0.3094,0.8653,0.112,0.2312,0.0,-1.1199,0.5799,-0.4318,0.4283],[0.86146,0.73258,-0.0729,0.3097,0.8598,0.1183,0.2313,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.86194,0.73459,-0.0879,0.31,0.8538,0.1245,0.2314,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.86242,0.73662,-0.1027,0.3103,0.8472,0.1308,0.2316,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.86291,0.73868,-0.1173,0.3106,0.8402,0.1369,0.2317,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.86341,0.74077,-0.1317,0.3109,0.8328,0.1431,0.2318,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.86392,0.7429,-0.146,0.3111,0.8248,0.1492,0.2318,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.86443,0.74506,-0.16,0.3114,0.8164,0.1553,0.2319,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.86496,0.74728,-0.1738,0.3116,0.8075,0.1613,0.2319,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.8655,0.74956,-0.1874,0.3118,0.7982,0.1673,0.232,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.86606,0.7519,-0.2007,0.312,0.7885,0.1733,0.232,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.86664,0.75433,-0.2138,0.3121,0.7784,0.1791,0.232,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.86724,0.75686,-0.2267,0.3122,0.7679,0.1849,0.232,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.86787,0.75951,-0.2392,0.3123,0.757,0.1906,0.2319,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.86854,0.76233,-0.2515,0.3122,0.7458,0.1962,0.2318,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.86926,0.76535,-0.2635,0.3121,0.7343,0.2016,0.2317,0.0,-1.1199,0.5799,-0.4339,0.4263],[0.87005,0.76865,-0.2753,0.3118,0.7225,0.2068,0.2315,0.0,-1.1199,0.5799,-0.4318,0.4283],[0.87093,0.77236,-0.2868,0.3114,0.7107,0.2118,0.2313,0.0,-1.1199,0.5799,-0.449,0.4112],[0.87198,0.77676,-0.298,0.3106,0.6989,0.2162,0.2309,0.0,-1.1199,0.5799,-0.445,0.4152],[0.87339,0.7827,-0.3089,0.309,0.6879,0.2196,0.2303,0.0,-1.1199,0.5799,-0.4619,0.3983],[0.87587,0.79307,-0.321,0.3051,0.6877,0.2179,0.2288,0.0,-1.1199,0.5799,-0.4379,0.4223],[0.87766,0.80063,-0.3296,0.3015,0.7063,0.2114,0.2273,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.87895,0.80601,-0.3356,0.2986,0.7283,0.2045,0.2261,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.88002,0.81052,-0.3403,0.2961,0.752,0.1974,0.2249,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.88098,0.81455,-0.3439,0.2936,0.7769,0.1902,0.2238,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.88187,0.81827,-0.3467,0.2913,0.8029,0.183,0.2228,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.8827,0.82177,-0.3487,0.2891,0.8298,0.1757,0.2217,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.8835,0.82512,-0.3499,0.2869,0.8575,0.1683,0.2207,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.88427,0.82836,-0.3503,0.2848,0.8861,0.1609,0.2197,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.88502,0.83151,-0.35,0.2828,0.9156,0.1535,0.2186,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.88576,0.83461,-0.3489,0.2808,0.9459,0.146,0.2176,0.0,-1.1199,0.5799,-0.4301,0.4301],[0.88649,0.83767,-0.347,0.2788,0.9771,0.1385,0.2165,0.0,-1.1199,0.5799,-0.4393,0.4209],[0.88721,0.84072,-0.3443,0.277,1.0092,0.131,0.2155,0.0,-1.1199,0.5799,-0.4478,0.4123],[0.88794,0.84376,-0.3409,0.2752,1.0422,0.1234,0.2144,0.0,-1.1199,0.5799,-0.4558,0.4044],[0.88866,0.84681,-0.3366,0.2735,1.0762,0.1158,0.2134,0.0,-1.1199,0.5799,-0.4633,0.3969],[0.8894,0.8499,-0.3316,0.2719,1.1112,0.1082,0.2123,0.0,-1.1199,0.5799,-0.4703,0.3899],[0.89015,0.85303,-0.3258,0.2705,1.1473,0.1006,0.2111,0.0,-1.1199,0.5799,-0.4769,0.3833],[0.89091,0.85623,-0.3192,0.2693,1.1846,0.093,0.21,0.0,-1.1199,0.5799,-0.4831,0.377],[0.89169,0.85952,-0.312,0.2683,1.2232,0.0854,0.2088,0.0,-1.1199,0.5799,-0.489,0.3711],[0.8925,0.86293,-0.3041,0.2677,1.2632,0.0778,0.2076,0.0,-1.1199,0.5799,-0.4947,0.3655],[0.89335,0.86651,-0.2958,0.2674,1.305,0.0702,0.2063,0.0,-1.1199,0.5799,-0.5,0.3601],[0.89426,0.87029,-0.2873,0.2678,1.3489,0.0627,0.205,0.0,-1.1127,0.5799,-0.5034,0.3531],[0.89523,0.87437,-0.2788,0.269,1.3952,0.0553,0.2036,0.0,-1.0365,0.5799,-0.4891,0.3289],[0.8963,0.87887,-0.2713,0.2715,1.4447,0.0481,0.202,0.0,-0.9668,0.5799,-0.4763,0.3064],[0.89752,0.884,-0.2662,0.2759,1.4983,0.0412,0.2003,0.0,-0.9016,0.5799,-0.4646,0.2851],[0.89889,0.88975,-0.2658,0.2839,1.5582,0.0349,0.1984,0.0,-0.8397,0.5799,-0.4538,0.2646],[0.90026,0.89551,-0.2701,0.2963,1.6255,0.0293,0.1963,0.0,-0.781,0.5799,-0.4439,0.2447],[0.90161,0.90117,-0.279,0.3131,1.6989,0.0244,0.194,0.0,-0.7268,0.5799,-0.4352,0.2261],[0.90293,0.9067,-0.292,0.3339,1.7772,0.0202,0.1917,0.0,-0.683,0.5846,-0.4301,0.2113],[0.90421,0.9121,-0.309,0.3588,1.8595,0.0166,0.1893,0.0,-0.6521,0.5972,-0.4301,0.2021],[0.90547,0.91739,-0.3295,0.3875,1.9454,0.0135,0.1869,0.0,-0.6265,0.6051,-0.4301,0.1931],[0.90671,0.92258,-0.3536,0.42,2.0343,0.0108,0.1845,0.0,-0.6157,0.5989,-0.4301,0.1846],[0.90793,0.92772,-0.3811,0.4562,2.1259,0.0086,0.1821,0.0,-0.604,0.5904,-0.428,0.1764],[0.90915,0.93283,-0.4118,0.4961,2.2199,0.0066,0.1797,0.0,-0.5713,0.5605,-0.4041,0.1686],[0.91037,0.93796,-0.4458,0.5397,2.3161,0.005,0.1774,0.0,-0.5417,0.5329,-0.3824,0.1614],[0.9116,0.94313,-0.483,0.587,2.414,0.0037,0.1751,0.0,-0.5165,0.5094,-0.3625,0.1566],[0.91286,0.94839,-0.5233,0.6379,2.5132,0.0026,0.1728,0.0,-0.4934,0.4877,-0.3444,0.1521],[0.91415,0.9538,-0.5665,0.6922,2.6133,0.0017,0.1706,0.0,-0.4721,0.4678,-0.3278,0.1478],[0.91549,0.95943,-0.6124,0.7496,2.7135,0.001,0.1684,0.0,-0.4526,0.4494,-0.3126,0.1438],[0.91696,0.96538,-0.6605,0.8094,2.8129,0.0005,0.1663,0.0,-0.4348,0.4324,-0.2988,0.14],[0.91871,0.97181,-0.71,0.8709,2.9099,0.0002,0.1644,0.0,-0.4187,0.417,-0.2865,0.1364],[0.92092,0.97901,-0.7594,0.9319,3.0017,-0.0,0.1625,0.0,-0.4046,0.4033,-0.2755,0.1333],[0.92416,0.98764,-0.805,0.9879,3.0824,-0.0,0.1609,0.0,-0.393,0.3918,-0.2666,0.1306],[0.93484,1.0,-0.8323,1.0212,3.1286,0.0,0.16,0.0,-0.3867,0.3855,-0.2616,0.1291],[2,1,-0.787,1.2308,3.0751,0.0,0.16,0.0,-0.399,0.3977,-0.2695,0.1337],[2,1,-0.7057,1.517,2.9804,0.0,0.16,0.0,-0.4213,0.42,-0.2807,0.1451],[2,1,-0.5919,1.8176,2.8503,0.0,0.16,0.0,-0.4436,0.4417,-0.2925,0.1554],[2,1,-0.438,2.1291,2.6745,0.0,0.16,0.0,-0.466,0.4633,-0.3049,0.1653],[2,1,-0.2447,2.4347,2.4472,0.0,0.16,0.0,-0.4851,0.4816,-0.3169,0.1723],[2,1,-0.0057,2.7304,2.1484,0.0,0.16,0.0,-0.4957,0.4917,-0.3225,0.1771],[2,1,0.2666,2.987,1.7775,0.0,0.16,0.0,-0.5232,0.52,-0.3262,0.2016]],"far":{"cols":16,"w":512,"h":288,"span":[[0.7783,1.3584],[0.7769,1.3643],[0.7739,1.375],[0.7705,1.3877],[0.7666,1.4023],[0.7622,1.4189],[0.7617,1.4365],[0.7568,1.4551],[0.7524,1.4756],[0.7476,1.4971],[0.7427,1.5205],[0.7378,1.5459],[0.7334,1.5723],[0.729,1.6006],[0.7246,1.6299],[0.7207,1.6621],[0.7173,1.6973],[0.7153,1.7334],[0.707,1.7734],[0.7065,1.8154],[0.7002,1.8604],[0.6982,1.9102],[0.6909,1.9619],[0.689,2.0195],[0.6812,2.0801],[0.6807,2.1484],[0.6733,2.2207],[0.6704,2.3008],[0.6631,2.3828],[0.6621,2.3438],[0.6528,2.2812],[0.6519,2.1738],[0.645,2.1621],[0.6426,2.1504],[0.6357,2.1367],[0.6333,2.1211],[0.6338,2.1035],[0.6279,2.082],[0.6206,2.1016],[0.623,2.1094],[0.6167,2.1016],[0.6108,2.1465],[0.6079,2.1309],[0.6108,2.1504],[0.6074,2.1562],[0.6045,2.1445],[0.6011,2.1406],[0.5991,2.1113],[0.5952,2.1094],[0.5923,2.1152],[0.5898,2.0996],[0.5869,2.0703],[0.5815,2.0098],[0.5791,2.0195],[0.5776,2.0508],[0.5742,2.0566],[0.5664,2.0078],[0.5674,1.9971],[0.5605,1.959],[0.5576,1.9268],[0.5483,1.9131],[0.5483,1.8877],[0.5439,1.918],[0.5356,1.9238],[0.5337,1.9033],[0.5278,1.8867],[0.5244,1.8848],[0.522,1.873],[0.5166,1.8799],[0.5117,1.8525],[0.5068,1.8447],[0.5039,1.7441],[0.5024,1.7578],[0.4956,1.7676],[0.4934,1.7715],[0.4927,1.7695],[0.4868,1.7451],[0.4846,1.7246],[0.4824,1.7275],[0.4807,1.7266],[0.479,1.7207],[0.4795,1.7285],[0.4788,1.7354],[0.4771,1.7314],[0.469,1.7334],[0.4734,1.7383],[0.4729,1.748],[0.4653,1.7568],[0.4648,1.7764],[0.4653,1.7939],[0.4656,1.8115],[0.4661,1.8301],[0.4609,1.8457],[0.4612,1.8652],[0.4619,1.8789],[0.4622,1.8926],[0.4626,1.9102],[0.4631,1.9238],[0.4561,1.9414],[0.4565,1.9658],[0.4468,1.9824],[0.4492,2.0098],[0.4521,2.0332],[0.4531,2.0488],[0.4539,2.0488],[0.4551,2.0488],[0.4558,1.9727],[0.4573,1.9941],[0.4585,2.0078],[0.4517,2.0352],[0.4531,2.0527],[0.4551,2.0801],[0.4512,2.1074],[0.4529,2.127],[0.4556,2.1406],[0.4519,2.1523],[0.4551,2.1699],[0.4536,2.1895],[0.4539,2.2109],[0.4539,2.2227],[0.4556,2.2129],[0.4556,2.209],[0.4558,2.1895],[0.4604,2.2969],[0.4626,2.3613],[0.468,2.3672],[0.4749,2.3691],[0.4802,2.5684],[0.4883,2.6582],[0.4951,2.666],[0.5015,2.6602],[0.5156,2.8203],[0.5176,2.8184],[0.5254,2.9277],[0.5337,2.8398],[0.5459,2.7402],[0.5542,2.6035],[0.563,2.6191],[0.5703,2.5664],[0.5811,2.459],[0.583,2.3984],[0.5942,2.3262],[0.6055,2.252],[0.6084,2.209],[0.6182,2.1367],[0.6279,2.0879],[0.6387,2.0566],[0.6489,2.041],[0.6528,1.9707],[0.6626,1.9072],[0.6724,1.8496],[0.6821,1.7969],[0.6934,1.749],[0.6938,1.7041],[0.7026,1.6641],[0.7119,1.626],[0.7134,1.5918],[0.7163,1.5596],[0.7246,1.5303],[0.7329,1.502],[0.7412,1.4766],[0.7437,1.4531],[0.752,1.4316],[0.7603,1.4111],[0.7642,1.3936],[0.7715,1.377],[0.7729,1.3633],[0.7744,1.3604],[0.7744,1.3604],[0.7744,1.3604],[0.7744,1.3604],[0.7744,1.3604],[0.7734,1.3633],[0.7671,1.3789],[0.7627,1.3984],[0.7563,1.4219],[0.751,1.4482],[0.7402,1.4766],[0.7334,1.5088],[0.7231,1.5439],[0.7183,1.584],[0.7217,1.6279],[0.7212,1.6768],[0.7368,1.7324],[0.7017,1.7949],[0.7017,1.8662],[0.6807,1.9482],[0.6694,2.041],[0.6504,2.1426],[0.6519,2.2812],[0.6411,2.3574],[0.6245,2.4004],[0.6128,2.4688],[0.5938,2.4336],[0.582,2.4316],[0.5708,2.459],[0.561,2.4863],[0.5547,2.5059],[0.5439,2.4785],[0.5298,2.0547],[0.519,1.9951],[0.5117,1.9424],[0.5063,1.9014],[0.4966,1.8838],[0.4941,1.877],[0.4895,1.8701],[0.491,1.8623],[0.4844,1.8545],[0.489,1.8613],[0.4827,1.8535],[0.4851,1.8535],[0.4878,1.873],[0.4836,1.8643],[0.4792,1.8818],[0.4763,1.8916],[0.4758,1.9092],[0.4753,1.9268],[0.4797,1.9453],[0.4783,1.9229],[0.4751,1.9766],[0.4795,2.002],[0.4761,2.0234],[0.4802,2.0449],[0.4836,2.0664],[0.4753,2.0859],[0.4856,2.0898],[0.4846,1.8506],[0.4861,1.8428],[0.4841,1.8994],[0.4849,1.9414],[0.4819,1.9463],[0.4849,1.96],[0.4849,1.9727],[0.4954,1.9854],[0.4905,1.9971],[0.4905,2.0078],[0.491,2.0215],[0.4912,1.8008],[0.4915,1.7705],[0.4929,1.8086],[0.5015,1.8574],[0.5146,1.8984],[0.5112,1.9209],[0.5034,1.9248],[0.5044,1.9199],[0.5073,1.9229],[0.5059,1.9316],[0.5107,1.9785],[0.5103,2.0195],[0.5132,2.0605],[0.5151,2.0801],[0.5176,2.0547],[0.5215,2.4004],[0.5239,2.2324],[0.5249,2.623],[0.5293,2.8574],[0.5312,2.834],[0.5332,2.7383],[0.5347,2.6445],[0.5425,2.5488],[0.541,2.709],[0.5439,2.8984],[0.5474,2.9297],[0.5508,3.041],[0.5537,3.2773],[0.5649,3.3477],[0.5703,3.5371],[0.5679,3.6191],[0.5801,3.6816],[0.5791,3.5117],[0.5933,3.3672],[0.5913,3.2129],[0.5977,3.0957],[0.6143,2.9473],[0.6187,2.7578],[0.6206,2.5801],[0.6353,2.416],[0.6406,2.2695],[0.6504,2.1406],[0.6587,2.0273],[0.6768,1.9307],[0.6807,1.8467],[0.6904,1.7725],[0.6978,1.708],[0.7124,1.6514],[0.7358,1.6006],[0.7583,1.5566],[0.7773,1.5166],[0.7559,1.4814],[0.7651,1.4502],[0.7646,1.4229],[0.771,1.3994],[0.7778,1.3799],[0.7739,1.3701],[0.7749,1.3545],[0.7778,1.3291],[0.7827,1.2988],[0.7915,1.2627],[0.8027,1.2227],[0.8174,1.1768],[0.8364,1.1367]]}}`),tall:JSON.parse(`{"n":[106,78],"ar":0.62,"fx":0.5,"d":3.35,"pitch":[0.3254,0.4153,0.518,0.6298,0.7469,0.8707,1.0025],"frames":[[0.10405,0.0,1.1045,1.3201,2.9343,0.0,0.14,0.0,-0.3137,0.3164,-0.5724,0.4439],[0.12346,0.01176,1.0783,1.2889,2.8964,-0.0078,0.1409,0.0,-0.3167,0.3238,-0.583,0.45],[0.12931,0.01992,1.0335,1.236,2.831,-0.0213,0.1425,0.0,-0.3219,0.3373,-0.6021,0.461],[0.13328,0.02666,0.9836,1.1782,2.7577,-0.0367,0.1443,0.0,-0.3279,0.354,-0.6253,0.4745],[0.13638,0.03262,0.9319,1.1196,2.6814,-0.0531,0.1464,0.0,-0.3344,0.373,-0.6512,0.4897],[0.13898,0.03807,0.8798,1.0619,2.6043,-0.07,0.1485,0.0,-0.3413,0.3938,-0.6794,0.5063],[0.14126,0.04318,0.828,1.0061,2.5274,-0.0873,0.1508,0.0,-0.3485,0.4166,-0.7098,0.5241],[0.14341,0.04803,0.7771,0.9526,2.4515,-0.1047,0.1532,0.0,-0.3559,0.4412,-0.7425,0.5431],[0.14548,0.05268,0.7273,0.9016,2.377,-0.1222,0.1556,0.0,-0.3635,0.461,-0.7719,0.558],[0.14748,0.0572,0.6788,0.8533,2.3041,-0.1397,0.1581,0.0,-0.3714,0.461,-0.7862,0.5564],[0.14944,0.06161,0.6317,0.8077,2.2331,-0.1571,0.1608,0.0,-0.3795,0.461,-0.8015,0.5541],[0.15136,0.06595,0.586,0.7648,2.164,-0.1745,0.1635,0.0,-0.3877,0.461,-0.8177,0.5511],[0.15327,0.07024,0.5418,0.7246,2.097,-0.1917,0.1662,0.0,-0.3962,0.461,-0.835,0.5476],[0.15516,0.07452,0.4993,0.687,2.0321,-0.2088,0.1691,0.0,-0.4049,0.461,-0.8534,0.5433],[0.15706,0.07879,0.4583,0.652,1.9693,-0.2256,0.1721,0.0,-0.4139,0.461,-0.873,0.5381],[0.15897,0.08311,0.4191,0.6194,1.9087,-0.2423,0.1752,0.0,-0.423,0.461,-0.8939,0.5319],[0.16091,0.08748,0.3816,0.5894,1.8502,-0.2586,0.1784,0.0,-0.4323,0.461,-0.9162,0.5246],[0.1629,0.09195,0.346,0.5618,1.7939,-0.2746,0.1818,0.0,-0.442,0.461,-0.9403,0.5161],[0.16494,0.09657,0.3123,0.5365,1.7398,-0.2902,0.1853,0.0,-0.452,0.461,-0.9663,0.5063],[0.16708,0.10138,0.2809,0.5137,1.6879,-0.3053,0.1891,0.0,-0.461,0.461,-0.9933,0.4938],[0.16934,0.10648,0.252,0.4935,1.6384,-0.3199,0.1931,0.0,-0.461,0.461,-1.0168,0.4703],[0.17179,0.112,0.2264,0.4761,1.5915,-0.3335,0.1976,0.0,-0.461,0.461,-1.0316,0.4554],[0.17447,0.11803,0.205,0.4619,1.5472,-0.3461,0.2025,0.0,-0.461,0.461,-1.0267,0.4603],[0.17713,0.12403,0.1884,0.4503,1.5043,-0.358,0.208,0.0,-0.461,0.461,-1.0215,0.4655],[0.17973,0.12989,0.1755,0.4408,1.4627,-0.3693,0.2137,0.0,-0.461,0.461,-1.0164,0.4707],[0.18227,0.13562,0.1654,0.4331,1.4226,-0.38,0.2198,0.0,-0.461,0.461,-1.0114,0.4757],[0.18477,0.14126,0.1572,0.4269,1.3839,-0.3901,0.226,0.0,-0.461,0.461,-1.0064,0.4806],[0.18726,0.14686,0.1505,0.4221,1.3466,-0.3997,0.2324,0.0,-0.461,0.461,-1.0015,0.4856],[0.18974,0.15246,0.1446,0.4184,1.3105,-0.4088,0.2389,0.0,-0.461,0.461,-0.9966,0.4905],[0.19225,0.15811,0.1391,0.4158,1.2757,-0.4173,0.2456,0.0,-0.461,0.461,-0.9917,0.4953],[0.19481,0.16388,0.1337,0.414,1.2419,-0.4255,0.2525,0.0,-0.461,0.461,-0.9869,0.5002],[0.19745,0.16984,0.128,0.413,1.2091,-0.4331,0.2596,0.0,-0.461,0.461,-0.9819,0.5051],[0.20022,0.17609,0.1215,0.4127,1.1773,-0.4402,0.2668,0.0,-0.461,0.461,-0.9769,0.5101],[0.20319,0.18277,0.1138,0.4131,1.1467,-0.4468,0.2743,0.0,-0.461,0.461,-0.9718,0.5153],[0.20644,0.1901,0.1039,0.4143,1.1173,-0.4525,0.2821,0.0,-0.461,0.461,-0.9665,0.5206],[0.21009,0.19833,0.0907,0.4161,1.0902,-0.4572,0.2902,0.0,-0.461,0.461,-0.9611,0.526],[0.21405,0.20727,0.073,0.4184,1.0683,-0.4597,0.2979,0.0,-0.461,0.461,-0.9559,0.5312],[0.2178,0.21572,0.0528,0.4211,1.054,-0.4597,0.3043,0.0,-0.461,0.461,-0.9518,0.5353],[0.22116,0.22327,0.0328,0.4251,1.0432,-0.4578,0.31,0.0,-0.461,0.461,-0.949,0.5381],[0.22419,0.23012,0.0135,0.4298,1.0347,-0.4546,0.3152,0.0,-0.461,0.461,-0.9472,0.5399],[0.22699,0.23642,-0.005,0.4347,1.0279,-0.4505,0.3198,0.0,-0.461,0.461,-0.9462,0.5408],[0.2296,0.2423,-0.0227,0.4396,1.0226,-0.4458,0.3239,0.0,-0.461,0.461,-0.946,0.5411],[0.23206,0.24785,-0.0396,0.4442,1.0183,-0.4404,0.3275,0.0,-0.461,0.461,-0.9458,0.5413],[0.2344,0.25314,-0.0559,0.4486,1.015,-0.4347,0.3307,0.0,-0.461,0.461,-0.9456,0.5415],[0.23665,0.2582,-0.0715,0.4526,1.0124,-0.4286,0.3335,0.0,-0.461,0.461,-0.9453,0.5417],[0.23882,0.26309,-0.0865,0.4561,1.0106,-0.4222,0.3359,0.0,-0.461,0.461,-0.9451,0.542],[0.24092,0.26782,-0.101,0.4592,1.0094,-0.4156,0.3379,0.0,-0.461,0.461,-0.9448,0.5423],[0.24296,0.27242,-0.1149,0.4618,1.0087,-0.4087,0.3394,0.0,-0.461,0.461,-0.9444,0.5427],[0.24495,0.27691,-0.1284,0.4638,1.0087,-0.4016,0.3406,0.0,-0.461,0.461,-0.9439,0.5431],[0.2469,0.2813,-0.1415,0.4653,1.0091,-0.3943,0.3414,0.0,-0.461,0.461,-0.9434,0.5436],[0.24881,0.2856,-0.1542,0.4662,1.0101,-0.3869,0.3418,0.0,-0.461,0.461,-0.9429,0.5442],[0.25068,0.28982,-0.1665,0.4665,1.0117,-0.3793,0.3418,0.0,-0.461,0.461,-0.9422,0.5448],[0.25252,0.29398,-0.1786,0.4661,1.0138,-0.3716,0.3414,0.0,-0.461,0.461,-0.9415,0.5456],[0.25434,0.29808,-0.1903,0.4651,1.0164,-0.3637,0.3405,0.0,-0.461,0.461,-0.9406,0.5464],[0.25611,0.30207,-0.2019,0.4633,1.0195,-0.3558,0.3393,0.0,-0.461,0.461,-0.9397,0.5473],[0.25775,0.30577,-0.2139,0.4606,1.0227,-0.3479,0.3377,0.0,-0.461,0.461,-0.9387,0.5484],[0.25929,0.30922,-0.2264,0.4574,1.0256,-0.34,0.3359,0.0,-0.461,0.461,-0.9375,0.5496],[0.26074,0.3125,-0.2392,0.4537,1.0283,-0.332,0.3339,0.0,-0.461,0.461,-0.9361,0.5509],[0.26214,0.31565,-0.2522,0.4496,1.0307,-0.3241,0.3318,0.0,-0.461,0.461,-0.9347,0.5523],[0.26349,0.3187,-0.2653,0.4452,1.0328,-0.3161,0.3295,0.0,-0.461,0.461,-0.9331,0.5539],[0.26481,0.32167,-0.2784,0.4407,1.0345,-0.308,0.3271,0.0,-0.461,0.461,-0.9315,0.5556],[0.2661,0.32458,-0.2917,0.4359,1.0359,-0.2999,0.3245,0.0,-0.461,0.461,-0.9297,0.5574],[0.26738,0.32746,-0.3049,0.431,1.0369,-0.2918,0.3219,0.0,-0.461,0.461,-0.9278,0.5592],[0.26864,0.33031,-0.318,0.426,1.0376,-0.2836,0.3192,0.0,-0.461,0.461,-0.9259,0.5612],[0.2699,0.33315,-0.3311,0.4209,1.0379,-0.2754,0.3163,0.0,-0.461,0.461,-0.9237,0.5633],[0.27116,0.33599,-0.344,0.4157,1.0379,-0.267,0.3134,0.0,-0.461,0.461,-0.9215,0.5655],[0.27242,0.33884,-0.3567,0.4106,1.0375,-0.2586,0.3104,0.0,-0.461,0.461,-0.9192,0.5678],[0.2737,0.34172,-0.3692,0.4054,1.0368,-0.2501,0.3072,0.0,-0.461,0.461,-0.9168,0.5703],[0.275,0.34464,-0.3814,0.4002,1.0358,-0.2415,0.304,0.0,-0.461,0.461,-0.9142,0.5728],[0.27632,0.34762,-0.3933,0.3951,1.0345,-0.2327,0.3006,0.0,-0.461,0.461,-0.9115,0.5755],[0.27768,0.35068,-0.4047,0.3901,1.0329,-0.2238,0.2971,0.0,-0.461,0.461,-0.9087,0.5783],[0.27908,0.35384,-0.4155,0.3853,1.0312,-0.2147,0.2935,0.0,-0.461,0.461,-0.9058,0.5812],[0.28054,0.35714,-0.4257,0.3806,1.0293,-0.2054,0.2897,0.0,-0.461,0.461,-0.9027,0.5843],[0.28209,0.36063,-0.4351,0.3762,1.0274,-0.1958,0.2857,0.0,-0.461,0.461,-0.8996,0.5875],[0.28374,0.36436,-0.4432,0.3723,1.0256,-0.1859,0.2815,0.0,-0.461,0.461,-0.8998,0.5873],[0.28556,0.36845,-0.4498,0.3689,1.0242,-0.1755,0.277,0.0,-0.461,0.461,-0.9058,0.5812],[0.28761,0.37308,-0.4538,0.3666,1.0235,-0.1644,0.272,0.0,-0.461,0.461,-0.9537,0.5334],[0.28998,0.3784,-0.4543,0.3665,1.0284,-0.1523,0.2663,0.0,-0.461,0.461,-0.9665,0.5205],[0.29218,0.38338,-0.4532,0.3703,1.0514,-0.1409,0.2604,0.0,-0.461,0.461,-0.9671,0.5199],[0.29406,0.38761,-0.4515,0.3767,1.0851,-0.1311,0.2549,0.0,-0.461,0.461,-0.9696,0.5174],[0.29572,0.39135,-0.4494,0.3851,1.1255,-0.1224,0.2498,0.0,-0.461,0.461,-0.9731,0.5139],[0.29724,0.39477,-0.4468,0.3951,1.171,-0.1144,0.2449,0.0,-0.461,0.461,-0.9772,0.5099],[0.29865,0.39796,-0.4438,0.4068,1.2209,-0.107,0.2402,0.0,-0.461,0.461,-0.9815,0.5055],[0.29999,0.40098,-0.4401,0.42,1.2749,-0.1,0.2357,0.0,-0.461,0.461,-0.986,0.501],[0.30128,0.40389,-0.4358,0.4349,1.3329,-0.0934,0.2312,0.0,-0.461,0.461,-0.9906,0.4965],[0.30253,0.4067,-0.4307,0.4516,1.3948,-0.087,0.2269,0.0,-0.461,0.461,-0.9951,0.4919],[0.30375,0.40945,-0.4247,0.47,1.4607,-0.0809,0.2226,0.0,-0.461,0.461,-0.9996,0.4875],[0.30495,0.41216,-0.4177,0.4903,1.5305,-0.075,0.2185,0.0,-0.461,0.461,-1.004,0.4831],[0.30614,0.41483,-0.4096,0.5126,1.6044,-0.0692,0.2143,0.0,-0.461,0.461,-0.9833,0.5037],[0.30731,0.41748,-0.4002,0.537,1.6824,-0.0636,0.2103,0.0,-0.461,0.461,-0.9615,0.5256],[0.30849,0.42013,-0.3893,0.5637,1.7646,-0.0582,0.2063,0.0,-0.461,0.461,-0.941,0.5461],[0.30966,0.42278,-0.377,0.5927,1.8511,-0.0529,0.2023,0.0,-0.461,0.461,-0.9228,0.5643],[0.31085,0.42546,-0.3629,0.6242,1.942,-0.0478,0.1984,0.0,-0.461,0.461,-0.907,0.58],[0.31205,0.42816,-0.3469,0.6583,2.0374,-0.0427,0.1946,0.0,-0.461,0.461,-0.8932,0.5938],[0.31327,0.43092,-0.329,0.6952,2.1373,-0.0378,0.1908,0.0,-0.461,0.461,-0.8808,0.6062],[0.31453,0.43374,-0.3089,0.7349,2.2417,-0.033,0.187,0.0,-0.4557,0.461,-0.8654,0.6131],[0.31582,0.43665,-0.2865,0.7776,2.3506,-0.0283,0.1833,0.0,-0.4337,0.4567,-0.8342,0.602],[0.31716,0.43967,-0.2616,0.8234,2.4639,-0.0238,0.1797,0.0,-0.4131,0.431,-0.7878,0.5736],[0.31857,0.44285,-0.2343,0.8721,2.5813,-0.0194,0.1761,0.0,-0.3938,0.4069,-0.7447,0.5467],[0.32007,0.44623,-0.2043,0.9238,2.7025,-0.0151,0.1726,0.0,-0.3758,0.3847,-0.7051,0.5216],[0.3217,0.44991,-0.1719,0.9782,2.8265,-0.011,0.1692,0.0,-0.359,0.3645,-0.6687,0.4982],[0.32354,0.45405,-0.1374,1.0346,2.952,-0.007,0.166,0.0,-0.3436,0.3462,-0.6358,0.4768],[0.32573,0.459,-0.1018,1.0913,3.0751,-0.0034,0.1629,0.0,-0.3296,0.3301,-0.6065,0.4576],[0.329,0.46605,-0.0693,1.1418,3.1826,-0.0005,0.1604,0.0,-0.3184,0.317,-0.583,0.4419],[0.33834,0.48257,-0.064,1.15,3.1997,0.0,0.16,0.0,-0.3167,0.315,-0.5794,0.4394],[0.36197,0.5,-0.064,1.15,3.1997,0.0,0.16,0.0,-0.3167,0.315,-0.5794,0.4394],[0.79638,0.5,-0.064,1.15,3.1997,0.0,0.16,0.0,-0.3167,0.315,-0.5794,0.4394],[0.81254,0.52829,-0.064,1.15,3.1997,0.0,0.16,0.0,-0.3167,0.315,-0.5794,0.4394],[0.81659,0.54417,-0.006,1.1041,3.1039,-0.0032,0.1615,0.0,-0.3263,0.3269,-0.6002,0.4533],[0.8187,0.55305,0.0746,1.0378,2.961,-0.008,0.1638,0.0,-0.3415,0.3462,-0.6329,0.4762],[0.82042,0.56026,0.1522,0.9707,2.8107,-0.0131,0.1664,0.0,-0.3592,0.3686,-0.6711,0.5028],[0.82194,0.56663,0.223,0.9058,2.6595,-0.0183,0.169,0.0,-0.3785,0.3941,-0.7142,0.532],[0.82333,0.57248,0.2859,0.8442,2.5104,-0.0235,0.1718,0.0,-0.4007,0.4225,-0.7634,0.5642],[0.82465,0.57801,0.3406,0.7864,2.3647,-0.0287,0.1746,0.0,-0.4257,0.454,-0.8189,0.6001],[0.82591,0.58332,0.3872,0.7324,2.2234,-0.0338,0.1775,0.0,-0.4526,0.461,-0.8575,0.616],[0.82714,0.58849,0.4261,0.6823,2.087,-0.0388,0.1804,0.0,-0.461,0.461,-0.8772,0.6098],[0.82836,0.59358,0.4577,0.6359,1.956,-0.0436,0.1834,0.0,-0.461,0.461,-0.894,0.5931],[0.82956,0.59865,0.4824,0.593,1.8306,-0.0484,0.1864,0.0,-0.461,0.461,-0.9141,0.573],[0.83078,0.60376,0.5008,0.5535,1.7108,-0.0529,0.1895,0.0,-0.461,0.461,-0.9381,0.5489],[0.83202,0.60895,0.5133,0.5171,1.5969,-0.0572,0.1927,0.0,-0.461,0.461,-0.9658,0.5213],[0.83329,0.6143,0.5203,0.4837,1.4888,-0.0613,0.196,0.0,-0.461,0.461,-0.9971,0.49],[0.83462,0.61991,0.5221,0.4529,1.3866,-0.0649,0.1993,0.0,-0.461,0.461,-0.9882,0.4989],[0.83605,0.62589,0.519,0.4247,1.2903,-0.0681,0.2028,0.0,-0.461,0.461,-0.978,0.509],[0.83762,0.63249,0.511,0.3987,1.2003,-0.0705,0.2065,0.0,-0.461,0.461,-0.9713,0.5157],[0.83943,0.6401,0.4976,0.3746,1.1175,-0.0716,0.2104,0.0,-0.461,0.461,-0.9823,0.5048],[0.84168,0.64953,0.4774,0.3527,1.0465,-0.0703,0.2147,0.0,-0.461,0.461,-0.978,0.5091],[0.84434,0.66072,0.4507,0.3365,1.0088,-0.0639,0.2188,0.0,-0.461,0.461,-0.9754,0.5116],[0.8464,0.66934,0.4257,0.3302,1.0133,-0.0548,0.2211,0.0,-0.461,0.461,-0.9751,0.5119],[0.84786,0.6755,0.3984,0.3272,1.0241,-0.045,0.2225,0.0,-0.461,0.461,-0.9746,0.5124],[0.84908,0.6806,0.3697,0.3254,1.0354,-0.0351,0.2237,0.0,-0.461,0.461,-0.9739,0.5131],[0.85015,0.6851,0.3399,0.3242,1.0462,-0.025,0.2246,0.0,-0.461,0.461,-0.973,0.514],[0.85113,0.68922,0.3093,0.3235,1.0561,-0.0148,0.2255,0.0,-0.461,0.461,-0.972,0.5151],[0.85205,0.69308,0.2782,0.3231,1.0648,-0.0047,0.2262,0.0,-0.461,0.461,-0.9708,0.5163],[0.85292,0.69673,0.2465,0.3228,1.0723,0.0055,0.2269,0.0,-0.461,0.461,-0.9628,0.5243],[0.85375,0.70023,0.2145,0.3228,1.0783,0.0157,0.2275,0.0,-0.461,0.461,-0.9607,0.5263],[0.85456,0.70361,0.1821,0.3229,1.0829,0.0259,0.228,0.0,-0.461,0.461,-0.9555,0.5316],[0.85534,0.70691,0.1496,0.3232,1.086,0.0361,0.2285,0.0,-0.461,0.461,-0.9543,0.5328],[0.85611,0.71013,0.1168,0.3235,1.0875,0.0462,0.229,0.0,-0.461,0.461,-0.9559,0.5312],[0.85687,0.7133,0.0841,0.3239,1.0874,0.0564,0.2294,0.0,-0.461,0.461,-0.9577,0.5294],[0.85761,0.71644,0.0513,0.3243,1.0858,0.0665,0.2298,0.0,-0.461,0.461,-0.9594,0.5276],[0.85836,0.71955,0.0186,0.3248,1.0825,0.0766,0.2301,0.0,-0.461,0.461,-0.961,0.5261],[0.85909,0.72265,-0.014,0.3253,1.0777,0.0866,0.2305,0.0,-0.461,0.461,-0.9625,0.5246],[0.85983,0.72576,-0.0463,0.3259,1.0712,0.0966,0.2308,0.0,-0.461,0.461,-0.9638,0.5233],[0.86058,0.72887,-0.0783,0.3265,1.0631,0.1066,0.231,0.0,-0.461,0.461,-0.965,0.5221],[0.86132,0.73202,-0.11,0.3271,1.0535,0.1165,0.2313,0.0,-0.461,0.461,-0.9661,0.5209],[0.86208,0.7352,-0.1412,0.3276,1.0423,0.1264,0.2315,0.0,-0.461,0.461,-0.9671,0.5199],[0.86285,0.73844,-0.172,0.3282,1.0295,0.1362,0.2316,0.0,-0.461,0.461,-0.968,0.5191],[0.86364,0.74175,-0.2022,0.3288,1.0153,0.1459,0.2318,0.0,-0.461,0.461,-0.9688,0.5182],[0.86445,0.74515,-0.2317,0.3293,0.9996,0.1556,0.2319,0.0,-0.461,0.461,-0.9695,0.5175],[0.86529,0.74869,-0.2606,0.3297,0.9826,0.1651,0.232,0.0,-0.461,0.461,-0.9702,0.5169],[0.86617,0.75238,-0.2887,0.3301,0.9642,0.1744,0.232,0.0,-0.461,0.461,-0.9707,0.5164],[0.8671,0.75629,-0.316,0.3304,0.9445,0.1836,0.232,0.0,-0.461,0.461,-0.9711,0.5159],[0.86811,0.76049,-0.3425,0.3305,0.9237,0.1926,0.2319,0.0,-0.461,0.461,-0.9715,0.5155],[0.86921,0.76512,-0.368,0.3304,0.902,0.2012,0.2317,0.0,-0.461,0.461,-0.9718,0.5153],[0.87048,0.77044,-0.3925,0.3299,0.8795,0.2093,0.2314,0.0,-0.461,0.461,-0.972,0.5151],[0.87206,0.77709,-0.4159,0.3286,0.8571,0.2165,0.2309,0.0,-0.461,0.461,-0.9722,0.5149],[0.87482,0.7887,-0.4378,0.3245,0.8395,0.2197,0.2295,0.0,-0.461,0.461,-0.9723,0.5148],[0.878,0.80205,-0.4502,0.317,0.8678,0.2097,0.227,0.0,-0.461,0.461,-0.9745,0.5125],[0.87988,0.80994,-0.4536,0.3115,0.9071,0.1984,0.2251,0.0,-0.461,0.461,-0.9769,0.5101],[0.88141,0.81637,-0.4536,0.3066,0.9497,0.1867,0.2233,0.0,-0.461,0.461,-0.9793,0.5077],[0.88278,0.82209,-0.451,0.302,0.9945,0.175,0.2216,0.0,-0.461,0.461,-0.9817,0.5054],[0.88404,0.82741,-0.4461,0.2977,1.0412,0.1631,0.22,0.0,-0.461,0.461,-0.984,0.503],[0.88525,0.83248,-0.4389,0.2935,1.0896,0.1511,0.2183,0.0,-0.461,0.461,-0.9863,0.5008],[0.88643,0.83741,-0.4297,0.2896,1.1396,0.1391,0.2166,0.0,-0.461,0.461,-0.9885,0.4985],[0.88759,0.84229,-0.4182,0.2859,1.1913,0.127,0.2149,0.0,-0.461,0.461,-0.9907,0.4963],[0.88875,0.84718,-0.4047,0.2824,1.2447,0.1149,0.2132,0.0,-0.461,0.461,-0.9929,0.4941],[0.88993,0.85214,-0.3892,0.2794,1.3001,0.1028,0.2115,0.0,-0.461,0.461,-0.9798,0.5073],[0.89115,0.85726,-0.3719,0.2769,1.3576,0.0906,0.2096,0.0,-0.461,0.461,-0.9739,0.5132],[0.89243,0.86264,-0.3529,0.2752,1.4179,0.0784,0.2077,0.0,-0.461,0.461,-0.98,0.507],[0.89381,0.86843,-0.333,0.2748,1.4817,0.0663,0.2056,0.0,-0.461,0.461,-0.9858,0.5012],[0.89535,0.87488,-0.3133,0.2763,1.5504,0.0544,0.2034,0.0,-0.461,0.461,-0.9748,0.5122],[0.89718,0.88255,-0.2972,0.2816,1.6271,0.0429,0.2008,0.0,-0.461,0.461,-0.952,0.535],[0.8994,0.89187,-0.2927,0.2957,1.7185,0.0328,0.1976,0.0,-0.461,0.461,-0.9292,0.5578],[0.90163,0.90124,-0.302,0.3223,1.8279,0.0244,0.194,0.0,-0.461,0.461,-0.9076,0.5794],[0.90377,0.91022,-0.3234,0.36,1.9493,0.0178,0.1901,0.0,-0.461,0.461,-0.8889,0.5982],[0.90582,0.91883,-0.3551,0.4077,2.0786,0.0127,0.1862,0.0,-0.461,0.461,-0.8744,0.6127],[0.90781,0.92718,-0.3959,0.4646,2.2139,0.0088,0.1824,0.0,-0.461,0.461,-0.8622,0.6249],[0.90977,0.93542,-0.4449,0.5304,2.3535,0.0058,0.1786,0.0,-0.4562,0.4471,-0.8369,0.6201],[0.91174,0.94368,-0.5017,0.6047,2.4962,0.0036,0.1748,0.0,-0.4225,0.416,-0.7742,0.5782],[0.91376,0.95217,-0.5656,0.6868,2.6404,0.0019,0.1713,0.0,-0.3927,0.3885,-0.719,0.541],[0.91589,0.96113,-0.6357,0.7758,2.784,0.0008,0.1678,0.0,-0.3668,0.364,-0.6706,0.5081],[0.91847,0.97096,-0.7099,0.8692,2.9231,0.0002,0.1646,0.0,-0.3443,0.3426,-0.6286,0.4793],[0.92217,0.98262,-0.7832,0.9606,3.0497,-0.0,0.1617,0.0,-0.3261,0.3248,-0.5942,0.4556],[0.93484,1.0,-0.8323,1.0212,3.1286,0.0,0.16,0.0,-0.3156,0.3144,-0.5743,0.4418],[2,1,-0.7842,1.2311,3.0758,0.0,0.16,0.0,-0.3151,0.3137,-0.575,0.4391],[2,1,-0.6893,1.5115,2.9868,0.0,0.16,0.0,-0.3142,0.3129,-0.5737,0.4377],[2,1,-0.5355,1.8186,2.8609,0.0,0.16,0.0,-0.3138,0.3115,-0.5736,0.4349],[2,1,-0.319,2.1331,2.6884,0.0,0.16,0.0,-0.3136,0.3106,-0.575,0.4317],[2,1,-0.051,2.4358,2.4577,0.0,0.16,0.0,-0.3144,0.3105,-0.5796,0.4282],[2,1,0.2715,2.722,2.1412,0.0,0.16,0.0,-0.3124,0.3098,-0.5737,0.4299],[2,1,0.6772,2.9835,1.6708,0.0,0.16,0.0,-0.3047,0.3181,-0.5554,0.4491]],"far":{"cols":16,"w":256,"h":413,"span":[[0.7788,1.3584],[0.7749,1.3682],[0.7739,1.3867],[0.7671,1.4082],[0.7666,1.4326],[0.7578,1.46],[0.7485,1.4902],[0.7466,1.5244],[0.7397,1.5605],[0.7358,1.6006],[0.731,1.6445],[0.7217,1.6924],[0.7178,1.7451],[0.7109,1.8047],[0.7036,1.8682],[0.7026,1.9395],[0.6885,2.0195],[0.6875,2.0957],[0.6768,2.1934],[0.6748,2.3027],[0.6694,2.4258],[0.6646,2.5625],[0.6592,2.709],[0.6543,2.8691],[0.6499,3.0449],[0.6406,3.2422],[0.6367,3.4648],[0.6382,3.7168],[0.6318,3.8164],[0.6279,3.7305],[0.6235,3.6406],[0.626,3.543],[0.6226,3.4434],[0.6182,3.3398],[0.6133,3.2324],[0.6099,3.123],[0.6079,3.0176],[0.5986,2.9277],[0.5933,2.8457],[0.5874,2.7715],[0.582,2.7031],[0.5762,2.6465],[0.5688,2.5938],[0.562,2.5488],[0.5566,2.5078],[0.5518,2.4727],[0.5479,2.4414],[0.5444,2.416],[0.541,2.4297],[0.5386,2.4512],[0.5361,2.4785],[0.5342,2.5059],[0.5327,2.5312],[0.5225,2.5488],[0.521,2.5547],[0.5195,2.5664],[0.5176,2.584],[0.5151,2.6699],[0.522,2.6289],[0.5186,2.6562],[0.5156,2.6855],[0.5122,2.7148],[0.5083,2.7461],[0.5015,2.7773],[0.5083,2.8086],[0.5059,2.8398],[0.5073,2.9102],[0.5137,2.9453],[0.5093,2.9844],[0.5049,3.0234],[0.5088,3.0625],[0.5049,3.1035],[0.5059,3.1465],[0.5054,3.1895],[0.5044,3.248],[0.5063,3.3379],[0.5073,3.6133],[0.5151,3.6719],[0.522,3.7734],[0.5234,3.7988],[0.5327,3.7676],[0.5464,3.543],[0.5581,3.4668],[0.5654,3.1641],[0.5786,2.8984],[0.5898,2.6797],[0.6001,2.4941],[0.6177,2.3379],[0.6265,2.2031],[0.6401,2.0879],[0.6572,1.9863],[0.6704,1.8984],[0.6772,1.8203],[0.689,1.752],[0.7075,1.6904],[0.7188,1.6357],[0.728,1.5869],[0.7476,1.543],[0.731,1.5029],[0.7437,1.4678],[0.7485,1.4355],[0.7607,1.4072],[0.772,1.3828],[0.7729,1.3633],[0.7749,1.3604],[0.7749,1.3604],[0.7749,1.3604],[0.7749,1.3604],[0.7749,1.3779],[0.7612,1.4062],[0.752,1.4414],[0.7471,1.4814],[0.7319,1.5283],[0.7778,1.582],[0.73,1.6455],[0.7495,1.7207],[0.6968,1.8096],[0.7134,1.916],[0.6826,2.0469],[0.6606,2.2266],[0.6382,2.4531],[0.6226,2.752],[0.5972,3.1641],[0.5835,3.7598],[0.5718,4.3672],[0.564,3.8555],[0.5449,3.7969],[0.541,3.6582],[0.5347,3.6465],[0.5356,3.6406],[0.5371,3.6348],[0.5303,3.623],[0.5361,3.6113],[0.5312,3.5762],[0.5322,3.5605],[0.5273,3.5332],[0.5317,3.5195],[0.5249,3.5137],[0.5298,3.5098],[0.5347,3.5059],[0.5254,3.502],[0.5293,3.4961],[0.5259,3.4902],[0.5269,3.6504],[0.5303,3.6914],[0.5337,3.7559],[0.5366,3.8105],[0.5396,3.877],[0.5415,3.9453],[0.5537,4.0195],[0.5557,3.9688],[0.5669,3.9648],[0.5547,3.9453],[0.5586,3.8555],[0.5649,3.7949],[0.5635,3.6445],[0.5645,3.502],[0.5679,3.6504],[0.5732,3.8691],[0.5742,4.0234],[0.5747,4.0898],[0.5771,4.3008],[0.5781,4.4844],[0.5825,4.6016],[0.5894,4.4688],[0.5889,3.9746],[0.5972,3.5977],[0.6069,3.2754],[0.6074,3.0117],[0.6221,2.791],[0.627,2.5977],[0.6299,2.4199],[0.6455,2.248],[0.6636,2.082],[0.6802,1.9395],[0.686,1.8193],[0.6973,1.7207],[0.7241,1.6387],[0.7681,1.5693],[0.7915,1.5107],[0.812,1.4619],[0.8242,1.4209],[0.7803,1.3887],[0.7729,1.3701],[0.7759,1.3545],[0.7798,1.3301],[0.7847,1.2988],[0.7939,1.2627],[0.8037,1.2227],[0.8174,1.1787],[0.8364,1.1533]]}}`)}};function x2(e,t,n,r){let i=new Ci,a=Math.min(innerWidth,innerHeight)<700,o=b2[e],c=[[`wide`,a?`m`:`l`],[`tall`,`s`]].map(([i,a])=>y2(o[i],`/film/${e}/${a}`,{light:a===`m`,still:n,changed:r,glow:t,tone:[.05,1,.45],stops:s(Object.keys(b2).indexOf(e))}));return c.forEach(e=>{e.mesh.visible=!1,i.add(e.mesh)}),{group:i,films:c,film:c[0],use(e){let t=c[+e];return this.film!==t&&(this.film.drop(),this.film=t),t}}}var S2={transparent:!0,depthWrite:!1,blending:5,blendSrc:204,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201},C2=`uniform float uTime, uCut, uFloor; uniform vec3 uTone;
float level(vec3 w){ return (w.y-uFloor)/2.4; }
vec3 cut(vec3 w){ float y = level(w)+.012*sin(w.x*9.+w.z*7.); if(y > uCut) discard; return uCut < 1.3 ? uTone*2.2*exp(-(uCut-y)*15.) : vec3(0.); }`,w2={dam:`float h = noise(vP*1.9+3.)*.75+.42*noise(vP*4.1+9.)+.10*noise(vP*9.), lv = floor(h*13.)/13., wave = .05+.035*sin(vP.x*5.+uTime*.7)+.03*sin(vP.z*6.-uTime*.5), wet = smoothstep(.012,-.012,vP.y-wave);
    vec3 land = mix(vec3(.001,.020,.024),vec3(.004,.20,.13),smoothstep(.45,.95,lv))*(.25+1.1*sun)+vec3(.03,.95,.50)*iso(h*13.,.15)*(.26+.8*sun)+vec3(.55,1.15,.95)*iso(h*2.6,.35)*(.3+.8*sun);
    float r = fbm(vec3(vP.x*3.,vP.y*11.+uTime*.12,vP.z*3.)); vec3 sea = mix(vec3(.002,.030,.12),vec3(.02,.30,.95),smoothstep(.36,.68,r))*(.25+1.1*sun)+vec3(.35,.85,1.2)*iso(r*7.,.12)*(.18+.6*sun);
    col = mix(land,sea,wet)+vec3(.6,1.1,1.3)*exp(-abs(vP.y-wave)*70.)*1.2+vec3(.06,.55,1.1)*rim*1.5;`,airport:`float la = asin(clamp(vP.y,-1.,1.)), lo = atan(vP.z,vP.x), rows = 40., row = floor(la/3.1416*rows), n = max(4.,floor(cos((row+.5)/rows*3.1416)*rows*2.)); vec2 c = vec2(fract(lo/6.2832*n),fract(la/3.1416*rows))-.5;
    float id = hash(vec3(row,floor(lo/6.2832*n),3.)), ld = smoothstep(.47,.54,fbm(vP*1.9+5.)), aa = fwidth(la)/3.1416*rows*1.2, r0 = mix(.09,.36,ld)*(.7+.3*id);
    col = vec3(.001,.010,.022)+mix(vec3(.04,.22,.38),vec3(.62,1.10,1.25),ld)*(1.-smoothstep(r0-aa,r0+aa,length(c)))*(.35+.8*sun);
    for(int i=0;i<4;i++){ float k = float(i); vec3 ax = normalize(vec3(sin(k*2.1+.4),1.1-.5*k,cos(k*1.7))), e = normalize(cross(ax,vec3(.3,1.,.2))), f = cross(ax,e); float d = abs(dot(vP,ax)-.12*k), an = atan(dot(vP,f),dot(vP,e))/6.2832+.5, run = pow(fract(an-uTime*(.05+.012*k)+k*.3),14.);
      col += (vec3(.10,.55,.95)*.55+vec3(.9,1.3,1.4)*run*2.2)*smoothstep(.007+fwidth(d),.002,d)*(.35+.9*sun); }
    col += vec3(.22,.75,1.1)*rim*1.35;`,metro:`float q = vP.y*9.+fbm(vP*2.3)*3.2, b = fract(q), id = hash(vec3(floor(q),2.,5.)); col = mix(vec3(.012,.018,.030),vec3(.21,.115,.040),id)*(.3+1.1*sun)*(.75+.5*noise(vP*38.));
    col += vec3(1.05,.56,.17)*iso(q,.10)*(.22+.7*sun); vec3 ax = normalize(vec3(.30,1.,.24)); float d = dot(vP,ax)-.05, an = atan(dot(vP,cross(ax,vec3(0.,0.,1.))),dot(vP,vec3(0.,0.,1.)))/6.2832, in1 = smoothstep(.105,.097,abs(d));
    float ring = smoothstep(.44,.49,abs(fract(an*64.)-.5)), kerb = smoothstep(.020,.004,abs(abs(d)-.100)), tr = fract(an*2.-uTime*.07), train = smoothstep(.0,.02,tr)*smoothstep(.20,.18,tr)*smoothstep(.05,.035,abs(d))*step(.16,fract(tr*26.));
    col = mix(col,vec3(.010,.020,.030)+vec3(.30,.75,.95)*ring*.55,in1)+vec3(1.2,.72,.25)*kerb*1.1+vec3(1.2,1.25,1.05)*train*1.3; col += vec3(1.,.50,.14)*rim*1.2;`,tower:`float la = asin(clamp(vP.y,-1.,1.))/3.1416*30., lo = atan(vP.z,vP.x)/6.2832*64., fl = floor(la), id = hash(vec3(fl,floor(lo),7.)); vec2 f = abs(vec2(fract(la),fract(lo))-.5), aa = vec2(fwidth(la),max(1e-4,min(fwidth(lo),.5)));
    float cell = (1.-smoothstep(.30-aa.x,.30+aa.x,f.x))*(1.-smoothstep(.42-aa.y,.42+aa.y,f.y)), up = 15.*sin(uTime*.12), done = smoothstep(up+.6,up-.6,la), on = step(.42,id+.10*sin(uTime*.5+id*40.));
    col = vec3(.001,.014,.014)+mix(vec3(.004,.050,.045),mix(vec3(.02,.62,.28),vec3(.55,1.15,.85),step(.80,id)),done*on)*cell*(.3+1.05*sun); col += vec3(.65,1.3,1.)*exp(-pow((la-up)*1.5,2.))*.9+vec3(.03,.5,.25)*smoothstep(.40,.48,f.x)*.25; col += vec3(.05,1.,.45)*rim*1.35;`,bridge:`vec3 ax = normalize(vec3(.16,1.,.10)); float lo = atan(vP.x,vP.z), n1 = fbm(vP*2.2+4.), la = vP.y, mid = .32*sin(la*3.1)+.16*sin(la*7.3+1.), g = 1e3; for(int i=0;i<2;i++){ float d0 = lo-(float(i)*3.1416-.35)-mid*(i==0?1.:-1.); d0 = abs(mod(d0+3.1416,6.2832)-3.1416); g = min(g,d0); } g *= sqrt(max(.02,1.-la*la)); float w = .27+.16*(n1-.5)+.07*sin(la*9.), wet = smoothstep(.012,-.012,g-w), shore = exp(-abs(g-w)*46.);
    float h = noise(vP*3.1+2.)*.7+.3*noise(vP*7.5), id = hash(floor(vP*46.)), town = smoothstep(.40,.72,n1+.25*exp(-abs(g-w)*7.)); vec3 land = mix(vec3(.002,.022,.030),vec3(.008,.105,.095),h)*(.3+1.1*sun)+vec3(.05,.55,.55)*iso(h*9.,.12)*(.10+.42*sun); vec3 q3 = fract(vP*46.)-.5; land += vec3(1.25,.80,.34)*smoothstep(.30,.08,length(q3))*step(.62,id)*town*1.15;
    float r = fbm(vec3(vP.x*4.,vP.y*13.+uTime*.10,vP.z*4.)); vec3 sea = mix(vec3(.002,.035,.10),vec3(.02,.34,.72),smoothstep(.36,.70,r))*(.28+1.1*sun)+vec3(.35,.95,1.2)*iso(r*7.,.12)*(.14+.5*sun);
    col = mix(land,sea,wet)+vec3(.45,1.05,1.2)*shore*.75; float d = abs(dot(vP,ax)-.10), an = lo*16., run = pow(fract(an*.06-uTime*.10),20.)+pow(fract(-an*.05-uTime*.08+.4),20.), aa = fwidth(dot(vP,ax));
    col += (vec3(.55,.95,1.1)+vec3(1.2,.8,.35)*run*2.)*smoothstep(.011+aa,.004,d)*(.35+.8*sun); col += vec3(.20,.72,.95)*rim*1.35;`},T2={dam:[.06,.55,1],airport:[.3,.8,1],metro:[1,.52,.14],tower:[.05,1,.45],bridge:[.12,.82,.95]},E2=e=>e*e*(3-2*e),e4={dam:Array.from({length:20},(e,t)=>[a.pv(t+1),t<11?a.ev(t+1):0]),airport:Array.from({length:24},(e,t)=>[l.pv(t+1),t<14?l.ev(t+1):0]),metro:Array.from({length:24},(t,n)=>[.92,n<12?e.rings[n]/54:0]),tower:Array.from({length:20},(e,t)=>[E2((t+1)/20)*.9+.1,t<12?E2((t+1)/20)*.9+.1:0]),bridge:Array.from({length:25},(e,t)=>{let n=.34+.6*(Math.abs(t-12)/12)**2;return[n,t<8||t>18?n:0]})},t4=(e,t,n,r)=>lv(T2[e],t,n,60+r);function n4(e,t,r){let a={uTime:t,uCut:{value:9},uFloor:{value:r},uTone:{value:new Y(...T2[e])},uRing:{value:1}},o=new Ci,s=new ac(new nu(1,96,64),new du({uniforms:a,vertexShader:`varying vec3 vP, vN, vW; void main(){ vP = position; vN = mat3(modelMatrix)*normal; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`${d}${C2} varying vec3 vP, vN, vW;
      float iso(float h, float w){ float f = fwidth(h); return (1.-smoothstep(w,w+1.3,abs(fract(h-.5)-.5)/max(f,1e-5)))*(1.-smoothstep(.25,.7,f)); }
      void main(){ vec3 burn = cut(vW), N = normalize(vN), V = normalize(cameraPosition-vW), col = vec3(0.); float nv = clamp(dot(N,V),0.,1.), rim = pow(1.-nv,3.2), sun = clamp(dot(N,normalize(V+vec3(-.7,.8,.1)))*1.1-.1,0.,1.);
      ${w2[e]} gl_FragColor = vec4(col+burn,1.); }`})),c=new ml(1,1,1,1,1,10),l=new wd,u=[],f=e4[e];f.forEach(([e,t],n)=>{let r=n/f.length*Math.PI*2,i=Math.PI*2/f.length*.66;u.push(r,i,e,0),t&&u.push(r,i,t,1)}),l.index=c.index,l.setAttribute(`position`,c.attributes.position),l.setAttribute(`aBar`,new lc(new Float32Array(u),4)),l.instanceCount=u.length/4;let p=new ac(l,new du({uniforms:a,side:2,...S2,vertexShader:`attribute vec4 aBar; uniform float uTime; varying vec3 vQ, vW; varying vec2 vI;
      void main(){ vQ = position+.5; float a = aBar.x+(position.z)*aBar.y-uTime*.045, r = 1.34+vQ.x*(.08+aBar.z*.86); vI = vec2(aBar.w,aBar.z); vec4 w = modelMatrix*vec4(cos(a)*r,position.y*mix(.02,.05,aBar.w),sin(a)*r,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`${C2} uniform float uRing; varying vec3 vQ, vW; varying vec2 vI;
      void main(){ vec3 burn = cut(vW); vec2 e = min(vQ.xz,1.-vQ.xz)/max(fwidth(vQ.xz),1e-5); float line = 1.-smoothstep(.5,1.9,min(e.x,e.y)), n = vQ.x*floor(1.5+vI.y*11.), gap = smoothstep(.07,.13+fwidth(n),min(fract(n),1.-fract(n)));
      float run = exp(-pow((vQ.x-fract(uTime*.14)*1.5+.25)*6.,2.)); vec3 plan = mix(uTone,vec3(.6,.85,1.),.35)*(line*.42+.030), earned = mix(vec3(.02,.42,.30),vec3(.05,.78,.36),vQ.x)*(gap*(.20+.30*vQ.x+.45*run)+line*.42)+vec3(.35,.5,.42)*run*gap*.30;
      gl_FragColor = vec4((mix(plan,earned,vI.x)+burn*.35)*uRing,1.); }`}));p.frustumCulled=!1;let m=(t,n)=>{let r=[];for(let e=0;e<180;e++){let n=e/180*Math.PI*2;r.push(Math.cos(n)*t,0,Math.sin(n)*t)}let i=new nl(new ns().setAttribute(`position`,new Z(r,3)),new gc({...S2,color:new ra(...T2[e]),opacity:n}));return i.userData.o=n,i},h=[m(1.3,.75),m(1.81,.22),m(2.32,.5)],g=new Ci;g.rotation.set(.4,0,e===`airport`||e===`tower`?-.2:.2),g.add(p,...h);let _=new ac(new eu(5.6,5.6),new du({...S2,uniforms:{uC:a.uTone,uI:{value:.24}},vertexShader:`varying vec2 vU; void main(){ vU = uv*2.-1.; vec4 c = modelViewMatrix*vec4(0.,0.,0.,1.); gl_Position = projectionMatrix*(c+vec4(position.xy*length(modelMatrix[0].xyz),0.,0.)); }`,fragmentShader:`varying vec2 vU; uniform vec3 uC; uniform float uI; void main(){ gl_FragColor = vec4(uC*uI*pow(max(0.,1.-length(vU)),3.),1.); }`}));_.renderOrder=-1;let v=uv(T2[e],t);return o.add(s,g,_,v.group),o.visible=!1,{group:o,set(e,t,r,c=800){v.set(n(1-t*2.2),c),o.visible=t<1,a.uCut.value=t>0?r:9,s.rotation.y=e*.05;let l=n(1-t*2.2);a.uRing.value=1-i(.1,.62,t),p.visible=a.uRing.value>.01,_.material.uniforms.uI.value=.17*l,h.forEach(e=>{e.material.opacity=e.userData.o*l})}}}async function r4(e,t,n){let i=r(19),a=new Ci,o=[[.05,1,.45],[.05,.85,.55],[.1,.45,1],[.55,.8,1],[1,.5,.1]],s=[],c=[3,0,4];for(let r of e){await g();let e=new Tl(r.map(e=>e.clone())),l=[],u=new Y,d=new Y,f=new Y,p=new Y,m=new Y(0,1,0),h=(t,n,r)=>(e.getPoint(t,u),e.getTangent(t,d),f.crossVectors(d,m).normalize(),p.crossVectors(f,d),u.addScaledVector(f,Math.cos(n)*r).addScaledVector(p,Math.sin(n)*r*.55)),_=new Y,v=(e,t,n,r)=>{let i=Math.sin(Math.PI*e);h(e,n,r*(.35+.9*i)),_.copy(u);let a=Math.cos(t*2.094+e*5.2)*1.35*i,o=Math.sin(t*2.094+e*5.2)*1.05*i;return u.copy(_).addScaledVector(f,a).addScaledVector(p,o)};for(let e=0;e<24;e++){let t=e%3,n=i()*6.283,r=e<3?.04:.1+i()**1.4*.75,a=[];for(let e=0;e<=14;e++){let i=e/14;a.push(v(i,t,n+i*1.6,r).toArray())}l.push({pts:a,color:o[c[t]],w:e<3?.055:.014+i()*.014,gain:e<3?.55:.34,live:.05,start:.16,end:.1,seg:110})}await g();let y=_v(l,t);await g(),y.mesh.material.depthTest=!0,y.mesh.renderOrder=1;let b=new Float32Array(n*3),x=new Float32Array(n*3),S=new Float32Array(n*3);for(let e=0;e<n;e++){let t=i(),n=e%3,r=i()<.3;(r?h(t,i()*6.283,1.5+i()**1.5*6):v(t,n,i()*6.283,i()**1.3*.95)).toArray(b,e*3),d.toArray(x,e*3),S.set([i(),r?i()*5|0:c[n],r?.45:1],e*3)}let C=new ns;C.setAttribute(`position`,new po(b,3)),C.setAttribute(`aT`,new po(x,3)),C.setAttribute(`aI`,new po(S,3));let w={uTime:t,uFade:y.u.uFade,uHeight:{value:800},uCols:{value:o.map(e=>new Y(...e))}},T=new cl(C,new du({...S2,uniforms:w,vertexShader:`attribute vec3 aT, aI; uniform float uTime, uHeight; uniform vec3 uCols[5]; varying vec3 vC;
        void main(){ float f = fract(aI.x+uTime*.09); vec4 mv = viewMatrix*vec4(position+aT*(f-.5)*3.2,1.); gl_Position = projectionMatrix*mv; float d = -mv.z, big = pow(fract(aI.x*37.),14.), px = (.020+.035*big)*uHeight*projectionMatrix[1][1]*.5/max(d,.1), size = clamp(px,1.3,7.);
        gl_PointSize = size; vC = mix(uCols[int(aI.y+.5)],vec3(.8,1.,1.),.25+.5*big)*sin(f*3.1416)*aI.z*(.55+1.4*big)*min(1.,px/size+.25)*smoothstep(.3,1.6,d); }`,fragmentShader:`varying vec3 vC; uniform float uFade; void main(){ float c = 1.-length(gl_PointCoord-.5)*2.; if(c < 0.) discard; gl_FragColor = vec4(vC*c*c*uFade*1.5,1.); }`}));T.frustumCulled=!1,T.renderOrder=1;let E=new Ci;E.add(y.mesh,T),E.visible=!1,a.add(E),s.push({set(e,t){E.visible=e>.01,y.u.uFade.value=e,w.uHeight.value=t}})}return{group:a,parts:s}}var i4=[{id:`dam`,chart:async function(e){let t=new ny(e,{span:a.months,pad:[52,44]}),n=a.today,r=[];for(let e=0;e<ay;e++)for(let t=0;t<iy;t++){if(.035+.7*((2*e+1+t*7%5/5*2.6)/28.6)>u[0])continue;let n=sy((t+.5)/iy),i=(e+.5)/ay*ry,a=(cy(i)+ly(i))/2;r.push({p:[n.x+n.ox*a,i,n.z+n.oz*a],s:[.083,ry/ay,cy(i)-ly(i)],ry:Math.atan2(n.ox,n.oz)})}let i=Array.from({length:n},(e,t)=>t+1);t.blocks(r,t.cells(r.length,i.map(e=>a.ev(e)*t.h),i.map(e=>t.X(e-.5)),.047)),t.axes([0,5,10,15,20],[[.5,`p50`],[1,`p100`]]),t.curve(a.pv,0,20,{color:Cv,dash:30,at:[.12,.36],w:.024}),t.curve(a.ev,0,n,{color:xv,at:[.22,.46],w:.036,pulse:1}),t.curve(a.ac,0,n,{color:Sv,at:[.32,.54],w:.03,pulse:1}),t.today(n,.52),t.glow(t.X(n),t.Y(a.ev(n)),.055,{color:xv,at:[.52,.56]});let o=t.lens(n,a.ev(n),.42,.33,.185,6.2,[{fn:a.pv,color:Cv,dash:34},{fn:a.ev,color:xv},{fn:a.ac,color:Sv}],[.56,.74]),[s,c]=o(a.ev(n)),l=o(a.pv(n))[1],d=o(a.ac(n))[1];return t.round(t.bracket(s-.012,l,c,-1,{color:Cv,at:[.72,.78]}),.33),t.round(t.bracket(s+.012,d,c,1,{color:Sv,at:[.78,.84]}),.33),t.curve(a.ev,n,a.finish,{color:xv,dash:30,at:[.86,1],w:.026,gain:.8}),t.tag(`pv`,t.X(15.4),t.Y(a.pv(15.4))-.075,.34,`l ice`),t.tag(`ev`,t.X(7.4),t.Y(a.ev(7.4))+.085,.44,`r mint`),t.tag(`ac`,t.X(5),t.Y(a.ac(5))+.09,.52,`r gold`),t.tag(`sv`,.42,.565,.74,`c mint big`),t.tag(`cv`,.42,.33-.235,.8,`c gold big`),t.tag(`fc`,t.X(16.6),t.Y(a.ev(16.6))+.1,.94,`r mint`),t},yaw:-.22,pitch:.33,dist:3.45,glow:0},{id:`airport`,chart:async function(e){let t=new ny(e,{span:28.6,h:.76,pad:[52,40]}),r=l.today,a=[];for(let e=0;e<16;e++)for(let t=0;t<4;t++){let n=-.67+e*.0893,r=.14+t*.24;a.push({p:[n,.016,gy(n,r)],s:[.084,.008,.135]})}for(let e=0;e<py;e++)for(let t=0;t<6;t++){if(.42+e/py*.26+(t+.5)/6*.07>u[1])continue;let n=-.74+2*uy*(e+.5)/py,r=(t+.5)/6;a.push({p:[n,hy(n,r)+.004,gy(n,r)],s:[.076,.01,.095]})}let o=Array.from({length:r},(e,t)=>t+1),s=l.ev(r),d=l.es;t.blocks(a,t.cells(a.length,o.map(e=>l.ev(e)*t.h),o.map(e=>t.X(e-.5)),.034)),t.axes([0,6,12,18,24],[[.5,`p50`],[1,`p100`]]),t.curve(l.pv,0,24,{color:Cv,dash:28,at:[.12,.36],w:.026}),t.curve(l.ev,0,r,{color:xv,at:[.24,.48],w:.036,pulse:1}),t.today(r,.46),t.glow(t.X(r),t.Y(s),.05,{color:xv,at:[.48,.52]}),await g(),t.strip([[t.X(r),t.Y(s)],[t.X(d),t.Y(s)]],{color:xv,at:[.54,.6],w:.022}),t.strip([[t.X(d),t.Y(s)],[t.X(d),t.y0]],{color:xv,at:[.6,.66],w:.022}),t.area(()=>s,()=>0,d,r,{color:Tv,at:[.64,.7],hatch:34,gain:2.2}),t.glow(t.X(d),t.Y(s),.045,{color:Cv,at:[.6,.63]}),t.curve(l.ev,r,l.finish,{color:Sv,dash:28,at:[.76,.94],w:.03});for(let[e,n,r]of[[24,Cv,.36],[l.finish,Sv,.92]])t.strip([[t.X(e),t.y0],[t.X(e),t.Y(1.02)]],{color:n,at:[r,r+.05],w:.014,dash:24,gain:.8}),t.glow(t.X(e),t.Y(1),.04,{color:n,at:[r,r+.05]});t.tag(`pv`,t.X(9.9),t.Y(.46),.34,`r ice`),t.tag(`ev`,t.X(5.4),t.Y(l.ev(5.4))+.13,.46,`r mint`),t.tag(`es`,t.X(d)-.02,t.Y(s)+.035,.64,`r mint`),t.tag(`late`,t.X(r)+.03,t.Y(s*.42),.69,`l red big`),t.tag(`plan`,t.X(24)-.01,t.Y(1.02)+.045,.4,`r ice`),t.tag(`finish`,t.X(l.finish)+.02,t.Y(1.02)+.115,.94,`c gold big`),await g();let f=t.put(_y(),{uS:{value:0}},`varying vec3 vN; uniform float uS; void main(){ vN = normal.zyx*vec3(-1.,1.,1.); vec3 p = vec3(-position.z,position.y,position.x)*1.15+vec3(uS,`+(t.y0+.002).toFixed(3)+`,`+(t.z+.02).toFixed(3)+`); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }`,`varying vec3 vN; uniform float uFade; void main(){ float f = pow(1.-abs(normalize(vN).z),1.6); gl_FragColor = vec4(mix(vec3(.10,.55,.42),vec3(.75,1.,.95),f)*(.16+.75*f)*uFade,1.); }`,6);return t.round(f,t.y0),t.ticks.push(e=>{f.material.uniforms.uS.value=c(c(t.x0-.3,t.X(r)+.16,1-(1-n(e.k/.5))**2.4),t.X(l.finish)-.15,i(.76,.95,e.k))}),t},yaw:.26,pitch:.34,dist:3.5,glow:.04},{id:`metro`,chart:async function(t){let n=e.rings.length,r=new ny(t,{span:n,h:.74,pad:[26,60]}),i=e=>e/62,a=[],o=.08;for(let t=0;t<Cy;t++){let n=c(xy,Sy,(t+.5)/Cy);if(n>c(xy,Sy,e.today/e.all))break;for(let e=0;e<7;e++){let t=Math.PI*(.5+(e+.5)/7);a.push({p:[n,yy+Math.sin(t)*by,vy+Math.cos(t)*by],s:[.023,.04,.014]})}}let s=e.rings.map((e,t)=>r.X(t+.5)),l=e=>e>5&&e<10;r.blocks(a,r.cells(a.length,e.rings.map(e=>i(e)*r.h),s,o,{color:e=>l(e)?[.55,.42,.22]:[.1,.62,.85]})),r.axes([0,3,6,9,12],[]),r.area(()=>1.06,()=>0,...e.rock,{color:Sv,at:[.1,.24],hatch:22,gain:.75,order:3}),e.rings.forEach((t,n)=>{let a=.36+n*.012,c=r.Y(i(e.cost[n])),u=r.Y(i(e.planCost[n]));r.box(s[n],c,.088,Math.max(.006,r.Y(i(t))-c),{color:l(n)?Tv:xv,d:.1,at:[a,a+.06],gain:2.4}),r.strip([[s[n]-o*.62,u],[s[n]+o*.62,u]],{color:Cv,at:[.54+n*.008,.58+n*.008],w:.012,gain:1.1,order:7})});let u=e=>[[r.x0+.01,r.Y(i(e[0]))],...wy(e.map((e,t)=>[s[t],r.Y(i(e))])),[r.x1-.01,r.Y(i(e.at(-1)))]];return r.strip(u(e.cost),{color:Sv,at:[.16,.38],w:.034,pulse:1,order:7}),r.strip(u(e.bill),{color:wv,at:[.66,.8],w:.026,dash:26,gain:1.5,order:7}),r.today(n,.8,1.02),r.tag(`rev`,s[1],r.Y(i(52))+.085,.1,`c sky`),r.tag(`cost`,s[3],r.Y(i(e.cost[3]))-.075,.38,`c gold`),r.tag(`margin`,s[10]+.045,r.Y(i(54))+.055,.5,`c mint`),r.tag(`plan`,s[4]+.06,r.Y(i(20)),.62,`c ice`),r.tag(`rock`,r.X((e.rock[0]+e.rock[1])/2),r.Y(1.06)-.055,.48,`c red big`),r.tag(`bill`,s[7]+.06,r.Y(i(e.bill[8]))-.095,.8,`c sky`),r},yaw:.2,pitch:.13,dist:3.52,away:1.45,glow:.1},{id:`tower`,chart:async function(e){let t=new ny(e,{y0:.05,h:.7,z:1.1,pad:[26,40]}),r=[],i=[],a=-.5,o=-.1,s=.27,c=.2,l=v.today;for(let e=0;e<l;e++)for(let n=0;n<4;n++){let[o,u,d]=o2(a2(e)+(1-a2(e))*((n+.5)/4)),f=v.ev*t.h/l;r.push({p:[o,i2(e+1)-.004,u],s:[(1-a2(e))*r2/4,.012,n2],ry:-d}),i.push({p:[a+(n%2?.25:-.25)*s,t.y0+f*(e+.5),t.z-.05-(n>1?c/2:0)],s:[s/2,f*.9,c/2]})}t.blocks(r,i),t.strip([[-.72,t.y0],[.74,t.y0]],{at:[0,.1],w:.01,gain:.8});let u=v.ac*t.h/13;for(let e=0;e<13;e++)t.box(o,t.y0+u*(e+.04),s,u*.9,{color:Sv,d:c,at:[.16+e*.012,.21+e*.012],gain:1.1});t.strip([[-.72,t.Y(1)],[.74,t.Y(1)]],{color:Cv,at:[.06,.18],w:.022,dash:26}),t.tag(`bac`,-.72,t.Y(1)+.04,.16,`l ice`),t.strip([[-.355,t.Y(v.ev)],[o-s/2-.02,t.Y(v.ev)]],{color:xv,at:[.36,.4],w:.014}),t.bracket(o-s/2-.02,t.Y(v.ev),t.Y(v.ac),-1,{color:Tv,at:[.38,.44]}),await g();let d=.44,f=[.5,.74];t.box(o,t.Y(v.ac)+.004,s,t.h*(1-v.ac)-.006,{color:Cv,d:c,at:f,drop:d,hatch:20,gain:.95}),t.box(o,t.Y(1)+.002,s,t.h*(v.eac-1),{color:Tv,d:c,at:f,drop:d,hatch:30,gain:2.4});let p=t.strip([[o,0],[o,1]],{at:[.44,.5],w:.01,gain:1.2}),m=[-.07,.07].map(e=>t.strip([[o+e,0],[o,.07]],{at:[.44,.5],w:.009,gain:1.1}));return t.ticks.push(e=>{let r=n((e.k-f[0])/(f[1]-f[0])),i=t.Y(v.eac)+d*(1-r*r*(3-2*r))+.9*n((e.k-.78)/.1)**2;p.position.y=i+.07,m.forEach(e=>{e.position.y=i})}),t.bracket(.065,t.Y(1),t.Y(v.eac),1,{color:Tv,at:[.8,.86]}),t.tag(`ev`,a,t.y0-.055,.12,`c mint`),t.tag(`ac`,o,t.y0-.055,.3,`c gold`),t.tag(`cv`,a-s/2-.07,t.Y(v.ac)+.045,.43,`l red`),t.tag(`etc`,.085,t.Y((v.ac+1)/2),.76,`l ice`),t.tag(`over`,.035+.085,t.Y(v.eac)+.012,.86,`l red big`),t.tag(`eac`,.085,t.Y(v.ac*.45),.94,`l gold`),t},yaw:.24,pitch:.18,dist:3.85,glow:.6},{id:`bridge`,chart:async function(e){let t=new ny(e,{y0:.05,h:.966,z:1.04,pad:[10,10]}),r=t.x0,a=.236,s=.158,c=.29,l=1.015,u=.435,d=n=>{let r=new ny(e,{z:1.04});for(let e of[`uK`,`uFade`,`uSy`,`uShow`])n[e]||(r.u[e]=t.u[e]);return r.tags=t.tags,t.group.add(r.group),r},f=d({uFade:1,uShow:1}),p=d({uShow:1}),m=d({uShow:1}),h=(e,t,n)=>Array.from({length:n},(r,i)=>{let a=Math.floor(i*t/n),o=Math.ceil(a*n/t),s=Math.ceil((a+1)*n/t)-o,c=e*(s2-c2*(a+.5));return{p:[c,u2(c),l2*((i-o+.5)/s*2-1)],s:[c2*.92,.014,l2*2*.92/s]}}),_=(e,n,i,o)=>({p:[r+n*a+s/2,e-c+c*(i+.5)/o,t.z-.045],s:[s*.94,c/o*.86,.075]}),v=(e,t,n,i,o)=>{let l=r+i*a,u=t-c;e.strip([[l,u],[l,t],[l+s,t],[l+s,u],[l,u]],{color:Cv,at:[o,o+.07],w:.01,dash:44,gain:.55})},y=(e,t,n,i,l,u)=>{i.forEach((l,d)=>{let f=d>=o.weeks;v(e,n,i,d,f?.76+(d-o.weeks)*.02:d*.012),e.tag(`${t}n${d}`,r+d*a+s/2,n-c-.036,f?.9+(d-o.weeks)*.03:.08+d*.01,`c`,u),e.tag(`${t}w${d}`,r+d*a+s/2,n-c-.086,f?.78:.06,`c`,u)});let d=n-c*(1-o.limit),f=r+(o.weeks-1)*a+s+.035;return e.strip([[r-.015,d],[f,d]],{color:Ev,at:[.1,.18],w:.01,gain:.8,dz:.05,order:8}),e.tag(`${t}`,r,n+.075,.07,`l`,u),e.tag(`${t}p`,f-.035,n+.075,.12,`r`,u),e.tag(`${t}t`,f+.02,d,.18,`l`,t===`b`?.7:u),e.tag(`${t}s`,f+.02,d-.105,.22,`l`,t===`b`?.38:u),[d,f]},b=(e,t,n,r,i)=>{let a=[];for(let o=t;o<n;o++)for(let t=0;t<e[o][0];t++)a.push({..._(r,o,t,e[o][1]),color:i});return a},[x,S]=y(t,`b`,l,o.b,f2,9),C=b(o.b,0,o.weeks,l,f2),w=b(o.a,0,o.weeks,u,d2);t.blocks(h(1,6,C.length),C),f.u.uFly=t.u.uFly,f.blocks(h(-1,8,w.length),w),y(f,`a`,u,o.a,d2,.38),await g();let T=[],E=[],D=r+.5;for(let e=0;e<o.weeks;e++)for(let t=o.b[e][0];t<o.b[e][1];t++)T.push(_(l,e,t,o.b[e][1]));o.why.forEach((e,n)=>{let i=.5-n*.072;for(let r=0;r<e;r++)E.push({p:[D+r*.09,i,t.z-.03],s:[.074,.04,.05],color:n?m2:p2});t.tag(`r${n}`,r,i,.42+n*.02,`l`),t.tag(`q${n}`,D+e*.09-.02,i,.56,`l`)}),p.blocks(E.map((e,t)=>T[t*5%T.length]),E,{arc:.12}),t.tag(`card`,r,.135,.67,`l`),t.tags.at(-1).flip=.8;let O=b(o.b,o.weeks,o.b.length,l,d2);m.blocks(O.map((e,n)=>({p:[r+.1+n*7%19*.065,.2,t.z],s:[.05,.02,.05]})),O,{arc:.25});let k=r+(o.b.length-1)*a+s;return t.strip([[S,x],[k+.015,x]],{color:Ev,at:[.72,.78],w:.01,gain:.8,dz:.05,order:8}),t.tag(`bt2`,k+.035,x,.77,`l`),t.tag(`bp2`,k,1.0899999999999999,.95,`r`),t.ticks.push(({k:e,fly:t,fade:r})=>{let a=1-i(.37,.43,e);f.u.uFade.value=r*a,f.u.uShow.value=Math.max(a,i(.6,1,1-r)),p.u.uFly.value=i(.4,.55,e),p.u.uShow.value=r*i(.4,.42,e),m.u.uFly.value=n((e-.8)/.13),m.u.uShow.value=r*i(.8,.82,e),f.group.visible=t>.001,p.group.visible=e>.39&&r>.001,m.group.visible=e>.79&&r>.001}),t},yaw:-.26,pitch:.26,dist:3.5,glow:.35}],a4=2.4,o4=6.985,s4=i4.length,c4=(...e)=>new Y(...e),l4=e=>{let t=n(e-2,0,s4-.001),r=Math.floor(t);return[r,t-r]},u4=e=>{for(let t=-1;t<s4;t++){let n=t<0?1.6:2+t+.925,r=t<0?2.03:t===s4-1?o4:2+t+1.03;if(e>n&&e<r)return{b:t,f:(e-n)/(r-n)}}return null},d4=[c4(5,.4,-27)];for(let e=0;e<s4;e++){let{yaw:t,pitch:n}=i4[e],r=c4(-Math.sin(t)*Math.cos(n),-Math.sin(n),-Math.cos(t)*Math.cos(n));d4.push(d4[e].clone().addScaledVector(r,30).add(c4(e%2?-2:2,e===s4-1?6:6.2,0)))}var f4=.2*a4,p4=d4.map((e,t)=>{let n=t?d4[t-1].clone().add(c4(0,-2.4,-1)):c4(3,0,0),r=e.clone().add(c4(0,t<s4?f4:-3,t<s4?0:-14)),i=t%2?-4:4;return[n,n.clone().lerp(r,.25).add(c4(i*.7,-1.2,0)),n.clone().lerp(r,.55).add(c4(i,-1.6,0)),n.clone().lerp(r,.82).add(c4(i*.3,-.5,0)),r]});function m4(e,r,a,o,s){let l=new Ci;l.scale.setScalar(a4);let u=i4.map(e=>({...e,...x2(e.id,e.glow,a,s)})),d=new Ci,f=0,p=!1,m;u.forEach((e,t)=>{e.place=d4[t],e.rise=0,e.group.visible=!1,e.group.position.copy(e.place).divideScalar(a4),l.add(e.group)});let _=(e,t)=>Math.min(i(.035,h+.015,t),u[e].rise),v=(e,r,i,a,o,s,l)=>{let d=(l.b-l.t)/l.h,f=i4[e],p=t(r,e),m=c(Math.max(1,.82/o.aspect,.74/d),Math.max(1,1.62/o.aspect),i),h=1+(f.away||.85)*(1-_(e,r)),g=u[e].use(i<.3).pose(r),v=f.dist*m/g.d*h;a.look.copy(g.at).multiplyScalar(a4),a.pos.copy(g.eye).sub(g.at).multiplyScalar(v*a4).add(a.look),a.cam=p.cam;let y=u[e].board;if(p.cam>0&&y){let e=Math.tan(s*Math.PI/360),t=l.small?.8:1,[r,o]=y.pad,c=26*t,u=y.x1-y.x0,d=y.y0-.07,f=y.y0+y.h*1.17,m=l.b-l.t-c*2,h=Math.min((l.r-l.l-(r+o)*t)/(u+.05),m/(f-d)),g=n(m/(f-d)/h,1,1.5);y.stretch(g);let _=(y.x0+y.x1)/2-(r-o)*t/2/h,v=(d+f)/2*g+i*((l.t+l.b)/2-l.h/2)/h,b=1.05,x=l.h/h/(2*e);a.side=(l.l+l.r)/2/l.w-.5,h4.set(_,v,b).multiplyScalar(a4),a.look.lerp(h4,p.cam),h4.set(_-.1*(1-p.k),v+.03,b+x).multiplyScalar(a4),a.pos.lerp(h4,p.cam)}return a.pos.add(d4[e]),a.look.add(d4[e]),a},y={pos:c4(),look:c4()},b={pos:c4(),look:c4()},x=c4(),S=c4();return{group:l,extra:d,worlds:u,flight:u4,start(){p=!0},async planets(){for(let[e,t]of u.entries())t.planet=n4(t.id,r,d4[e].y),t.planet.group.position.copy(d4[e]).y+=f4,t.planet.group.scale.setScalar(.86*a4),d.add(t.planet.group),t.swarm=t4(t.id,r,o,e),t.swarm.points.position.copy(d4[e]),t.swarm.points.scale.setScalar(a4),d.add(t.swarm.points),await g();m=await r4(p4,r,o?2600:6e3),d.add(m.group)},async prepare(e,t,n,i,a){let o=u[e];if(o.board)return;let s=await o.chart(r);s.group.renderOrder=3,o.group.add(s.group),s.tick({k:1,fade:1,fly:1});let c=[];o.group.traverse(e=>{e.isMesh&&c.push(e)});let l=c.map(e=>e.visible),d=c.map(e=>e.frustumCulled);c.forEach(e=>{e.visible=!0,e.frustumCulled=!1}),o.group.visible=!0,t.setRenderTarget(a);let f=t.compileAsync(o.group,n,i);t.setRenderTarget(null),o.group.visible=!1,await f;for(let e of c)await new Promise(e=>setTimeout(e,16)),c.forEach(t=>{t.visible=t===e}),o.group.visible=!0,t.setRenderTarget(a),t.render(o.group,n),t.setRenderTarget(null),o.group.visible=!1,c.forEach((e,t)=>{e.visible=l[t]});c.forEach((e,t)=>{e.frustumCulled=d[t]}),o.board=s,o.ready=!0},films:u,draw(e,r,o,s,l,d=1,h=1,g=null){if(!p)return null;let v=n(r-f,0,.1);if(f=r,u.forEach(e=>{e.group.visible=!1,e.planet.group.visible=!1,e.swarm.hide(),e.rise=e.ready&&e.film.any?a.matches?1:Math.min(1,e.rise+v/1.2):0}),m.parts.forEach((t,n)=>{let r=2+n-(n===s4?.105:n?.11:.29),a=e<r&&n?0:n?i(r,r+(n===s4?.05:.06),e):i(1.05,1.6,e);t.set(e<6.985?a*(n<s4?1-i(2+n+.03,2+n+.1,e):1-i(6.9670000000000005,6.9830000000000005,e)):0,l)}),u.forEach((t,n)=>{let r=t.use(h<.3),i=e-2-n;if(e>=7.385000000000001)return r.drop();i>-1.15&&i<1.3?r.load():(!n||i>-1.7&&i<1.6)&&r.load(!0),i<-.45||i>1.2?r.drop():i<0?r.prepare(.04,s):i>=1?r.prepare(.99,s):r.any||r.prepare(i,s)}),e<.8||e>=6.985)return null;let y=u4(e),[b,x]=l4(e),S=e<2?0:b+1,C=u[b];if(S<s4){let t=u[S],n=e<2?i(.85,1.15,e):i(.885,.94,x);t.planet.set(r,n>0?0:1,9,l),t.swarm.set(n,0,0,0,l,d),t.planet.group.scale.setScalar(.86*a4*Math.max(.001,n))}if(e<2)return null;let w=_(b,x),T=c(1.42,-.95,w);C.planet.group.scale.setScalar(.86*a4),C.planet.set(r,w,T,l);{let e=t(x,b),n=e.cam>0?1:i(.45,.9,C.film.reach(x));C.swarm.set(.12+.88*n,w,e.before<1?1:.35,i(.925,.995,x),l,d*(e.dim>.98?.4:1))}if(!C.ready||!C.film.any||w<=0||y&&y.b===b&&y.f>.55)return null;let E=t(x,b);return C.group.visible=!0,C.board.tick(E),C.group.updateMatrixWorld(!0),g?C.film.shade.set(g[0],g[1]):C.film.shade.set(-2,-1),C.film.show(x,h4.copy(o.position).sub(C.place).divideScalar(a4),w>=1?-9:T,y&&y.b===b,E,s,a.matches?1:v),{id:C.id,board:C.board,st:E,place:C.place}},pose(e,t,n,r,a,o,s,c){let l=u4(e),[u,d]=l4(e);if(!l)return v(u,d,t,n,r,a,o);let{b:f,f:p}=l;f<0?(y.pos.copy(s),y.look.copy(c)):v(f,Math.min(e-2-f,.999),t,y,r,a,o),f<s4-1?v(f+1,Math.max(0,e-2-f-1),t,b,r,a,o):(b.pos.copy(d4[s4]).add(h4.set(0,0,10)),b.look.copy(b.pos).add(h4.set(0,0,-20))),n.cam=0;let m=i(0,1,p),h=1-m;return x.copy(y.pos).lerp(b.pos,.16).add(h4.set(0,f<0?2.6:5.6,0)),S.copy(b.pos).lerp(y.pos,.3).add(h4.set(0,f<s4-1?2.4:0,0)),n.pos.set(0,0,0).addScaledVector(y.pos,h*h*h).addScaledVector(x,3*h*h*m).addScaledVector(S,3*h*m*m).addScaledVector(b.pos,m*m*m),n.look.copy(y.look).lerp(b.look,i(0,.62,p)),n}}}var h4=new Y,g4={transparent:!0,depthWrite:!1,blending:2,side:2},_4=1.95,v4=.9;function y4(e){let t=new Ci,n={uTime:e,uA:{value:0},uB:{value:0},uC:{value:0},uOn:{value:0},uFocus:{value:new Y(1,1,1)}},a=r(5),o=(e,r,i,a={},o=3)=>{let s=new ac(e,new du({...g4,uniforms:{...n,...a},vertexShader:r,fragmentShader:i}));return s.frustumCulled=!1,s.renderOrder=o,t.add(s),s},s=(e,t,n,r)=>{for(let i=0;i<4;i++){let a=o(new gl(.4*t,.4*t,.15*t,64,1),`varying vec3 vN, vV; varying vec2 vU; varying float vK; void main(){ vU = uv; vK = abs(normal.y); vec4 p = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix*p; }`,`varying vec3 vN, vV; varying vec2 vU; varying float vK; uniform float uTime, uOn; void main(){ float f = pow(1.-abs(dot(vN,vV)),2.), d; vec2 q = vU*2.-1.; if(vK > .5) d = smoothstep(.90,.97,length(q))*.9+.05; else d = smoothstep(.12,.0,min(vU.y,1.-vU.y))*.8+.10+step(.62,fract(vU.x*22.+uTime*${(.1+i*.05).toFixed(2)}))*step(abs(vU.y-.5),.14)*.75; gl_FragColor = vec4(vec3(${n.join(`,`)})*(d+f*.30)*${r.toFixed(2)}*uOn,1.); }`);a.position.y=(i-1.5)*.205*t,e.add(a)}},c=new Ci;s(c,1,xv,.9),t.add(c);let l=(e,t,n)=>{let r=new El(e,t),i=r.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3+e%3]=1;return r.setAttribute(`aB`,new po(a,3)),o(r,`attribute vec3 aB; varying vec3 vB, vP, vN, vV; void main(){ vB = aB; vP = position; vec4 p = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normalize(position)); vV = normalize(-p.xyz); gl_Position = projectionMatrix*p; }`,`varying vec3 vB, vP, vN, vV; uniform float uTime, uOn, uA; uniform vec3 uFocus, uHit[4]; void main(){ float g = ${n?`uA`:`1.`}, y = vP.y/${e.toFixed(2)}*.5+.5; if(y > g*1.04) discard; vec3 w = fwidth(vB); float m = min(min(vB.x/w.x,vB.y/w.y),vB.z/w.z), l = 1.-smoothstep(.3,1.5,m), f = pow(1.-abs(dot(vN,vV)),2.6); vec3 c = ${n?`vec3(.10,.62,1.)`:`vec3(.12,.30,.48)`}; float edge = exp(-abs(y-g*1.02)*30.)*step(g,.995), hit = 0.;
        ${n?`for(int i=0;i<4;i++){ float t = fract(uTime*.31+float(i)*.25), d = distance(normalize(vP),uHit[i]); hit += smoothstep(.10,.0,abs(d-t*.9))*(1.-t)*(1.-t)+exp(-d*d*90.)*(1.-t); }`:``}
        gl_FragColor = vec4((c*(l*(.16+.5*f)+f*.34+edge*(.5+l))+vec3(1.,.42,.10)*hit*(.35+l*1.4)*smoothstep(.9,1.,g))*uOn*${n?`uFocus.x`:`.9`},1.); }`,n?{uHit:{value:u}}:{})},u=[[-.8,.42,.42],[-.62,-.5,.6],[.3,.86,.42],[.78,-.18,.6]].map(e=>new Y(...e).normalize()),d=l(_4,3,!0),f=[[4.35,1.25,-4.2,.62],[3.9,-2.3,-3.6,.52],[-4.1,-4.2,-5.2,.5]].map(([e,n,r,i])=>{let a=new Ci,o=l(_4*.8,2,!1);return a.add(o),s(a,1.1,[.1,.34,.52],.55),a.scale.setScalar(i),a.position.set(e,n,r),t.add(a),a}),p=o(new tu(1.2100000000000002,1.4900000000000002,160,1),`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,`varying vec3 vP; uniform float uTime, uOn, uB; uniform vec3 uFocus; void main(){ float r = length(vP.xy), a = atan(vP.y,vP.x)/6.28318+.5, n = a*12., i = floor(n), x = fract(n), y = (r-${1.2100000000000002.toFixed(2)})/.28; if(a > uB*1.01) discard;
      float open = step(.5,fract(sin(i*12.7)*43.7)), gap = smoothstep(.0,.03,x-.05)*smoothstep(.0,.03,.95-x), fx = fwidth(n)*1.4, fy = fwidth(y)*1.4, bx = min(x-.05,.95-x), by = min(y,1.-y); float line = max(1.-smoothstep(0.,fx,bx),1.-smoothstep(0.,fy,by))*gap;
      float bars = step(.55,fract(x*9.))*step(.18,y)*step(y,.82)*(1.-open), pass = open*smoothstep(.10,.0,abs(y-fract(uTime*.5+i*.37)))*smoothstep(.35,.0,abs(x-.5)); vec3 c = mix(vec3(1.,.50,.10),vec3(.05,1.,.45),open);
      gl_FragColor = vec4(c*(line*1.15+gap*(.07+.10*open)+bars*.34+pass*.9)*uOn*uFocus.y,1.); }`);p.rotation.x=-1.12;let m=o(new gl(v4,v4,.44,160,1,!0),`varying vec2 vU; varying float vF; void main(){ vU = uv; vec3 n = normalize(normalMatrix*normal); vF = n.z; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,`varying vec2 vU; varying float vF; uniform float uTime, uOn, uC; uniform vec3 uFocus; float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
      void main(){ float rows = 5., head = fract(uTime*.045), row = floor(vU.y*rows), y = fract(vU.y*rows), age = fract(head-vU.x+1.), col = floor(vU.x*110.), word = step(.24,h(vec2(floor(col/5.),row)))*step(.16,h(vec2(col,row+7.))), ink = word*smoothstep(.22,.30,y)*smoothstep(.70,.62,y)*step(.22,fract(vU.x*110.)); float vis = step(age,uC*1.001), fresh = exp(-age*22.); 
      float edge = smoothstep(.035,.0,min(vU.y,1.-vU.y))*.5; gl_FragColor = vec4(vec3(.55,.82,1.)*(ink*(.42+2.*fresh)+edge+.03+fresh*.35)*vis*uOn*uFocus.z*mix(.35,1.,smoothstep(-.2,.3,vF)),1.); }`);m.rotation.x=.14;let h=new Float32Array(1680);for(let e=0;e<1680;e++)h[e]=a();let g=new ns;g.setAttribute(`position`,new po(new Float32Array(1260),3)),g.setAttribute(`aS`,new po(h,4));let _=new cl(g,new du({...g4,uniforms:{...n,uRatio:{value:1},uHit:{value:u}},vertexShader:`attribute vec4 aS; uniform float uTime, uRatio, uA, uB; uniform vec3 uHit[4]; varying vec3 vC; varying float vL;
      void main(){ float own = step(aS.x,.42), t = fract(uTime*(.07+.05*aS.y)+aS.z); vec3 d, p; float r;
        if(own > .5){ float a = floor(aS.w*5.)*1.2566+.4+aS.y*.22; d = normalize(vec3(cos(a),.22*sin(a*2.)+.10,sin(a))); r = mix(4.6,.34,t); p = d*r; p.y *= smoothstep(.3,3.,r); vC = vec3(.10,1.,.50); vL = smoothstep(0.,.12,t)*smoothstep(1.,.92,t); }
        else { d = normalize(uHit[int(aS.w*3.99)]+(aS.xyz-.5)*.26); float k = min(t*1.6,1.), b = max(0.,t*1.6-1.); r = mix(5.2,${1.97.toFixed(2)},k)+b*1.6*uA; p = d*r+cross(d,vec3(.2,1.,.3))*b*b*1.8; if(uA < .95 && k >= 1.) p = d*mix(${_4.toFixed(2)},.4,b); vC = vec3(1.,.45,.12); vL = smoothstep(0.,.1,t)*(1.-b*1.6); }
        vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; gl_PointSize = uRatio*clamp(26./-mv.z,2.,7.)*(.6+.8*aS.y); }`,fragmentShader:`varying vec3 vC; varying float vL; uniform float uOn; void main(){ float d = length(gl_PointCoord-.5)*2.; if(d > 1.) discard; gl_FragColor = vec4(vC*(pow(1.-d,2.)*.9+pow(1.-d,6.)*2.)*vL*uOn,1.); }`}));return _.frustumCulled=!1,_.renderOrder=4,t.add(_),{group:t,tags:[{id:`a`,x:0,y:2.11,z:0,at:0,align:`c sky`},{id:`b`,x:0,y:-.84,z:1.22,at:1,align:`c mint`},{id:`c`,x:0,y:.6,z:0,at:2,align:`c ice`},{id:`o`,x:4.35,y:.3,z:-4.2,at:0,align:`c axis`}],tick(e,r,a){let o=i(-.06,.04,e)*(1-i(.8,.92,e));if(t.visible=o>.01,!t.visible)return null;let s=i(.02,.17,e),l=i(.24,.38,e),u=i(.45,.6,e),h=e<.23?0:e<.44?1:e<.64?2:3;n.uOn.value=o,n.uA.value=s,n.uB.value=l,n.uC.value=u;let g=[0,1,2].map(e=>h===3||h===e?1.12:.5);return n.uFocus.value.lerp(new Y(...g),.12),_.material.uniforms.uRatio.value=a,c.rotation.y=r*.12,d.rotation.y=0,p.rotation.z=r*.05,m.rotation.y=-r*.06,f.forEach((e,t)=>{e.rotation.y=r*.05*(t%2?1:-1)}),{on:o,step:h,shown:[s,l,u]}}}}var b4=1.2,x4=[32,20],S4=(e,t)=>({up:i(.24,.42,e)*(1-i(.87,.985,e)),fly:i(.31,.5,e)*(1-i(.86,.95,e)),k:n((e-.42)/.36),fade:i(.4,.46,e)*(1-i(.86,.91,e)),flip:t?0:i(.88,1,e)}),C4=[[0,0,.84],[0,0,.84],[0,0,.84],[.3,-.2,1.16],[0,0,.84],[0,0,.84]],w4=-.36,T4=-.04,E4=(e,t,n)=>{let[r,i,a]=C4[e];return[(t-r)*a,w4+(n-i)*a*Math.cos(b4),T4-(n-i)*a*Math.sin(b4)]},e3=(e,t)=>[e*1.6-.8,.5-t],t3=(e,[t,n,r,i],a)=>{let o=Math.max(1,Math.round(Math.sqrt(a*r*1.6/i))),s=Math.ceil(a/o),c=C4[e][2];return Array.from({length:a},(a,l)=>({p:E4(e,...e3((t+r*(l%o+.5)/o)/100,(n+i*(Math.floor(l/o)+.5)/s)/100)),s:[r*.016*c/o*.92,.008,i*.01*c/s*.9]}))},n3=[(e,t)=>{let n=new ny(e,{y0:-.3,h:.76,z:0}),r=[],i=-.5,a=.4,o=.056,s=[],c=e=>.4-e*.108,l=e=>.42-e*.095;for(let e=0;e<7;e++)for(let t=0;t<8;t++)s.push({p:[i+(t%4-1.5)*(a/4),c(e)+(t>3?.25:-.25)*o,0],s:[a/4*.94,o/2*.86,.05],color:e===6?Sv:[.25,.75,.95]});n.blocks(t3(0,t,s.length),s,{arc:.7}),[[0,0],[1,1],[1,2],[2,3],[3,4],[4,5],[4,6],[5,7]].forEach(([e,t],i)=>{let a=.2+t*37%11/60,s=.3+t*53%17/90,u=.1+i*.055,d=e===1;n.box(s+a/2,l(t)-o/2,a,o,{color:xv,d:.06,at:[u+.14,u+.24],gain:d?1.7:1});for(let n=0;n<(d?4:3);n++){let i=(n-1)*.012,a=.1+.05*n;r.push({pts:[[-.3,c(e)+i,0],[-.12,c(e)+i*3,a],[.1,l(t)+i*3,a],[s-.004,l(t)+i,0]],color:d?[.45,.95,.75]:n?[.1,.62,.62]:xv,w:n?.01:.022,gain:d?1:.55,span:[u,u+.2],live:.02,start:.02,seg:40})}});let u=c(6);return n.strip([[i-a/2-.02,u-o*.8],[-.3+.02,u-o*.8],[-.3+.02,u+o*.8],[i-a/2-.02,u+o*.8],[i-a/2-.02,u-o*.8]],{color:Sv,at:[.68,.8],w:.012,dash:26,gain:1.4}),n.tag(`boq`,i-a/2,.51,.06,`l`),n.tag(`act`,.32,.51,.22,`l`),n.tag(`one`,i,c(1),.34,`c`),n.tag(`w1`,.17,l(1)+.03,.42,`c`),n.tag(`w2`,.17,l(2)-.03,.46,`c`),n.tag(`none`,-.25,u,.78,`l`),{b:n,lines:r}},(e,t)=>{let r=new ny(e,{y0:-.3,h:.76,z:0}),i=[],a=[],o=[26,21,29,18,25,22],s=[-.66,.05],l=0;o.forEach((e,t)=>{let n=.42-t*.142;Math.ceil(e/2);let o=.08+t*.05;r.box(-.24,n-.03,.17,.06,{color:Cv,d:.06,at:[o+.1,o+.2],gain:1.2});for(let e=0;e<3;e++)i.push({pts:[[s[0]+.05,s[1]+(e-1)*.02,0],[-.5,c(s[1],n,.2),.05*e],[-.42,c(s[1],n,.85),.05*e],[-.32999999999999996,n+(e-1)*.006,0]],color:e?wv:Cv,w:e?.008:.018,gain:.7,span:[o,o+.14],live:.02,start:.05,seg:36});i.push({pts:[[-.15,n,0],[-.07999999999999999,n,.02],[-.01999999999999999,n,0]],color:Cv,w:.014,gain:.7,span:[o+.14,o+.2],live:0,start:.05,seg:12});for(let t=0;t<e;t++,l++)a.push({p:[.030000000000000027+Math.floor(t/2)*.052,n+(t%2?-.026:.026),0],s:[.042,.042,.042],color:[1,.56,.14]})});let u=[];for(let e=0;e<48;e++)u.push([s[0]+(e%4-1.5)*.03,s[1]+(Math.floor(e/4)-5.5)*.034]);u.forEach(([e,t],n)=>{n%2||r.box(e+.015,t,.052,.026,{color:[.25,.75,.95],d:.05,at:[.02+n*.001,.08+n*.001],gain:.9})});let d=r.blocks(t3(1,t,a.length),a,{arc:.6,turn:[.08,1,.45]});return r.ticks.push(e=>{d.material.uniforms.uTurn.value.w=n((e.k-.66)/.3)}),r.tag(`src`,s[0]-.09,.32,.06,`l`),r.tag(`wbs`,-.24,.51,.22,`c`),r.tag(`n`,.03,.51,.12,`l`),r.tag(`wait`,.03,-.395,.3,`l`,.64),r.tag(`ok`,.03,-.395,.72,`l`),{b:r,lines:i}},(e,t,n)=>{let r=new ny(e,{y0:-.3,h:.7,z:0}),i=[-.55,-.17,.21,.57],a=[xv,wv,[.35,.8,1],Sv],o=n.cost.map(e=>Math.max(.006,e/n.cost[0]*r.h*.98)),s=.24,c=[];return r.cells(300,o,i,s,{d:.1,color:e=>a[e]}).forEach((e,t)=>{e.s[0]=s/2*.94,e.p[0]+=(t%2?.25:-.25)*s,c.push(e)}),r.blocks(t3(2,t,c.length),c,{arc:1.25}),r.strip([[-.74,r.y0],[.76,r.y0]],{at:[0,.1],w:.01,gain:.8}),i.forEach((e,t)=>{r.strip([[e-s/2-.02,r.y0],[e-s/2-.02,r.y0+.72]],{color:Cv,at:[.02,.12],w:.006,gain:.22}),r.strip([[e+s/2+.02,r.y0],[e+s/2+.02,r.y0+.72]],{color:Cv,at:[.02,.12],w:.006,gain:.22}),r.tag(`c${t}`,e,r.y0-.05,.1,`c`),r.tag(`v${t}`,e,r.y0+o[t]+.05,t<3?.34+t*.06:.62,`c`)}),r.glow(i[3],r.y0+.01,.22,{color:Sv,at:[.58,.66]}),r.tag(`left`,i[3],r.y0+.17,.72,`c`),{b:r}},(e,t,n)=>{let r=new ny(e,{y0:-.3,h:.76,z:0}),i=[];return n.map.forEach(([t,n,a,o],s)=>{let[c,l,u]=E4(3,...e3(t,n)),d=.03+(1-a)*3.5,f=.06+s*.05,p=a<.9,m=p?Tv:a<.95?Sv:xv,h=new ny(e,{z:u});for(let e of[`uK`,`uFade`,`uSy`])h.u[e]=r.u[e];h.tags=r.tags,r.group.add(h.group),i.push(h);let g=p?.105:.08,_=Math.max(1,Math.round(d/.045));for(let e=0;e<_;e++)h.box(c,l+d*e/_,g,d/_*.9,{color:m,d:g,at:[f+e/_*.16,f+e/_*.16+.08],gain:p?2.2:1.2});h.glow(c,l+.004,p?.22:.13,{color:m,at:[f,f+.06]}),o&&h.tag(o,a>.95?c-g*.8:c,l+(a>.95?.06:d+.075),f+.26,a>.95?`r`:`c`)}),r.tag(`alert`,.1,.5,.74,`c`),{b:r}},(e,t,i)=>{let{today:a,end:o,plan:s,now:l,mid:u,low:d,high:f}=i.end,p=new ny(e,{y0:-.3,h:.72,z:0,span:o+1.5}),m=e=>e/760,h=[],g=r(12),_=e=>e*e*(3-2*e),v=e=>l*(e/a*.25+.75*(e/a)**1.7),y=e=>s*_(n(e/23))**.92;p.strip([[p.x0,p.y0],[p.x1+.03,p.y0]],{at:[0,.1],w:.008,gain:.5}),p.curve(e=>m(y(e)),0,23,{color:Cv,at:[.02,.22],dash:30,w:.018,gain:.8}),p.area(e=>m(v(e)),()=>0,0,a,{color:wv,at:[.06,.26],gain:1.2}),p.curve(e=>m(v(e)),0,a,{color:[.15,.85,1],at:[.06,.26],w:.03,gain:1.2,pulse:1});let b=p.X(a),x=p.Y(m(l));for(let e=0;e<46;e++){let t=.5+(e/45-.5)*(.55+.45*g()),n=c(d,f,t),r=(g()-.5)*.62,i=p.X(o-2+g()*3),a=Math.abs(t-(u-d)/(f-d)),s=p.Y(m(n)),l=g()*.03;h.push({pts:[[b,x,0],[c(b,i,.33),c(x,s,.22+l),r*.25],[c(b,i,.68),c(x,s,.66+l),r*.7],[i,s,r]],color:t<.35?[1,.3,.14]:t<.72?[.62,.45,1]:xv,w:.011,gain:.95-a*.5,span:[.34,.66],live:.02,start:.02,end:.03,seg:44})}return h.push({pts:[[b,x,0],[c(b,p.X(o),.4),c(x,p.Y(m(u)),.42),.02],[p.X(o),p.Y(m(u)),0]],color:[.8,.7,1],w:.03,gain:1.3,span:[.44,.72],live:0,start:.01,seg:60}),p.today(a,.28,.8),p.glow(b,x,.12,{at:[.28,.32]}),p.glow(p.X(o),p.Y(m(u)),.09,{color:[.7,.55,1],at:[.72,.76]}),p.tag(`plan`,p.X(20.5),p.Y(m(s))+.06,.24,`c`),p.tag(`now`,b-.03,x+.055,.3,`r`),p.tag(`mid`,p.X(o)-.02,p.Y(m(u))+.075,.76,`r`),p.tag(`high`,p.X(o)+.03,p.Y(m(f))+.045,.64,`r`),p.tag(`low`,p.X(o)+.03,p.Y(m(d))-.05,.64,`r`),{b:p,lines:h}},(e,t)=>{let r=new ny(e,{y0:-.3,h:.8,z:.16}),i=[],a=-.13,o=.52,s=.72,l=-.32,u=(e,t,n,r,u,d=[1,.62,.2])=>{for(let f=0;f<u;f++)i.push({p:[a+c(t,n,(f+.5)/u)*o,l+e*s,.16],s:[(n-t)*o/u*.86,r*s,.03],color:d})};u(.91,-.4,.1,.045,5);for(let e=0;e<2;e++)u(.76-e*.13,-.4,.4,.085,3);for(let e=0;e<4;e++)u(.5-e*.045,-.4,[.4,.33,.38,.05][e],.02,14);[.05,.08,.07,.11,.13,.12,.16,.19].forEach((e,t)=>i.push({p:[a+(-.35+t*.1)*o,l+(.05+e/2)*s,.16],s:[.034,e*s,.03],color:[1,.62,.2]}));let d=r.blocks(t3(5,t,i.length),i,{arc:.8,turn:[.42,.85,1]});r.ticks.push(e=>{d.material.uniforms.uTurn.value.w=n((e.k-.44)/.22)});let f=(t,n,i,a,o,s,c,l,u,d={})=>{let f=new ny(e,{z:a});for(let e of[`uK`,`uFade`,`uSy`])f.u[e]=r.u[e];return r.group.add(f.group),f.box(n,i,o,s,{color:c,d:.012,at:l,gain:u,...d}),f};f(r,a,l,.15,o,s,[.3,.62,.9],[.02,.14],.55);for(let e=1;e<7;e++){let t=f(r,a+e*.105,l+.012*e,.15-e*.12,o,s,[.2,.62,.95],[.62+e*.03,.72+e*.03],.5-e*.05);for(let n=0;n<5;n++)t.strip([[a+e*.105-o*.4,l+s*(.88-n*.1)],[a+e*.105+o*(n%2?.25:.4),l+s*(.88-n*.1)]],{color:Cv,at:[.7+e*.03,.76+e*.03],w:.008,gain:.3})}let p=-.2264,m=Array.from({length:61},(e,t)=>[.025999999999999995+Math.sin(t/60*6.2832)*.075,p+Math.cos(t/60*6.2832)*.075]);return r.round(r.strip(m,{color:xv,at:[.44,.58],w:.02,gain:1.5,dz:.03,order:8}),p),r.round(r.strip([[-.006000000000000005,p],[.017999999999999995,-.2524],[.06199999999999999,-.1964]],{color:[.8,1,.9],at:[.56,.62],w:.018,gain:1.6,dz:.03,order:9}),p),r.tag(`draft`,a-o/2,.46,.1,`l`,.5),r.tag(`done`,a-o/2,.46,.6,`l`),r.tag(`old`,.53,-.36,.84,`c`),{b:r}}];async function r3(e,{files:t,spots:r,figures:a,small:o}){let s=new Ci,l={uTime:e,uA:{value:null},uB:{value:null},uUp:{value:0},uFlip:{value:0},uTop:{value:.93},uSpot:{value:new hr},uHot:{value:0},uOn:{value:1},uEdge:{value:new J(-9,-8)}},u=new cc(new Uint8Array([4,14,26,255]),1,1);u.needsUpdate=!0,l.uA.value=l.uB.value=u;let[d,f]=x4,p=new wd,h=new eu(1,1),_=new Float32Array(d*f*2);p.index=h.index,p.setAttribute(`position`,h.attributes.position);for(let e=0;e<d*f;e++)_.set([e%d,Math.floor(e/d)],e*2);p.setAttribute(`aC`,new lc(_,2)),p.instanceCount=d*f;let v=new ac(p,new du({uniforms:l,side:2,transparent:!0,depthWrite:!1,depthTest:!1,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:213,blendDstAlpha:205,blendAlpha:.32,vertexShader:`attribute vec2 aC; uniform float uFlip, uTime; varying vec2 vS, vL; varying float vT, vB, vX; float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
      void main(){ vec2 n = vec2(${d}.,${f}.); float d = (aC.x/n.x*.62+aC.y/n.y*.22+h(aC)*.16), t = clamp(uFlip*1.55-d*.55*1.0,0.,1.); t = t*t*(3.-2.*t); float a = 3.14159*t; vB = step(.5,t); vT = sin(a);
        vec2 l = position.xy*(1.-.06*vT); vL = position.xy; vec2 c = (aC+.5)/n; float s = vB > .5 ? -1. : 1.; vS = c+vec2(position.x,position.y*s)/n; vec3 p = vec3(vec2((c.x-.5)*1.6,c.y-.5)+vec2(l.x*1.6/n.x,l.y/n.y*cos(a)),l.y/n.y*sin(a)+vT*.10*(.4+h(aC.yx))); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); vX = gl_Position.x/gl_Position.w; }`,fragmentShader:`uniform sampler2D uA, uB; uniform vec2 uEdge; varying float vX; uniform float uUp, uTop, uHot, uTime, uOn; uniform vec4 uSpot; varying vec2 vS, vL; varying float vT, vB; ${m}
      void main(){ vec3 c = undo(vB > .5 ? texture2D(uB,vS).rgb : texture2D(uA,vS).rgb); vec2 e = .5-abs(vL), w = fwidth(vL); float line = 1.-smoothstep(.4,1.8,min(e.x/w.x,e.y/w.y)); float up = uUp*(1.-vT*.5);
        c *= mix(1.,.24,up)*(1.-.45*vT); c = mix(c,c*vec3(.55,.95,1.05),up); vec2 p = vec2(vS.x,1.-vS.y), q = abs(p-uSpot.xy-uSpot.zw*.5)-uSpot.zw*.5; float in1 = step(max(q.x,q.y),0.), fr = smoothstep(.006,.0,abs(max(q.x,q.y))); 
        c += vec3(.05,.75,.42)*(line*(.05*up+.55*vT))+vec3(.06,1.,.48)*uHot*(in1*clamp(.012/max(uSpot.z*uSpot.w,.001),.03,.20)*(.7+.3*sin(uTime*5.))+fr*.8); vec2 b = min(vS,1.-vS); float rim = smoothstep(.006,.0,min(b.x,b.y)); c += vec3(.10,.75,.60)*rim*up*.7;
        gl_FragColor = vec4(c,uOn*mix(1.,.90,up)*smoothstep(uEdge.x,uEdge.y,vX)); }`}));v.frustumCulled=!1,v.renderOrder=2,s.add(v);let y=[];for(let[t,n]of n3.entries()){await g();let{b:i,lines:o}=n(e,r[t],a);if(y.push(i),o){let t=_v(o,e,40);i.group.add(t.mesh),i.ticks.push(e=>{t.u.uGrow.value=e.k*1.02,t.u.uFade.value=e.fade,t.mesh.visible=e.fade>.01&&e.k>0})}s.add(i.group)}let b=t.map(()=>null),x=!1,S=[],C=async()=>{if(!x){x=!0;for(let[e,n]of t.entries())try{let t=await createImageBitmap(await(await fetch(n,{priority:`low`})).blob(),{imageOrientation:`flipY`,colorSpaceConversion:`none`});S.push([e,t])}catch{}}},w=new ri,T=new Y,E=new Tn,O=0;return{group:s,charts:y,load:C,get ready(){return b.every(Boolean)},upload(e){if(!S.length)return;let[t,n]=S.shift(),r=new mr(n);r.flipY=!1,r.generateMipmaps=!0,r.minFilter=D,r.anisotropy=o?4:8,r.needsUpdate=!0,e.initTexture(r),b[t]=r,n.close()},tick(e,t,a,o,u,d,f,p){let m=Math.min(5,Math.floor(e)),h=e-m,g=S4(h,m===5),_=t.width*d/1.6,x=g.up;if(!b[m])return s.visible=!1,null;s.visible=!0;let S=c(t.left+t.width/2,(a.l+a.r)/2,x),C=c(t.top+t.height/2,(a.t+a.b)/2,x);s.position.set((S-o/2)*d,(u/2-C)*d,0),s.scale.setScalar(_);let D=n((a.b-a.t)/(t.width/1.6)/1.12,.8,1.6),k=Math.min(1,(a.r-a.l)/t.width);s.scale.setScalar(c(_,_*k,x));let[A,j,M]=C4[m],N=c(1,M,x);w.set(-1.2*x,0,0),v.quaternion.setFromEuler(w),v.scale.setScalar(N),v.position.set(-A*M*x,(w4*D-j*M*Math.cos(b4))*x,(T4+j*M*Math.sin(b4))*x);let ee=e=>e/o*2-1;a.l>100?l.uEdge.value.set(ee(a.l-40),ee(a.l+14)):l.uEdge.value.set(-9,-8),l.uA.value=b[m],l.uB.value=b[m+1]||b[m],l.uUp.value=x,l.uFlip.value=g.flip;let P=r[m];return l.uSpot.value.set(P[0]/100,P[1]/100,P[2]/100,P[3]/100),l.uHot.value=i(.2,.3,h)*(1-i(.42,.52,h)),y.forEach((e,t)=>{e.group.visible=!1,t===m&&(g.fly>0||g.fade>0)&&(e.stretch(D),e.tick(g),e.group.visible=!0)}),O=x*(.3*(.62-h)+p.x*.16),E.setFromEuler(w.set(-x*(.1+p.y*.06),O,0,`YXZ`)),T.copy(s.position),f.position.sub(T).applyQuaternion(E).add(T),f.quaternion.premultiply(E),f.updateMatrixWorld(),{i:m,st:g,up:x,rest:x<.002&&g.flip<.002,board:y[m],scale:s.scale.x,place:s.position,sy:D}}}}var i3=[[.36,.6],[.97,1.24],[1.97,2.24],[2.95,3.22]],a3=-.62,o3=[2.75,3.75,2.75,3.1],s3=[2,1.85,1.95,1.9],c3=(e,t,n)=>[e*Math.cos(a3)+n*Math.sin(a3),t,-e*Math.sin(a3)+n*Math.cos(a3)],l3={transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2},u3={ice:0,mint:1,gold:2,sky:3,white:4,SPIN:10},d3=[[.5,.74],[-.17,.42],[-.73,.42]],f3=-1.2;async function p3(e,{figures:t,font:a,small:o}){let s=o?9e3:18e3,l=r(31),u=e=>(l()-.5)*e,d=new Ci,f=new Ci,p=()=>{let e=l()*6.2832,t=l()*2-1,n=Math.sqrt(1-t*t);return[Math.cos(e)*n,t,Math.sin(e)*n]},m=()=>{let e=.6,t=()=>(Math.floor(l()*6)/5-.5)*2*e,n=[t(),t(),t()],r=l();if(r<.72)n[Math.floor(l()*3)]=(l()-.5)*2*e;else for(let e=0;e<3;e++)n[e]+=u(.035);return[...n,(r<.72?u3.sky:l()<.7?u3.ice:u3.mint)+u3.SPIN]};await document.fonts.load(`600 100px ${a}`).catch(()=>{});let h=document.createElement(`canvas`),_=h.getContext(`2d`,{willReadFrequently:!0}),v=[];h.width=900,h.height=200,t.forEach((e,t)=>{_.clearRect(0,0,900,200),_.font=`600 130px ${a}`,_.textBaseline=`middle`,_.fillText(e,4,104);let n=_.getImageData(0,0,900,200).data,[r,i]=d3[t],o=i/130,s=[];for(let e=0;e<200;e+=2)for(let i=0;i<900;i+=2)n[(e*900+i)*4+3]>128&&s.push([f3+i*o,r-(e-104)*o,o*2,[u3.mint,u3.ice,u3.gold][t]]);v.push(s)});let y=v.map((e,t)=>e.length*d3[t][1]**1.3),b=y.reduce((e,t)=>e+t,0),x=e=>{let t=e/s*b,n=0;for(;n<2&&t>y[n];)t-=y[n++];let[r,i,a,o]=v[n][Math.floor(l()*v[n].length)];return[r+u(a),i+u(a),u(.07),o]},S=()=>{let e=l(),t,n;if(e<.34){let e=l()*6.2832,r=.84+u(.05);t=[u(.06),Math.sin(e)*r,Math.cos(e)*r],n=u3.ice}else if(e<.5){let e=l()*6.2832,r=Math.sqrt(l())*.8;t=[u(.01),Math.sin(e)*r,Math.cos(e)*r],n=u3.sky}else if(e<.78){let e=()=>(Math.floor(l()*5)/4-.5)*.56,r=[e(),e(),e()];r[Math.floor(l()*3)]=u(.56),t=[r[0]-1.45,r[1],r[2]],n=u3.mint}else{let e=p(),r=.3*(.94+l()*.1);t=[e[0]*r+1.42,e[1]*r,e[2]*r],n=l()<.5?u3.white:u3.ice}return[...c3(...t),n]},C=()=>{let e=l();if(e<.5){let e=p(),t=Math.sin(e[0]*5+1)*Math.sin(e[1]*6)*Math.sin(e[2]*5+2),n=.56+t*.1+u(.02);return[e[0]*n,e[1]*n,e[2]*n,(t>.12?u3.mint:u3.ice)+u3.SPIN]}if(e<.64){let e=p(),t=.22*l()**.4;return[e[0]*t,e[1]*t,e[2]*t,u3.white+u3.SPIN]}let t=l()<.5,n=(t?1:-1)*(.16+l()*(Math.PI-.32)),r=.86+u(.06);return[-Math.sin(n)*r,Math.cos(n)*r,u(.09),t?u3.white:u3.sky]},w=[[-.02,.5,.42,1],[.22,.28,.4],[.36,.06,.46,1],[.58,-.16,.42],[.74,-.38,.4,1],[.92,-.6,.44]],T=w.filter(e=>!e[3]),E=()=>{let e=l();if(e<.62){let[e,t,n]=T[Math.floor(l()*T.length)];return l()<.5?[e+l()*n,t+(l()<.5?.052:-.052),u(.05),u3.sky]:[e+l()*n,t+u(.1),u(.05),u3.ice]}return e<.86?[-.12+Math.floor(l()*10)*.168,-.78+l()*1.5,-.08,u3.sky]:[-.12+l()*1.52,.72+u(.01),-.08,u3.ice]},D=new ns,O=new Float32Array(s*4);D.setAttribute(`position`,new po(new Float32Array(s*3),3));for(let e=0;e<s*4;e++)O[e]=l();D.setAttribute(`aS`,new po(O,4));for(let[e,t]of[m,x,S,C,E].entries()){await g();let n=new Float32Array(s*4);for(let e=0;e<s;e++)n.set(t(e),e*4);D.setAttribute(`aP${e}`,new po(n,4))}let k={uTime:e,uM:{value:new hr},uOn:{value:0},uIn:{value:0},uPx:{value:2},uDim:{value:1},uEnd:{value:0},uTone:{value:[Cv,xv,Sv,wv,[.9,.97,1]].map(e=>new Y(...e))}},A=new cl(D,new du({...l3,uniforms:k,vertexShader:`attribute vec4 aP0, aP1, aP2, aP3, aP4, aS; uniform float uTime, uIn, uPx, uEnd; uniform vec4 uM; uniform vec3 uTone[5]; varying vec3 vC; varying float vL;
      vec3 turn(vec4 q){ if(q.w < 9.5) return q.xyz; float a = uTime*.22; return vec3(q.x*cos(a)+q.z*sin(a),q.y,-q.x*sin(a)+q.z*cos(a)); } vec3 tone(float w){ return uTone[int(mod(w,10.)+.5)]; }
      void main(){ vec4 e = clamp(uM*1.55-aS.x*.55,0.,1.); e = e*e*(3.-2.*e); vec3 p = turn(aP0), c = tone(aP0.w); float wave = (1.-e.x)*pow(max(0.,sin(p.x*4.+p.y*3.+p.z*2.-uTime*4.)),10.);
        p = mix(p,turn(aP1),e.x); c = mix(c,tone(aP1.w),e.x); p = mix(p,turn(aP2),e.y); c = mix(c,tone(aP2.w),e.y); p = mix(p,turn(aP3),e.z); c = mix(c,tone(aP3.w),e.z); p = mix(p,aP4.xyz,e.w); c = mix(c,tone(aP4.w),e.w);
        float go = dot(sin(3.14159*e),vec4(1.)), k = e.z*(1.-e.w); p *= 1.+k*.03*sin(uTime*2.2-length(p)*9.); vec3 s = vec3(sin(p.y*4.+aS.y*6.+uTime*.6),cos(p.z*4.+aS.z*6.-uTime*.5),sin(p.x*4.+aS.w*6.)); p += go*(s*.20+vec3(-p.y,p.x,0.)*.45+(aS.yzw-.5)*.25);
        float z = clamp(uEnd*1.5-aS.x*.5,0.,1.); z = z*z*(3.-2.*z); float an = aS.y*6.2832+uTime*.25, rr = .40*(aS.w < .6 ? 1. : sqrt(aS.z)), disc = floor(aS.x*4.), lv = aS.w < .6 ? (aS.z-.5) : (aS.w < .8 ? -.5 : .5); p = mix(p,vec3(cos(an)*rr,(disc-1.5)*.205+lv*.15,sin(an)*rr),z)+sin(3.14159*z)*(s*.25+vec3(-p.y,p.x,0.)*.5); c = mix(c,uTone[1],z); go += sin(3.14159*z);
        float far = 1.-uIn; p += far*far*((aS.yzw-.5)*vec3(7.,4.,4.)+vec3(-1.5,0.,1.)); vC = c*(1.+wave*2.6+go*.5)+vec3(.8,1.,.95)*wave*.5; vL = .55+.75*aS.y+.35*sin(uTime*(1.+2.*aS.z)+aS.w*40.);
        vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; gl_PointSize = uPx*(.75+.7*aS.z)*(8.4/-mv.z); }`,fragmentShader:`varying vec3 vC; varying float vL; uniform float uOn, uDim; void main(){ float d = length(gl_PointCoord-.5)*2.; if(d > 1.) discard; gl_FragColor = vec4(vC*vL*uOn*uDim*smoothstep(1.,.25,d),1.); }`}));A.frustumCulled=!1,A.renderOrder=4,d.add(A,f);let j=new Ci,M=Array.from({length:49},(e,t)=>[0,Math.sin(t/48*6.2832)*.92,Math.cos(t/48*6.2832)*.92]),N=[new hr,new hr],ee={uTime:e,uOn:{value:0},uHit:{value:N}};j.rotation.y=a3,f.add(j);let P=new ac(new hl(.92,72),new du({...l3,uniforms:ee,vertexShader:`varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vP; uniform float uTime, uOn; uniform vec4 uHit[2]; float hex(vec2 p){ p = abs(p); return max(dot(p,vec2(.5,.8660254)),p.x); }
      void main(){ vec2 r = vec2(1.,1.7320508), q = vP*9., a = mod(q,r)-r*.5, b = mod(q-r*.5,r)-r*.5, c = dot(a,a) < dot(b,b) ? a : b, id = q-c; float e = .5-hex(c), w = fwidth(e)*1.5, line = smoothstep(.05+w,.02,e), R = length(vP), glow = 0.; for(int i = 0; i < 2; i++){ float d = distance(id/9.,uHit[i].xy), t = uHit[i].z; glow += (exp(-d*d*40.)*exp(-t*3.)+smoothstep(.09,.0,abs(d-t*.8))*exp(-t*3.5))*uHit[i].w; }
        float tw = .5+.5*sin(uTime*1.3+dot(id,vec2(1.7,2.9))); vec3 col = vec3(.10,.55,1.)*(line*(.16+.16*tw)+.025)+vec3(1.,.42,.10)*glow*(.25+line*1.5); gl_FragColor = vec4(col*smoothstep(1.,.55,R/.92*.8)*uOn,1.); }`}));P.rotation.y=Math.PI/2,P.renderOrder=3,P.frustumCulled=!1,j.add(P);let te=[.48,.16,-.16,-.48],ne=[.66,-.66],re=[{pts:M,color:[.35,.8,1],w:.055,gain:1.1,live:0,start:.001,seg:120}],ie=(e,t)=>[c(-1.42,1.4,t),e*Math.sin(Math.min(1,.1+t*.95)*Math.PI)**.8,.1*Math.sin(t*6)],F=(e,t)=>{let r=Math.min(1,t/.55),i=n((t-.55)/.45);return i<=0?[c(-1.42,-.05,r),e*(.62+.38*r),0]:[-.05-i*.75,e+Math.sign(e)*i*i*.32,i*.35]};te.forEach(e=>{for(let t=0;t<2;t++)re.push({pts:Array.from({length:13},(n,r)=>{let i=ie(e,r/12);return[i[0],i[1]+t*.02,i[2]]}),color:xv,w:t?.012:.026,gain:t?.4:.6,live:.03,start:.1,end:.12,seg:70})}),ne.forEach(e=>re.push({pts:Array.from({length:9},(t,n)=>F(e,n/8*.55)),color:Sv,w:.024,gain:.55,live:.02,start:.1,end:.02,seg:50}));let I=_v(re,e,60);j.add(I.mesh);let L=[],R=e=>Array.from({length:25},(t,n)=>{let r=e*(.16+n/24*(Math.PI-.32));return[-Math.sin(r)*.86,Math.cos(r)*.86,0]});L.push({pts:R(1),color:[.85,.95,1],w:.06,gain:.9,live:0,start:.02,end:.02,seg:80},{pts:R(-1),color:[.15,.55,1],w:.06,gain:1.3,live:0,start:.02,end:.02,seg:80}),[[.55,xv],[.02,Cv],[-.5,Sv]].forEach(([e,t])=>{for(let n=0;n<5;n++)L.push({pts:[[-1.3,e+u(.03),.05],[-1,e+u(.1),.12+u(.1)],[-.62,e*.55+u(.1),.2],[-.12,e*.12+u(.05),.12],[0,0,0]],color:t,w:n?.012:.034,gain:n?.5:.9,span:[0,.42],live:.05,start:.06,end:.1,seg:60})});for(let e=0;e<16;e++){let t=(e/15-.5)*2;L.push({pts:[[0,0,0],[t*.22,-.4,.18],[t*.75,-.8,.22],[t*1.25,-1.12,.12]],color:e%3?[1,.62,.2]:[1,.85,.55],w:e%4?.014:.03,gain:.55,span:[.45,.85],live:.05,start:.05,end:.35,seg:50})}let z=_v(L,e,60);f.add(z.mesh);let B=new ny(e,{y0:-.8,h:1.6,z:.02}),ae=-1.22,oe=[.5,.16,-.18,-.52],se=(e,t,n,r)=>Array.from({length:48},(i,a)=>({p:[e+(a%16+.5)*(n/16),t+(Math.floor(a/16)-1)*.036,.02],s:[n/16*.86,.03,.05],color:r})),ce=[1,.58,.16],le=[],ue=[];[0,1,3].forEach((e,t)=>{let[n,r,i]=w.filter(e=>e[3])[t];le.push(...se(ae,oe[e],.52,ce)),ue.push(...se(n,r,i,ce))});let de=B.blocks(le,ue,{arc:.55,turn:[.08,1,.45],ready:!0});B.ticks.push(e=>{de.material.uniforms.uTurn.value.w=n(e.fly*1.12)});let fe=se(ae,oe[2],.52,ce),pe=new ny(e,{z:.02}),me=pe.blocks(fe,fe.map(({p:e,s:t})=>({p:[e[0]+u(.5)-.05,-1.05+u(.3),u(.6)],s:t.map(e=>e*.4),color:ce})),{arc:.12,turn:[1,.16,.08],ready:!0});pe.ticks.push(e=>{me.material.uniforms.uTurn.value.w=n((e.k-.52)/.12)}),f.add(B.group,pe.group),oe.forEach((e,t)=>{let n=-1.26,r=-.6599999999999999;B.strip([[n,e-.085],[r,e-.085],[r,e+.085],[n,e+.085],[n,e-.085]],{color:Sv,at:[.02+t*.03,.12+t*.03],w:.01,dash:34,gain:1.1})}),w.filter(e=>e[3]).forEach(([e,t,n],r)=>B.strip([[e-.02,t-.075],[e+n+.02,t-.075],[e+n+.02,t+.075],[e-.02,t+.075],[e-.02,t-.075]],{color:Cv,at:[.1+r*.03,.22+r*.03],w:.009,dash:30,gain:.6}));let he=-.4,ge=Array.from({length:61},(e,t)=>[he+Math.sin(t/60*6.2832)*.15,-.02+Math.cos(t/60*6.2832)*.15]);B.strip(ge,{color:xv,at:[.22,.36],w:.03,gain:1.5,order:8}),B.strip([[-.465,-.02],[-.41800000000000004,-.072],[-.325,.045]],{color:[.8,1,.9],at:[.34,.42],w:.028,gain:1.6,order:9}),B.strip([[-.62,oe[2]+.05],[-.52,oe[2]-.05]],{color:Tv,at:[.62,.66],w:.022,gain:1.6,order:9}),B.strip([[-.52,oe[2]+.05],[-.62,oe[2]-.05]],{color:Tv,at:[.66,.7],w:.022,gain:1.6,order:9});let _e=(e,t,n,r=0,i=`c`,a=9,o=0)=>({id:e,x:t,y:n,z:o,at:r,align:i,until:a}),ve=c3(-1.45,0,0),ye=c3(1.42,0,0),be=[...te.map((e,t)=>({..._e(`c${t}`,0,0),y0:e,off:[0,.52,.26,.78][t],pass:1})),...ne.map((e,t)=>({..._e(`x${t}`,0,0),y0:e,off:[.13,.65][t],hit:t}))],xe=[[_e(`calc`,0,-1,.1,`c`,.36),...d3.map(([e,t],n)=>_e(`l${n}`,f3,e+t*.5+.055,.56+n*.05,`l`))],[_e(`src`,ve[0],.5,.12,`c`,9,ve[2]),_e(`ai`,ye[0],.5,.12,`c`,9,ye[2]),_e(`wall`,0,1.02,.18),...be],[_e(`i0`,-1.3,.67,.16,`l`),_e(`i1`,-1.3,.15,.2,`l`),_e(`i2`,-1.3,-.63,.24,`l`)],[_e(`draft`,-1.26,.72,.1,`l`),_e(`you`,he,.24,.26),_e(`done`,.66,.84,.72),_e(`no`,-1.26,-.74,.66,`l`)]],Se=new ri,Ce=new Y,we=new Tn,Te={l:0,r:0,t:0,b:0},Ee=!1;return{group:d,boards:[B,pe],hide(){d.visible=!1,Ee=!1},tick(t,r,a,o,s,l,u,p,m){let h=Math.min(3,Math.floor(t)),g=t-h,_=1-n(r.top/o),v=n(-r.top/o),y=i(.3,.85,_)*(1-i(.78,1,v)),b=1-i(.05,.7,v),x=i(.02,.62,v);if(d.visible=y>.01,!d.visible)return null;for(let e in Te)Te[e]=Ee?c(Te[e],r.view[e],1-Math.exp(-m*5)):r.view[e];Ee=!0;let S=e=>[1,2,3].reduce((n,r)=>c(n,e(r,t-r),i(r-.08,r+.24,t)),e(0,t)),C=S(e=>o3[e]),w=S(e=>s3[e]),T=Math.min((Te.r-Te.l)/C,(Te.b-Te.t)/w)*s,[E,D,O,M]=r.goal,P=(Te.l+Te.r)/2,te=(Te.t+Te.b)/2,ne=(e,t,n,r)=>{e.position.set((t-O-a/2)*s,(o/2-n-M)*s,0),e.scale.setScalar(r)};ne(f,P,te+r.top,T),ne(A,c(P,E,x),c(te+Math.max(0,r.top),D,x),c(T,1,x)),k.uEnd.value=x,i3.forEach(([e,r],i)=>k.uM.value.setComponent(i,n((t-e)/(r-e)))),k.uOn.value=y,k.uIn.value=i(.35,1,_),k.uPx.value=p*n(T/s*.0098,1.6,3.6)*c(1,.8,x),k.uDim.value=h===3?.8:1;let re=i(1.1,1.24,t)*(1-i(1.94,2.04,t))*y,L=i(2.08,2.2,t)*(1-i(2.93,3.02,t))*y,R=i(3.08,3.2,t)*y*b,ae=e.value;j.visible=re>.01,ee.uOn.value=re,I.u.uFade.value=re,I.u.uGrow.value=1,z.mesh.visible=L>.01,z.u.uFade.value=L,z.u.uGrow.value=n((t-2.12)/.5)*1.02;for(let e of be){let t=(ae*.115+e.off)%1,n=c3(...e.pass?ie(e.y0,t):F(e.y0,t));[e.x,e.y,e.z]=n,e.o=e.pass?i(.04,.14,t)*(1-i(.82,.93,t)):i(.04,.14,t)*(1-i(.72,.95,t)),e.pass||N[e.hit].set(0,e.y0,Math.max(0,(t-.55)/.115),t>.55?1.6:0)}let oe=n((t-3.12)/.8),se={k:oe,fade:R,fly:Math.max(.001,n((t-3.42)/.38))};B.tick(se),B.group.visible=R>.01,B.u.uShow.value=R;let ce=n((t-3.62)/.22);pe.tick({k:oe,fade:R*(1-ce),fly:Math.max(.12,ce)}),pe.u.uShow.value=R*(1-i(.5,1,ce)),pe.group.visible=R>.01&&ce<1,ce<=0&&(pe.u.uFly.value=1e-4);let le=S((e,t)=>[.34,.3,.26,.36][e]*([.55,.5,.5,.62][e]-n(t,0,1)));we.setFromEuler(Se.set((-.05-u.y*.07)*(1-x),(le*c(1,.6,n(1-a/o))+u.x*.18)*(1-x),0,`YXZ`)),Ce.copy(f.position),l.position.sub(Ce).applyQuaternion(we).add(Ce),l.quaternion.premultiply(we),l.updateMatrixWorld();let ue=[y,re,L,R];return{id:`mind${h}`,tags:xe[h],k:()=>g,fade:h?ue[h]:y*(1-i(.93,.99,g)),scale:T,place:f.position}}}}var m3={mapping:[39.5,17.5,8.5,72],"ai-plan":[1.5,25.5,36,11],actuals:[68,25.5,13,9],evm:[52,49,46.5,50],dashboard:[1.4,40.5,46,14],report:[1.4,58,47,15]};async function h3(e,{stage:t,still:a,labels:o=[],tags:s={},upright:l,textHeight:u=()=>null,textRight:d=()=>480,tour:m,talk:h}){let v=Math.min(innerWidth,innerHeight)<700||matchMedia(`(pointer: coarse)`).matches,y=new t0({canvas:e,antialias:!1,powerPreference:`high-performance`});y.debug.checkShaderErrors=!1,y.toneMapping=7,y.toneMappingExposure=1.15;let b=new aa,x=new Sd(38,1,.05,120),S=_0(y,v?768:1536),C=S.texture;b.background=C;let w=v?6e4:11e4,T=v0(v?900:2e3,r(5)),E=await E0(w,C),D=E.uniforms.uTime,O=yv(D,innerWidth<innerHeight*.8),k=bv(D),A=y4(D),j=function(){let e={uDim:{value:0},uRatio:{value:1}},t=new ac(new eu(2,2),new du({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:`void main(){ gl_Position = vec4(position.xy,0.,1.); }`,fragmentShader:`uniform float uDim, uRatio; void main(){ vec2 p = gl_FragCoord.xy/uRatio, a = abs(fract(p/28.)-.5)*28., b = abs(fract(p/140.)-.5)*140.; float l = smoothstep(13.2,14.,max(a.x,a.y))*.35+smoothstep(69.,70.,max(b.x,b.y)); gl_FragColor = vec4(vec3(.002,.014,.026)+vec3(.010,.050,.058)*l, .90*uDim); }`}));return t.frustumCulled=!1,t.renderOrder=2,t.visible=!1,{mesh:t,set(n,r){e.uDim.value=n,e.uRatio.value=r,t.visible=n>.002}}}(),M=m4(C,D,a,v,()=>{xe=-1}),N=cv(D,v,1.75),ee={pos:new Y,look:new Y},te=new Y,ne=new Y;N.group.rotation.set(.3,0,.16),b.add(T,N.group,E.glass,E.dust,O.group,k.group,A.group,j.mesh,M.group,M.extra),A.group.visible=!1;let re=new u0(y,new _r(1,1,{type:P,samples:v||devicePixelRatio>1.1?2:4})),ie=new g0(new J(1,1),.32,.32,.62);re.addPass(new d0(b,x)),re.addPass(ie),re.addPass(function(e){let t=new p0,n=`gl_FragColor = texture2D( tDiffuse, vUv );`;return t.uniforms.tGlow={value:e.glow},t.material.fragmentShader=t.material.fragmentShader.replace(`uniform sampler2D tDiffuse;`,`uniform sampler2D tDiffuse, tGlow;`).replace(n,`${n} gl_FragColor.rgb += texture2D( tGlow, vUv ).rgb;`),t}(ie));let F=1,I=1,L=Math.min(devicePixelRatio,2),R=1,z=``;function B(){let t=`${e.clientWidth||innerWidth} ${e.clientHeight||innerHeight} ${L}`;t!==z&&(z=t,F=e.clientWidth||innerWidth,I=e.clientHeight||innerHeight,R=l?.matches?0:n((F/I-.8)/.45),y.setPixelRatio(L),y.setSize(F,I,!1),re.setPixelRatio(L),re.setSize(F,I),ie.setSize(F*L*.5,I*L*.5),x.aspect=F/I,E.uniforms.uRatio.value=T.material.uniforms.uRatio.value=L,E.uniforms.uHeight.value=I*L)}addEventListener(`resize`,B),B();let ae=new J,oe=new J,se=new gf,ce=new Y,le=new Y,ue=new os(new Y(0,0,1),-.6),de=new br,fe=!1;addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(ae.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),fe=!0)},{passive:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{fe=!1,ae.set(0,0)});let pe=null;function me(e,t,r,i,a,o,c=1){if(pe&&pe!==e)for(let e of Object.values(s[pe]||{}))e.style.visibility=`hidden`;if(pe=e,e)for(let l of t){let t=s[e]?.[l.id];if(!t)continue;let u=a*(l.o??1)*n((i(l)-l.at)*28)*(1-n((i(l)-l.until)*28||0));if(t.style.visibility=u>.02?`visible`:`hidden`,u<=.02)continue;l.flip&&t.classList.toggle(`done`,i(l)>l.flip),le.set(l.x,l.y*c,l.z).multiplyScalar(r),o&&le.add(o),le.project(x);let d=t.offsetWidth,f=l.align[0],p=f===`l`?0:f===`r`?d:d/2,m=n((le.x*.5+.5)*F-p,6,F-d-6);t.style.opacity=u,t.style.transform=`translate(${m.toFixed(1)}px, ${((.5-le.y*.5)*I).toFixed(1)}px) translateY(-50%)`}}let he=null,ge=null,_e=1/60,ve={x:0,v:0},ye={x:0,v:0},be=(e,t)=>{Math.abs(t-e.x)>1.3?(e.x=t,e.v=0):f(e,t,11,_e)},xe=-1,Se=0,Ce=!1,we=1,Te=innerHeight;function Ee(e,t,r){let a=e,s=a>=o4,l=0;s&&(r=a>9.85?i(9.9,10.1,a):0,l=i(10.56,10.84,a),e=0);let f=E.uniforms,p=i(.06,.94,e),g=1-i(.02,.32,e),_=!s||a>9.88&&l<1;b.backgroundIntensity=f.uSkyOn.value=Se*Se*(3-2*Se),f.uTime.value=T.material.uniforms.uTime.value=t,f.uForm.value=n(r*1.7),f.uPour.value=p,f.uSolid.value=n((r-.36)/.5)*(1-i(.03,.3,e))*(1-l),E.glass.visible=_&&f.uSolid.value>0,E.dust.visible=_&&e<1.97,f.uOut.value=Math.max(l,i(1.8,1.97,e)),E.dust.geometry.setDrawRange(0,Math.floor(w*we)),E.glass.rotation.set(-oe.y*.16+Math.sin(t*.37)*.025,oe.x*.3+Math.sin(t*.27)*.13,0),f.uTilt.value.setFromMatrix4(de.makeRotationFromEuler(E.glass.rotation));let v=u(a),S=.5,C=.31;if(v!==null){let e=Math.max(156,Te-v-10);S=(e-66)/I,C=(e+66)/2/I}let D=v===null?{l:d()+(I<521?10:28),r:F-(F>1180?58:34),t:I<521?62:80,b:I-(I<521?14:34),w:F,h:I,small:I<521}:{l:10,r:F-10,t:62,b:Math.max(150,Te-v-6),w:F,h:I,small:!0},P=R*Math.max(0,1.6/(F/I)-1)*6,ie=i(1.6,1.98,e),z=i(o4-.055,o4,e);x.fov=c(56,38,R),ne.set(c(0,.5,p),c(.05,1.1,p),c(6+P,c(10.4,7.6,R)+P*.5,p)),te.set(0,0,0);let B=c(.158,.17,p),xe=.5-C;if(R<1){let e=Math.max(6.5,3.05/S,2.95/x.aspect);ne.z=c(c(e,Math.max(10.4,4.6/S),p),ne.z,R)}if(ie>0){let t=c(46,38,R);M.pose(e,R,ee,x,t,D,ne,te),ne.copy(ee.pos),te.copy(ee.look),x.fov=c(x.fov,t,ie*(1-z)),B*=1-z,xe*=1-z}let Ce=a>8.9&&a<9.88;if(s&&!_){let e=c(Math.max(4.55/(1.063*S),4.1/(1.063*x.aspect)),8.2,R)+P*.6;ne.set(0,Ce?e*.2:0,Ce?e:8.4),B=Ce?.19:0,xe=Ce?.5-C:0}let Ee=null,et=he&&a>6.985&&a<8.02?m.state():null;et&&be(ve,et.x),he&&(he.group.visible=!1);let tt=null,V=ge&&a>7.6&&a<9.02?h.state():null;V&&be(ye,V.x);let nt=et||V?0:1;if(x.position.copy(ne),x.lookAt(te),x.translateX(oe.x*c(.22,.5,ie)*nt),x.translateY(oe.y*c(.14,.25,ie)*nt),x.lookAt(te),x.setViewOffset(F,I,-(ie>0&&ee.cam?c(B*R,ee.side,ee.cam):B*R)*F,xe*(1-R)*I,F,I),x.updateMatrixWorld(),et?.pinned&&(x.updateProjectionMatrix(),(Ee=he.tick(ve.x,et.rect,et.view,F,I,2*x.position.z*Math.tan(x.fov*Math.PI/360)/I,x,oe))?.rest&&(he.group.visible=!1)),m?.rest(!Ee||Ee.rest),V&&V.top<I&&V.top>-I){x.updateProjectionMatrix();let e=B*R*F,t=xe*(1-R)*I,n=v===null?I/2:(66+Math.max(156,Te-u(9)-10))/2;V.goal=[F*(.5+.19*R),n,e,t],tt=ge.tick(ye.x,V,F,I,2*x.position.z*Math.tan(x.fov*Math.PI/360)/I,x,oe,L,_e)}else ge?.hide();O.tick(n((r-.1)/.9),_?g*(1-l):0,x),N.set(n(r*1.15)*c(1,.22,p),_?c(1,.6,p)*(1-l)*(1-i(1.8,1.97,e)):0,I*L,we);let rt=M.draw(s?99:e,t,x,y,I*L,we,R,v===null?[d()*.62*L,(d()+F*.12)*L]:null);j.set(rt?rt.st.dim:0,L),k.tick(s?[i(o4,7.07,a)*(1-i(7.92,8,a))*(he?.5-.42*(Ee?Ee.up:0):1),((e,t,n)=>i(7.87,7.97,n)*(1-i(8.85,8.93,n)))(7.92,8.9,a)*+!ge,i(10.8,11,a)]:[0,0,0],[Math.sin((a-7)*5)*.5,(a-8.4)*1.6,0],I*L);let it=A.tick(s?a-9:-1,t,L);rt?me(rt.id,rt.board.tags,a4,()=>rt.st.k,rt.st.fade,rt.place,rt.board.sy):Ee&&!Ee.rest?me(`show${Ee.i}`,Ee.board.tags,Ee.scale,()=>Ee.st.k,Ee.st.fade,Ee.place,Ee.sy):tt?me(tt.id,tt.tags,tt.scale,tt.k,tt.fade,tt.place):it?me(`security`,A.tags,1,e=>it.shown[e.at]-.6+e.at,it.on):pe&&me(null),fe&&g>.6?(se.setFromCamera(ae,x),se.ray.intersectPlane(ue,ce)&&f.uPointer.value.lerp(ce,.14)):f.uPointer.value.set(9,9,0);let H=i(.72,.94,e)*(1-i(1.52,1.68,e));o.forEach((e,t)=>{if(e.style.visibility=H>.02?`visible`:`hidden`,e.style.opacity=H,H<=.02)return;t<3?le.set(-1.95,w0[t].from[1]+.58,w0[t].from[2]):le.set(2.75,.62,0),le.project(x);let r=e.offsetWidth/2;e.style.transform=`translate(${n((le.x*.5+.5)*F,r+8,F-r-8).toFixed(1)}px, ${((.5-le.y*.5)*I).toFixed(1)}px) translate(-50%, -50%)`}),re.render()}let et=0,tt=0;function V(e){if(e>.12||(et+=e,++tt<60))return;let t=et/tt;tt=et=0,t<.0205||(L>1?(L=Math.max(1,L*.9),B()):t>.027&&we>.6&&(we-=.2))}let nt=e=>{y.setRenderTarget(re.renderTarget1);let t=e.map(e=>y.compileAsync(e,x,b));return y.setRenderTarget(null),Promise.all(t)},rt=new Ci,it=new eu(2,2);for(let e of[ie.materialHighPassFilter,...ie.separableBlurMaterials,ie.compositeMaterial])rt.add(new ac(it,e));let H=nt([N.group,E.glass,E.dust,O.group,T,rt]),at=S.bake().then(()=>{Ce=!0,xe=-1,a.matches&&(Se=1)});for(let e of[E.uniforms.uMap.value,E.uniforms.uShape.value])await e.image.decode?.(),await g(),y.initTexture(e);await H;let U={x:t(),v:0},W=U.x,ot=performance.now(),st=0,ct=0,lt=0,ut=e=>{let t=Math.max(0,Math.floor(e-2+.04));return e<1.6?Math.round(e):e<6.95?2+t+p(e-2-t,t):e>8.95&&e<9.86?9.7:e<9.86?e<8?7.5:8.5:e<10.7?10.3:11};addEventListener(`resize`,()=>{xe=-1}),Ee(a.matches?ut(W):W,0,+!!a.matches),y.setAnimationLoop(function(e){let n=(e-ot)/1e3,r=Math.min(n,.05);if(ot=e,a.matches){let e=ut(t());e!==xe&&(xe=e,Te=innerHeight,oe.set(0,0),Ee(e,4,1));return}xe=-1,st+=r,Ce&&(Se=Math.min(1,Se+r/1.8)),Te+=(innerHeight-Te)*(1-Math.exp(-r*7)),ct=Math.min(1,ct+r/3.8);let i=t();Math.abs(i-W)>1.3&&(U.x=i,U.v=0),_e=Math.min(n,.1),W=f(U,i,9,_e),oe.lerp(ae,1-Math.exp(-r*3)),he&&W>6.6&&W<8.1&&(he.load(),he.upload(y)),(W>7.05&&W<8.9||W>10.99)&&Math.abs(i-W)<2e-4&&!he?.group.visible&&!ge?.group.visible&&lt++%2||(Ee(W,st,1-(1-ct)**2.2),st>4&&V(n))}),(async()=>{let e=e=>new Promise(t=>setTimeout(()=>window.requestIdleCallback?requestIdleCallback(t,{timeout:600}):t(),e));await H,await M.planets(),await nt([M.extra]),M.start(),xe=-1,t()<1&&!a.matches&&await e(2600),await at;let r=n(Math.round(t())-2,0,M.worlds.length-1);for(let t of[r,...M.worlds.keys()])await M.prepare(t,y,x,b,re.renderTarget1),xe=-1,await e(60);m&&!a.matches&&(he=await r3(D,{files:m.files,spots:Object.values(m3),figures:_,small:v}),b.add(he.group),he.group.visible=!1,he.charts.forEach(e=>{e.group.visible=!0}),await e(40),ge=await p3(D,{figures:h.figures,font:h.font,small:v}),b.add(ge.group),ge.group.visible=!1,await e(40));for(let t of[A.group,k.group,j.mesh,...he?[he.group,ge.group]:[]]){let n=t.visible,r=t.children.map(e=>e.visible);t.visible=!0,t.children.forEach(e=>{e.visible=!0}),y.setRenderTarget(re.renderTarget1);let i=y.compileAsync(t,x,b);y.setRenderTarget(null),t.visible=n,t.children.forEach((e,t)=>{e.visible=r[t]}),await i,await e(40)}document.documentElement.dataset.scenes=`ready`})()}export{h3 as createScene};