import{a as e,c as t,i as n,n as r,o as i,r as a,s as o,t as s}from"./main-DvGg6gYs.js";var c=1e3,l=1001,u=1002,d=1003,f=1004,p=1005,m=1006,h=1007,g=1008,_=1009,v=1010,y=1011,b=1012,x=1013,S=1014,C=1015,w=1016,T=1017,E=1018,D=1020,O=35902,k=35899,A=1021,j=1022,M=1023,N=1026,P=1027,F=1028,ee=1029,te=1030,ne=1031,re=1033,ie=33776,I=33777,ae=33778,oe=33779,L=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,et=37809,tt=37810,nt=37811,rt=37812,it=37813,at=37814,ot=37815,st=37816,ct=37817,lt=37818,ut=37819,dt=37820,ft=37821,pt=36492,R=36494,mt=36495,ht=36283,gt=36284,z=36285,_t=36286,B=2300,V=2301,en=2302,tn=2303,nn=2400,rn=2401,an=2402,on=3200,sn=`srgb`,cn=`srgb-linear`,ln=`linear`,un=`srgb`,dn=7680,fn=35044,pn=2e3;function mn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function hn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function gn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function _n(){let e=gn(`canvas`);return e.style.display=`block`,e}var er={};function tr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=nr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=nr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rr(...e){let t=e.join(` `);t in er||(er[t]=!0,H(...e))}function ir(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ar={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cr=Math.PI/180,lr=180/Math.PI;function ur(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sr[e&255]+sr[e>>8&255]+sr[e>>16&255]+sr[e>>24&255]+`-`+sr[t&255]+sr[t>>8&255]+`-`+sr[t>>16&15|64]+sr[t>>24&255]+`-`+sr[n&63|128]+sr[n>>8&255]+`-`+sr[n>>16&255]+sr[n>>24&255]+sr[r&255]+sr[r>>8&255]+sr[r>>16&255]+sr[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function dr(e,t){return(e%t+t)%t}function fr(e,t,n){return(1-n)*e+n*t}function pr(e){return 2**Math.floor(Math.log2(e))}function mr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function hr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function gr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_r=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ti.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ti.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ei.copy(this).projectOnVector(e),this.sub(ei)}reflect(e){return this.sub(ei.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ei=new K,ti=new _r,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ni.makeScale(e,t)),this}rotate(e){return rr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ni.makeRotation(-e)),this}translate(e,t){return rr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ni.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ni=new q,ri=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ii=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),J=function(){let e={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ai(e.r),e.g=ai(e.g),e.b=ai(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=oi(e.r),e.g=oi(e.g),e.b=oi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ln:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[cn]:{primaries:t,whitePoint:r,transfer:ln,toXYZ:ri,fromXYZ:ii,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:r,transfer:un,toXYZ:ri,fromXYZ:ii,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),e}();function ai(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function oi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var si,ci=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{si===void 0&&(si=gn(`canvas`)),si.width=e.width,si.height=e.height;let t=si.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=si}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=gn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ai(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ai(t[e]/255)*255):t[e]=ai(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},li=0,ui=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:li++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(di(r[t].image)):e.push(di(r[t]))}else e=di(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function di(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ci.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var fi=0,pi=new K,mi=class e extends or{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=l,i=l,a=m,o=g,s=M,c=_,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fi++}),this.uuid=ur(),this.name=``,this.source=new ui(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pi).x}get height(){return this.source.getSize(pi).y}get depth(){return this.source.getSize(pi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case c:e.x-=Math.floor(e.x);break;case l:e.x=e.x<0?0:1;break;case u:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case c:e.y-=Math.floor(e.y);break;case l:e.y=e.y<0?0:1;break;case u:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null,mi.DEFAULT_MAPPING=300,mi.DEFAULT_ANISOTROPY=1;var hi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gi=class extends or{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:m,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new hi(0,0,e,t),this.scissorTest=!1,this.viewport=new hi(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new mi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:m,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ui(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},_i=class extends gi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=d,this.minFilter=d,this.wrapR=l,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ta=class extends mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=d,this.minFilter=d,this.wrapR=l,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},na=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ra.setFromMatrixColumn(e,0).length(),i=1/ra.setFromMatrixColumn(e,1).length(),a=1/ra.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(aa,e,oa)}lookAt(e,t,n){let r=this.elements;return la.subVectors(e,t),la.lengthSq()===0&&(la.z=1),la.normalize(),sa.crossVectors(n,la),sa.lengthSq()===0&&(Math.abs(n.z)===1?la.x+=1e-4:la.z+=1e-4,la.normalize(),sa.crossVectors(n,la)),sa.normalize(),ca.crossVectors(la,sa),r[0]=sa.x,r[4]=ca.x,r[8]=la.x,r[1]=sa.y,r[5]=ca.y,r[9]=la.y,r[2]=sa.z,r[6]=ca.z,r[10]=la.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ra.set(r[0],r[1],r[2]).length(),o=ra.set(r[4],r[5],r[6]).length(),s=ra.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ia.copy(this);let c=1/a,l=1/o,u=1/s;return ia.elements[0]*=c,ia.elements[1]*=c,ia.elements[2]*=c,ia.elements[4]*=l,ia.elements[5]*=l,ia.elements[6]*=l,ia.elements[8]*=u,ia.elements[9]*=u,ia.elements[10]*=u,t.setFromRotationMatrix(ia),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=pn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=pn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ra=new K,ia=new na,aa=new K(0,0,0),oa=new K(1,1,1),sa=new K,ca=new K,la=new K,ua=new na,da=new _r,fa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ua.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ua,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return da.setFromEuler(this),this.setFromQuaternion(da,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fa.DEFAULT_ORDER=`XYZ`;var pa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ma=0,ha=new K,ga=new _r,_a=new na,eo=new K,to=new K,no=new K,ro=new _r,io=new K(1,0,0),ao=new K(0,1,0),oo=new K(0,0,1),so={type:`added`},co={type:`removed`},lo={type:`childadded`,child:null},uo={type:`childremoved`,child:null},fo=!0,po=!0,mo=class e extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ma++}),this.uuid=ur(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new fa,r=new _r,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new na},normalMatrix:{value:new q}}),this.matrix=new na,this.matrixWorld=new na,this.matrixAutoUpdate=fo,this.matrixWorldAutoUpdate=po,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.multiply(ga),this}rotateOnWorldAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.premultiply(ga),this}rotateX(e){return this.rotateOnAxis(io,e)}rotateY(e){return this.rotateOnAxis(ao,e)}rotateZ(e){return this.rotateOnAxis(oo,e)}translateOnAxis(e,t){return ha.copy(e).applyQuaternion(this.quaternion),this.position.add(ha.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(io,e)}translateY(e){return this.translateOnAxis(ao,e)}translateZ(e){return this.translateOnAxis(oo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_a.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_a.lookAt(to,eo,this.up):_a.lookAt(eo,to,this.up),this.quaternion.setFromRotationMatrix(_a),r&&(_a.extractRotation(r.matrixWorld),ga.setFromRotationMatrix(_a),this.quaternion.premultiply(ga.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(so),lo.child=e,this.dispatchEvent(lo),lo.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(co),uo.child=e,this.dispatchEvent(uo),uo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_a.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_a.multiply(e.parent.matrixWorld)),e.applyMatrix4(_a),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(so),lo.child=e,this.dispatchEvent(lo),lo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,no),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,ro,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),po}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),po=e}};mo.DEFAULT_UP=new K(0,1,0);var ho=class extends mo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},go={type:`move`},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ho,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ho,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ho,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(go)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ho;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},es={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ts={h:0,s:0,l:0},ns={h:0,s:0,l:0};function rs(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,J.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=J.workingColorSpace){return this.r=e,this.g=t,this.b=n,J.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=J.workingColorSpace){if(e=dr(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=rs(i,r,e+1/3),this.g=rs(i,r,e),this.b=rs(i,r,e-1/3)}return J.colorSpaceToWorking(this,r),this}setStyle(e,t=sn){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=es[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return J.workingToColorSpace(is.copy(this),e),Math.round(W(is.r*255,0,255))*65536+Math.round(W(is.g*255,0,255))*256+Math.round(W(is.b*255,0,255))}getHexString(e=sn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=J.workingColorSpace){J.workingToColorSpace(is.copy(this),t);let n=is.r,r=is.g,i=is.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=J.workingColorSpace){return J.workingToColorSpace(is.copy(this),t),e.r=is.r,e.g=is.g,e.b=is.b,e}getStyle(e=sn){J.workingToColorSpace(is.copy(this),e);let t=is.r,n=is.g,r=is.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(ns),ts.s===0&&(ts.h=ns.h),ns.s===0&&(ns.h=ts.h);let n=fr(ts.h,ns.h,t),r=fr(ts.s,ns.s,t),i=fr(ts.l,ns.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},is=new Y;Y.NAMES=es;var as=class extends mo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fa,this.environmentIntensity=1,this.environmentRotation=new fa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},os=new K,ss=new K,cs=new K,ls=new K,us=new K,ds=new K,fs=new K,ps=new K,ms=new K,hs=new K,gs=new hi,_s=new hi,ec=new hi,tc=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),os.subVectors(e,t),r.cross(os);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){os.subVectors(r,t),ss.subVectors(n,t),cs.subVectors(e,t);let a=os.dot(os),o=os.dot(ss),s=os.dot(cs),c=ss.dot(ss),l=ss.dot(cs),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ls)!==null&&ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ls)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ls.x),s.addScaledVector(a,ls.y),s.addScaledVector(o,ls.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return gs.setScalar(0),_s.setScalar(0),ec.setScalar(0),gs.fromBufferAttribute(e,t),_s.fromBufferAttribute(e,n),ec.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gs,i.x),a.addScaledVector(_s,i.y),a.addScaledVector(ec,i.z),a}static isFrontFacing(e,t,n,r){return os.subVectors(n,t),ss.subVectors(e,t),os.cross(ss).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return os.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),os.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;us.subVectors(r,n),ds.subVectors(i,n),ps.subVectors(e,n);let s=us.dot(ps),c=ds.dot(ps);if(s<=0&&c<=0)return t.copy(n);ms.subVectors(e,r);let l=us.dot(ms),u=ds.dot(ms);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(us,a);hs.subVectors(e,i);let f=us.dot(hs),p=ds.dot(hs);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ds,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fs.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fs,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(us,a).addScaledVector(ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nc=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ic.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ic.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ic.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ic):ic.fromBufferAttribute(r,t),ic.applyMatrix4(e.matrixWorld),this.expandByPoint(ic);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ac.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ac.copy(e.boundingBox)),ac.applyMatrix4(e.matrixWorld),this.union(ac)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ic),ic.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fc),pc.subVectors(this.max,fc),oc.subVectors(e.a,fc),sc.subVectors(e.b,fc),cc.subVectors(e.c,fc),!_c(gc,oc,sc,cc,pc)))return!1;lc.subVectors(sc,oc),uc.subVectors(cc,sc),dc.subVectors(oc,cc);let t=[0,-lc.z,lc.y,0,-uc.z,uc.y,0,-dc.z,dc.y,lc.z,0,-lc.x,uc.z,0,-uc.x,dc.z,0,-dc.x,-lc.y,lc.x,0,-uc.y,uc.x,0,-dc.y,dc.x,0];return _c(t,oc,sc,cc,pc)?(mc.crossVectors(lc,uc),t=[mc.x,mc.y,mc.z],_c(t,oc,sc,cc,pc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ic).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ic).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(rc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rc=[new K,new K,new K,new K,new K,new K,new K,new K],ic=new K,ac=new nc,oc=new K,sc=new K,cc=new K,lc=new K,uc=new K,dc=new K,fc=new K,pc=new K,mc=new K,hc=new K,gc=[1,0,0,0,1,0,0,0,1];function _c(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){hc.fromArray(e,a);let o=i.x*Math.abs(hc.x)+i.y*Math.abs(hc.y)+i.z*Math.abs(hc.z),s=t.dot(hc),c=n.dot(hc),l=r.dot(hc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var el=new K,tl=new G,nl=0,rl=class extends or{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=fn,this.updateRanges=[],this.gpuType=C,this.version=0,this._normalizationScale=e===void 0?void 0:mr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.applyMatrix3(e),this.setXY(t,tl.x,tl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXYZ(t,el.x,el.y,el.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyMatrix4(e),this.setXYZ(t,el.x,el.y,el.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyNormalMatrix(e),this.setXYZ(t,el.x,el.y,el.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.transformDirection(e),this.setXYZ(t,el.x,el.y,el.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?hr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?gr(e,this.array):Math.round(e*t)}},il=class extends rl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},al=class extends rl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},X=class extends rl{constructor(e,t,n){super(new Float32Array(e),t,n)}},ol=new nc,sl=new K,cl=new K,ll=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ol.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sl.subVectors(e,this.center);let t=sl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(sl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sl.copy(e.center).add(cl)),this.expandByPoint(sl.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ul=0,dl=new na,fl=new mo,pl=new K,ml=new nc,hl=new nc,gl=new K,_l=new K,eu=new K,tu=class e extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ul++}),this.uuid=ur(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(mn(e)?al:il)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dl.makeRotationFromQuaternion(e),this.applyMatrix4(dl),this}rotateX(e){return dl.makeRotationX(e),this.applyMatrix4(dl),this}rotateY(e){return dl.makeRotationY(e),this.applyMatrix4(dl),this}rotateZ(e){return dl.makeRotationZ(e),this.applyMatrix4(dl),this}translate(e,t,n){return dl.makeTranslation(e,t,n),this.applyMatrix4(dl),this}scale(e,t,n){return dl.makeScale(e,t,n),this.applyMatrix4(dl),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pl).negate(),this.translate(pl.x,pl.y,pl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new X(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ml.setFromBufferAttribute(n),this.morphTargetsRelative?(_l.addVectors(this.boundingBox.min,ml.min),eu.addVectors(this.boundingBox.max,ml.max),this.boundingBox.expandByPoint(_l),this.boundingBox.expandByPoint(eu)):(this.boundingBox.expandByPoint(ml.min),this.boundingBox.expandByPoint(ml.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ll);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(ml.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hl.setFromBufferAttribute(n),this.morphTargetsRelative?(_l.addVectors(ml.min,hl.min),eu.addVectors(ml.max,hl.max),ml.expandByPoint(_l),ml.expandByPoint(eu)):(ml.expandByPoint(hl.min),ml.expandByPoint(hl.max))}ml.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)gl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(gl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)gl.fromBufferAttribute(a,t),o&&(pl.fromBufferAttribute(e,t),gl.add(pl)),r=Math.max(r,n.distanceToSquared(gl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new rl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new rl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gl.fromBufferAttribute(e,t),gl.normalize(),e.setXYZ(t,gl.x,gl.y,gl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new rl(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},nu=new K,ru=new K,iu=new q,au=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=nu.subVectors(n,t).cross(ru.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(nu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||iu.getNormalMatrix(e),r=this.coplanarPoint(nu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ou=0,su=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=ur(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dn,this.stencilZFail=dn,this.stencilZPass=dn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new au().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},cu=new K,lu=new K,uu=new K,du=new K,fu=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cu.copy(this.origin).addScaledVector(this.direction,t),cu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lu.copy(e).add(t).multiplyScalar(.5),uu.copy(t).sub(e).normalize(),du.copy(this.origin).sub(lu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(uu),o=du.dot(this.direction),s=-du.dot(uu),c=du.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(lu).addScaledVector(uu,d),f}intersectSphere(e,t){if(e.radius<0)return null;cu.subVectors(e.center,this.origin);let n=cu.dot(this.direction),r=cu.dot(cu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,I=j-P*N,ae=M-F*N,oe=I*ie-ae*re,L=te*ae-ne*I,se=re*ne-ie*te;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=ee*(oe*D+L*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pu=class extends su{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mu=new na,hu=new fu,gu=new ll,_u=new K,ed=new K,td=new K,nd=new K,rd=new K,id=new K,ad=new K,od=new G,sd=new G,cd=new G,ld=new hi,ud=new hi,dd=new K,fd=new K,pd=class extends mo{constructor(e=new tu,t=new pu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ud.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ld.fromBufferAttribute(a[e],t),o?ud.addScaledVector(ld,r):ud.addScaledVector(ld.sub(n),r))}n.add(ud)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gu.copy(n.boundingSphere),gu.applyMatrix4(i),hu.copy(e.ray).recast(e.near),gu.containsPoint(hu.origin)===!1&&(hu.intersectSphere(gu,_u)===null||hu.origin.distanceToSquared(_u)>(e.far-e.near)**2)||(mu.copy(i).invert(),hu.copy(e.ray).applyMatrix4(mu),(n.boundingBox===null||hu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,hu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=hd(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=hd(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=hd(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=hd(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function md(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;fd.copy(s),fd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(fd);return c<n.near||c>n.far?null:{distance:c,point:fd.clone(),object:e}}function hd(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ed),e.getVertexAttribute(`position`,c,td),e.getVertexAttribute(`position`,l,nd);let u=md(e,t,n,r,ed,td,nd,dd);if(u){let t=new K;tc.getBarycoord(dd,ed,td,nd,t),i&&(e.getVertexAttribute(`uv`,s,od),e.getVertexAttribute(`uv`,c,sd),e.getVertexAttribute(`uv`,l,cd),u.uv=new G().addScaledVector(od,t.x).addScaledVector(sd,t.y).addScaledVector(cd,t.z)),a&&(e.getVertexAttribute(`uv1`,s,od),e.getVertexAttribute(`uv1`,c,sd),e.getVertexAttribute(`uv1`,l,cd),u.uv1=new G().addScaledVector(od,t.x).addScaledVector(sd,t.y).addScaledVector(cd,t.z)),o&&(e.getVertexAttribute(`normal`,s,rd),e.getVertexAttribute(`normal`,c,id),e.getVertexAttribute(`normal`,l,ad),u.normal=new K().addScaledVector(rd,t.x).addScaledVector(id,t.y).addScaledVector(ad,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};tc.getNormal(ed,td,nd,n.normal),u.face=n,u.barycoord=t}return u}var gd=class extends mi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=d,l=d,u,f){super(null,a,o,s,c,l,r,i,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_d=class extends rl{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ef=new ll,tf=new G(.5,.5),nf=new K,rf=class{constructor(e=new au,t=new au,n=new au,r=new au,i=new au,a=new au){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ef.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ef.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ef)}intersectsSprite(e){return ef.center.set(0,0,0),ef.radius=.7071067811865476+tf.distanceTo(e.center),ef.applyMatrix4(e.matrixWorld),this.intersectsSphere(ef)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nf.x=r.normal.x>0?e.max.x:e.min.x,nf.y=r.normal.y>0?e.max.y:e.min.y,nf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new na,of=class e{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rf),n[e].setFromProjectionMatrix(af,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},sf=class extends su{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cf=new K,lf=new K,uf=new na,df=new fu,ff=new ll,pf=new K,mf=new K,hf=class extends mo{constructor(e=new tu,t=new sf){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)cf.fromBufferAttribute(t,e-1),lf.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=cf.distanceTo(lf);e.setAttribute(`lineDistance`,new X(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ff.copy(n.boundingSphere),ff.applyMatrix4(r),ff.radius+=i,e.ray.intersectsSphere(ff)===!1)return;uf.copy(r).invert(),df.copy(e.ray).applyMatrix4(uf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=gf(this,e,df,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=gf(this,e,df,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=gf(this,e,df,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=gf(this,e,df,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gf(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(cf.fromBufferAttribute(s,i),lf.fromBufferAttribute(s,a),n.distanceSqToSegment(cf,lf,pf,mf)>r)return;pf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(pf);if(!(c<t.near||c>t.far))return{distance:c,point:mf.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var _f=new K,ep=new K,tp=class extends hf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)_f.fromBufferAttribute(t,e),ep.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+_f.distanceTo(ep);e.setAttribute(`lineDistance`,new X(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},np=class extends hf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},rp=class extends su{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ip=new na,ap=new fu,op=new ll,sp=new K,cp=class extends mo{constructor(e=new tu,t=new rp){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),op.copy(n.boundingSphere),op.applyMatrix4(r),op.radius+=i,e.ray.intersectsSphere(op)===!1)return;ip.copy(r).invert(),ap.copy(e.ray).applyMatrix4(ip);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);sp.fromBufferAttribute(l,n),lp(sp,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)sp.fromBufferAttribute(l,a),lp(sp,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function lp(e,t,n,r,i,a,o){let s=ap.distanceSqToPoint(e);if(s<n){let n=new K;ap.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var up=class extends mi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dp=class extends mi{constructor(e,t,n=S,r,i,a,o=d,s=d,c,l=N,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ui(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fp=class extends dp{constructor(e,t=S,n=301,r,i,a=d,o=d,s,c=N){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pp=class extends mi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mp=class e extends tu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hp=class e extends tu{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new X(a,3)),this.setAttribute(`normal`,new X(o,3)),this.setAttribute(`uv`,new X(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gp=class e extends tu{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_p=class e extends tu{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new X(i,3)),this.setAttribute(`normal`,new X(i.slice(),3)),this.setAttribute(`uv`,new X(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},em=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new G:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new na;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(W(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(W(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function tm(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var nm=new K,rm=new K,im=new tm,am=new tm,om=new tm,sm=class extends em{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(rm.subVectors(r[0],r[1]).add(r[0]),c=rm);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(nm.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=nm),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),im.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),am.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),om.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(im.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),am.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),om.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(im.calc(s),am.calc(s),om.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},cm=class e extends _p{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},lm=class e extends tu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},um=class e extends tu{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new X(s,3)),this.setAttribute(`normal`,new X(c,3)),this.setAttribute(`uv`,new X(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},dm=class e extends tu{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function fm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(mm(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(mm(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function pm(e){let t={};for(let n=0;n<e.length;n++){let r=fm(e[n]);for(let e in r)t[e]=r[e]}return t}function mm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function gm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:J.workingColorSpace}var _m={clone:fm,merge:pm},eh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,th=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nh=class extends su{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eh,this.fragmentShader=th,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fm(e.uniforms),this.uniformsGroups=hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new hi().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new na().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rh=class extends nh{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ih=class extends su{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=on,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ah=class extends su{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function sh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ch=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lh=class extends ch{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nn,endingEnd:nn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case rn:i=e,o=2*t-n;break;case an:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case rn:a=e,s=2*n-t;break;case an:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},uh=class extends ch{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},dh=class extends ch{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fh=class extends ch{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hh(n,t,g,y,r);i[p]=ph(x,o,_,b,m)}return i}};function ph(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mh(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hh(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ph(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mh(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=oh(t,this.TimeBufferType),this.values=oh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oh(e.times,Array),values:oh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),sh(e.settings)&&(n.settings={inTangents:oh(e.settings.inTangents,Array),outTangents:oh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case B:t=this.InterpolantFactoryMethodDiscrete;break;case V:t=this.InterpolantFactoryMethodLinear;break;case en:t=this.InterpolantFactoryMethodSmooth;break;case tn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return B;case this.InterpolantFactoryMethodLinear:return V;case this.InterpolantFactoryMethodSmooth:return en;case this.InterpolantFactoryMethodBezier:return tn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;sh(this.settings)&&(_h(this.settings.inTangents,e),_h(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;sh(this.settings)&&(eg(this.settings.inTangents,e),eg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&hn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===en,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,sh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _h(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function eg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gh.prototype.ValueTypeName=``,gh.prototype.TimeBufferType=Float32Array,gh.prototype.ValueBufferType=Float32Array,gh.prototype.DefaultInterpolation=V;var tg=class extends gh{constructor(e,t,n){super(e,t,n)}};tg.prototype.ValueTypeName=`bool`,tg.prototype.ValueBufferType=Array,tg.prototype.DefaultInterpolation=B,tg.prototype.InterpolantFactoryMethodLinear=void 0,tg.prototype.InterpolantFactoryMethodSmooth=void 0;var ng=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}};ng.prototype.ValueTypeName=`color`;var rg=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}};rg.prototype.ValueTypeName=`number`;var ig=class extends ch{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)_r.slerpFlat(i,0,a,c-o,a,c,s);return i}},ag=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ig(this.times,this.values,this.getValueSize(),e)}};ag.prototype.ValueTypeName=`quaternion`,ag.prototype.InterpolantFactoryMethodSmooth=void 0;var og=class extends gh{constructor(e,t,n){super(e,t,n)}};og.prototype.ValueTypeName=`string`,og.prototype.ValueBufferType=Array,og.prototype.DefaultInterpolation=B,og.prototype.InterpolantFactoryMethodLinear=void 0,og.prototype.InterpolantFactoryMethodSmooth=void 0;var sg=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}};sg.prototype.ValueTypeName=`vector`;var cg={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(lg(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!lg(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function lg(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ug=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},dg=class{constructor(e){this.manager=e===void 0?ug:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dg.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var fg=new WeakMap,pg=class extends dg{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=cg.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=fg.get(a);e===void 0&&(e=[],fg.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=gn(`img`);function s(){l(),t&&t(this);let n=fg.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}fg.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),cg.remove(`image:${e}`);let n=fg.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}fg.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),cg.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},mg=class extends dg{constructor(e){super(e)}load(e,t,n,r){let i=new mi,a=new pg(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},hg=new K,gg=new _r,_g=new K,e_=class extends mo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new na,this.projectionMatrix=new na,this.projectionMatrixInverse=new na,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hg,gg,_g),_g.x===1&&_g.y===1&&_g.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hg,gg,_g.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hg,gg,_g),_g.x===1&&_g.y===1&&_g.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hg,gg,_g.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},t_=new K,n_=new G,r_=new G,i_=class extends e_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){t_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(t_.x,t_.y).multiplyScalar(-e/t_.z),t_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(t_.x,t_.y).multiplyScalar(-e/t_.z)}getViewSize(e,t){return this.getViewBounds(e,n_,r_),t.subVectors(r_,n_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},a_=class extends e_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},o_=class extends tu{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},s_=-90,c_=1,l_=class extends mo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new i_(s_,c_,e,t);r.layers=this.layers,this.add(r);let i=new i_(s_,c_,e,t);i.layers=this.layers,this.add(i);let a=new i_(s_,c_,e,t);a.layers=this.layers,this.add(a);let o=new i_(s_,c_,e,t);o.layers=this.layers,this.add(o);let s=new i_(s_,c_,e,t);s.layers=this.layers,this.add(s);let c=new i_(s_,c_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},u_=class extends i_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},d_=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=f_.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function f_(){this._document.hidden===!1&&this.reset()}var p_=RegExp(`[\\[\\]\\.:\\/]`,`g`),m_=`[^\\[\\]\\.:\\/]`,h_=`((?:WC+[\\/:])*)`.replace(`WC`,m_),g_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,m_),__=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,m_),e1=RegExp(`^`+h_+`([^\\[\\]:\\/]+)?`+g_+__+`$`),t1=[`material`,`materials`,`bones`,`map`],n1=[`__proto__`,`constructor`,`prototype`],r1=class{constructor(e,t,n){let r=n||i1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},i1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(p_,``)}static parseTrackName(e){let t=e1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);t1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(n1.includes(r)||n1.includes(n.objectIndex)||n1.includes(i)||n1.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};i1.Composite=r1,i1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},i1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},i1.prototype.GetterByBindingType=[i1.prototype._getValue_direct,i1.prototype._getValue_array,i1.prototype._getValue_arrayElement,i1.prototype._getValue_toArray],i1.prototype.SetterByBindingTypeAndVersioning=[[i1.prototype._setValue_direct,i1.prototype._setValue_direct_setNeedsUpdate,i1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[i1.prototype._setValue_array,i1.prototype._setValue_array_setNeedsUpdate,i1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[i1.prototype._setValue_arrayElement,i1.prototype._setValue_arrayElement_setNeedsUpdate,i1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[i1.prototype._setValue_fromArray,i1.prototype._setValue_fromArray_setNeedsUpdate,i1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a1=new na,o1=class{constructor(e,t,n=0,r=1/0){this.ray=new fu(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):U(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return a1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(a1),this}intersectObject(e,t=!0,n=[]){return c1(e,this,n,t),n.sort(s1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)c1(e[r],this,n,t);return n.sort(s1),n}};function s1(e,t){return e.distance-t.distance}function c1(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)c1(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function l1(e,t,n,r){let i=u1(r);switch(n){case A:return e*t;case F:case ee:return e*t/i.components*i.byteLength;case te:case ne:return e*t*2/i.components*i.byteLength;case j:return e*t*3/i.components*i.byteLength;case M:case re:return e*t*4/i.components*i.byteLength;case ie:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case L:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case et:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case tt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case at:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ot:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ct:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case lt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ut:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case dt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ft:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case pt:case R:case mt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ht:case gt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case z:case _t:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function u1(e){switch(e){case _:case v:return{byteLength:1,components:1};case b:case y:case w:return{byteLength:2,components:1};case T:case E:return{byteLength:2,components:4};case S:case x:case C:return{byteLength:4,components:1};case O:case k:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function d1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function f1(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},p1=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new up(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mp(5,5,5),i=new nh({name:`CubemapFromEquirect`,uniforms:fm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new pd(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=m),new l_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},m1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new l_(1,10,null),this._boxMesh=new pd(new mp(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=e0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function h1(e,t,n){return new p1(e,{minFilter:g,generateMipmaps:t,type:w,colorSpace:cn,depthBuffer:n})}function g1(e,t,n){return new nh({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _1(e){return g1(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function e0(e){return g1(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var t0=256,n0=256,r0=512,i0=class{constructor(e){this._cubeMapGenerator=new m1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pr(6/i),16),t0),o=Math.min(2*a,n0),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=h1(a,!1,!1),n.texture.minFilter=m);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=a0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pr(n),n0),r0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=h1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function a0(){return g1(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Q={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},o0={basic:{uniforms:pm([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:pm([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:pm([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:pm([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:pm([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Y(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:pm([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:pm([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:pm([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:pm([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:pm([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:pm([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:pm([Q.common,Q.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:pm([Q.lights,Q.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};o0.physical={uniforms:pm([o0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var s0={r:0,b:0,g:0},c0=new na,l0=new q;l0.set(-1,0,0,0,1,0,0,0,1);function u0(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new i0(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(s0,gm(e)),n.buffers.color.setClear(s0.r,s0.g,s0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new pd(new mp(1,1,1),new nh({name:`BackgroundCubeMaterial`,uniforms:fm(o0.backgroundCube.uniforms),vertexShader:o0.backgroundCube.vertexShader,fragmentShader:o0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(c0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(l0),l.material.toneMapped=J.getTransfer(i.colorSpace)!==un,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new pd(new lm(2,2),new nh({name:`BackgroundMaterial`,uniforms:fm(o0.background.uniforms),vertexShader:o0.background.vertexShader,fragmentShader:o0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=J.getTransfer(i.colorSpace)!==un,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function d0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function f0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function p0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function m0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new au,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var h0=256,g0=3,_0=20,ev=256,tv=16,nv=3,rv=new K,iv=new Y,av=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new m1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=rv}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(iv));let h=new l_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(h0,pr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?h0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=h1(e,!1,!1),n=Math.log2(e)-g0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=h1(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ov(),this._integrationMaterial=sv());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/tv);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-nv)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ev*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cv());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ov(){return g1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ev}u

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
	`)}function sv(){return g1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tv}},`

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
	`)}function cv(){return g1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_0}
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
	`)}function lv(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new p1(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new av(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new av(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function uv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function dv(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?al:il)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function fv(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function pv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function mv(e,t,n){let r=new WeakMap,i=new hi;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ea(h,p,m,u);g.type=C,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hv(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gv={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _v(e,t,n,r,i,a){let o=new _i(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new tu;u.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new X([0,2,0,0,2,0],2));let d=new rh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pd(u,d),p=new a_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new _i(t,n,{type:w,depthBuffer:!1,stencilBuffer:!1}),c=new _i(t,n,{type:w,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new dp(t,n),a===!0&&(l.format=P,l.type=D)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},J.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=gv[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ey=new mi,ty=new dp(1,1),ny=new fp(1),ry=new ea,iy=new ta,ay=new up,oy=[],sy=[],cy=new Float32Array(16),ly=new Float32Array(9),uy=new Float32Array(4);function dy(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=oy[i];if(a===void 0&&(a=new Float32Array(i),oy[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fy(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function py(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function my(e,t){let n=sy[t];n===void 0&&(n=new Int32Array(t),sy[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fy(n,t))return;e.uniform2fv(this.addr,t),py(n,t)}}function _y(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fy(n,t))return;e.uniform3fv(this.addr,t),py(n,t)}}function e2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fy(n,t))return;e.uniform4fv(this.addr,t),py(n,t)}}function t2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fy(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),py(n,t)}else{if(fy(n,r))return;uy.set(r),e.uniformMatrix2fv(this.addr,!1,uy),py(n,r)}}function n2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fy(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),py(n,t)}else{if(fy(n,r))return;ly.set(r),e.uniformMatrix3fv(this.addr,!1,ly),py(n,r)}}function r2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fy(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),py(n,t)}else{if(fy(n,r))return;cy.set(r),e.uniformMatrix4fv(this.addr,!1,cy),py(n,r)}}function i2(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function a2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fy(n,t))return;e.uniform2iv(this.addr,t),py(n,t)}}function o2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fy(n,t))return;e.uniform3iv(this.addr,t),py(n,t)}}function s2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fy(n,t))return;e.uniform4iv(this.addr,t),py(n,t)}}function c2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function l2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fy(n,t))return;e.uniform2uiv(this.addr,t),py(n,t)}}function u2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fy(n,t))return;e.uniform3uiv(this.addr,t),py(n,t)}}function d2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fy(n,t))return;e.uniform4uiv(this.addr,t),py(n,t)}}function f2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function p2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?f2(ty):ey,n.setTexture2D(t||a,i)}function m2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||iy,i)}function h2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?f2(ny):ay,n.setTextureCube(t||a,i)}function g2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ry,i)}function _2(e){switch(e){case 5126:return hy;case 35664:return gy;case 35665:return _y;case 35666:return e2;case 35674:return t2;case 35675:return n2;case 35676:return r2;case 5124:case 35670:return i2;case 35667:case 35671:return a2;case 35668:case 35672:return o2;case 35669:case 35673:return s2;case 5125:return c2;case 36294:return l2;case 36295:return u2;case 36296:return d2;case 35678:case 36198:case 36298:case 36306:case 35682:return p2;case 35679:case 36299:case 36307:return m2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return g2}}function e4(e,t){e.uniform1fv(this.addr,t)}function t4(e,t){let n=dy(t,this.size,2);e.uniform2fv(this.addr,n)}function n4(e,t){let n=dy(t,this.size,3);e.uniform3fv(this.addr,n)}function r4(e,t){let n=dy(t,this.size,4);e.uniform4fv(this.addr,n)}function i4(e,t){let n=dy(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function a4(e,t){let n=dy(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function o4(e,t){let n=dy(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function s4(e,t){e.uniform1iv(this.addr,t)}function c4(e,t){e.uniform2iv(this.addr,t)}function l4(e,t){e.uniform3iv(this.addr,t)}function u4(e,t){e.uniform4iv(this.addr,t)}function d4(e,t){e.uniform1uiv(this.addr,t)}function f4(e,t){e.uniform2uiv(this.addr,t)}function p4(e,t){e.uniform3uiv(this.addr,t)}function m4(e,t){e.uniform4uiv(this.addr,t)}function h4(e,t,n){let r=this.cache,i=t.length,a=my(n,i),o;fy(r,a)||(e.uniform1iv(this.addr,a),py(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?f2(ty):ey;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function g4(e,t,n){let r=this.cache,i=t.length,a=my(n,i);fy(r,a)||(e.uniform1iv(this.addr,a),py(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||iy,a[e])}function _4(e,t,n){let r=this.cache,i=t.length,a=my(n,i),o;fy(r,a)||(e.uniform1iv(this.addr,a),py(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?f2(ny):ay;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function e3(e,t,n){let r=this.cache,i=t.length,a=my(n,i);fy(r,a)||(e.uniform1iv(this.addr,a),py(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ry,a[e])}function t3(e){switch(e){case 5126:return e4;case 35664:return t4;case 35665:return n4;case 35666:return r4;case 35674:return i4;case 35675:return a4;case 35676:return o4;case 5124:case 35670:return s4;case 35667:case 35671:return c4;case 35668:case 35672:return l4;case 35669:case 35673:return u4;case 5125:return d4;case 36294:return f4;case 36295:return p4;case 36296:return m4;case 35678:case 36198:case 36298:case 36306:case 35682:return h4;case 35679:case 36299:case 36307:return g4;case 35680:case 36300:case 36308:case 36293:return _4;case 36289:case 36303:case 36311:case 36292:return e3}}var n3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_2(t.type)}},r3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t3(t.type)}},i3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},a3=/(\w+)(\])?(\[|\.)?/g;function o3(e,t){e.seq.push(t),e.map[t.id]=t}function s3(e,t,n){let r=e.name,i=r.length;for(a3.lastIndex=0;;){let a=a3.exec(r),o=a3.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){o3(n,l===void 0?new n3(s,e,t):new r3(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new i3(s),o3(n,e)),n=e}}}var c3=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);s3(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function l3(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var u3=37297,d3=0;function f3(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var p3=new q;function m3(e){J._getMatrix(p3,J.workingColorSpace,e);let t=`mat3( ${p3.elements.map(e=>e.toFixed(4))} )`;switch(J.getTransfer(e)){case ln:return[t,`LinearTransferOETF`];case un:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function h3(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+f3(e.getShaderSource(t),r)}return i}var g3={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},_3=new K;function e6(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function t6(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function n6(e){return e!==``}function r6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a6=/^[ \t]*#include +<([\w\d./]+)>/gm;function o6(e){return e.replace(a6,s6)}function s6(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return o6(n)}var c6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l6(e){return e.replace(c6,u6)}function u6(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function d6(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var f6={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},p6={302:`ENVMAP_MODE_REFRACTION`},m6={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function h6(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return f6[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:p6[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:m6[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(n6).join(`
`),p=e6(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n6).join(`
`)).length>0&&(g+=`
`)):(h=[d6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(n6).join(`
`),g=[d6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=g3[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,function(e,t){let n=m3(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(J.getLuminanceCoefficients(_3),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_3.x.toFixed(4)}, ${_3.y.toFixed(4)}, ${_3.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(n6).join(`
`)),o=o6(o),o=r6(o,n),o=i6(o,n),s=o6(s),s=r6(s,n),s=i6(s,n),o=l6(o),s=l6(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=l3(i,i.VERTEX_SHADER,v),x=l3(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=h3(i,b,`vertex`),n=h3(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new c3(i,m),w=t6(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,u3)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=d3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var g6=0,_6=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eb(e),t.set(e,n)),n}},eb=class{constructor(e){this.id=g6++,this.code=e,this.usedTimes=0}};function tb(e,t,n,r,i,a){let o=new pa,s=new _6,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=o0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,I=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,L=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,et=ue&&!!i.clearcoatMap,tt=ue&&!!i.clearcoatNormalMap,nt=ue&&!!i.clearcoatRoughnessMap,rt=de&&!!i.diffuseRoughnessMap,it=me&&!!i.iridescenceMap,at=me&&!!i.iridescenceThicknessMap,ot=he&&!!i.sheenColorMap,st=he&&!!i.sheenRoughnessMap,ct=!!i.specularMap,lt=!!i.specularColorMap,ut=!!i.specularIntensityMap,dt=ge&&!!i.transmissionMap,ft=ge&&!!i.thicknessMap,pt=!!i.gradientMap,R=!!i.alphaMap,mt=i.alphaTest>0,ht=!!i.alphaHash,gt=!!i.extensions,z=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(z=e.toneMapping);let _t=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,B={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:J.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?_t.length-1:null,envMapSize:ne?_t[0].width:null,aoMap:re,lightMap:ie,bumpMap:I,normalMap:ae,displacementMap:oe,emissiveMap:L,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:et,clearcoatNormalMap:tt,clearcoatRoughnessMap:nt,diffuseRoughness:de,diffuseRoughnessMap:rt,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:it,iridescenceThicknessMap:at,sheen:he,sheenColorMap:ot,sheenRoughnessMap:st,specularMap:ct,specularColorMap:lt,specularIntensityMap:ut,transmission:ge,transmissionMap:dt,thicknessMap:ft,gradientMap:pt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:R,alphaTest:mt,alphaHash:ht,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:I&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:L&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:et&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:tt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(i.sheenRoughnessMap.channel),specularMapUv:ct&&p(i.specularMap.channel),specularColorMapUv:lt&&p(i.specularColorMap.channel),specularIntensityMapUv:ut&&p(i.specularIntensityMap.channel),transmissionMapUv:dt&&p(i.transmissionMap.channel),thicknessMapUv:ft&&p(i.thicknessMap.channel),alphaMapUv:R&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||R),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&J.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&J.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:gt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(gt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=o0[t];n=_m.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new h6(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function nb(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function rb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ib(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ab(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||rb),r.length>1&&r.sort(t||ib),i.length>1&&i.sort(t||ib)}}}function ob(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ab,e.set(t,[i])):n>=r.length?(i=new ab,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function sb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function cb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var lb=0;function ub(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function db(e){let t=new sb,n=cb(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new na,o=new na;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ub);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=lb++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function fb(e){let t=new db(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function pb(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new fb(e),t.set(n,[a])):r>=i.length?(a=new fb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var mb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hb=`uniform sampler2D shadow_pass;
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
}`,gb=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],_b=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],e8=new na,t8=new K,n8=new K;function r8(e,t,n){let r=new rf,i=new G,a=new G,o=new hi,s=new ih,c=new ah,l={},u=n.maxTextureSize,f={0:1,1:0,2:2},p=new nh({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:mb,fragmentShader:hb}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new tu;g.setAttribute(`position`,new rl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pd(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],f=l.shadow;if(f===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new _i(i.x,i.y,{format:te,type:w,minFilter:m,magFilter:m,generateMipmaps:!1}),f.map.texture.name=l.name+`.shadowMap`,f.map.depthTexture=new dp(i.x,i.y,C),f.map.depthTexture.name=l.name+`.shadowMapDepth`,f.map.depthTexture.format=N,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=d,f.map.depthTexture.magFilter=d}else l.isPointLight?(f.map=new p1(i.x),f.map.depthTexture=new fp(i.x,S)):(f.map=new _i(i.x,i.y),f.map.depthTexture=new dp(i.x,i.y,S)),f.map.depthTexture.name=l.name+`.shadowMap`,f.map.depthTexture.format=N,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=m,f.map.depthTexture.magFilter=m):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=d,f.map.depthTexture.magFilter=d);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();l.isPointLight!==!0&&f.updateMatrices(l,s);let y=f.camera.layers.mask&0xfffffffe?f.camera.layers:s.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(l.isPointLight){let e=f.camera,n=f.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),t8.setFromMatrixPosition(l.matrixWorld),e.position.copy(t8),n8.copy(e.position),n8.add(gb[t]),e.up.copy(_b[t]),e.lookAt(n8),e.updateMatrixWorld(),n.makeTranslation(-t8.x,-t8.y,-t8.z),e8.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(e8,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),T(n,s,i,l,y,this.type)}f.isPointLightShadow!==!0&&this.type===3&&b(f,s),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,f)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new _i(i.x,i.y,{format:te,type:w}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function i8(e,t){let n=new function(){let t=!1,n=new hi,r=null,i=new hi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ar[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new hi().fromArray(F),ne=new hi().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),I(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),I(e.CULL_FACE),se(0);function I(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let L={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(I(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(L[r],L[i],L[o],L[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ae(e.CULL_FACE):(I(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(I(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:I,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):I(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?I(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function a8(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new G,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):gn(`canvas`)}function D(e,t,n){let r=1,i=lt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ln:J.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),ee(e),I(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),ee(e),oe(e)}function I(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function oe(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let L=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?et(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ue={[c]:e.REPEAT,[l]:e.CLAMP_TO_EDGE,[u]:e.MIRRORED_REPEAT},de={[d]:e.NEAREST,[f]:e.NEAREST_MIPMAP_NEAREST,[p]:e.NEAREST_MIPMAP_LINEAR,[m]:e.LINEAR,[h]:e.LINEAR_MIPMAP_NEAREST,[g]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&rr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=d,s=s!==1003&&s!==1006&&a.mipmaps.length>0?f:d),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),F(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=se(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=J.getPrimaries(J.workingColorSpace),r=o.colorSpace===``?null:J.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=ct(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=N(o,r);if(o.isDepthTexture)m=M(o.format===P,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&ge(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=l1(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=l1(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=lt(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=lt(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function et(t,o,s){if(o.image.length!==6)return;let c=me(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=J.getPrimaries(J.workingColorSpace),r=o.colorSpace===``?null:J.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ct(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(pe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===P,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=lt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function tt(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),st(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ot(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function nt(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;st(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ot(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ot(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);st(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ot(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ot(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function rt(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=ot(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)st(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)st(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function it(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)rt(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?rt(i.__webglFramebuffer[0],t,0):rt(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),nt(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),nt(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let at=[];function ot(e){return Math.min(i.maxSamples,e.samples)}function st(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ct(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(J.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function lt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&tt(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&it(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),F(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&st(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ot(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),nt(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)tt(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else tt(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),tt(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)tt(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else tt(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&it(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(st(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(at.length=0,at.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&at.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,at))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=st,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function o8(e,t){return{convert:function(n,r=``){let i,a=J.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var s8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c8=`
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

}`,l8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nh({vertexShader:s8,fragmentShader:c8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pd(new lm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},u8=class extends or{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new l8,g={},v=t.getContextAttributes(),y=null,b=null,x=[],C=[],w=new G,T=null,E=null,O=new i_;O.viewport=new hi;let k=new i_;k.viewport=new hi;let A=[O,k],j=new u_,F=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new _o,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new _o,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new _o,x[e]=t),t.getHandSpace()};function te(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<x.length;e++){let t=C[e];t!==null&&(C[e]=null,x[e].disconnect(t))}F=null,ee=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?P:N,a=v.stencil?D:S);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new _i(d.textureWidth,d.textureHeight,{format:M,type:_,depthTexture:new dp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new _i(f.framebufferWidth,f.framebufferHeight,{format:M,type:_,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=O.near=t,j.far=k.far=O.far=n,(F!==j.near||ee!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),F=j.near,ee=j.far),j.layers.mask=e.layers.mask|6,O.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ie(j,i);for(let e=0;e<a.length;e++)ie(a[e],i);j.projectionMatrix.copy(O.projectionMatrix),j.projectionMatrixInverse.copy(O.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),I(e,j,i)};function I(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=lr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ae=null,oe=new d1;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new i_,o.layers.enable(n),o.viewport=new hi,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new pp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=C[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},d8=new na,f8=new q;f8.set(-1,0,0,0,1,0,0,0,1);function p8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(d8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(f8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gm(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function m8(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var h8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),g8=null;function _8(){return g8===null&&(g8=new gd(h8,16,16,te,w),g8.name=`DFG_LUT`,g8.minFilter=m,g8.magFilter=m,g8.wrapS=l,g8.wrapT=l,g8.generateMipmaps=!1,g8.needsUpdate=!0),g8}var ex=class{constructor(e={}){let{canvas:t=_n(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([re,ne,ee]),v=new Set([_,S,b,D,T,E]),y=new Uint32Array(4),x=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,te=null,ie=null,I=null;this._outputColorSpace=sn;let ae=0,oe=0,L=null,se=-1,ce=null,le=new hi,ue=new hi,de=null,fe=new Y(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,et=null,tt=new hi(0,0,me,he),nt=new hi(0,0,me,he),rt=!1,it=new rf,at=new of,ot=!1,st=!1,ct=new na,lt=new K,ut=new hi,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function pt(){return L===null?ge:1}let R=n;function mt(e,n){return t.getContext(e,n)}let ht,gt,z,_t,B,V,en,tn,nn,rn,an,on,cn,ln,un,dn,fn,mn,hn,gn,er,nr,rr;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sr,!1),t.addEventListener(`webglcontextrestored`,cr,!1),t.addEventListener(`webglcontextcreationerror`,lr,!1),R===null){let t=`webgl2`;if((R=mt(t,e))===null)throw mt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ar()}catch(e){throw t.removeEventListener(`webglcontextlost`,sr,!1),t.removeEventListener(`webglcontextrestored`,cr,!1),t.removeEventListener(`webglcontextcreationerror`,lr,!1),U(`WebGLRenderer: `+e.message),e}function ar(){ht=new uv(R),ht.init(),er=new o8(R,ht),gt=new p0(R,ht,e,er),z=new i8(R,ht),gt.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),te=R.createFramebuffer(),ie=R.createFramebuffer(),I=R.createFramebuffer(),_t=new pv(R),B=new nb,V=new a8(R,ht,z,B,gt,er,_t),en=new lv(N),tn=new f1(R),nr=new d0(R,tn),nn=new dv(R,tn,_t,nr),rn=new hv(R,nn,tn,nr,_t),mn=new mv(R,gt,V),un=new m0(B),an=new tb(N,en,ht,gt,nr,un),on=new p8(N,B),cn=new ob,ln=new pb(ht),fn=new u0(N,en,z,rn,p,s),dn=new r8(N,rn,gt),rr=new m8(R,_t,gt,z),hn=new f0(R,ht,_t),gn=new fv(R,ht,_t),_t.programs=an.programs,N.capabilities=gt,N.extensions=ht,N.properties=B,N.renderLists=cn,N.shadowMap=dn,N.state=z,N.info=_t}m!==1009&&(M=new _v(m,t.width,t.height,o,r,i));let or=new u8(N,R);this.xr=or,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){or.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(tt)},this.setViewport=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),z.viewport(le.copy(tt).multiplyScalar(pt()).round())},this.getScissor=function(e){return e.copy(nt)},this.setScissor=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),z.scissor(ue.copy(nt).multiplyScalar(pt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(e){z.setScissorTest(rt=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){et=e},this.getClearColor=function(e){return e.copy(fn.getClearColor())},this.setClearColor=function(){fn.setClearColor(...arguments)},this.getClearAlpha=function(){return fn.getClearAlpha()},this.setClearAlpha=function(){fn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=h.has(t)}if(e){let e=L.texture.type,t=v.has(e),n=fn.getClearColor(),r=fn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,R.clearBufferuiv(R.COLOR,0,y)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,R.clearBufferiv(R.COLOR,0,x))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sr,!1),t.removeEventListener(`webglcontextrestored`,cr,!1),t.removeEventListener(`webglcontextcreationerror`,lr,!1),M!==null&&M.dispose(),fn.dispose(),cn.dispose(),ln.dispose(),V.dispose(),B.dispose(),en.dispose(),rn.dispose(),nn.dispose(),nr.dispose(),rr.dispose(),an.dispose(),or.dispose(),or.removeEventListener(`sessionstart`,fr),or.removeEventListener(`sessionend`,pr),mr.stop()};function sr(e){e.preventDefault(),tr(`WebGLRenderer: Context Lost.`),P=!0}function cr(){tr(`WebGLRenderer: Context Restored.`),P=!1;let e=_t.autoReset,t=dn.enabled,n=dn.autoUpdate,r=dn.needsUpdate,i=dn.type;ar(),_t.autoReset=e,dn.enabled=t,dn.autoUpdate=n,dn.needsUpdate=r,dn.type=i}function lr(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ur(e){let t=e.target;t.removeEventListener(`dispose`,ur),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){an.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&an.releaseShaderCache(e)})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=dt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ai(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nr.setup(i,r,s,n,c);let h,g=hn;if(c!==null&&(h=tn.get(c),(g=gn).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*pt()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*pt()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ht.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tn.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function W(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),ot===!0&&un.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,q(e,t,r),e.side=0,e.needsUpdate=!0,q(e,t,r),e.side=2):q(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),k=ln.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),F!==null&&F.updateLights(k.state.lightsArray),st=this.localClippingEnabled,(ot=un.init(this.clippingPlanes,st))===!0&&un.setGlobalState(this.clippingPlanes,t),F!==null&&dn.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];W(o,n,t,e),r.add(o)}else W(i,n,t,e),r.add(i)}}),k=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ht.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dr=null;function fr(){mr.stop()}function pr(){mr.start()}let mr=new d1;mr.setAnimationLoop(function(e){dr&&dr(e)}),typeof self<`u`&&mr.setContext(self),this.setAnimationLoop=function(e){dr=e,or.setAnimationLoop(e),e===null?mr.stop():mr.start()},or.addEventListener(`sessionstart`,fr),or.addEventListener(`sessionend`,pr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,t);let n=or.enabled===!0&&or.isPresenting===!0,r=M!==null&&(L===null||n)&&M.begin(N,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),or.enabled===!0&&or.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(or.cameraAutoUpdate===!0&&or.updateCamera(t),t=or.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,L),k=ln.get(e,j.length),k.init(t),k.state.textureUnits=V.getTextureUnits(),j.push(k),ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?at.setFromArrayCamera(t):it.setFromProjectionMatrix(ct,pn,t.reversedDepth),st=this.localClippingEnabled,ot=un.init(this.clippingPlanes,st),O=cn.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,or.enabled===!0&&or.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&hr(e,t,-1/0,N.sortObjects)}hr(e,t,0,N.sortObjects),O.finish(),F!==null&&F.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(_e,et),(ft=or.enabled===!1||or.isPresenting===!1||or.hasDepthSensing()===!1)&&fn.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),ot===!0&&un.beginShadows();let i=k.state.shadowsArray;if(dn.render(i,e,t),ot===!0&&un.endShadows(),(r&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)G(n,r,e,i[t]);ft&&fn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gr(O,e,n,n.viewport)}}else r.length>0&&G(n,r,e,t),ft&&fn.render(e),gr(O,e,t)}L!==null&&oe===0&&(V.updateMultisampleRenderTarget(L),V.updateRenderTargetMipmap(L)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),nr.resetDefaultState(),se=-1,ce=null,j.pop(),j.length>0?(k=j[j.length-1],V.setTextureUnits(k.state.textureUnits),ot===!0&&un.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,F!==null&&F.renderEnd()};function hr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ut.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ct);let i=rn.update(e),a=e.material;a.visible&&O.push(e,i,a,n,ut.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ut.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ut.copy(e.boundingSphere.center)),ut.applyMatrix4(e.matrixWorld).applyMatrix4(ct)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,ut.z,s,t)}}else a.visible&&O.push(e,i,a,n,ut.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hr(i[e],t,n,r)}function gr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),ot===!0&&un.setGlobalState(N.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&_r(i,t,n),a.length>0&&_r(a,t,n),o.length>0&&_r(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function G(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ht.has(`EXT_color_buffer_half_float`)||ht.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new _i(1,1,{generateMipmaps:!0,type:e?w:_,minFilter:g,samples:Math.max(4,gt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:J.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(fe),(pe=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),ft&&fn.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),ot===!0&&un.setGlobalState(N.clippingPlanes,r),_r(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),ht.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ei(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(fe,pe),d!==void 0&&(r.viewport=d),N.toneMapping=u}function _r(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ei(o,t,n,s,l,c)}}function ei(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function ti(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function q(e,t,n){t.isScene!==!0&&(t=dt);let r=B.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=an.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=an.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=en.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ur),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ii(e,s),d}else s.uniforms=an.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=an.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=un.uniform),ii(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ti(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ni(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=q(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ri(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=c3.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ii(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ai(e,t,n,r,i){t.isScene!==!0&&(t=dt),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?N.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:J.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=en.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=k.state.lights;if(ot===!0&&(st===!0||e!==ce)){let t=e===ce&&r.id===se;un.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==un.numPlanes||v.numIntersection!==un.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ti(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?ni(r,t,i,s,h):q(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,S,v));let w=!1,T=!1,E=!1,D=S.getUniforms(),O=v.uniforms;if(z.useProgram(S.program)&&(E=T=w=!0),r.id!==se&&(se=r.id,T=!0),w||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(R,`projectionMatrix`,e.projectionMatrix),D.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(R,lt.setFromMatrixPosition(e.matrixWorld)),gt.logarithmicDepthBuffer&&D.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,E=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(R,`sunShadowMap`,y.state.sunShadowMap,V),y.state.directionalShadowMap.length>0&&D.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,V),y.state.spotShadowMap.length>0&&D.setValue(R,`spotShadowMap`,y.state.spotShadowMap,V),y.state.pointShadowMap.length>0&&D.setValue(R,`pointShadowMap`,y.state.pointShadowMap,V)),i.isSkinnedMesh){D.setOptional(R,i,`bindMatrix`),D.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(D.setOptional(R,i,`batchingTexture`),D.setValue(R,`batchingTexture`,i._matricesTexture,V),D.setOptional(R,i,`batchingIdTexture`),D.setValue(R,`batchingIdTexture`,i._indirectTexture,V),D.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&mn.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=_8()),T){if(D.setValue(R,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&oi(O,E),a&&r.fog===!0&&on.refreshFogUniforms(O,a),on.refreshMaterialUniforms(O,r,ge,he,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}c3.upload(R,ri(v),O,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(c3.upload(R,ri(v),O,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(R,`center`,i.center),D.setValue(R,`modelViewMatrix`,i.modelViewMatrix),D.setValue(R,`normalMatrix`,i.normalMatrix),D.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rr.update(n,S),rr.bind(n,S)}}return S}function oi(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(tt).multiplyScalar(ge).round(),ue.copy(nt).multiplyScalar(ge).round(),de=rt;if(n!==0&&(r=te),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function si(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=gt.textureFormatReadable(e.format),t.__typeReadable=gt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=si(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,er.convert(c),er.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=si(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,er.convert(u),er.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ir(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=er.convert(t.format),_=er.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ie),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,I);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,z.reset(),nr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=J._getDrawingBufferColorSpace(e),t.unpackColorSpace=J._getUnpackColorSpace()}},tx={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},nx=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},rx=new a_(-1,1,1,-1,0,1),ix=new class extends tu{constructor(){super(),this.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new X([0,2,0,0,2,0],2))}},ax=class{constructor(e){this._mesh=new pd(ix,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ox=class extends nx{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof nh?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_m.clone(e.uniforms),this.material=new nh({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ax(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},sx=class extends nx{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},cx=class extends nx{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},lx=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new G);this._width=n.width,this._height=n.height,t=new _i(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:w}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ox(tx),this.copyPass.material.blending=0,this.timer=new d_}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}sx!==void 0&&(r instanceof sx?n=!0:r instanceof cx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new G);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ux=class extends nx{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Y}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},dx={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},fx=class extends nx{constructor(){super(),this.isOutputPass=!0,this.uniforms=_m.clone(dx.uniforms),this.material=new rh({name:dx.name,uniforms:this.uniforms,vertexShader:dx.vertexShader,fragmentShader:dx.fragmentShader}),this._fsQuad=new ax(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},J.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},px={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Y(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},mx=class e extends nx{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new G(256,256):new G(e.x,e.y),this.clearColor=new Y(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _i(i,a,{type:w,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new _i(i,a,{type:w,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new _i(i,a,{type:w,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=px;this.highPassUniforms=_m.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nh({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new G(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_m.clone(tx.uniforms),this.blendMaterial=new nh({uniforms:this.copyUniforms,vertexShader:tx.vertexShader,fragmentShader:tx.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Y,this._oldClearAlpha=1,this._basic=new pu,this._fsQuad=new ax(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new G(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new nh({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new G(.5,.5)},direction:{value:new G(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new nh({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};mx.BlurDirectionX=new G(1,0),mx.BlurDirectionY=new G(0,1);var hx=class extends mx{constructor(...e){super(...e);let t=this.materialHighPassFilter,n=`gl_FragColor = mix( outputColor, texel, alpha );`;t.fragmentShader=t.fragmentShader.replace(n,`alpha *= pow( clamp( texel.a, 0.0, 1.0 ), 4.0 ); ${n}`)}render(e,t,n){let r=this._fsQuad,i=(t,n)=>{r.material=t,e.setRenderTarget(n),r.render(e)},a=this.renderTargetsHorizontal,o=this.renderTargetsVertical;this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,i(this.materialHighPassFilter,this.renderTargetBright);let s=this.renderTargetBright;this.separableBlurMaterials.forEach((e,t)=>{e.uniforms.colorTexture.value=s.texture,e.uniforms.direction.value=mx.BlurDirectionX,i(e,a[t]),e.uniforms.colorTexture.value=a[t].texture,e.uniforms.direction.value=mx.BlurDirectionY,i(e,o[t]),s=o[t]});let c=this.compositeMaterial.uniforms;c.bloomStrength.value=this.strength,c.bloomRadius.value=this.radius,c.bloomTintColors.value=this.bloomTintColors,i(this.compositeMaterial,a[0])}get glow(){return this.renderTargetsHorizontal[0].texture}},gx=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),$=(e,t,n)=>{let r=gx((n-e)/(t-e));return r*r*(3-2*r)},_x=(e,t,n)=>e+(t-e)*n;function e5(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var t5=`
float hash(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec3 x){
  vec3 i = floor(x), f = fract(x); f = f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<6;i++){ s+=a*noise(p); p=p*2.03+vec3(7.1,3.7,1.9); a*=.5; } return s; }
`,n5=0,r5=()=>performance.now()-n5<10?void 0:new Promise(e=>setTimeout(()=>{n5=performance.now(),e()},0));function i5(e,t){let n=new as;n.add(new pd(new dm(50,48,32),new nh({side:1,depthWrite:!1,vertexShader:`varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:t5+`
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
      }`})));let r=new p1(t,{type:w}),i=new l_(.1,100,r);i.coordinateSystem=e.coordinateSystem,i.updateCoordinateSystem(),i.updateMatrixWorld(!0);let a=e.getRenderTarget();return r.clear(e,!0,!0,!1),e.setRenderTarget(a),{texture:r.texture,async bake(){e.setRenderTarget(r,0);let t=e.compileAsync(n,i.children[0]);e.setRenderTarget(null),await t;for(let t=0;t<6;t++)await new Promise(e=>setTimeout(e,30)),e.setRenderTarget(r,t),e.render(n,i.children[t]),e.setRenderTarget(null);n.children[0].geometry.dispose(),n.children[0].material.dispose()}}}function a5(e,t){let n=new Float32Array(e*3),r=new Float32Array(e*2);for(let i=0;i<e;i++){let e=t()*2-1,a=t()*Math.PI*2,o=Math.sqrt(1-e*e);n.set([Math.cos(a)*o,e,Math.sin(a)*o],i*3),r.set([.8+t()**7*2.6,t()],i*2)}let i=new tu;i.setAttribute(`position`,new rl(n,3)),i.setAttribute(`aInfo`,new rl(r,2));let a=new cp(i,new nh({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:{value:0},uRatio:{value:1}},vertexShader:`attribute vec2 aInfo; uniform float uTime, uRatio; varying vec3 vC;
      void main(){ gl_Position = projectionMatrix*vec4(mat3(viewMatrix)*position*80.,1.); gl_PointSize = max(1.5,aInfo.x*1.7*uRatio);
      vC = mix(vec3(.45,.72,1.),vec3(.75,1.,.95),aInfo.y)*(.4+.3*sin(uTime*.8+aInfo.y*90.))*aInfo.x; }`,fragmentShader:`varying vec3 vC; void main(){ gl_FragColor = vec4(vC*smoothstep(.5,.05,length(gl_PointCoord-.5)),1.); }`}));return a.frustumCulled=!1,a}var o5={w:3.36,h:3.2},s5=.02,c5=`
vec3 ages(float x){ // past = ice white, today = cyan, future = green
  vec3 c = mix(vec3(.62,.84,1.), vec3(.10,.72,.95), smoothstep(-.95,.10,x));
  return mix(c, vec3(.04,.95,.46), smoothstep(.0,1.05,x));
}`,l5=e=>new mg().loadAsync(e).then(e=>(e.colorSpace=``,e.anisotropy=4,e));function u5(e){let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`,{willReadFrequently:!0});return n.drawImage(e,0,0),{d:n.getImageData(0,0,t.width,t.height).data,w:t.width,h:t.height}}var d5=[{from:[-3.7,1.55,-.6],color:[1,.56,.13]},{from:[-3.7,0,.5],color:[.16,.56,1]},{from:[-3.7,-1.55,-.3],color:[.62,.84,1]}],f5=t5+c5+`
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
}`;async function p5(e,t){let[n,r]=await Promise.all([l5(`/bust/head.webp`),l5(`/bust/shape.webp`)]),i=u5(n.image),a=u5(r.image),o=e5(11),s=(e,t,n,r)=>e.d[(Math.min(e.h-1,n*e.h|0)*e.w+Math.min(e.w-1,t*e.w|0))*4+r]/255,c=new Float32Array(e*3),l=new Float32Array(e*4),u=new Float32Array(e),d=new Float32Array(e),f=[];for(let e=0;e<i.w*i.h;e++){e&32767||await r5();let t=i.d[e*4+2];t>46&&o()<t/255&&f.push(e)}for(let t=0;t<e;t++){t&1023||await r5();let e=o()<.5,n,r;if(e){let e=f[o()*f.length|0];n=(e%i.w+o())/i.w,r=((e/i.w|0)+o())/i.h}else do n=o(),r=o();while(s(a,n,r,1)<.6||o()<(r-.72)*3.4);c.set([(n-.478)*o5.w,(.5-r)*o5.h,s(a,n,r,0)*.8*o5.h/2+(e?.012:.004)],t*3),l.set([o(),o(),o(),o()],t*4),u[t]=+!!e,d[t]=o()*3|0}let p=new tu;p.setAttribute(`position`,new rl(c,3)),p.setAttribute(`aR`,new rl(l,4)),p.setAttribute(`aLine`,new rl(u,1)),p.setAttribute(`aLane`,new rl(d,1));let m={uOut:{value:0},uTime:{value:0},uForm:{value:0},uPour:{value:0},uRatio:{value:1},uHeight:{value:1},uSolid:{value:0},uTilt:{value:new q},uPointer:{value:new K(9,9,0)},uSky:{value:t},uSkyOn:{value:0},uMap:{value:n},uShape:{value:r},uFrom:{value:d5.map(e=>new K(...e.from))},uCols:{value:d5.map(e=>new K(...e.color))}},h=new cp(p,new nh({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:m,vertexShader:f5,fragmentShader:`varying vec3 vC; void main(){ float d = length(gl_PointCoord-.5)*2.; if(d>1.) discard; float c = 1.-d; gl_FragColor = vec4(vC*(c*c*.8+pow(c,5.)*1.5),1.); }`}));h.frustumCulled=!1,h.renderOrder=2;let g=new lm(o5.w,o5.h,220,210);g.translate((.5-.478)*o5.w,0,0);let _=new pd(g,new nh({transparent:!0,uniforms:m,vertexShader:`uniform sampler2D uShape; varying vec2 vU; varying vec3 vP, vW; varying mat3 vN;
      void main(){ vU = uv; vec3 p = position; p.z = texture2D(uShape,uv).r*.8*${(o5.h/2).toFixed(3)}; vP = p; vec4 w = modelMatrix*vec4(p,1.); vW = w.xyz; vN = mat3(modelMatrix); gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:t5+c5+`uniform sampler2D uMap, uShape; uniform samplerCube uSky; uniform float uSolid, uTime, uSkyOn; varying vec2 vU; varying vec3 vP, vW; varying mat3 vN;
      void main(){
        float mask = smoothstep(.35,.75,texture2D(uShape,vU).g); if(mask < .01) discard;
        // the relief fills in from today's line outwards
        float front = uSolid*2.4-abs(vP.x-${s5.toFixed(2)})-.35*fbm(vP*2.4), on = smoothstep(0.,.35,front); if(on <= 0.) discard;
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
        float fade = smoothstep(${(-o5.h/2+.05).toFixed(2)},${(-o5.h/2+.85).toFixed(2)},vP.y);
        gl_FragColor = vec4(col, mask*on*fade*.94);
      }`}));return _.renderOrder=1,{dust:h,glass:_,uniforms:m}}var m5={transparent:!0,depthWrite:!1,blending:5,blendSrc:204,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201},h5=[.3,.74,1],g5=[.03,.95,.42],_5=[1,.5,.1],e7=2.0944,t7=`varying vec3 vC; void main(){ float c = 1.-length(gl_PointCoord-.5)*2.; if(c < 0.) discard; gl_FragColor = vec4(vC*(c*c*.8+pow(c,5.)*1.4),1.); }`,n7=`uniform float uHeight; varying vec3 vC;
void grain(vec4 mv, vec3 col, float light, float big, float unit){ gl_Position = projectionMatrix*mv; float d = -mv.z, px = (.0085+.0150*big)*unit*uHeight*projectionMatrix[1][1]*.5/max(d,.05), size = clamp(px,uHeight*.0016,uHeight*.0085);
  gl_PointSize = size; vC = mix(col,vec3(.85,1.,1.),clamp(big*.6,0.,.8))*light*mix(.40,1.,min(1.,px/size))*smoothstep(.12*unit,.75*unit,d); }`;function r7(e,t,n,r){let i=e5(t),a=new Float32Array(e*3),o=new Float32Array(e*4);for(let t=0;t<e;t++)a.set([i(),(Math.floor(i()*7)+.5+(i()-.5)*.7)/7,t%3],t*3),o.set([i(),i(),i(),i()],t*4);let s=new tu;s.setAttribute(`position`,new rl(a,3)),s.setAttribute(`aR`,new rl(o,4));let c=new cp(s,new nh({...m5,uniforms:n,vertexShader:r,fragmentShader:t7}));return c.frustumCulled=!1,c.renderOrder=1,c}function i7(e,t,n){let r=t?6e3:13e3,i={uTime:e,uHeight:{value:800},uGather:{value:0},uFade:{value:1},uCols:{value:[h5,g5,_5].map(e=>new K(...e))}},a=[1,-.55,.45],o=(e,t,r,i)=>{let o=n+8.6*t**1.25+r,s=e*e7+.5+3.5*t**.62;return[Math.cos(s)*o,i*t+a[e]*2.8*t**1.4,Math.sin(s)*o]},s=r7(r,41,i,`attribute vec4 aR; uniform float uTime, uGather, uFade; uniform vec3 uCols[3]; ${n7}
    void main(){ float arm = position.z, s = fract(position.x-uTime*.011*(.75+.5*aR.x)), stray = step(.74,aR.y), loose = step(.90,aR.x), w = .05+1.25*s, lat = (position.y*2.-1.)*w+stray*(aR.z-.5)*3.6*(.25+s);
      float r = ${n.toFixed(3)}+8.6*pow(s,1.25)+lat, a = arm*${e7}+.5+3.5*pow(s,.62), lift = arm < .5 ? 1. : arm < 1.5 ? -.55 : .45;
      vec3 p = vec3(cos(a)*r,(aR.w-.5)*(.03+.85*s)*(1.+2.*stray)+lift*2.8*pow(s,1.4)+.05*s*sin(lat*9.+s*18.-uTime*.5),sin(a)*r);
      float t = clamp(uGather*1.6-aR.x*.6,0.,1.); t = t*t*(3.-2.*t)*(1.-loose); float h = aR.z*2.-1., b = aR.w*6.2832+(1.-t)*2.2+loose*uTime*.012, R = 2.8+7.*aR.y; vec3 c = vec3(cos(b)*sqrt(1.-h*h),h*.8,sin(b)*sqrt(1.-h*h))*R; p = mix(c,p,t);
      float big = pow(fract(aR.x*17.3)*.999,16.), ends = smoothstep(0.,.025,s)*smoothstep(1.,.70,s), tw = .75+.25*sin(uTime*(1.+aR.y*2.)+aR.z*90.);
      grain(modelViewMatrix*vec4(p,1.),uCols[int(arm+.5)],(.60+1.30*exp(-s*6.)+3.*big)*mix(.62,ends*(1.-.25*stray),t)*tw*uFade*1.15,big,2.1); }`),c=e5(8),l=[],u=[],d=[h5,g5,_5];for(let e=0;e<3;e++)for(let t=0;t<6;t++){let t=(c()*2-1)*1.5,n=(c()-.5)*.9,r=.12+c()*.16,i=.75+c()*.25,a;for(let s=0;s<=130;s++){let c=s/130,f=.002+c*i,p=o(e,f,t*(.05+f),n),m=r*Math.min(1,c*14)*(1-c)**.8,h=d[e].map(e=>(e*.85+.12)*m);a&&(l.push(...a[0],...p),u.push(...a[1],...h)),a=[p,h]}}let f=new tu;f.setAttribute(`position`,new X(l,3)),f.setAttribute(`color`,new X(u,3));let p=new tp(f,new sf({...m5,vertexColors:!0}));p.frustumCulled=!1,p.renderOrder=s.renderOrder=0;let m=new ho;return m.add(s,p),{group:m,set(e,t,n,a){m.visible=t>.01,i.uGather.value=e,i.uFade.value=t,i.uHeight.value=n,p.material.opacity=$(.55,1,e)*t,s.geometry.setDrawRange(0,Math.floor(r*a))}}}function a7(e,t,n,r){let i=n?2400:5500,a={uTime:t,uHeight:{value:800},uForm:{value:0},uOpen:{value:0},uLeave:{value:0},uWork:{value:0},uFade:{value:1},uCols:{value:[h5,g5,e].map(e=>new K(...e))}},o=`attribute vec4 aR; uniform float uTime, uForm, uOpen, uLeave, uWork, uFade; uniform vec3 uCols[3];
    vec3 path(float s, float stray, float burst){ float arm = position.z, in0 = mix(.92,.70,uOpen);
      float r = in0+3.3*pow(s,1.1)+(position.y*2.-1.)*(.03+.42*s)+stray*(aR.z-.5)*2.2*(.2+s), a = arm*${e7}+2.9*pow(s,.65)-uTime*.025+burst*(.5+aR.x);
      r = max(r,in0)*(1.+burst*(.25+.9*aR.z)); float climb = pow(1.-s,7.)*uOpen*uWork, tilt = .40*(1.-uOpen);
      vec3 p = vec3(cos(a)*r,(aR.w-.5)*(.05+.7*s)*(1.+1.6*stray),sin(a)*r); p.yz = mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*p.yz; p.y += .20-.06*uOpen+uOpen*(.10*s+climb*(.15+.75*aR.z))+burst*(aR.x-.35)*1.1; p.xz *= 1.-climb*.45;
      float up = uLeave*uLeave; p.y += up*(1.+5.*aR.x); p.xz *= mix(1.,.55,up);
      float t = clamp(uForm*1.6-aR.x*.6,0.,1.); t = t*t*(3.-2.*t); return mix(p*(1.8+1.6*aR.z)+vec3(0.,(aR.y-.5)*3.,0.),p,t); }`,s=r7(i,r,a,`${o} ${n7}
    void main(){ float arm = position.z, s = fract(position.x-uTime*.020*(.7+.6*aR.x)), stray = step(.70,aR.y), burst = sin(3.1416*uOpen), t = clamp(uForm*1.6-aR.x*.6,0.,1.); vec3 p = path(s,stray,burst);
      float big = pow(aR.x*.999,15.), ends = smoothstep(0.,.03,s)*smoothstep(1.,.66,s), tw = .75+.25*sin(uTime*(1.+aR.y*2.)+aR.z*90.);
      vec4 w = modelMatrix*vec4(p,1.); grain(viewMatrix*w,uCols[int(arm+.5)],(.60+1.*exp(-s*5.)+3.2*big+1.2*burst)*ends*(1.-.2*stray)*tw*(.25+.75*t)*(1.-uLeave)*(1.-.50*uOpen+.3*burst)*uFade*1.3,big,2.5); }`),c=e5(r+7),l=[],u=[];for(let e=0;e<3;e++)for(let t=0;t<4;t++){let t=c()*1.6-.3,n=[c(),0,.5,c()];for(let r=0;r<70;r++)for(let i of[r,r+1])l.push(.002+i/70*.9,t,e),u.push(...n)}let d=new tu;d.setAttribute(`position`,new X(l,3)),d.setAttribute(`aR`,new X(u,4));let f=new tp(d,new nh({...m5,uniforms:a,vertexShader:`${o} varying vec3 vC; void main(){ float s = position.x, burst = sin(3.1416*uOpen); vec4 mv = modelViewMatrix*vec4(path(s,0.,burst),1.); gl_Position = projectionMatrix*mv; float run = pow(fract(s*1.2+uTime*(.05+.04*aR.x)+aR.w),14.); vC = uCols[int(position.z+.5)]*(.10+.10*aR.x+.6*run)*smoothstep(0.,.06,s)*smoothstep(.9,.45,s)*(1.-.60*uOpen)*uForm*uForm*(1.-uLeave)*uFade*smoothstep(.5,2.,-mv.z); }`,fragmentShader:`varying vec3 vC; void main(){ gl_FragColor = vec4(vC,1.); }`}));return f.frustumCulled=!1,f.renderOrder=1,s.add(f),s.visible=!1,{points:s,hide(){s.visible=!1},set(e,t,n,r,o,c,l=1){s.visible=e>.01&&r<.99&&l>.01,a.uForm.value=e,a.uOpen.value=t,a.uWork.value=n,a.uLeave.value=r,a.uFade.value=l,a.uHeight.value=o,s.geometry.setDrawRange(0,Math.floor(i*c))}}}function o7(e,t){let n=[[.75,.3,2.62],[-.55,.5,2.95],[.15,-.62,3.25]],r=new ho,i={uTime:t,uHeight:{value:800},uShow:{value:1},uC:{value:new K(...e)}},a=[],o=[],s=[],c=n.map(([e,t,n])=>({m:new na().makeRotationFromEuler(new fa(e,0,t)),r:n}));c.forEach(({m:t,r:n})=>{let i=[];for(let e=0;e<200;e++){let r=e/200*Math.PI*2;i.push(...new K(Math.cos(r)*n,0,Math.sin(r)*n).applyMatrix4(t).toArray())}let o=new np(new tu().setAttribute(`position`,new X(i,3)),new sf({...m5,color:new Y(...e.map(e=>e*.55+.3)),opacity:.18}));a.push(o),r.add(o)});for(let e=0;e<5;e++)o.push(e%3,e*2.4,.1+e%3*.035),s.push(c[e%3].r);let l=new tu;l.setAttribute(`position`,new X(o,3)),l.setAttribute(`aA`,new X(s,1));let u=new cp(l,new nh({...m5,uniforms:{...i,uM:{value:c.map(e=>new q().setFromMatrix4(e.m))}},vertexShader:`attribute float aA; uniform float uTime, uHeight; uniform mat3 uM[3]; void main(){ float a = position.y+uTime*position.z; vec4 mv = modelViewMatrix*vec4(uM[int(position.x+.5)]*vec3(cos(a),0.,sin(a))*aA,1.); gl_Position = projectionMatrix*mv; gl_PointSize = min(.95*uHeight*projectionMatrix[1][1]*.5/max(-mv.z,.1),uHeight*.09); }`,fragmentShader:`uniform vec3 uC; uniform float uShow; void main(){ float d = length(gl_PointCoord-.5)*2.; if(d > 1.) discard; gl_FragColor = vec4((mix(uC,vec3(.8,1.,1.),.7)*smoothstep(.17,.12,d)*1.7+uC*pow(1.-d,3.)*.55)*uShow,1.); }`}));return u.frustumCulled=!1,r.add(u),{group:r,set(e,t){r.visible=e>.01,i.uShow.value=e,i.uHeight.value=t,a.forEach(t=>{t.material.opacity=.18*e})}}}function s7(e,t,n,r,i,a=3){let o=e5(a),s=new Float32Array(t*3),c=new Float32Array(t*3),l=new Float32Array(t*3),u=new Float32Array(t*2),d=new K,f=new K,p=e.map(e=>new sm(e.pts.map(e=>new K(...e)),!1,`centripetal`)),m={uTime:r,uFade:i,uHeight:{value:800}};for(let r=0;r<t;r++){let t=r%e.length,i=o(),a=o()<.3?3.5:1;p[t].getPoint(i,d),p[t].getTangent(i,f);for(let e of[`x`,`y`,`z`])d[e]+=(o()+o()-1)*n*a;d.toArray(s,r*3),f.toArray(c,r*3),l.set(e[t].color,r*3),u.set([o(),a>1?.6:1],r*2)}let h=new tu;for(let[e,t,n]of[[`position`,s,3],[`aT`,c,3],[`aC`,l,3],[`aI`,u,2]])h.setAttribute(e,new rl(t,n));let g=new cp(h,new nh({...m5,depthTest:!1,uniforms:m,fragmentShader:t7,vertexShader:`attribute vec3 aT, aC; attribute vec2 aI; uniform float uTime, uFade; ${n7}
    void main(){ float f = fract(aI.x+uTime*.06), big = pow(fract(aI.x*37.),14.); grain(modelViewMatrix*vec4(position+aT*(f-.5)*2.6,1.),aC,(.8+2.8*big)*sin(f*3.1416)*aI.y*uFade*1.2,big,2.); }`}));return g.frustumCulled=!1,g.renderOrder=3,{mesh:g,u:m}}var c7=[.55,.8,1],l7=[.1,.45,1],u7=[1,.5,.1],d7=[.05,1,.45],f7={transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2};function p7(e,t,n=90){let r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=0,d=e5(77),f=new K,p=new K;for(let t of e){let e=new sm(t.pts.map(e=>new K(...e)),!1,`centripetal`),m=e.getLength(),h=d(),[g,_]=t.span||[0,1],v=t.seg||n;for(let n=0;n<=v;n++){let d=n/v;e.getPoint(d,f),e.getTangent(d,p);for(let e of[-1,1])r.push(f.x,f.y,f.z),i.push(p.x,p.y,p.z),a.push(d,e),o.push(...t.color),s.push(t.w??.05,t.gain??1,h,m),c.push(g+(_-g)*d,t.live??.05,t.end??0,t.start??.2);if(n){let e=u+n*2;l.push(e-2,e-1,e,e-1,e+1,e)}}u+=(v+1)*2}let m=new tu,h=(e,t,n)=>m.setAttribute(e,new X(t,n));h(`position`,r,3),h(`aT`,i,3),h(`uv`,a,2),h(`aC`,o,3),h(`aA`,s,4),h(`aB`,c,4),m.setIndex(l);let g={uTime:t,uGrow:{value:1},uFade:{value:1}},_=new pd(m,new nh({...f7,uniforms:g,vertexShader:t5+`attribute vec3 aT, aC; attribute vec4 aA, aB; uniform float uTime; varying vec2 vU; varying vec3 vC; varying vec4 vA, vB;
      void main(){ vU = uv; vC = aC; vA = aA; vB = aB; float hold = smoothstep(0.,.12,uv.x)*smoothstep(1.,.82,uv.x); vec3 q = vec3(uv.x*aA.w*.55-uTime*.10,aA.z*40.,uTime*.13);
        vec3 p = position+(vec3(noise(q),noise(q+17.),noise(q+31.))-.5)*aB.y*hold*2.; vec4 w = modelMatrix*vec4(p,1.); vec3 T = normalize(mat3(modelMatrix)*aT), V = normalize(cameraPosition-w.xyz), S = cross(T,V); S /= max(length(S),.15);
        gl_Position = projectionMatrix*viewMatrix*vec4(w.xyz+S*uv.y*aA.x,1.); }`,fragmentShader:`uniform float uTime, uGrow, uFade; varying vec2 vU; varying vec3 vC; varying vec4 vA, vB;
      void main(){ if(vB.x > uGrow) discard; float s = vU.y*vU.y, l = vU.x*vA.w, wide = clamp(fwidth(vU.y)*1.2,0.,.6);
        float core = exp(-s/(.006+wide*wide)), halo = exp(-s*5.)*(1.-s)*.20, r = l*.20-uTime*(.10+.12*vA.z)+vA.z*9., q = fract(r), q2 = fract(r*1.7+.4); float pulse = pow(q,16.)*smoothstep(1.,.965,q)*1.5+.6*pow(q2,26.)*smoothstep(1.,.975,q2);
        float ends = smoothstep(0.,vB.w,vU.x)*(vB.z > 0. ? smoothstep(1.,1.-vB.z,vU.x) : 1.), tip = exp(-(uGrow-vB.x)*26.)*step(uGrow,.999);
        gl_FragColor = vec4((vC*(core*.55+halo)+mix(vC,vec3(1.),.45)*pulse*(core*1.7+halo*2.0)+mix(vC,vec3(1.),.6)*tip*(core+halo)*2.)*vA.y*ends*uFade,1.); }`}));return _.frustumCulled=!1,_.renderOrder=3,{mesh:_,u:g}}function m7(e,t,n,r,i){let a=new sm(e.map(e=>new K(...e))),o=[],s=[],c=[],l=a.getLength(),u=new K,d=new K;for(let e=0;e<=160;e++){let n=e/160,r=a.getPoint(n),i=a.getTangent(n);d.crossVectors(i,u.set(0,.05,6.5).sub(r)).normalize();let l=t*$(-.05,.22,n);for(let e of[-1,1])o.push(r.x+d.x*l*e,r.y+d.y*l*e-0,r.z+d.z*l*e),s.push(n,e);if(e){let t=e*2;c.push(t-2,t-1,t,t-1,t+1,t)}}let f=new tu;f.setAttribute(`position`,new X(o,3)),f.setAttribute(`uv`,new X(s,2)),f.setIndex(c);let p={uTime:r,uGrow:{value:1},uFade:{value:1},uC:{value:new K(...n)},uS:{value:new K(...i,l)}},m=new pd(f,new nh({...f7,uniforms:p,vertexShader:`varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vU; uniform float uTime, uGrow, uFade; uniform vec3 uC, uS;
      void main(){ float at = mix(uS.x,uS.y,vU.x); if(at > uGrow) discard; float a = abs(vU.y), f = fwidth(vU.y), l = vU.x*uS.z, kerb = smoothstep(.07+f,.02,abs(a-.90));
        float lane = smoothstep(.045+f,.01,abs(a-.32)), d = fract(l*.55-uTime*.62), dash = smoothstep(0.,.10,d)*smoothstep(.55,.42,d), d2 = fract(l*.23-uTime*.50+step(0.,vU.y)*.37), run = pow(d2,5.)*smoothstep(1.,.96,d2);
        float car = run*exp(-pow((a-.61)/.13,2.)), fade = smoothstep(0.,.14,vU.x)*smoothstep(1.,.90,vU.x);
        gl_FragColor = vec4((uC*(kerb*(.80+.9*run)+lane*dash*.75+.055+.10*(1.-a))+mix(uC,vec3(1.),.6)*car*1.5)*fade*uFade,1.); }`}));return m.frustumCulled=!1,m.renderOrder=3,{mesh:m,u:p}}function h7(e,t){let n=new ho,r=e5(41),i=e=>(r()-.5)*e,a=[],o=[{color:u7,way:[[-15,-4.4,-13],[-9,-3.5,-7.5],[-5.2,-2.35,-2.6],[-2.9,-1.35,-.2],[-1.25,-.4,.4]]},{color:l7,way:[[-17,-1.6,-15],[-10.5,-3.4,-8],[-6,-2.55,-3.6],[-3.1,-1.12,-.8],[-1.32,-.2,.35]]},{color:c7,way:[[-10,5.4,-13],[-6.6,3.9,-7.5],[-4.1,2.45,-3.2],[-2.45,1.1,-.6],[-1.42,.1,.35]]}],s=[[-.75,.1,.62],[-.28,.28,.72],[.02,.22,.74]],c=new K,l=new K,u=new K,d=new K(0,0,1);o.forEach(({color:e,way:t},n)=>{let o=new sm(t.map(e=>new K(...e))),f=(e,t,n)=>(o.getPoint(e,c),o.getTangent(e,l),u.crossVectors(l,d).normalize(),[c.x+u.x*Math.cos(t)*n,c.y+u.y*Math.cos(t)*n,c.z+Math.sin(t)*n]);for(let t=0;t<10;t++){let n=t/10*6.283,o=3.6+r()*1.2,c=t===0?0:.18+r()*.26,l=[];for(let e=0;e<=15;e++){let t=e/15;l.push(f(t,n+t*o,c*(.1+1.5*(1-t)**.8)))}s.forEach(([e,t,n],r)=>{let a=.2*(1-r/2);l.push([e+i(a),t+i(a*2.6),n+i(.04)])}),a.push({pts:l,color:e,w:t?.03+r()*.026:.085,gain:t?.26+r()*.22:.6,span:[0,.56],live:.05,start:.3,seg:170})}for(let t=0;t<9;t++){let t=.18+r()*.42,i=.2+r()*.12,o=(n===2?1.57:-1.57)+1.57+(r()-.5)*2.6,s=.9+r()*1.5,c=[];for(let e=0;e<=8;e++){let n=e/8;c.push(f(t+i*n,o,s*(1-n)**1.7))}a.push({pts:c,color:e,w:.024,gain:.36,span:[.5*t,.5*(t+i)],live:.04,start:.6,end:.18,seg:50})}});let f=t?[5.04,4.52,-20]:[8.13,4.89,-20],p=[1.06,.2,.42];for(let e=0;e<15;e++){let t=-1.25+e/14*2.7,n=2.2+r()*2.2,o=-1.5-r()*6,s=e<5;a.push({pts:[[.02,.22,.74],[.55,.2+t*.1,.7],[p[0]+.1,p[1]+t*.22,p[2]],[p[0]+n*.45,p[1]+t*n*.34,o*.35],[p[0]+n*1.15,p[1]+t*n*.95+i(.7),o]],color:s?u7:e%3?[.03,.62,.42]:l7,w:.03+r()*.02,gain:s?.36:.48,span:[.56,.98],live:.16,start:.05,end:.55,seg:90})}let m=[...t?[[.87,.45,.6],[1.04,.33,.4],[1.35,.33,-.4],[1.96,.65,-2.6],[2.94,1.41,-7],[3.85,2.54,-12]]:[[.9,.17,.62],[1.16,-.03,.45],[1.67,-.15,-.3],[2.61,.03,-2.2],[3.98,.74,-6],[5.83,2.2,-12]],f],h=p7(a,e),g=p7([{pts:[[.02,.22,.74],[.5,.16,.72],...m],color:d7,w:.07,gain:.75,span:[.56,1],live:0,start:.04,seg:140}],e),_=m7(m,t?.17:.25,d7,e,[.6,1]),v={uTime:e,uOn:{value:0}},y=new pd(new lm(5.7,5.7),new nh({...f7,uniforms:v,vertexShader:`varying vec2 vU; void main(){ vU = uv*2.-1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vU; uniform float uTime, uOn; void main(){ float d = length(vU), a = atan(vU.y,vU.x), f = fwidth(d), r = 0.; if(d > 1.) discard; r += smoothstep(.016+f,.006,abs(d-.22))*1.2; r += smoothstep(.013+f,.005,abs(d-.42))*step(.28,fract(a*1.432+uTime*.05))*.9; r += smoothstep(.010+f,.004,abs(d-.64))*step(.5,fract(a*3.82-uTime*.06))*.7; float w = fract(uTime*.28); r += smoothstep(.05,.0,abs(d-w))*(1.-w)*.5; r += exp(-d*d*70.)*2.4+exp(-d*3.2)*.22*(1.-d); gl_FragColor = vec4(mix(vec3(.05,1.,.45),vec3(.85,1.,.9),exp(-d*d*40.))*r*uOn,1.); }`}));y.scale.setScalar(t?.46:1),y.position.set(...f),y.renderOrder=3,y.frustumCulled=!1;let b={uTime:e,uOn:{value:0}},x=new pd(new lm(1.5,1.5),new nh({...f7,uniforms:b,vertexShader:`varying vec2 vU; void main(){ vU = uv*2.-1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vU; uniform float uTime, uOn; void main(){ float d = length(vU), w = fract(uTime*.42); if(d > 1.) discard; float r = exp(-d*d*190.)*1.8+exp(-d*8.)*.20+smoothstep(.06,.0,abs(d-w*.9))*(1.-w)*(1.-w)*.55; gl_FragColor = vec4(mix(vec3(.10,.85,.80),vec3(1.),exp(-d*d*60.))*r*uOn,1.); }`}));return x.position.set(.02,.22,.76),x.renderOrder=4,n.add(h.mesh,_.mesh,g.mesh,y,x),{group:n,tick(e,t,r){n.visible=t>.01;for(let n of[h,g,_])n.u.uGrow.value=e,n.u.uFade.value=t;v.uOn.value=t*$(.92,1,e),b.uOn.value=t*$(.5,.58,e)*(1+1.5*Math.exp(-Math.max(0,e-.56)*14)),y.quaternion.copy(r.quaternion),x.quaternion.copy(r.quaternion)}}}function g7(e){let t=e5(9),n=new ho,r=e=>(t()-.5)*e,i=[u7,l7,c7],a=[],o=[],s=[];for(let e=0;e<3;e++)for(let t=0;t<8;t++){let n=2.2-e*2.2,o=()=>r(.75);a.push({pts:[[-8.5,n+o(),-2],[-5.5,n*1.05+o(),-1],[-2.6,n*.75+o(),0],[.4,n*.35+o()*.7,0],[3,o()*.7,-.5]],color:i[e],w:t?.035:.1,gain:t?.42:.7,live:.22,start:.25,end:.12})}for(let e=0;e<12;e++){let t=()=>r(.9);a.push({pts:[[1.6,t()*.6,-.5],[3.6,t()*.7,-.3],[5.6,.3+t(),-1],[8.6,1+t()*2,-2]],color:d7,w:e?.035:.12,gain:e?.45:.8,live:.22,start:.2,end:.2})}for(let e=0;e<26;e++){let n=t()*6.283,i=2.5+t()*1.3,a=.32+t()*.12,s=[];for(let e=0;e<=10;e++){let t=n+e*.42,o=i*(1+.05*Math.sin(e));s.push([2.15+Math.cos(t)*o*1.25,Math.sin(t)*o*(.75+a*.3)+r(.12),Math.sin(t+.6)*o*.5-.8])}o.push({pts:s,color:e%4==0?u7:e%3?d7:l7,w:e%6?.032:.085,gain:e%6?.45:.7,live:.12,start:.35,end:.35})}for(let e=0;e<30;e++){let n=-1.3+e/29*2.6,a=8+t()*2;s.push({pts:[[-a,n*3.4+r(1),-4-t()*3],[-4.6,n*2.6+r(.6),-1.6],[-1.4,n*1.5+r(.3),-.4],[1.1,n*.85,0],[4.4,n*.55,-.3],[8.6,n*.5,-1.5]],color:i[e%3].map((e,t)=>_x(e,d7[t],.35)),w:e%7?.034:.09,gain:e%7?.4:.62,live:.18,start:.35,end:.35})}let c=[a,o,s].map(t=>{let r=p7(t,e,70);return r.dust=s7(t,1800,.6,e,r.u.uFade),r.mesh.add(r.dust.mesh),n.add(r.mesh),r});return{group:n,tick(e,t,r){n.visible=e.some(e=>e>.01),c.forEach((n,i)=>{n.mesh.visible=e[i]>.01,n.u.uFade.value=gx(e[i]),n.mesh.position.y=t[i],n.dust.u.uHeight.value=r})}}}var _7=[.05,1,.45],e9=[1,.5,.08],t9=[.55,.8,1],n9=[.1,.5,1],r9=[1,.2,.1],i9=[.8,.95,1],a9={transparent:!0,depthWrite:!1,blending:2,side:2},o9=`gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);`,s9=class{constructor(e,{x0:t=-.76,x1:n=.7,y0:r=.06,h:i=.8,z:a=1.04,span:o=1,pad:s=[44,40]}={}){Object.assign(this,{x0:t,x1:n,y0:r,h:i,z:a,span:o,pad:s,sy:1}),this.u={uK:{value:0},uFade:{value:0},uFly:{value:0},uSy:{value:1},uTime:e},this.group=new ho,this.tags=[],this.ticks=[],this.rounds=[]}stretch(e){this.sy=this.u.uSy.value=this.group.scale.y=e;for(let[t,n]of this.rounds)t.scale.y=1/e,t.position.y=n*(1-1/e)}round(e,t){return this.rounds.push([e,t]),e}X(e){return this.x0+(this.x1-this.x0)*e/this.span}Y(e){return this.y0+this.h*e}put(e,t,n,r,i=5,a={}){let o=new pd(e,new nh({...a9,...a,uniforms:{...this.u,...t},vertexShader:n,fragmentShader:r}));return o.frustumCulled=!1,o.renderOrder=i,this.group.add(o),o}strip(e,{color:t=i9,w:n=.03,core:r=60,dash:i=0,at:a=[0,.1],pulse:o=0,gain:s=1,dz:c=0,order:l=5}={}){let u=[],d=[],f=[],p=[],m=0,h=e.map((t,n)=>m+=n?Math.hypot(t[0]-e[n-1][0],t[1]-e[n-1][1]):0);return e.forEach((t,r)=>{let i=e[Math.max(0,r-1)],a=e[Math.min(e.length-1,r+1)],o=a[0]-i[0],s=a[1]-i[1],l=Math.hypot(o,s)||1;for(let e of[-1,1])u.push(t[0]-s/l*e*n,t[1]+o/l*e*n,this.z+c),d.push(h[r]/m,e);if(r){let e=r*2;p.push(e-2,e-1,e,e-1,e+1,e)}}),f.push(new tu),f[0].setAttribute(`position`,new X(u,3)),f[0].setAttribute(`uv`,new X(d,2)),f[0].setIndex(p),this.put(f[0],{uC:{value:new K(...t)},uR:{value:new G(...a)},uD:{value:i*m},uO:{value:new hi(r,o,s,m)}},`varying vec2 vU; void main(){ vU = uv; vec3 p = position; ${o9} }`,`varying vec2 vU; uniform float uK, uFade, uTime, uD; uniform vec2 uR; uniform vec3 uC; uniform vec4 uO;
      void main(){ float g = clamp((uK-uR.x)/(uR.y-uR.x),0.,1.); if(vU.x > g || g <= 0.) discard; float s = vU.y*vU.y, c = exp(-s*uO.x), h = exp(-s*5.)*(1.-s)*.15;
        float p = uO.y*pow(fract(vU.x*uO.w*1.1-uTime*.28),9.), d = uD > 0. ? smoothstep(.62,.56,abs(fract(vU.x*uD)-.5)*2.) : 1.;
        gl_FragColor = vec4(uC*uO.z*uFade*((c*(.95+1.8*p)+h*(1.+2.6*p))*d + step(g,.999)*exp(-(g-vU.x)*uO.w*16.)*exp(-s*3.5)*(1.-s)*1.5),1.); }`,l)}curve(e,t,n,r={}){let i=r.n||90;return this.strip(Array.from({length:i+1},(r,a)=>{let o=t+(n-t)*a/i;return[this.X(o),this.Y(e(o))]}),r)}area(e,t,n,r,{color:i=_7,at:a=[0,.1],hatch:o=0,gain:s=1,order:c=4}={}){let l=[],u=[],d=[];for(let i=0;i<=60;i++){let a=n+(r-n)*i/60;if(l.push(this.X(a),this.Y(t(a)),this.z-.004,this.X(a),this.Y(e(a)),this.z-.004),u.push(i/60,0,i/60,1),i){let e=i*2;d.push(e-2,e,e-1,e-1,e,e+1)}}let f=new tu;return f.setAttribute(`position`,new X(l,3)),f.setAttribute(`uv`,new X(u,2)),f.setIndex(d),this.put(f,{uC:{value:new K(...i)},uR:{value:new G(...a)},uO:{value:new G(o,s)}},`varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vP = position; vec3 p = position; ${o9} }`,`varying vec2 vU; varying vec3 vP; uniform float uK, uFade, uTime; uniform vec2 uR, uO; uniform vec3 uC; void main(){ float g = clamp((uK-uR.x)/(uR.y-uR.x),0.,1.); if(vU.x > g || g <= 0.) discard; float f = fract((vP.x+vP.y)*uO.x-uTime*.12), a = uO.x > 0. ? .05+.26*smoothstep(.52,.58,f)*smoothstep(1.,.94,f) : .07+.16*vU.y*vU.y; gl_FragColor = vec4(uC*a*uO.y*uFade,1.); }`,c)}box(e,t,n,r,{color:i=_7,d:a=.1,at:o=[0,.1],drop:s=0,gain:c=1,hatch:l=0}={}){return this.put(new mp(1,1,1),{uC:{value:new K(...i)},uR:{value:new G(...o)},uB:{value:new hi(e,t,n,r)},uO:{value:new hi(a,s,c,l)}},`varying vec2 vU; varying vec3 vP; varying float vG; uniform float uK; uniform vec2 uR; uniform vec4 uB, uO; void main(){ vU = uv; float g = clamp((uK-uR.x)/(uR.y-uR.x),0.,1.); g = g*g*(3.-2.*g); vG = g; vec3 p = vec3(uB.x+position.x*uB.z, uB.y+(position.y+.5)*uB.w*(uO.y > 0. ? 1. : max(g,.0001))+uO.y*(1.-g), ${this.z.toFixed(3)}+(position.z-.5)*uO.x); vP = p; ${o9} }`,`varying vec2 vU; varying vec3 vP; varying float vG; uniform float uFade, uTime; uniform vec3 uC; uniform vec4 uO; void main(){ if(vG <= 0.) discard; vec2 m = min(vU,1.-vU)/fwidth(vU); float l = 1.-smoothstep(.5,2.,min(m.x,m.y)), f = fract((vP.x+vP.y)*uO.w-uTime*.12), h = uO.w > 0. ? .22*smoothstep(.52,.6,f) : 0.; gl_FragColor = vec4(uC*uO.z*uFade*(.05+.13*vU.y*vU.y+h+l*.7)*smoothstep(0.,.15,vG),1.); }`,4)}glow(e,t,n,{color:r=i9,at:i=[0,.05],order:a=6}={}){return this.put(new lm(2,2),{uC:{value:new K(...r)},uR:{value:new G(...i)}},`varying vec2 vU; uniform float uSy; void main(){ vU = position.xy; vec3 p = vec3(${e.toFixed(4)}+position.x*${n.toFixed(4)},${t.toFixed(4)}+position.y*${n.toFixed(4)}/uSy,${(this.z+.004).toFixed(4)}); ${o9} }`,`varying vec2 vU; uniform float uK, uFade, uTime; uniform vec2 uR; uniform vec3 uC; void main(){ float g = clamp((uK-uR.x)/(uR.y-uR.x),0.,1.), d = length(vU), w = fract(uTime*.45); if(d > 1. || g <= 0.) discard; gl_FragColor = vec4(uC*uFade*g*(smoothstep(.24,.18,d)*1.6+exp(-d*d*9.)*.5*(1.-d)+smoothstep(.07,.0,abs(d-.25-.7*w))*(1.-w)*.5),1.); }`,a)}lens(e,t,n,r,i,a,o,s){let c=this.X(e),l=this.Y(t),u=n-c,d=r-l,f=Math.hypot(u,d),p=s[0],m=s[1],h=p+(m-p)*.4,g=(e,t,n)=>Array.from({length:73},(r,i)=>[e+Math.cos(i/72*6.2832+2.3)*n,t+Math.sin(i/72*6.2832+2.3)*n]);this.round(this.strip(g(c,l,i/a),{at:[p,h],w:.01,gain:.8}),l),this.strip([[c+u/f*(i/a),l+d/f*(i/a)],[n-u/f*i,r-d/f*i]],{at:[p,h],w:.01,dash:34,gain:.7}),this.round(this.put(new hp(i,72),{uR:{value:new G(p,h)}},`varying vec2 vU; void main(){ vU = position.xy/${i.toFixed(4)}; vec3 p = position+vec3(${n.toFixed(4)},${r.toFixed(4)},${(this.z+.006).toFixed(4)}); ${o9} }`,`varying vec2 vU; uniform float uK, uFade; uniform vec2 uR; void main(){ float g = clamp((uK-uR.x)/(uR.y-uR.x),0.,1.); vec2 q = abs(fract(vU*4.)-.5); gl_FragColor = vec4(vec3(.008,.040,.058)+.022*smoothstep(.46,.5,max(q.x,q.y)), .94*g*uFade); }`,6,{blending:1}),r),this.round(this.strip(g(n,r,i),{at:[p,h],w:.018,dz:.008,order:7}),r);for(let{fn:t,color:s,dash:u=0}of o){let o=[];for(let s=-60;s<=60;s++){let u=e+s/60*(i/a)*(this.span/(this.x1-this.x0))*1.2,d=n+(this.X(u)-c)*a,f=r+(this.Y(t(u))-l)*a;Math.hypot(d-n,f-r)<i*.97&&o.push([d,f])}this.round(this.strip(o,{color:s,dash:u,at:[h,h+(m-p)*.3],w:.022,dz:.01,order:8}),r)}return e=>[n,r+(this.Y(e)-l)*a]}bracket(e,t,n,r,{color:i,at:a,dz:o=.012}){let s=.02*r;return this.strip([[e,t],[e+s,t],[e+s,(t+n)/2],[e+s,n],[e,n]],{color:i,at:a,w:.011,core:30,gain:1.3,dz:o,order:9})}axes(e,t,n=.05){this.strip([[this.x0,this.y0],[this.x1+.03,this.y0]],{at:[0,.1],w:.01,gain:.8}),this.strip([[this.x0,this.y0],[this.x0,this.Y(1.06)]],{at:[0,.1],w:.01,gain:.55});for(let[e,r]of t)this.strip([[this.x0,this.Y(e)],[this.x1,this.Y(e)]],{at:[.03,.16],w:.008,dash:40,gain:.24}),r&&this.tag(r,this.x0-.02,this.Y(e),n,`r axis`);for(let t of e)this.strip([[this.X(t),this.y0],[this.X(t),this.y0-.018]],{at:[.05,.1],w:.007,gain:.7}),this.tag(`m${t}`,this.X(t),this.y0-.05,n,`c axis`)}today(e,t,n=1.1){this.strip([[this.X(e),this.y0],[this.X(e),this.Y(n)]],{at:[t,t+.06],w:.014,gain:.9}),this.tag(`today`,this.X(e),this.Y(n)+.04,t+.03,`c`)}tag(e,t,n,r,i=`c`,a=9){this.tags.push({id:e,x:t,y:n,z:this.z,at:r,align:i,until:a})}blocks(e,t,{color:n=_7}={}){let r=Math.min(e.length,t.length),i=new o_,a=new mp(1,1,1);i.index=a.index;for(let e of[`position`,`uv`])i.setAttribute(e,a.attributes[e]);let o=(e,t,n)=>{let a=new Float32Array(r*t);for(let e=0;e<r;e++)a.set(n(e),e*t);i.setAttribute(e,new _d(a,t))};return o(`aP0`,3,t=>e[t].p),o(`aS0`,3,t=>e[t].s),o(`aP1`,3,e=>t[e].p),o(`aS1`,3,e=>t[e].s),o(`aI`,3,t=>[e[t].ry||0,t/r,t*73%97/97]),o(`aC`,3,e=>t[e].color||n),i.instanceCount=r,this.put(i,{},`attribute vec3 aP0, aS0, aP1, aS1, aI, aC; uniform float uFly, uSy; varying vec2 vU; varying vec3 vC; varying float vE, vA;
      void main(){ float t = clamp(uFly*1.75-aI.y*.75,0.,1.), e = t*t*(3.-2.*t), arc = sin(3.14159*e); vU = uv; vC = aC; vE = arc; vA = smoothstep(0.,.10,uFly-aI.y*.10);
        vec3 s = mix(aS0,aS1,e)*(1.+.004), q = position*s; float a = aI.x*(1.-e)+arc*(aI.z-.5)*5., b = arc*(aI.z-.5)*3.;
        q.yz = mat2(cos(b),sin(b),-sin(b),cos(b))*q.yz; q.xz = mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz;
        float k = mix(uSy,1.,e); vec3 p = mix(vec3(aP0.x,aP0.y/uSy,aP0.z),aP1,e)+vec3(q.x,q.y/k,q.z); p.y += arc*(.22+.34*aI.z)/uSy; p.z += arc*.30; ${o9} }`,`varying vec2 vU; varying vec3 vC; varying float vE, vA; void main(){ vec2 m = min(vU,1.-vU)/fwidth(vU); float l = 1.-smoothstep(.4,1.8,min(m.x,m.y)); gl_FragColor = vec4(vC*vA*(.045+.05*vU.y+l*.42-vE*(.03+.03*vU.y+l*.20)),1.); }`,3)}cells(e,t,n,r,{d:i=.075,color:a}={}){let o=t.reduce((e,t)=>e+t,0),s=[],c=0,l=0;return t.forEach((t,u)=>{c+=t;let d=Math.max(1,Math.round(c/o*e)-l);l+=d;for(let e=0;e<d;e++)s.push({p:[n[u],this.y0+t*(e+.5)/d,this.z-.05],s:[r,t/d*.96,i],color:a&&a(u)})}),s}tick(e){this.u.uK.value=e.k,this.u.uFade.value=e.fade,this.u.uFly.value=e.fly,this.group.visible=e.fly>.001||e.fade>.001,this.ticks.forEach(t=>t(e))}},c9=.64,l9=17,u9=13,d9=e=>-.2+.3*(e/.56)**2,f9=e=>{let t=-.68+1.36*e,n=.6*t/.56**2,r=Math.hypot(1,n);return{x:t,z:d9(t),ox:-n/r,oz:1/r}},p9=e=>.02+.105*(1-e/c9)**1.35,m9=e=>-(.018+.045*Math.sin((1-e/c9)*2.2)+.012*(1-e/c9)),h9=.74,g9=-.5,_9=.6,eS=18,tS=e=>-.16*(e/h9)**2,nS=(e,t)=>.135+.125*Math.sin(Math.PI*(.1+.8*t))**1.2+(.022+.03*t)*Math.cos(e/h9*Math.PI*4)+.05*(1-(e/h9)**2),rS=(e,t)=>g9+_9*t+tS(e)+.035*t*Math.cos(e/h9*Math.PI*4);function iS(){let e=[],t=[],n=[],r=(r,i,a,o)=>{let s=e.length/3,c=.001;for(let l=0;l<=i;l++)for(let u=0;u<=a;u++){let d=l/i,f=u/a,p=(e,t)=>e.map((e,n)=>e-t[n]),m=p(r(Math.min(1,d+c),f),r(Math.max(0,d-c),f)),h=p(r(d,f+c),r(d,f-c)),g=[m[1]*h[2]-m[2]*h[1],m[2]*h[0]-m[0]*h[2],m[0]*h[1]-m[1]*h[0]],_=(Math.hypot(...g)||1)*o;if(e.push(...r(d,f)),t.push(...g.map(e=>e/_)),l<i&&u<a){let e=s+l*(a+1)+u;n.push(e,e+1,e+a+1,e+a+1,e+1,e+a+2)}}},i=e=>.0165*(e<.14?Math.sqrt(1-(1-e/.14)**2):e>.68?1-.86*((e-.68)/.32)**1.5:1),a=e=>.036+(e>.68?.012*((e-.68)/.32)**1.4:0)-(e<.14?.003*(1-e/.14):0);r((e,t)=>{let n=t*Math.PI*2,r=Math.max(1e-4,i(e));return[Math.cos(n)*r,a(e)+Math.sin(n)*r,-.135+.27*e]},40,22,-1);let o=(e,t,n,i,a,o,s,c,l,u)=>r((r,d)=>{let f=_x(i,c,r),p=d*Math.PI*2,m=u*_x(1,.45,r);return[e*_x(t,o,r),_x(a,l,r)+Math.sin(p)*m*(.55+.45*Math.cos(p)),_x(n,s,r)-Math.cos(p)*f*.5]},8,14,e>0?-1:1);for(let e of[-1,1])o(e,.01,-.002,.062,.028,.128,.05,.018,.04,.0042),o(e,.128,.05,.018,.04,.134,.058,.009,.055,.002),o(e,.004,.112,.03,.046,.046,.13,.013,.05,.0022),r((t,n)=>{let r=n*Math.PI*2,i=.0082*(.86+.26*Math.sin(Math.PI*Math.min(1,t*1.25)))*(t>.75?1-(t-.75)*1.6:1);return[e*.046+Math.cos(r)*i,.0185+Math.sin(r)*i,-.034+.042*t]},10,16,-1);r((e,t)=>{let n=_x(.044,.019,e),r=t*Math.PI*2;return[Math.sin(r)*.0022*(1-e*.5),.05+e*.056,_x(.098,.133,e)-Math.cos(r)*n*.5]},8,14,1);let s=new tu;return s.setAttribute(`position`,new X(e,3)),s.setAttribute(`normal`,new X(t,3)),s.setIndex(n),s}var aS=.2,oS=-.3,sS=.105,cS=-.56,lS=.6,uS=46,dS=e=>new sm(e.map(([e,t])=>new K(e,t,0)),!1,`catmullrom`,.25).getPoints(110).map(e=>[e.x,e.y]),fS=78,pS=100,mS=78,hS=.0628,gS=23/fS,_S=pS*.5917/fS,eC=e=>(e===0?.6:5.6+(e-1)*3.6)/fS,tC=e=>e<=3?0:.7*((e-3)/16)**.85,nC=e=>{let t=hS+.5917*e;return[pS*Math.sin(t)/fS,(mS-pS*Math.cos(t))/fS,t]},rC=9,iC=5,aC=2,oC=e=>e*e*(3-2*e);function sC(e,t,{light:n,still:r,stops:i,tone:a,glow:o=.6,changed:s}){let c=e.frames,[l,u]=e.n,d=c.length,f=l+u-1,p=e.far,h=Math.ceil(d/p.cols),g=new Map,_=[],v=new Set,y=new gd(new Uint8Array(4),1,1);y.needsUpdate=!0;let b={uA:{value:y},uB:{value:y},uFar:{value:y},uPA:{value:new na},uPB:{value:new na},uZA:{value:new hi},uZB:{value:new hi},uSA:{value:new G(0,-1)},uSB:{value:new G(0,-1)},uEye:{value:new K},uSheet:{value:new hi(1/p.cols,1/h,.75/p.w,.75/p.h)},uMix:{value:0},uAlpha:{value:0},uCut:{value:-9},uTop:{value:.915+.1*Math.min(o,.6)},uTone:{value:new K(...a)}},x=new pd(new lm(1,1),new nh({uniforms:b,transparent:!0,premultipliedAlpha:!0,depthTest:!1,vertexShader:`uniform mat4 uLocal; varying vec3 vP; void main(){ vP = (uLocal*vec4(position,1.)).xyz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`precision highp float; varying vec3 vP; uniform sampler2D uA, uB, uFar; uniform mat4 uPA, uPB; uniform vec4 uZA, uZB, uSheet; uniform vec2 uSA, uSB; uniform vec3 uEye, uTone; uniform float uMix, uAlpha, uCut, uTop;
      // The pictures are finished colours; the page still adds exposure and tone mapping (Khronos neutral), so that is undone here
      vec3 undo(vec3 c){ c = mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); float m = max(c.r,max(c.g,c.b));
        if(m > .76){ float n = min(m,uTop), p = .0576/(1.-n)+.52, g = 1.-1./(.15*(p-n)+1.); c = max(vec3(0.),(min(c,vec3(n))-g*n)/(1.-g))*p/n; }
        float x = min(c.r,min(c.g,c.b)); return (c+(x < .04 ? sqrt(x/6.25)-x : .04))/1.15; }
      float inside(vec2 p){ vec2 e = min(p,1.-p); float m = min(e.x,e.y); return m < 0. ? 0. : .0005+smoothstep(0.,.06,m); } // soft towards the edge: while pictures in between are still missing, no border shows
      // distance of what the picture shows at p. s: range (y < 0: sheet not there yet), z: tile, distance of the target
      float depth(vec2 p, vec2 s, vec4 z){ if(s.y < 0.) return z.z; p = clamp(p,uSheet.zw,1.-uSheet.zw); return z.z/(s.x+s.y*texture2D(uFar,(z.xy+p)*uSheet.xy).r); }
      // along the line of sight to the place whose distance fits the map; xy: place in the picture, z: how well it fits, w: height
      vec4 seek(mat4 M, vec2 s, vec4 z, vec3 ray){ vec3 o = (M*vec4(uEye,1.)).xyw, d = (M*vec4(ray,0.)).xyw; float t = (z.z-o.z)/d.z, e = 0.; vec3 q;
        for(int i=0;i<5;i++){ q = o+d*t; e = depth(q.xy/q.z,s,z)-q.z; t += e/d.z*(i < 3 ? 1. : .6); } q = o+d*t; return vec4(q.xy/q.z,abs(e)/z.z,uEye.y+ray.y*t); }
      void main(){ vec3 ray = normalize(vP-uEye); vec4 a = seek(uPA,uSA,uZA,ray), b = seek(uPB,uSB,uZB,ray);
        float wa = inside(a.xy)*(1.-uMix)/(1.+a.z*60.), wb = inside(b.xy)*uMix/(1.+b.z*60.), w = wa+wb; if(w <= 0.) discard;
        vec4 t = (texture2D(uA,a.xy)*wa+texture2D(uB,b.xy)*wb)/w; float y = mix(a.w,b.w,wb/w)+.012*sin(a.x*23.); if(t.a < .02 || y < uCut) discard;
        vec3 c = undo(clamp(t.rgb/t.a,0.,1.)); if(uCut > -1.5) c += uTone*1.6*exp(-(y-uCut)*15.); float al = t.a*uAlpha; gl_FragColor = vec4(c*al,al); }`}));b.uLocal={value:x.matrix},x.material.blending=5,x.material.blendSrc=201,x.material.blendDst=205,x.material.blendSrcAlpha=213,x.material.blendDstAlpha=205,x.frustumCulled=!1,x.renderOrder=.5,x.matrixAutoUpdate=!1;let S=new K(0,1,0),C=new K,w=new K,T=new K,E=new K,D=new K,O=new Map,k=e=>{if(O.has(e))return O.get(e);let t=c[e];E.set(t[2],t[3],t[4]),D.set(t[5],t[6],t[7]),T.copy(E).sub(D);let n=T.length();T.normalize(),C.crossVectors(S,T).normalize(),w.crossVectors(T,C);let[r,i,a,o]=t.slice(8,12),s=i-r,l=o-a,u=(e,t,n)=>[e.x*n+T.x*t,e.y*n+T.y*t,e.z*n+T.z*t,-(e.dot(E)*n+T.dot(E)*t)],d={m:new na().set(...u(C,r/s,1/s),...u(w,-o/l,-1/l),0,0,0,0,-T.x,-T.y,-T.z,T.dot(E)),z:new hi(e%p.cols,Math.floor(e/p.cols),n,0),s:new G(p.span[e][0],p.span[e][1]-p.span[e][0])};return O.set(e,d),d},A=new Set,j=!1,M=!1,N=null,P=!1,ee=e=>`${t}/${String(e).padStart(3,`0`)}.avif`,te=()=>{if(r.matches)return[...new Set(i.map(e=>Math.round(ne(e))))];let e=[],t=n||navigator.connection?.saveData?2:1;for(let n=16;n>=t;n/=2)for(let t=0;t<d;t+=n)e.includes(t)||e.push(t);return e};function ne(e){let t=0,n=f;if(e>=c[f][0])return f;for(;n-t>1;){let r=t+n>>1;c[r][0]<=e?t=r:n=r}let r=gx((e-c[t][0])/(c[n][0]-c[t][0]));return t===l-1?r<.5?t:n:t+r}let re=[Math.asin((c[f][3]-c[f][6])/e.d),...e.pitch],ie=e=>{let t=0;for(;t<re.length-1&&re[t+1]<=e;)t++;return f+(t===re.length-1?t:t+gx((e-re[t])/(re[t+1]-re[t])))},I=0,ae=1,oe=[],L=0,se={eye:new K,at:new K,d:e.d},ce=(e,t)=>{for(let n=0;n<=16;n++){let r=t<0?Math.floor(e)-n:Math.ceil(e)+n;if(g.has(r))return r}return-1};function le(e){if(!g.size)return;Math.abs(e-I)>.01&&(ae=e>I?1:-1),I=e;let t=[ce(e,-1),ce(e,1)],n=ae>0?t[1]:t[0],i=ae>0?t[0]:t[1];for(let e=0;e<iC&&n>=0;e++)(n=ce(n+ae,ae))>=0&&t.push(n);for(let e=0;e<aC&&i>=0;e++)(i=ce(i-ae,-ae))>=0&&t.push(i);let a=new Set(t.filter(e=>e>=0)),o=new Set([..._.map(e=>e.i),...v,...oe.map(e=>e.i)]);for(let e of a){if(v.size>2)break;o.has(e)||(v.add(e),createImageBitmap(g.get(e),{premultiplyAlpha:`premultiply`,colorSpaceConversion:`none`}).then(t=>{oe.push({i:e,image:t}),r.matches&&s()},()=>{g.delete(e)}).finally(()=>v.delete(e)))}return a}function ue(e,t,n){if(N&&!P){P=!0;let t=new mi(N);t.format=F,t.generateMipmaps=!1,t.minFilter=t.magFilter=m,t.flipY=!1,t.needsUpdate=!0,e.initTexture(t),b.uFar.value=t,N.close();return}if(!oe.length)return;oe.sort((e,n)=>Math.abs(e.i-t)-Math.abs(n.i-t));let i=oe.shift(),a=_.length<rC?null:_.filter(e=>!n.has(e.i)).sort((e,n)=>Math.abs(n.i-t)-Math.abs(e.i-t))[0];if(!a){if(_.length>=rC){i.image.close();return}let e=new mi;e.generateMipmaps=!1,e.minFilter=e.magFilter=m,e.flipY=!1,a={t:e},_.push(a)}a.t.image=i.image,a.t.needsUpdate=!0,e.initTexture(a.t),a.i=i.i,i.image.close(),r.matches&&s()}let de=new K,fe=new G(0,-1),pe={mesh:x,load:async function(e){if(j===!0||e&&j)return;let i=!j;j=!e||`coarse`;let a=te().filter(t=>!A.has(t)&&(!e||r.matches||t%8==0));a.forEach(e=>A.add(e));let o=0;i&&fetch(`${t}/far.webp`).then(e=>e.blob()).then(e=>createImageBitmap(e,{colorSpaceConversion:`none`})).then(e=>{N=e,r.matches&&s()},()=>{}),await Promise.all(Array.from({length:n?4:6},async()=>{for(;a.length&&o<8;){let e=a.shift();try{let t=await fetch(ee(e),{priority:`low`});if(!t.ok)throw Error(t.status);g.set(e,await t.blob()),r.matches&&s()}catch{o++}}})),e||(M=!o,document.documentElement.dataset.film=o?`partial`:`ready`)},find:ne,get any(){return _.length>0},get complete(){return M},get stats(){return{blobs:g.size,slots:_.map(e=>e.i),x:I,complete:M,far:P}},pose(e){let t=ne(e),n=Math.floor(t),r=t-n,i=c[n],a=c[Math.min(n+1,f)],o=e=>i[e]+(a[e]-i[e])*r;return se.eye.set(o(2),o(3),o(4)),se.at.set(o(5),o(6),o(7)),se},prepare(e,t){let n=le(ne(e));n&&ue(t,I,n)},drop(){for(let e of _)e.t.dispose();_.length=0;for(let e of oe)e.image.close();oe=[],x.visible=!1},show(e,t,n,r,i,a,s){let c=pe.pose(e);de.copy(t).sub(c.at);let l=I,u=Math.asin(gx(de.y/de.length(),-1,1)),f=r?ie(u):ne(e),p=le(f);p&&ue(a,f,p);let m=null,h=null;for(let e of _)e.i<=f&&(!m||e.i>m.i)&&(m=e),e.i>=f&&(!h||e.i<h.i)&&(h=e);if(m||=h,h||=m,x.visible=!!m,!m)return;L=Math.abs(f-l)>.012?Math.max(0,L-s*4):Math.min(1,L+s*1.6);let g=h.i>m.i?(f-m.i)/(h.i-m.i):0,v=k(m.i),y=k(h.i);b.uA.value=m.t,b.uB.value=h.t,b.uPA.value.copy(v.m),b.uPB.value.copy(y.m),b.uZA.value.copy(v.z),b.uZB.value.copy(y.z),b.uSA.value.copy(P?v.s:fe),b.uSB.value.copy(P?y.s:fe),b.uMix.value=g+(Math.round(g)-g)*oC(L),b.uCut.value=n,b.uAlpha.value=(r?1-gx((u-.85)/.25):1)*(1-.55*i.dim),x.material.blendAlpha=(.03+o*gx((i.done-.35)/.5))**.25,T.copy(de).normalize(),C.crossVectors(S,T).normalize(),w.crossVectors(T,C);let E=Math.floor(f),D=k(E).z.z,O=k(Math.min(E+1,d-1)).z.z;b.uEye.value.copy(T).multiplyScalar(D+(O-D)*(f-E)).add(c.at);let A=Math.max(4,de.length()*5);x.matrix.makeBasis(C.multiplyScalar(A),w.multiplyScalar(A),T).setPosition(c.at),x.matrixWorldNeedsUpdate=!0}};return pe}var cC={dam:{m:180,wide:JSON.parse(`{"n":[144,88],"ar":1.77778,"fx":0.64,"d":3.45,"pitch":[0.389,0.4718,0.5627,0.6645,0.7704,0.8863,1.0018],"frames":[[0.10405,0.0,1.0505,1.6068,2.9698,0.0,0.2,0.0,-0.5248,0.5052,-0.2763,0.3031,1.2245,0.0],[0.11635,0.00248,1.0504,1.6067,2.9699,0.0,0.2,0.0,-0.5248,0.5052,-0.2763,0.303,1.2245,0.0],[0.12245,0.00556,1.0501,1.6063,2.97,0.0,0.2001,0.0001,-0.5248,0.5052,-0.2763,0.303,1.2245,0.0],[0.12715,0.00876,1.0493,1.6055,2.9703,0.0,0.2001,0.0002,-0.5248,0.5052,-0.2763,0.303,1.2245,0.0],[0.13113,0.01204,1.0483,1.6044,2.9706,0.0,0.2003,0.0003,-0.5249,0.5053,-0.2764,0.303,1.2245,0.0],[0.13463,0.01535,1.0469,1.6029,2.9712,0.0,0.2004,0.0005,-0.5249,0.5053,-0.2765,0.3031,1.2245,0.0],[0.13779,0.0187,1.0451,1.6011,2.9718,0.0,0.2006,0.0008,-0.525,0.5054,-0.2765,0.3031,1.2245,0.0],[0.14071,0.02206,1.043,1.599,2.9725,0.0,0.2008,0.001,-0.5252,0.5055,-0.2766,0.3031,1.2245,0.0],[0.14342,0.02545,1.0405,1.5966,2.9734,0.0,0.2011,0.0014,-0.5253,0.5056,-0.2767,0.3032,1.2245,0.0],[0.14596,0.02884,1.0377,1.5938,2.9743,0.0,0.2014,0.0017,-0.5254,0.5057,-0.2768,0.3032,1.2245,0.0],[0.14837,0.03225,1.0345,1.5908,2.9754,0.0,0.2017,0.0021,-0.5256,0.5058,-0.2769,0.3033,1.2245,0.0],[0.15066,0.03567,1.031,1.5874,2.9766,0.0,0.2021,0.0025,-0.5258,0.506,-0.2771,0.3033,1.2245,0.0],[0.15284,0.03909,1.0271,1.5838,2.9779,0.0,0.2025,0.003,-0.5259,0.5061,-0.2772,0.3034,1.2245,0.0],[0.15498,0.04252,1.0229,1.58,2.9792,0.0,0.2029,0.0035,-0.5261,0.5063,-0.2773,0.3034,1.2245,0.0],[0.15712,0.04594,1.0183,1.5759,2.9807,0.0,0.2033,0.004,-0.5264,0.5065,-0.2775,0.3035,1.2245,0.0],[0.15925,0.04936,1.0135,1.5716,2.9822,0.0,0.2038,0.0046,-0.5266,0.5067,-0.2777,0.3036,1.2245,0.0],[0.16139,0.05278,1.0082,1.567,2.9838,0.0,0.2043,0.0051,-0.5268,0.5069,-0.2779,0.3036,1.2245,0.0],[0.16352,0.0562,1.0027,1.5623,2.9855,0.0,0.2048,0.0057,-0.5271,0.5072,-0.2781,0.3037,1.2245,0.0],[0.16565,0.05961,0.9968,1.5574,2.9873,0.0,0.2053,0.0063,-0.5273,0.5074,-0.2782,0.3038,1.2245,0.0],[0.16779,0.06303,0.9906,1.5524,2.9891,0.0,0.2058,0.0069,-0.5276,0.5076,-0.2784,0.3039,1.2245,0.0],[0.16992,0.06644,0.9841,1.5471,2.9909,0.0,0.2063,0.0075,-0.5279,0.5079,-0.2787,0.304,1.2245,0.0],[0.17204,0.06985,0.9773,1.5418,2.9928,0.0,0.2069,0.0081,-0.5282,0.5081,-0.2789,0.3041,1.2245,0.0],[0.17417,0.07326,0.9701,1.5363,2.9948,0.0,0.2074,0.0088,-0.5286,0.5084,-0.2791,0.3042,1.2245,0.0],[0.1763,0.07667,0.9627,1.5307,2.9968,0.0,0.208,0.0094,-0.5289,0.5086,-0.2794,0.3043,1.2245,0.0],[0.17842,0.08007,0.9549,1.5249,2.9988,0.0,0.2086,0.01,-0.5293,0.5089,-0.2796,0.3044,1.2245,0.0],[0.18055,0.08347,0.9468,1.5191,3.0008,0.0,0.2091,0.0107,-0.5296,0.5092,-0.2798,0.3045,1.2245,0.0],[0.18267,0.08688,0.9385,1.5133,3.0029,0.0,0.2097,0.0113,-0.5299,0.5095,-0.2801,0.3046,1.2245,0.0],[0.1848,0.09028,0.9298,1.5073,3.005,0.0,0.2103,0.012,-0.5303,0.5099,-0.2804,0.3047,1.2245,0.0],[0.18692,0.09368,0.9209,1.5013,3.0071,0.0,0.2109,0.0126,-0.5307,0.5102,-0.2807,0.3048,1.2245,0.0],[0.18904,0.09707,0.9116,1.4953,3.0092,0.0,0.2115,0.0132,-0.531,0.5105,-0.2809,0.3049,1.2245,0.0],[0.19116,0.10047,0.902,1.4892,3.0113,0.0,0.212,0.0138,-0.5314,0.5108,-0.2812,0.3051,1.2245,0.0],[0.19328,0.10386,0.8922,1.4831,3.0134,0.0,0.2126,0.0144,-0.5318,0.5112,-0.2815,0.3052,1.2245,0.0],[0.1954,0.10726,0.8821,1.477,3.0155,0.0,0.2132,0.015,-0.5322,0.5115,-0.2818,0.3053,1.2245,0.0],[0.19751,0.11065,0.8717,1.471,3.0176,0.0,0.2137,0.0155,-0.5327,0.5118,-0.2821,0.3055,1.2245,0.0],[0.19963,0.11404,0.861,1.4649,3.0197,0.0,0.2143,0.016,-0.5331,0.5122,-0.2824,0.3056,1.2245,0.0],[0.20175,0.11743,0.8501,1.4589,3.0217,0.0,0.2148,0.0166,-0.5335,0.5125,-0.2826,0.3057,1.2245,0.0],[0.20386,0.12082,0.8388,1.4529,3.0237,0.0,0.2153,0.017,-0.534,0.5128,-0.283,0.3059,1.2245,0.0],[0.20598,0.12421,0.8273,1.447,3.0257,0.0,0.2158,0.0175,-0.5344,0.5132,-0.2832,0.3061,1.2245,0.0],[0.20809,0.1276,0.8156,1.4412,3.0277,0.0,0.2163,0.0179,-0.5348,0.5136,-0.2835,0.3062,1.2245,0.0],[0.21021,0.13098,0.8036,1.4354,3.0296,0.0,0.2168,0.0183,-0.5353,0.514,-0.2838,0.3063,1.2245,0.0],[0.21232,0.13437,0.7913,1.4298,3.0315,0.0,0.2172,0.0187,-0.5357,0.5143,-0.2841,0.3065,1.2245,0.0],[0.21443,0.13775,0.7787,1.4242,3.0333,0.0,0.2177,0.019,-0.5361,0.5147,-0.2844,0.3067,1.2245,0.0],[0.21654,0.14113,0.766,1.4187,3.0351,0.0,0.2181,0.0193,-0.5366,0.5151,-0.2847,0.3068,1.2245,0.0],[0.21866,0.14452,0.7529,1.4134,3.0368,0.0,0.2184,0.0195,-0.537,0.5155,-0.285,0.307,1.2245,0.0],[0.22077,0.1479,0.7396,1.4082,3.0384,0.0,0.2188,0.0197,-0.5375,0.5159,-0.2853,0.3072,1.2245,0.0],[0.22288,0.15128,0.7261,1.4032,3.04,0.0,0.2191,0.0199,-0.5379,0.5162,-0.2856,0.3074,1.2245,0.0],[0.22499,0.15466,0.7123,1.3983,3.0415,0.0,0.2194,0.02,-0.5384,0.5166,-0.2859,0.3076,1.2245,0.0],[0.2271,0.15804,0.6983,1.3936,3.0429,0.0,0.2197,0.02,-0.5389,0.517,-0.2862,0.3078,1.2245,0.0],[0.2292,0.16141,0.6841,1.389,3.0443,0.0,0.2199,0.02,-0.5393,0.5174,-0.2864,0.308,1.2245,0.0],[0.23131,0.16479,0.6695,1.3847,3.0456,0.0,0.2201,0.02,-0.5397,0.5178,-0.2867,0.3082,1.2245,0.0],[0.23342,0.16816,0.6538,1.3801,3.0468,0.0,0.2203,0.0199,-0.5402,0.5183,-0.287,0.3084,1.2245,0.0],[0.23552,0.17153,0.6371,1.3755,3.0479,0.0,0.2205,0.0197,-0.5407,0.5188,-0.2873,0.3086,1.2245,0.0],[0.23762,0.17489,0.6193,1.3706,3.0489,0.0,0.2206,0.0195,-0.5412,0.5193,-0.2876,0.3089,1.2245,0.0],[0.23971,0.17824,0.6005,1.3656,3.0498,0.0,0.2208,0.0193,-0.5418,0.5199,-0.288,0.3092,1.2245,0.0],[0.2418,0.18159,0.5809,1.3605,3.0505,0.0,0.2209,0.019,-0.5424,0.5206,-0.2884,0.3095,1.2245,0.0],[0.24389,0.18494,0.5604,1.3552,3.0511,0.0,0.2211,0.0187,-0.5431,0.5212,-0.2888,0.3098,1.2245,0.0],[0.24598,0.18828,0.5392,1.3499,3.0515,0.0,0.2212,0.0184,-0.5437,0.5219,-0.2892,0.3102,1.2245,0.0],[0.24806,0.19162,0.5172,1.3445,3.0518,0.0,0.2214,0.018,-0.5444,0.5227,-0.2897,0.3106,1.2245,0.0],[0.25014,0.19495,0.4947,1.339,3.0518,0.0,0.2215,0.0176,-0.5451,0.5234,-0.2901,0.311,1.2245,0.0],[0.25222,0.19829,0.4716,1.3335,3.0516,0.0,0.2216,0.0171,-0.5458,0.5242,-0.2905,0.3114,1.2245,0.0],[0.2543,0.20161,0.448,1.3279,3.0513,0.0,0.2217,0.0167,-0.5465,0.5251,-0.291,0.3118,1.2245,0.0],[0.25638,0.20494,0.424,1.3223,3.0507,0.0,0.2218,0.0162,-0.5472,0.5259,-0.2914,0.3122,1.2245,0.0],[0.25845,0.20827,0.3997,1.3167,3.0498,0.0,0.2219,0.0157,-0.5479,0.5268,-0.2918,0.3127,1.2245,0.0],[0.26053,0.21159,0.3751,1.3111,3.0488,0.0,0.222,0.0151,-0.5486,0.5278,-0.2923,0.3132,1.2245,0.0],[0.2626,0.21491,0.3502,1.3055,3.0475,0.0,0.222,0.0146,-0.5492,0.5288,-0.2927,0.3137,1.2245,0.0],[0.26467,0.21823,0.3252,1.3,3.046,0.0,0.2221,0.014,-0.5498,0.5298,-0.2931,0.3142,1.2245,0.0],[0.26674,0.22155,0.3002,1.2945,3.0443,0.0,0.2222,0.0134,-0.5505,0.5307,-0.2935,0.3147,1.2245,0.0],[0.26882,0.22487,0.2751,1.289,3.0423,0.0,0.2222,0.0129,-0.5511,0.5318,-0.2939,0.3152,1.2245,0.0],[0.27089,0.22819,0.25,1.2836,3.0402,0.0,0.2222,0.0123,-0.5518,0.5328,-0.2943,0.3157,1.2245,0.0],[0.27296,0.23151,0.225,1.2783,3.0378,0.0,0.2223,0.0116,-0.5522,0.534,-0.2947,0.3162,1.2245,0.0],[0.27503,0.23483,0.2002,1.2731,3.0353,0.0,0.2223,0.011,-0.552,0.5358,-0.2951,0.3168,1.2245,0.0],[0.27711,0.23815,0.1757,1.268,3.0325,0.0,0.2223,0.0104,-0.5518,0.5376,-0.2954,0.3173,1.2245,0.0],[0.27918,0.24147,0.1514,1.263,3.0296,0.0,0.2223,0.0098,-0.5516,0.5393,-0.2958,0.3179,1.2245,0.0],[0.28125,0.24479,0.1274,1.2582,3.0266,0.0,0.2223,0.0092,-0.5514,0.541,-0.2961,0.3184,1.2245,0.0],[0.28333,0.24812,0.1039,1.2535,3.0234,0.0,0.2222,0.0085,-0.5512,0.5428,-0.2964,0.319,1.2245,0.0],[0.28541,0.25145,0.0808,1.2489,3.0201,0.0,0.2222,0.0079,-0.5512,0.5446,-0.2969,0.3195,1.2245,0.0],[0.28749,0.25478,0.0583,1.2445,3.0168,0.0,0.2222,0.0073,-0.5514,0.5467,-0.2976,0.32,1.2245,0.0],[0.28957,0.25811,0.0363,1.2403,3.0133,0.0,0.2221,0.0067,-0.5517,0.5487,-0.2984,0.3206,1.2245,0.0],[0.29165,0.26145,0.015,1.2363,3.0099,0.0,0.222,0.0061,-0.5519,0.5507,-0.2991,0.3211,1.2245,0.0],[0.29374,0.26479,-0.0056,1.2325,3.0064,0.0,0.222,0.0055,-0.5521,0.5526,-0.2998,0.3216,1.2245,0.0],[0.29582,0.26813,-0.0254,1.2289,3.0029,0.0,0.2219,0.0049,-0.5522,0.5544,-0.3004,0.3221,1.2245,0.0],[0.29791,0.27148,-0.0444,1.2255,2.9995,0.0,0.2218,0.0044,-0.5524,0.5561,-0.301,0.3225,1.2245,0.0],[0.30001,0.27483,-0.0625,1.2224,2.9962,0.0,0.2217,0.0038,-0.5525,0.5578,-0.3016,0.323,1.2245,0.0],[0.3021,0.27819,-0.0797,1.2196,2.993,0.0,0.2216,0.0033,-0.5526,0.5593,-0.3021,0.3234,1.2245,0.0],[0.3042,0.28155,-0.0958,1.217,2.9899,0.0,0.2214,0.0028,-0.5527,0.5608,-0.3025,0.3238,1.2245,0.0],[0.30631,0.28492,-0.1109,1.2147,2.987,0.0,0.2213,0.0023,-0.5528,0.5621,-0.303,0.3242,1.2245,0.0],[0.30841,0.2883,-0.1249,1.2126,2.9843,0.0,0.2211,0.0019,-0.5528,0.5633,-0.3033,0.3245,1.2245,0.0],[0.31053,0.29168,-0.1376,1.2109,2.9819,0.0,0.2209,0.0015,-0.5528,0.5644,-0.3036,0.3248,1.2245,0.0],[0.31264,0.29507,-0.1491,1.2096,2.9797,0.0,0.2208,0.0011,-0.5528,0.5654,-0.3039,0.325,1.2245,0.0],[0.31476,0.29847,-0.1593,1.2085,2.9779,0.0,0.2206,0.0007,-0.5527,0.5662,-0.3041,0.3253,1.2245,0.0],[0.31689,0.30187,-0.168,1.2079,2.9763,0.0,0.2204,0.0004,-0.5526,0.5669,-0.3043,0.3254,1.2245,0.0],[0.31902,0.30529,-0.1753,1.2076,2.9752,0.0,0.2201,0.0001,-0.5525,0.5674,-0.3044,0.3256,1.2245,0.0],[0.32116,0.30871,-0.181,1.2077,2.9745,0.0,0.2199,-0.0001,-0.5524,0.5678,-0.3044,0.3257,1.2245,0.0],[0.3233,0.31214,-0.1851,1.2085,2.9747,0.0,0.2196,-0.0003,-0.5521,0.5678,-0.3043,0.3256,1.2245,0.0],[0.32544,0.31558,-0.1876,1.21,2.9757,0.0,0.2193,-0.0005,-0.5516,0.5676,-0.3041,0.3255,1.2245,0.0],[0.32759,0.31901,-0.1886,1.2122,2.9775,0.0,0.2189,-0.0007,-0.5511,0.5672,-0.3038,0.3252,1.2245,0.0],[0.32973,0.32244,-0.1881,1.215,2.9802,0.0,0.2185,-0.0008,-0.5504,0.5665,-0.3033,0.3249,1.2245,0.0],[0.33186,0.32586,-0.1863,1.2183,2.9835,0.0,0.2181,-0.001,-0.5497,0.5655,-0.3028,0.3245,1.2245,0.0],[0.334,0.32928,-0.1831,1.2223,2.9876,0.0,0.2176,-0.0011,-0.5488,0.5644,-0.3022,0.324,1.2245,0.0],[0.33612,0.33269,-0.1788,1.2267,2.9922,0.0,0.2171,-0.0012,-0.5478,0.5631,-0.3015,0.3234,1.2245,0.0],[0.33825,0.33609,-0.1732,1.2316,2.9975,0.0,0.2166,-0.0013,-0.5468,0.5615,-0.3007,0.3227,1.2245,0.0],[0.34037,0.33948,-0.1666,1.237,3.0033,0.0,0.2161,-0.0013,-0.5457,0.5598,-0.2999,0.322,1.2245,0.0],[0.34248,0.34287,-0.159,1.2428,3.0095,0.0,0.2155,-0.0014,-0.5445,0.558,-0.299,0.3212,1.2245,0.0],[0.3446,0.34626,-0.1505,1.2491,3.0162,0.0,0.2149,-0.0014,-0.5433,0.556,-0.298,0.3204,1.2245,0.0],[0.34671,0.34964,-0.1411,1.2556,3.0233,0.0,0.2143,-0.0015,-0.542,0.5539,-0.297,0.3195,1.2245,0.0],[0.34881,0.35302,-0.1308,1.2625,3.0308,0.0,0.2137,-0.0015,-0.5406,0.5517,-0.2959,0.3186,1.2245,0.0],[0.35092,0.35639,-0.1199,1.2697,3.0385,0.0,0.2131,-0.0015,-0.5393,0.5494,-0.2948,0.3176,1.2245,0.0],[0.35302,0.35976,-0.1082,1.2771,3.0465,0.0,0.2125,-0.0015,-0.5379,0.547,-0.2936,0.3166,1.2245,0.0],[0.35512,0.36312,-0.0959,1.2848,3.0546,0.0,0.2118,-0.0015,-0.5365,0.5445,-0.2924,0.3156,1.2245,0.0],[0.35722,0.36649,-0.0831,1.2927,3.0629,0.0,0.2112,-0.0014,-0.5351,0.542,-0.2912,0.3146,1.2245,0.0],[0.35932,0.36985,-0.0699,1.3007,3.0714,0.0,0.2105,-0.0014,-0.5336,0.5394,-0.29,0.3136,1.2245,0.0],[0.36142,0.37321,-0.0562,1.3089,3.0799,0.0,0.2099,-0.0013,-0.5322,0.5369,-0.2888,0.3126,1.2245,0.0],[0.36352,0.37657,-0.0421,1.3172,3.0884,0.0,0.2093,-0.0013,-0.5307,0.5342,-0.2875,0.3115,1.2245,0.0],[0.36562,0.37993,-0.0278,1.3255,3.0969,0.0,0.2086,-0.0012,-0.5293,0.5316,-0.2863,0.3105,1.2245,0.0],[0.36771,0.38329,-0.0133,1.3339,3.1054,0.0,0.208,-0.0012,-0.5279,0.529,-0.285,0.3095,1.2245,0.0],[0.36981,0.38665,0.0013,1.3423,3.1137,0.0,0.2073,-0.0011,-0.5265,0.5265,-0.2838,0.3085,1.2245,0.0],[0.37191,0.39001,0.0159,1.3506,3.122,0.0,0.2067,-0.001,-0.5251,0.5239,-0.2826,0.3075,1.2245,0.0],[0.374,0.39337,0.0306,1.3589,3.13,0.0,0.2061,-0.001,-0.5238,0.5214,-0.2814,0.3066,1.2245,0.0],[0.3761,0.39673,0.0451,1.3671,3.1379,0.0,0.2055,-0.0009,-0.5225,0.5189,-0.2802,0.3056,1.2245,0.0],[0.3782,0.40009,0.0594,1.3751,3.1455,0.0,0.205,-0.0008,-0.5213,0.5165,-0.2791,0.3047,1.2245,0.0],[0.3803,0.40346,0.0735,1.3829,3.1529,0.0,0.2044,-0.0007,-0.5201,0.5142,-0.2779,0.3038,1.2245,0.0],[0.38241,0.40683,0.0872,1.3904,3.16,0.0,0.2039,-0.0007,-0.5189,0.5119,-0.2769,0.303,1.2245,0.0],[0.38451,0.4102,0.1005,1.3977,3.1667,0.0,0.2034,-0.0006,-0.5178,0.5098,-0.2758,0.3022,1.2245,0.0],[0.38662,0.41358,0.1133,1.4047,3.1731,0.0,0.2029,-0.0005,-0.5168,0.5078,-0.2749,0.3014,1.2245,0.0],[0.38873,0.41696,0.1254,1.4113,3.1791,0.0,0.2024,-0.0004,-0.516,0.506,-0.2742,0.3007,1.2245,0.0],[0.39085,0.42035,0.1369,1.4175,3.1846,0.0,0.202,-0.0004,-0.5153,0.5044,-0.2735,0.3001,1.2245,0.0],[0.39296,0.42374,0.1475,1.4233,3.1897,0.0,0.2016,-0.0003,-0.5146,0.5029,-0.2729,0.2995,1.2245,0.0],[0.39508,0.42714,0.1573,1.4286,3.1944,0.0,0.2013,-0.0002,-0.514,0.5016,-0.2724,0.2989,1.2245,0.0],[0.39721,0.43054,0.1661,1.4333,3.1985,0.0,0.2009,-0.0002,-0.5132,0.5007,-0.2719,0.2984,1.2245,0.0],[0.39934,0.43395,0.1738,1.4374,3.2021,0.0,0.2007,-0.0001,-0.5125,0.4999,-0.2715,0.298,1.2245,0.0],[0.40147,0.43736,0.1804,1.4409,3.2051,0.0,0.2004,-0.0001,-0.5119,0.4992,-0.2711,0.2976,1.2245,0.0],[0.40361,0.44079,0.1857,1.4437,3.2075,0.0,0.2003,-0.0,-0.5114,0.4986,-0.2708,0.2973,1.2245,0.0],[0.40579,0.44422,0.1896,1.4458,3.2093,0.0,0.2001,-0.0,-0.5111,0.4982,-0.2706,0.2971,1.2245,0.0],[0.40808,0.44764,0.192,1.4471,3.2103,0.0,0.2,-0.0,-0.5109,0.498,-0.2705,0.297,1.2245,0.0],[0.4105,0.45107,0.1929,1.4476,3.2107,0.0,0.2,-0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.41305,0.45448,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.41577,0.45788,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.4187,0.46127,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.42187,0.46462,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.42538,0.46795,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.42936,0.47123,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.43407,0.47444,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.44017,0.47752,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.45247,0.48,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.7285,0.48,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.73735,0.48492,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.74154,0.49067,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.74477,0.4966,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.74749,0.50262,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.74989,0.5087,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.5108,0.4979,-0.2704,0.297,1.2245,0.0],[0.75206,0.51481,0.1939,1.447,3.2103,0.0,0.2,0.0,-0.5109,0.498,-0.2705,0.297,1.2245,0.0],[0.75404,0.52093,0.1999,1.4437,3.2075,0.0001,0.2002,0.0,-0.5117,0.4985,-0.2708,0.2974,1.2245,0.0],[0.75592,0.52703,0.2111,1.4376,3.2024,0.0003,0.2005,0.0,-0.5132,0.4993,-0.2715,0.2981,1.2245,0.0],[0.75778,0.53311,0.2267,1.429,3.1952,0.0005,0.2009,0.0,-0.5153,0.5006,-0.2724,0.2991,1.2245,0.0],[0.75964,0.53916,0.2463,1.4182,3.186,0.0008,0.2014,0.0,-0.5179,0.5021,-0.2735,0.3003,1.2245,0.0],[0.76149,0.5452,0.2693,1.4054,3.1751,0.0012,0.2021,0.0,-0.521,0.5039,-0.2748,0.3017,1.2245,0.0],[0.76334,0.55121,0.2951,1.391,3.1625,0.0016,0.2028,0.0,-0.5245,0.506,-0.2763,0.3033,1.2245,0.0],[0.76518,0.55721,0.3234,1.3751,3.1484,0.0021,0.2036,0.0,-0.5283,0.5082,-0.278,0.3051,1.2245,0.0],[0.76701,0.56319,0.3536,1.358,3.133,0.0025,0.2044,0.0,-0.5323,0.5107,-0.2797,0.307,1.2245,0.0],[0.76885,0.56917,0.3853,1.34,3.1165,0.0031,0.2053,0.0,-0.5366,0.5131,-0.2816,0.3089,1.2245,0.0],[0.77068,0.57513,0.4179,1.3212,3.099,0.0036,0.2063,0.0,-0.5409,0.5158,-0.2835,0.3109,1.2245,0.0],[0.7725,0.58109,0.4511,1.302,3.0807,0.0042,0.2073,0.0,-0.5453,0.5185,-0.2855,0.3129,1.2245,0.0],[0.77433,0.58704,0.4845,1.2824,3.0619,0.0047,0.2083,0.0,-0.5497,0.5213,-0.2875,0.3149,1.2245,0.0],[0.77616,0.59299,0.5177,1.2628,3.0427,0.0053,0.2094,0.0,-0.554,0.524,-0.2895,0.3168,1.2245,0.0],[0.77798,0.59894,0.5503,1.2432,3.0234,0.0058,0.2104,0.0,-0.5582,0.5267,-0.2915,0.3188,1.2245,0.0],[0.77981,0.60489,0.5819,1.2238,3.0042,0.0064,0.2115,0.0,-0.5623,0.5293,-0.2935,0.3206,1.2245,0.0],[0.78163,0.61084,0.6123,1.2049,2.9854,0.0069,0.2125,0.0,-0.5661,0.5318,-0.2953,0.3223,1.2245,0.0],[0.78346,0.61681,0.641,1.1866,2.9673,0.0075,0.2136,0.0,-0.5698,0.5342,-0.2972,0.3238,1.2245,0.0],[0.7853,0.62278,0.6679,1.169,2.9501,0.0079,0.2146,0.0,-0.5732,0.5364,-0.2989,0.3253,1.2245,0.0],[0.78713,0.62877,0.6926,1.1524,2.9342,0.0084,0.2155,0.0,-0.5764,0.5384,-0.3005,0.3266,1.2245,0.0],[0.78897,0.63477,0.7147,1.1368,2.9198,0.0088,0.2164,0.0,-0.5791,0.5402,-0.3019,0.3277,1.2245,0.0],[0.79082,0.64078,0.734,1.1224,2.9073,0.0092,0.2173,0.0,-0.5815,0.5416,-0.3031,0.3286,1.2245,0.0],[0.79267,0.64682,0.7502,1.1094,2.8971,0.0095,0.218,0.0,-0.5834,0.5428,-0.3041,0.3294,1.2245,0.0],[0.79453,0.65288,0.7629,1.0979,2.8895,0.0097,0.2187,0.0,-0.5848,0.5437,-0.3049,0.3299,1.2245,0.0],[0.7964,0.65897,0.7718,1.0882,2.8848,0.0099,0.2194,0.0,-0.5857,0.5441,-0.3054,0.3301,1.2245,0.0],[0.79828,0.66509,0.7766,1.0803,2.8834,0.01,0.2199,0.0,-0.5861,0.5441,-0.3056,0.3302,1.2245,0.0],[0.80016,0.67122,0.777,1.0741,2.8851,0.01,0.2203,0.0,-0.5861,0.5438,-0.3055,0.33,1.2245,0.0],[0.80204,0.67735,0.774,1.0683,2.8877,0.0099,0.2206,0.0,-0.5859,0.5435,-0.3054,0.3299,1.2245,0.0],[0.80392,0.68346,0.768,1.0627,2.891,0.0098,0.221,0.0,-0.5858,0.5432,-0.3054,0.3297,1.2245,0.0],[0.80579,0.68956,0.7589,1.0574,2.8949,0.0097,0.2213,0.0,-0.5858,0.5429,-0.3053,0.3296,1.2245,0.0],[0.80766,0.69565,0.7471,1.0524,2.8994,0.0094,0.2215,0.0,-0.5856,0.5428,-0.3052,0.3295,1.2245,0.0],[0.80952,0.70173,0.7328,1.0476,2.9044,0.0091,0.2218,0.0,-0.5855,0.5426,-0.3051,0.3294,1.2245,0.0],[0.81138,0.7078,0.716,1.0431,2.9098,0.0088,0.222,0.0,-0.5853,0.5425,-0.305,0.3294,1.2245,0.0],[0.81324,0.71386,0.697,1.0388,2.9155,0.0085,0.2222,0.0,-0.5852,0.5425,-0.3049,0.3294,1.2245,0.0],[0.8151,0.7199,0.676,1.0349,2.9214,0.0081,0.2223,0.0,-0.585,0.5426,-0.3048,0.3294,1.2245,0.0],[0.81695,0.72594,0.6531,1.0312,2.9275,0.0076,0.2224,0.0,-0.5847,0.5427,-0.3047,0.3295,1.2245,0.0],[0.8188,0.73198,0.6285,1.0278,2.9337,0.0072,0.2225,0.0,-0.5845,0.5427,-0.3045,0.3296,1.2245,0.0],[0.82065,0.738,0.6023,1.0247,2.9399,0.0067,0.2226,0.0,-0.5843,0.5429,-0.3044,0.3296,1.2245,0.0],[0.8225,0.74402,0.5748,1.0219,2.946,0.0062,0.2226,0.0,-0.584,0.5431,-0.3042,0.3298,1.2245,0.0],[0.82434,0.75003,0.5461,1.0194,2.952,0.0057,0.2226,0.0,-0.5837,0.5433,-0.304,0.3299,1.2245,0.0],[0.82618,0.75604,0.5164,1.0172,2.9578,0.0052,0.2226,0.0,-0.5833,0.5436,-0.3038,0.3301,1.2245,0.0],[0.82803,0.76205,0.4859,1.0153,2.9633,0.0047,0.2226,0.0,-0.583,0.5438,-0.3036,0.3302,1.2245,0.0],[0.82987,0.76805,0.4547,1.0137,2.9685,0.0042,0.2225,0.0,-0.5826,0.5441,-0.3034,0.3304,1.2245,0.0],[0.83171,0.77405,0.4229,1.0125,2.9734,0.0037,0.2224,0.0,-0.5821,0.5446,-0.3031,0.3306,1.2245,0.0],[0.83355,0.78005,0.3909,1.0115,2.9779,0.0032,0.2223,0.0,-0.5807,0.5459,-0.3029,0.3308,1.2245,0.0],[0.83539,0.78605,0.3587,1.0109,2.982,0.0028,0.2221,0.0,-0.5792,0.5474,-0.3026,0.3311,1.2245,0.0],[0.83723,0.79205,0.3266,1.0106,2.9856,0.0023,0.2219,0.0,-0.5776,0.5489,-0.3023,0.3313,1.2245,0.0],[0.83907,0.79805,0.2947,1.0107,2.9888,0.0019,0.2217,0.0,-0.5761,0.5504,-0.3021,0.3316,1.2245,0.0],[0.84092,0.80405,0.2632,1.0111,2.9915,0.0015,0.2215,0.0,-0.5746,0.5518,-0.3018,0.3318,1.2245,0.0],[0.84276,0.81006,0.2322,1.0119,2.9937,0.0011,0.2212,0.0,-0.5732,0.5533,-0.3015,0.3321,1.2245,0.0],[0.8446,0.81607,0.202,1.013,2.9955,0.0007,0.221,0.0,-0.5718,0.5546,-0.3012,0.3323,1.2245,0.0],[0.84645,0.82208,0.1727,1.0144,2.9969,0.0004,0.2206,0.0,-0.5704,0.5559,-0.3009,0.3326,1.2245,0.0],[0.84829,0.8281,0.1446,1.0162,2.9978,0.0002,0.2203,0.0,-0.5691,0.5571,-0.3006,0.3329,1.2245,0.0],[0.85014,0.83412,0.1177,1.0184,2.9983,-0.0,0.22,0.0,-0.5679,0.5583,-0.3004,0.3331,1.2245,0.0],[0.85199,0.84014,0.0902,1.0218,2.9997,-0.0002,0.2195,0.0,-0.5665,0.5592,-0.2999,0.3332,1.2245,0.0],[0.85383,0.84615,0.0607,1.0269,3.0029,-0.0003,0.219,0.0,-0.5644,0.5597,-0.2992,0.3331,1.2245,0.0],[0.85567,0.85214,0.0294,1.0335,3.0077,-0.0004,0.2184,0.0,-0.5618,0.5597,-0.2983,0.3326,1.2245,0.0],[0.85751,0.85813,-0.0035,1.0414,3.0138,-0.0005,0.2178,0.0,-0.5588,0.5595,-0.2971,0.332,1.2245,0.0],[0.85934,0.8641,-0.0379,1.0507,3.0209,-0.0006,0.217,0.0,-0.5558,0.5594,-0.2962,0.3311,1.2245,0.0],[0.86117,0.87007,-0.0736,1.0611,3.029,-0.0007,0.2162,0.0,-0.5526,0.5592,-0.2953,0.33,1.2245,0.0],[0.863,0.87603,-0.1103,1.0726,3.0379,-0.0007,0.2153,0.0,-0.5491,0.5586,-0.2943,0.3288,1.2245,0.0],[0.86483,0.88199,-0.148,1.085,3.0473,-0.0007,0.2144,0.0,-0.5452,0.5579,-0.2931,0.3274,1.2245,0.0],[0.86666,0.88794,-0.1863,1.0983,3.0571,-0.0007,0.2135,0.0,-0.5412,0.5569,-0.2919,0.3258,1.2245,0.0],[0.86848,0.89389,-0.2251,1.1122,3.0672,-0.0007,0.2126,0.0,-0.5368,0.5557,-0.2905,0.324,1.2245,0.0],[0.87031,0.89984,-0.2642,1.1267,3.0774,-0.0007,0.2116,0.0,-0.5323,0.5543,-0.2891,0.3222,1.2245,0.0],[0.87213,0.90579,-0.3034,1.1417,3.0876,-0.0007,0.2106,0.0,-0.5277,0.5528,-0.2875,0.3203,1.2245,0.0],[0.87396,0.91174,-0.3423,1.157,3.0977,-0.0007,0.2096,0.0,-0.5231,0.551,-0.2859,0.3183,1.2245,0.0],[0.87578,0.91769,-0.3809,1.1724,3.1075,-0.0006,0.2086,0.0,-0.5196,0.548,-0.2843,0.3162,1.2245,0.0],[0.87761,0.92364,-0.4187,1.1879,3.1171,-0.0006,0.2076,0.0,-0.5161,0.5449,-0.2827,0.3141,1.2245,0.0],[0.87944,0.9296,-0.4556,1.2033,3.1262,-0.0005,0.2067,0.0,-0.5126,0.5418,-0.2811,0.312,1.2245,0.0],[0.88127,0.93557,-0.4913,1.2185,3.1349,-0.0005,0.2058,0.0,-0.5092,0.5388,-0.2795,0.3099,1.2245,0.0],[0.8831,0.94155,-0.5254,1.2332,3.1431,-0.0004,0.2049,0.0,-0.5059,0.5357,-0.278,0.3079,1.2245,0.0],[0.88494,0.94754,-0.5577,1.2474,3.1507,-0.0003,0.204,0.0,-0.5029,0.5326,-0.2765,0.306,1.2245,0.0],[0.88678,0.95354,-0.5879,1.2608,3.1577,-0.0003,0.2032,0.0,-0.5,0.5297,-0.2751,0.3041,1.2245,0.0],[0.88864,0.95956,-0.6157,1.2733,3.1639,-0.0002,0.2025,0.0,-0.4974,0.527,-0.2738,0.3024,1.2245,0.0],[0.8906,0.96557,-0.6405,1.2846,3.1695,-0.0002,0.2019,0.0,-0.4951,0.5243,-0.2726,0.3008,1.2245,0.0],[0.89274,0.97157,-0.6622,1.2945,3.1743,-0.0001,0.2013,0.0,-0.4932,0.5219,-0.2716,0.2994,1.2245,0.0],[0.89511,0.97755,-0.6803,1.3029,3.1782,-0.0001,0.2008,0.0,-0.4916,0.52,-0.2707,0.2983,1.2245,0.0],[0.8978,0.98349,-0.6946,1.3096,3.1813,-0.0,0.2005,0.0,-0.4903,0.5184,-0.2701,0.2973,1.2245,0.0],[0.90101,0.98936,-0.7048,1.3144,3.1835,-0.0,0.2002,0.0,-0.4893,0.5173,-0.2696,0.2967,1.2245,0.0],[0.90518,0.99509,-0.7106,1.3172,3.1848,-0.0,0.2,0.0,-0.4888,0.5166,-0.2693,0.2963,1.2245,0.0],[0.91402,1.0,-0.7123,1.3179,3.1852,0.0,0.2,0.0,-0.4886,0.5165,-0.2692,0.2962,1.2245,0.0],[2,1,-0.6982,1.5083,3.115,0.0,0.2,0.0,-0.499,0.5207,-0.2756,0.298,1.2245,0.0],[2,1,-0.6747,1.7681,2.9981,0.0,0.2,0.0,-0.5186,0.5316,-0.2825,0.3083,1.2245,0.0],[2,1,-0.6442,2.0406,2.846,0.0,0.2,0.0,-0.5386,0.5422,-0.2901,0.3178,1.2245,0.0],[2,1,-0.6043,2.3275,2.6479,0.0,0.2,0.0,-0.5606,0.5539,-0.3008,0.3261,1.2245,0.0],[2,1,-0.5568,2.6027,2.4124,0.0,0.2,0.0,-0.5819,0.5691,-0.3101,0.3373,1.2245,0.0],[2,1,-0.4982,2.8729,2.1236,0.0,0.2,0.0,-0.6033,0.588,-0.3175,0.3527,1.2245,0.0],[2,1,-0.4338,3.1065,1.8074,0.0,0.2,0.0,-0.6065,0.589,-0.3198,0.3527,1.2245,0.0]],"far":{"cols":16,"w":256,"h":144,"span":[[0.8252,1.3115],[0.8252,1.3115],[0.8252,1.3105],[0.8252,1.3105],[0.8252,1.3096],[0.8252,1.3115],[0.8247,1.3105],[0.8247,1.3154],[0.8247,1.3154],[0.8242,1.3105],[0.8242,1.3105],[0.8242,1.3105],[0.8237,1.3105],[0.8237,1.3115],[0.8232,1.3115],[0.8232,1.3125],[0.8228,1.3115],[0.8223,1.3125],[0.8223,1.3135],[0.8218,1.3135],[0.8218,1.3135],[0.8213,1.3145],[0.8208,1.3135],[0.8208,1.3135],[0.8203,1.3145],[0.8198,1.3154],[0.8193,1.3154],[0.8193,1.3164],[0.8188,1.3154],[0.8184,1.3174],[0.8184,1.3174],[0.8179,1.3174],[0.8174,1.3184],[0.8169,1.3184],[0.8169,1.3184],[0.8164,1.3184],[0.8159,1.3184],[0.8159,1.3203],[0.8154,1.3203],[0.8149,1.3223],[0.8149,1.3213],[0.8145,1.3213],[0.8145,1.3223],[0.814,1.3223],[0.814,1.3223],[0.8135,1.3242],[0.8135,1.3252],[0.813,1.3252],[0.813,1.3359],[0.8125,1.3359],[0.8125,1.3369],[0.8125,1.333],[0.812,1.3311],[0.812,1.3311],[0.812,1.3281],[0.8115,1.3281],[0.8115,1.3291],[0.811,1.3301],[0.811,1.3301],[0.8105,1.333],[0.8105,1.333],[0.8105,1.335],[0.8101,1.3359],[0.8101,1.3379],[0.8101,1.3389],[0.8096,1.3408],[0.8096,1.3447],[0.8096,1.3438],[0.8091,1.3447],[0.8091,1.3477],[0.8091,1.3477],[0.8086,1.3506],[0.8086,1.3506],[0.8086,1.3525],[0.8086,1.3525],[0.8081,1.3545],[0.8081,1.3564],[0.8081,1.3584],[0.8081,1.3613],[0.8081,1.3613],[0.8076,1.3613],[0.8081,1.3613],[0.8081,1.3633],[0.8081,1.3643],[0.8076,1.3652],[0.8076,1.3672],[0.8076,1.3682],[0.8066,1.3691],[0.8081,1.3701],[0.8071,1.3701],[0.8066,1.3711],[0.8081,1.3711],[0.8071,1.3711],[0.8086,1.3711],[0.8086,1.3711],[0.8091,1.3701],[0.8096,1.3691],[0.8101,1.3682],[0.8105,1.3672],[0.8105,1.3662],[0.811,1.3643],[0.8115,1.3623],[0.812,1.3613],[0.8125,1.3594],[0.8135,1.3564],[0.814,1.3555],[0.8145,1.3535],[0.8149,1.3516],[0.8154,1.3516],[0.8154,1.3496],[0.8164,1.3477],[0.8174,1.3447],[0.8188,1.3418],[0.8193,1.3398],[0.8198,1.3369],[0.8203,1.3369],[0.8213,1.3369],[0.8218,1.334],[0.8232,1.332],[0.8237,1.3301],[0.8237,1.3301],[0.8247,1.3291],[0.8252,1.3271],[0.8257,1.3252],[0.8262,1.3242],[0.8267,1.3223],[0.8271,1.3213],[0.8281,1.3203],[0.8286,1.3193],[0.8286,1.3184],[0.8291,1.3174],[0.8291,1.3164],[0.8296,1.3164],[0.8296,1.3164],[0.8301,1.3164],[0.8301,1.3164],[0.8301,1.3164],[0.8301,1.3164],[0.8301,1.3164],[0.8311,1.3164],[0.8311,1.3164],[0.8311,1.3164],[0.8311,1.3164],[0.8311,1.3164],[0.8311,1.3164],[0.8311,1.3164],[0.8315,1.3164],[0.8315,1.3164],[0.8315,1.3164],[0.8315,1.3223],[0.8325,1.3271],[0.833,1.3174],[0.832,1.3184],[0.8296,1.3213],[0.8267,1.3232],[0.8306,1.3232],[0.8281,1.3223],[0.8237,1.3262],[0.8228,1.3311],[0.8232,1.3359],[0.8193,1.3408],[0.8188,1.3418],[0.8179,1.3447],[0.8145,1.3486],[0.8169,1.3545],[0.812,1.3604],[0.811,1.3633],[0.8091,1.3672],[0.8076,1.3701],[0.8057,1.376],[0.8052,1.3809],[0.8032,1.3838],[0.8003,1.3857],[0.8022,1.3887],[0.8008,1.3906],[0.7988,1.3906],[0.8013,1.3926],[0.8008,1.3906],[0.8013,1.3916],[0.8003,1.3926],[0.7998,1.3926],[0.7983,1.3936],[0.7983,1.3936],[0.7983,1.3926],[0.7974,1.3965],[0.7969,1.4023],[0.8003,1.4082],[0.7954,1.4111],[0.7979,1.3926],[0.7983,1.3936],[0.7964,1.3936],[0.7944,1.3936],[0.7949,1.3945],[0.7949,1.3936],[0.7944,1.3965],[0.7939,1.3936],[0.793,1.3926],[0.8013,1.3936],[0.7998,1.3955],[0.8013,1.3984],[0.7944,1.3965],[0.7954,1.3945],[0.8022,1.3945],[0.8022,1.3965],[0.8027,1.3965],[0.7969,1.3936],[0.7959,1.3906],[0.7959,1.3867],[0.8003,1.3857],[0.8037,1.3848],[0.8076,1.3809],[0.8022,1.3799],[0.8057,1.376],[0.8096,1.3721],[0.8105,1.3682],[0.8086,1.3652],[0.814,1.3623],[0.8125,1.3604],[0.8174,1.3564],[0.8184,1.3516],[0.8198,1.3486],[0.8228,1.3457],[0.8198,1.3428],[0.8223,1.3398],[0.8228,1.3379],[0.8267,1.335],[0.8242,1.333],[0.8252,1.3311],[0.8286,1.3301],[0.8271,1.3291],[0.8271,1.3291],[0.8286,1.3281],[0.8374,1.3135],[0.855,1.293],[0.8696,1.2969],[0.8896,1.3027],[0.9111,1.3154],[0.9355,1.3311],[0.939,1.3457]]}}`),tall:JSON.parse(`{"n":[96,60],"ar":0.62,"fx":0.5,"d":3.45,"pitch":[0.39,0.4701,0.5633,0.6634,0.7714,0.8832,1.0016],"frames":[[0.10405,0.0,1.0505,1.6068,2.9698,0.0,0.2,0.0,-0.3534,0.3338,-0.5408,0.5675,0.9004,0.0],[0.11973,0.00404,1.0503,1.6065,2.97,0.0,0.2,0.0,-0.3534,0.3338,-0.5408,0.5675,0.9004,0.0],[0.12726,0.00885,1.0494,1.6056,2.9705,0.0,0.2001,0.0002,-0.3534,0.3338,-0.5408,0.5675,0.9004,0.0],[0.13306,0.01382,1.0478,1.6039,2.9715,0.0,0.2003,0.0004,-0.3534,0.3338,-0.5409,0.5675,0.9004,0.0],[0.13794,0.01886,1.0454,1.6015,2.9729,0.0,0.2006,0.0008,-0.3535,0.3338,-0.541,0.5676,0.9004,0.0],[0.14225,0.02396,1.0422,1.5985,2.9747,0.0,0.201,0.0012,-0.3536,0.3338,-0.5411,0.5676,0.9004,0.0],[0.14614,0.02908,1.0383,1.5948,2.9769,0.0,0.2014,0.0017,-0.3536,0.3338,-0.5412,0.5676,0.9004,0.0],[0.14971,0.03423,1.0337,1.5904,2.9794,0.0,0.2019,0.0024,-0.3537,0.3339,-0.5414,0.5677,0.9004,0.0],[0.15304,0.0394,1.0283,1.5855,2.9824,0.0,0.2025,0.0031,-0.3538,0.334,-0.5416,0.5678,0.9004,0.0],[0.15626,0.04457,1.0221,1.5801,2.9856,0.0,0.2032,0.0038,-0.354,0.3341,-0.5419,0.5679,0.9004,0.0],[0.15948,0.04973,1.0152,1.5742,2.9891,0.0,0.2038,0.0046,-0.3541,0.3342,-0.5422,0.568,0.9004,0.0],[0.1627,0.05489,1.0076,1.5679,2.9929,0.0,0.2046,0.0055,-0.3543,0.3343,-0.5425,0.5682,0.9004,0.0],[0.16592,0.06004,0.9992,1.5611,2.997,0.0,0.2053,0.0064,-0.3545,0.3344,-0.5428,0.5683,0.9004,0.0],[0.16913,0.06518,0.9902,1.554,3.0013,0.0,0.2061,0.0073,-0.3547,0.3346,-0.5432,0.5685,0.9004,0.0],[0.17234,0.07032,0.9804,1.5467,3.0057,0.0,0.2069,0.0082,-0.3549,0.3347,-0.5435,0.5686,0.9004,0.0],[0.17554,0.07546,0.97,1.539,3.0104,0.0,0.2078,0.0092,-0.3551,0.3348,-0.5439,0.5688,0.9004,0.0],[0.17875,0.08059,0.9588,1.5311,3.0152,0.0,0.2087,0.0101,-0.3553,0.3349,-0.5443,0.5689,0.9004,0.0],[0.18195,0.08571,0.947,1.5231,3.0201,0.0,0.2095,0.0111,-0.3556,0.3351,-0.5447,0.5692,0.9004,0.0],[0.18514,0.09083,0.9345,1.5149,3.0251,0.0,0.2104,0.0121,-0.3558,0.3353,-0.5452,0.5694,0.9004,0.0],[0.18834,0.09595,0.9213,1.5066,3.0301,0.0,0.2113,0.013,-0.3561,0.3355,-0.5457,0.5697,0.9004,0.0],[0.19153,0.10106,0.9074,1.4982,3.0353,0.0,0.2121,0.0139,-0.3564,0.3356,-0.5462,0.5699,0.9004,0.0],[0.19472,0.10617,0.8929,1.4898,3.0404,0.0,0.213,0.0148,-0.3566,0.3358,-0.5467,0.5702,0.9004,0.0],[0.1979,0.11127,0.8777,1.4814,3.0456,0.0,0.2138,0.0156,-0.3569,0.336,-0.5472,0.5704,0.9004,0.0],[0.20109,0.11638,0.8619,1.4731,3.0507,0.0,0.2146,0.0164,-0.3572,0.3361,-0.5477,0.5707,0.9004,0.0],[0.20427,0.12147,0.8454,1.4648,3.0558,0.0,0.2154,0.0171,-0.3575,0.3363,-0.5482,0.5709,0.9004,0.0],[0.20745,0.12657,0.8284,1.4567,3.0608,0.0,0.2162,0.0178,-0.3578,0.3364,-0.5486,0.5712,0.9004,0.0],[0.21063,0.13166,0.8106,1.4487,3.0657,0.0,0.2169,0.0184,-0.3582,0.3367,-0.5492,0.5715,0.9004,0.0],[0.21381,0.13675,0.7923,1.4409,3.0705,0.0,0.2175,0.0189,-0.3585,0.3369,-0.5498,0.5719,0.9004,0.0],[0.21698,0.14183,0.7733,1.4334,3.0752,0.0,0.2181,0.0193,-0.3588,0.3372,-0.5503,0.5722,0.9004,0.0],[0.22015,0.14692,0.7538,1.4262,3.0797,0.0,0.2187,0.0197,-0.3591,0.3374,-0.5508,0.5725,0.9004,0.0],[0.22333,0.152,0.7336,1.4192,3.084,0.0,0.2192,0.0199,-0.3594,0.3376,-0.5513,0.5729,0.9004,0.0],[0.2265,0.15708,0.7129,1.4126,3.0882,0.0,0.2196,0.02,-0.3597,0.3378,-0.5517,0.5732,0.9004,0.0],[0.22966,0.16215,0.6916,1.4064,3.0921,0.0,0.2199,0.02,-0.3599,0.338,-0.5522,0.5735,0.9004,0.0],[0.23283,0.16722,0.6691,1.4004,3.0959,0.0,0.2202,0.0199,-0.3602,0.3382,-0.5527,0.5739,0.9004,0.0],[0.23598,0.17227,0.644,1.394,3.0997,0.0,0.2205,0.0197,-0.3605,0.3386,-0.5533,0.5743,0.9004,0.0],[0.23912,0.1773,0.6167,1.3874,3.1034,0.0,0.2207,0.0194,-0.3608,0.339,-0.5539,0.5748,0.9004,0.0],[0.24226,0.18233,0.5872,1.3805,3.107,0.0,0.221,0.019,-0.3611,0.3393,-0.5545,0.5753,0.9004,0.0],[0.24539,0.18733,0.5558,1.3734,3.1103,0.0,0.2212,0.0185,-0.3614,0.3397,-0.5551,0.5758,0.9004,0.0],[0.24851,0.19233,0.5229,1.3661,3.1134,0.0,0.2214,0.0179,-0.3617,0.34,-0.5556,0.5762,0.9004,0.0],[0.25162,0.19732,0.4885,1.3588,3.1162,0.0,0.2216,0.0173,-0.3619,0.3405,-0.5562,0.5767,0.9004,0.0],[0.25473,0.2023,0.4529,1.3513,3.1185,0.0,0.2217,0.0166,-0.3621,0.3409,-0.5567,0.5772,0.9004,0.0],[0.25783,0.20728,0.4164,1.3438,3.1205,0.0,0.2219,0.0158,-0.3622,0.3413,-0.5571,0.5776,0.9004,0.0],[0.26094,0.21225,0.3791,1.3363,3.1219,0.0,0.222,0.015,-0.3623,0.3418,-0.5576,0.578,0.9004,0.0],[0.26404,0.21721,0.3413,1.3289,3.1229,0.0,0.2221,0.0142,-0.3623,0.3424,-0.558,0.5785,0.9004,0.0],[0.26714,0.22218,0.3032,1.3215,3.1233,0.0,0.2222,0.0133,-0.3623,0.3429,-0.5584,0.579,0.9004,0.0],[0.27023,0.22714,0.2649,1.3143,3.1232,0.0,0.2222,0.0124,-0.3621,0.3434,-0.5586,0.5794,0.9004,0.0],[0.27333,0.2321,0.2268,1.3071,3.1227,0.0,0.2223,0.0115,-0.3619,0.3441,-0.5589,0.5798,0.9004,0.0],[0.27643,0.23707,0.189,1.3002,3.1216,0.0,0.2223,0.0106,-0.3617,0.3468,-0.5607,0.5819,0.9004,0.0],[0.27953,0.24203,0.1517,1.2935,3.1201,0.0,0.2223,0.0097,-0.3613,0.3493,-0.5624,0.5838,0.9004,0.0],[0.28264,0.24701,0.1152,1.2871,3.1182,0.0,0.2223,0.0087,-0.3609,0.3518,-0.5639,0.5855,0.9004,0.0],[0.28574,0.25198,0.0796,1.281,3.1158,0.0,0.2222,0.0078,-0.3604,0.3541,-0.5652,0.5872,0.9004,0.0],[0.28886,0.25697,0.0452,1.2752,3.1132,0.0,0.2221,0.0069,-0.3599,0.3563,-0.5667,0.5884,0.9004,0.0],[0.29198,0.26197,0.0122,1.2698,3.1103,0.0,0.222,0.006,-0.3593,0.3583,-0.568,0.5894,0.9004,0.0],[0.2951,0.26697,-0.0193,1.2648,3.1072,0.0,0.2219,0.0051,-0.3587,0.3602,-0.5692,0.5903,0.9004,0.0],[0.29823,0.27199,-0.0489,1.2602,3.104,0.0,0.2218,0.0043,-0.358,0.3619,-0.5702,0.591,0.9004,0.0],[0.30138,0.27703,-0.0765,1.2562,3.1008,0.0,0.2216,0.0035,-0.3573,0.3635,-0.571,0.5917,0.9004,0.0],[0.30453,0.28207,-0.1018,1.2527,3.0977,0.0,0.2214,0.0027,-0.3567,0.3649,-0.5716,0.5922,0.9004,0.0],[0.30769,0.28714,-0.1246,1.2497,3.0947,0.0,0.2212,0.002,-0.356,0.3661,-0.5721,0.5926,0.9004,0.0],[0.31087,0.29223,-0.1447,1.2474,3.092,0.0,0.2209,0.0014,-0.3554,0.3671,-0.5724,0.5929,0.9004,0.0],[0.31405,0.29733,-0.1618,1.2458,3.0897,0.0,0.2206,0.0009,-0.3548,0.368,-0.5726,0.5931,0.9004,0.0],[0.31726,0.30246,-0.1757,1.2449,3.0878,0.0,0.2203,0.0004,-0.3543,0.3686,-0.5727,0.5931,0.9004,0.0],[0.32047,0.30762,-0.1861,1.2447,3.0865,0.0,0.22,-0.0,-0.3538,0.369,-0.5727,0.5931,0.9004,0.0],[0.32371,0.3128,-0.1927,1.2457,3.0861,0.0,0.2196,-0.0004,-0.3534,0.3692,-0.5725,0.5929,0.9004,0.0],[0.32695,0.31799,-0.1954,1.2481,3.087,0.0,0.219,-0.0006,-0.353,0.369,-0.5719,0.5926,0.9004,0.0],[0.33019,0.32319,-0.1946,1.2518,3.089,0.0,0.2184,-0.0009,-0.3526,0.3685,-0.5711,0.5919,0.9004,0.0],[0.33342,0.32836,-0.1906,1.2566,3.092,0.0,0.2178,-0.0011,-0.3522,0.3678,-0.5702,0.5911,0.9004,0.0],[0.33664,0.33351,-0.1836,1.2625,3.0959,0.0,0.217,-0.0012,-0.3518,0.3668,-0.569,0.5901,0.9004,0.0],[0.33985,0.33865,-0.1739,1.2692,3.1006,0.0,0.2162,-0.0013,-0.3514,0.3656,-0.5676,0.5889,0.9004,0.0],[0.34304,0.34377,-0.1618,1.2768,3.106,0.0,0.2154,-0.0014,-0.3511,0.3643,-0.5661,0.5876,0.9004,0.0],[0.34623,0.34888,-0.1475,1.2851,3.1119,0.0,0.2145,-0.0015,-0.3507,0.3627,-0.5645,0.5862,0.9004,0.0],[0.34941,0.35397,-0.1314,1.2941,3.1183,0.0,0.2136,-0.0015,-0.3503,0.361,-0.5627,0.5847,0.9004,0.0],[0.35258,0.35905,-0.1136,1.3035,3.125,0.0,0.2126,-0.0015,-0.35,0.3592,-0.5607,0.583,0.9004,0.0],[0.35575,0.36412,-0.0944,1.3134,3.1319,0.0,0.2116,-0.0014,-0.3496,0.3572,-0.5587,0.5813,0.9004,0.0],[0.35891,0.36919,-0.0741,1.3236,3.1389,0.0,0.2107,-0.0014,-0.3492,0.3552,-0.5566,0.5795,0.9004,0.0],[0.36207,0.37425,-0.0529,1.3341,3.1459,0.0,0.2097,-0.0013,-0.3488,0.3531,-0.5544,0.5777,0.9004,0.0],[0.36523,0.37931,-0.0311,1.3447,3.1529,0.0,0.2087,-0.0012,-0.3484,0.3509,-0.5521,0.5758,0.9004,0.0],[0.36838,0.38436,-0.0088,1.3553,3.1597,0.0,0.2078,-0.0012,-0.348,0.3487,-0.5498,0.5739,0.9004,0.0],[0.37154,0.38942,0.0136,1.3659,3.1663,0.0,0.2068,-0.0011,-0.3476,0.3465,-0.5475,0.572,0.9004,0.0],[0.3747,0.39448,0.0358,1.3763,3.1726,0.0,0.2059,-0.0009,-0.3472,0.3443,-0.5452,0.5701,0.9004,0.0],[0.37786,0.39954,0.0577,1.3865,3.1786,0.0,0.205,-0.0008,-0.3468,0.3422,-0.5429,0.5683,0.9004,0.0],[0.38102,0.40461,0.0789,1.3963,3.1842,0.0,0.2042,-0.0007,-0.3464,0.3401,-0.5407,0.5665,0.9004,0.0],[0.38419,0.40969,0.0993,1.4055,3.1893,0.0,0.2034,-0.0006,-0.346,0.3381,-0.5386,0.5647,0.9004,0.0],[0.38737,0.41478,0.1183,1.4142,3.194,0.0,0.2027,-0.0005,-0.3456,0.3362,-0.5367,0.563,0.9004,0.0],[0.39055,0.41988,0.1359,1.4222,3.1982,0.0,0.2021,-0.0004,-0.3453,0.3345,-0.535,0.5614,0.9004,0.0],[0.39375,0.42499,0.1517,1.4293,3.2018,0.0,0.2015,-0.0003,-0.345,0.3329,-0.5335,0.5599,0.9004,0.0],[0.39695,0.43012,0.1654,1.4354,3.2049,0.0,0.201,-0.0002,-0.3447,0.3322,-0.5326,0.5591,0.9004,0.0],[0.40016,0.43527,0.1767,1.4404,3.2073,0.0,0.2006,-0.0001,-0.3445,0.3318,-0.5321,0.5586,0.9004,0.0],[0.40339,0.44043,0.1853,1.4442,3.2092,0.0,0.2003,-0.0001,-0.3443,0.3315,-0.5317,0.5582,0.9004,0.0],[0.40671,0.44561,0.1908,1.4466,3.2103,0.0,0.2001,-0.0,-0.3442,0.3313,-0.5314,0.558,0.9004,0.0],[0.4103,0.45079,0.1929,1.4476,3.2107,0.0,0.2,-0.0,-0.3441,0.3312,-0.5313,0.5579,0.9004,0.0],[0.41421,0.45596,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579,0.9004,0.0],[0.41854,0.46109,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579,0.9004,0.0],[0.42344,0.46616,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579,0.9004,0.0],[0.42925,0.47114,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579,0.9004,0.0],[0.43679,0.47596,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579,0.9004,0.0],[0.45248,0.48,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579,0.9004,0.0],[0.7285,0.48,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579,0.9004,0.0],[0.73956,0.48767,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579,0.9004,0.0],[0.74467,0.49641,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579,0.9004,0.0],[0.7486,0.50535,0.1929,1.4476,3.2107,0.0,0.2,0.0,-0.3441,0.3312,-0.5313,0.5579,0.9004,0.0],[0.75192,0.51441,0.1937,1.4472,3.2105,0.0,0.2,0.0,-0.3442,0.3312,-0.5314,0.558,0.9004,0.0],[0.75482,0.52346,0.204,1.4424,3.208,0.0001,0.2003,0.0,-0.345,0.3315,-0.5322,0.5588,0.9004,0.0],[0.75758,0.53246,0.225,1.4326,3.2028,0.0002,0.2008,0.0,-0.3465,0.3321,-0.5339,0.5606,0.9004,0.0],[0.76032,0.54139,0.2548,1.4186,3.1951,0.0004,0.2016,0.0,-0.3488,0.3329,-0.5364,0.5631,0.9004,0.0],[0.76305,0.55027,0.2919,1.4011,3.1851,0.0006,0.2027,0.0,-0.3515,0.3339,-0.5394,0.5661,0.9004,0.0],[0.76576,0.55911,0.3346,1.3807,3.173,0.0009,0.2038,0.0,-0.3546,0.335,-0.5427,0.5696,0.9004,0.0],[0.76846,0.56791,0.3814,1.3581,3.1591,0.0012,0.2051,0.0,-0.3579,0.3361,-0.5463,0.5732,0.9004,0.0],[0.77115,0.57668,0.4309,1.3339,3.1434,0.0015,0.2066,0.0,-0.3613,0.3376,-0.5502,0.5771,0.9004,0.0],[0.77384,0.58543,0.4819,1.3086,3.1264,0.0018,0.2081,0.0,-0.3648,0.339,-0.5542,0.581,0.9004,0.0],[0.77652,0.59418,0.5329,1.2829,3.1085,0.0022,0.2096,0.0,-0.3681,0.3404,-0.558,0.5847,0.9004,0.0],[0.7792,0.60292,0.5828,1.2571,3.0901,0.0025,0.2111,0.0,-0.3713,0.3418,-0.5618,0.5884,0.9004,0.0],[0.78189,0.61168,0.6304,1.2318,3.0718,0.0028,0.2127,0.0,-0.3742,0.3431,-0.5653,0.5916,0.9004,0.0],[0.78458,0.62046,0.6745,1.2075,3.0542,0.0031,0.2142,0.0,-0.3769,0.3442,-0.5685,0.5945,0.9004,0.0],[0.78729,0.62927,0.7141,1.1845,3.038,0.0034,0.2156,0.0,-0.3792,0.3451,-0.5713,0.5969,0.9004,0.0],[0.79,0.63812,0.7479,1.1635,3.0241,0.0036,0.2169,0.0,-0.3811,0.3461,-0.5738,0.5991,0.9004,0.0],[0.79273,0.64702,0.7748,1.1448,3.0134,0.0038,0.2181,0.0,-0.3826,0.3467,-0.5757,0.6006,0.9004,0.0],[0.79548,0.65599,0.7936,1.1291,3.0067,0.0039,0.2191,0.0,-0.3836,0.3471,-0.577,0.6016,0.9004,0.0],[0.79826,0.66502,0.8029,1.1167,3.0051,0.004,0.2198,0.0,-0.3842,0.3471,-0.5776,0.6019,0.9004,0.0],[0.80104,0.67411,0.8024,1.1073,3.0081,0.004,0.2204,0.0,-0.3843,0.3469,-0.5776,0.6017,0.9004,0.0],[0.80382,0.68316,0.7945,1.0986,3.0128,0.0039,0.2209,0.0,-0.3844,0.3467,-0.5776,0.6016,0.9004,0.0],[0.80659,0.69218,0.7799,1.0904,3.0191,0.0038,0.2214,0.0,-0.3844,0.3466,-0.5775,0.6015,0.9004,0.0],[0.80935,0.70117,0.7593,1.0829,3.0265,0.0037,0.2218,0.0,-0.3845,0.3464,-0.5774,0.6014,0.9004,0.0],[0.8121,0.71012,0.7333,1.076,3.0349,0.0035,0.2221,0.0,-0.3844,0.3463,-0.5772,0.6014,0.9004,0.0],[0.81483,0.71905,0.7025,1.0698,3.0439,0.0032,0.2223,0.0,-0.3843,0.3463,-0.577,0.6014,0.9004,0.0],[0.81757,0.72796,0.6675,1.0641,3.0533,0.003,0.2225,0.0,-0.3841,0.3464,-0.5768,0.6015,0.9004,0.0],[0.82029,0.73684,0.6287,1.0592,3.0628,0.0027,0.2226,0.0,-0.3838,0.3465,-0.5764,0.6015,0.9004,0.0],[0.82301,0.74571,0.5869,1.0549,3.0721,0.0024,0.2226,0.0,-0.3834,0.3465,-0.576,0.6014,0.9004,0.0],[0.82573,0.75456,0.5425,1.0513,3.0812,0.0021,0.2226,0.0,-0.3829,0.3466,-0.5753,0.6012,0.9004,0.0],[0.82844,0.7634,0.4962,1.0484,3.0897,0.0018,0.2225,0.0,-0.3822,0.3467,-0.5746,0.601,0.9004,0.0],[0.83115,0.77223,0.4484,1.0462,3.0974,0.0015,0.2224,0.0,-0.3814,0.3467,-0.5737,0.6007,0.9004,0.0],[0.83386,0.78106,0.3998,1.0447,3.1044,0.0013,0.2222,0.0,-0.3805,0.3476,-0.5734,0.601,0.9004,0.0],[0.83657,0.78989,0.3509,1.044,3.1103,0.001,0.222,0.0,-0.3794,0.3508,-0.5747,0.603,0.9004,0.0],[0.83928,0.79872,0.3023,1.044,3.1153,0.0007,0.2217,0.0,-0.3782,0.3537,-0.5758,0.6048,0.9004,0.0],[0.84199,0.80756,0.2546,1.0449,3.1192,0.0005,0.2213,0.0,-0.377,0.3564,-0.5766,0.6062,0.9004,0.0],[0.8447,0.8164,0.2084,1.0465,3.1221,0.0003,0.2209,0.0,-0.3756,0.3589,-0.5772,0.6074,0.9004,0.0],[0.84742,0.82526,0.1642,1.0489,3.124,0.0001,0.2205,0.0,-0.3742,0.3611,-0.5775,0.6084,0.9004,0.0],[0.85014,0.83413,0.1227,1.0522,3.1249,-0.0,0.22,0.0,-0.3728,0.3631,-0.5777,0.6092,0.9004,0.0],[0.85286,0.84298,0.0798,1.0577,3.1266,-0.0001,0.2193,0.0,-0.371,0.3647,-0.5772,0.6094,0.9004,0.0],[0.85557,0.85181,0.0327,1.0663,3.1301,-0.0002,0.2185,0.0,-0.3684,0.366,-0.5758,0.6087,0.9004,0.0],[0.85827,0.86061,-0.018,1.0776,3.1348,-0.0002,0.2175,0.0,-0.3653,0.3668,-0.5738,0.607,0.9004,0.0],[0.86096,0.86939,-0.0716,1.0912,3.1404,-0.0003,0.2163,0.0,-0.3615,0.3674,-0.5713,0.6044,0.9004,0.0],[0.86365,0.87815,-0.1274,1.1068,3.1465,-0.0003,0.215,0.0,-0.3573,0.3675,-0.568,0.601,0.9004,0.0],[0.86634,0.8869,-0.1848,1.124,3.1527,-0.0003,0.2137,0.0,-0.3526,0.3674,-0.5642,0.597,0.9004,0.0],[0.86902,0.89565,-0.243,1.1425,3.1586,-0.0003,0.2123,0.0,-0.3475,0.3669,-0.5599,0.5924,0.9004,0.0],[0.8717,0.90439,-0.3013,1.1619,3.1642,-0.0003,0.2108,0.0,-0.3422,0.3662,-0.5553,0.5873,0.9004,0.0],[0.87439,0.91314,-0.3589,1.1818,3.1691,-0.0003,0.2094,0.0,-0.338,0.3653,-0.5515,0.5829,0.9004,0.0],[0.87708,0.9219,-0.4151,1.2019,3.1734,-0.0002,0.2079,0.0,-0.3361,0.3642,-0.5493,0.5802,0.9004,0.0],[0.87977,0.93068,-0.4691,1.2218,3.1769,-0.0002,0.2065,0.0,-0.3342,0.3629,-0.5471,0.5774,0.9004,0.0],[0.88247,0.93948,-0.52,1.241,3.1796,-0.0002,0.2052,0.0,-0.3323,0.3617,-0.5449,0.5745,0.9004,0.0],[0.88518,0.94831,-0.5669,1.2591,3.1817,-0.0001,0.2039,0.0,-0.331,0.3604,-0.543,0.5721,0.9004,0.0],[0.8879,0.95717,-0.609,1.2757,3.1831,-0.0001,0.2028,0.0,-0.3297,0.3591,-0.5413,0.5697,0.9004,0.0],[0.89076,0.96605,-0.6452,1.2903,3.1841,-0.0001,0.2018,0.0,-0.3291,0.358,-0.5402,0.5681,0.9004,0.0],[0.89402,0.9749,-0.6744,1.3022,3.1847,-0.0,0.201,0.0,-0.3287,0.357,-0.5392,0.5668,0.9004,0.0],[0.89791,0.9837,-0.6958,1.311,3.185,-0.0,0.2005,0.0,-0.3283,0.3563,-0.5385,0.5657,0.9004,0.0],[0.90299,0.99235,-0.7085,1.3164,3.1851,-0.0,0.2001,0.0,-0.328,0.3559,-0.5381,0.5651,0.9004,0.0],[0.91402,1.0,-0.7123,1.3179,3.1852,0.0,0.2,0.0,-0.328,0.3558,-0.5379,0.5649,0.9004,0.0],[2,1,-0.7071,1.5118,3.1115,0.0,0.2,0.0,-0.3321,0.3536,-0.5417,0.5643,0.9004,0.0],[2,1,-0.7005,1.7629,2.9949,0.0,0.2,0.0,-0.3375,0.3507,-0.5419,0.5681,0.9004,0.0],[2,1,-0.6935,2.0422,2.8334,0.0,0.2,0.0,-0.3436,0.3472,-0.5428,0.5714,0.9004,0.0],[2,1,-0.6865,2.3244,2.6303,0.0,0.2,0.0,-0.3496,0.3436,-0.5456,0.5725,0.9004,0.0],[2,1,-0.6785,2.6052,2.3785,0.0,0.2,0.0,-0.3578,0.3401,-0.5497,0.576,0.9004,0.0],[2,1,-0.6682,2.866,2.0853,0.0,0.2,0.0,-0.3665,0.3443,-0.5556,0.591,0.9004,0.0],[2,1,-0.6533,3.106,1.7409,0.0,0.2,0.0,-0.3767,0.3473,-0.5604,0.6074,0.9004,0.0]],"far":{"cols":16,"w":256,"h":413,"span":[[0.8252,1.3125],[0.8252,1.3125],[0.8252,1.3125],[0.8252,1.3125],[0.8247,1.3115],[0.8247,1.3145],[0.8247,1.3115],[0.8242,1.3115],[0.8237,1.3105],[0.8237,1.3115],[0.8232,1.3105],[0.8228,1.3125],[0.8228,1.3125],[0.8223,1.3115],[0.8218,1.3125],[0.8213,1.3135],[0.8208,1.3125],[0.8203,1.3135],[0.8203,1.3135],[0.8198,1.3145],[0.8193,1.3145],[0.8188,1.3145],[0.8184,1.3154],[0.8179,1.3145],[0.8174,1.3164],[0.8174,1.3164],[0.8169,1.3164],[0.8164,1.3164],[0.8164,1.3164],[0.8159,1.3174],[0.8154,1.3184],[0.8154,1.3184],[0.8154,1.3291],[0.8149,1.3301],[0.8149,1.3291],[0.8145,1.3252],[0.8145,1.3203],[0.8145,1.3213],[0.814,1.3223],[0.814,1.3232],[0.814,1.3252],[0.814,1.3271],[0.8135,1.3291],[0.8135,1.3301],[0.8135,1.333],[0.8135,1.333],[0.8135,1.335],[0.813,1.3379],[0.813,1.3408],[0.813,1.3418],[0.8125,1.3408],[0.8125,1.3428],[0.8125,1.3447],[0.8125,1.3467],[0.8125,1.3457],[0.813,1.3467],[0.813,1.3477],[0.813,1.3486],[0.8135,1.3496],[0.814,1.3506],[0.814,1.3516],[0.814,1.3516],[0.8135,1.3516],[0.8135,1.3506],[0.8135,1.3516],[0.8145,1.3496],[0.8145,1.3496],[0.8159,1.3486],[0.8159,1.3486],[0.8169,1.3457],[0.8179,1.3438],[0.8188,1.3408],[0.8193,1.3379],[0.8198,1.3359],[0.8213,1.3359],[0.8218,1.333],[0.8218,1.3311],[0.8232,1.3291],[0.8242,1.3291],[0.8247,1.3271],[0.8252,1.3242],[0.8262,1.3252],[0.8267,1.3232],[0.8276,1.3213],[0.8271,1.3193],[0.8281,1.3184],[0.8286,1.3174],[0.8291,1.3164],[0.8291,1.3164],[0.8301,1.3164],[0.8301,1.3164],[0.8301,1.3164],[0.8301,1.3164],[0.8301,1.3164],[0.8301,1.3164],[0.8301,1.3164],[0.8301,1.3164],[0.8301,1.3164],[0.8301,1.3164],[0.8301,1.3174],[0.8291,1.3271],[0.8291,1.3174],[0.8296,1.3203],[0.8271,1.3203],[0.8262,1.3242],[0.8257,1.3252],[0.8232,1.3291],[0.8208,1.333],[0.8198,1.3379],[0.8179,1.3398],[0.8164,1.3457],[0.8154,1.3506],[0.8125,1.3555],[0.8115,1.3574],[0.811,1.3643],[0.8076,1.3672],[0.8091,1.3691],[0.8071,1.3711],[0.8071,1.3711],[0.8057,1.3721],[0.8062,1.373],[0.8047,1.373],[0.8032,1.3721],[0.8037,1.375],[0.8042,1.3838],[0.8022,1.3877],[0.8027,1.373],[0.8018,1.373],[0.8013,1.373],[0.8008,1.373],[0.7998,1.373],[0.8008,1.374],[0.8042,1.375],[0.8027,1.375],[0.8022,1.375],[0.8008,1.375],[0.8008,1.373],[0.8013,1.373],[0.8052,1.3721],[0.8047,1.3672],[0.8047,1.3662],[0.8066,1.3623],[0.812,1.3613],[0.8096,1.3574],[0.813,1.3555],[0.814,1.3506],[0.8188,1.3467],[0.8184,1.3447],[0.8198,1.3418],[0.8252,1.3389],[0.8232,1.3359],[0.8247,1.333],[0.8267,1.3311],[0.8267,1.3301],[0.8271,1.3301],[0.8271,1.3281],[0.835,1.3154],[0.8506,1.2988],[0.8696,1.3008],[0.8892,1.3135],[0.9106,1.3311],[0.9341,1.3506],[0.937,1.3711]]}}`)},airport:{m:160,wide:JSON.parse(`{"n":[144,116],"ar":1.77778,"fx":0.64,"d":3.15,"pitch":[0.3999,0.4806,0.5715,0.6686,0.7735,0.8852,1.0003],"frames":[[0.10405,0.0,-1.0992,1.4784,2.5998,0.0,0.08,0.0,-0.473,0.4683,-0.2783,0.2512,1.2245,0.0],[0.1167,0.00307,-1.099,1.4782,2.5997,-0.0,0.08,0.0,-0.4731,0.4683,-0.2783,0.2512,1.2245,0.0],[0.12282,0.00675,-1.0985,1.4775,2.5994,-0.0001,0.0801,0.0001,-0.4731,0.4684,-0.2783,0.2513,1.2245,0.0],[0.12753,0.01057,-1.0976,1.4762,2.5989,-0.0002,0.0802,0.0002,-0.4732,0.4685,-0.2784,0.2513,1.2245,0.0],[0.13151,0.01445,-1.0963,1.4743,2.5982,-0.0004,0.0804,0.0003,-0.4733,0.4688,-0.2786,0.2513,1.2245,0.0],[0.13501,0.01837,-1.0946,1.4719,2.5973,-0.0006,0.0807,0.0004,-0.4735,0.469,-0.2788,0.2514,1.2245,0.0],[0.13818,0.02232,-1.0925,1.4688,2.5962,-0.0009,0.081,0.0006,-0.4736,0.4694,-0.279,0.2514,1.2245,0.0],[0.14109,0.02628,-1.0899,1.4653,2.5949,-0.0012,0.0814,0.0009,-0.4739,0.4697,-0.2793,0.2515,1.2245,0.0],[0.1438,0.03027,-1.0869,1.4612,2.5935,-0.0015,0.0819,0.0012,-0.4742,0.4702,-0.2797,0.2515,1.2245,0.0],[0.14634,0.03426,-1.0835,1.4567,2.5918,-0.0019,0.0824,0.0015,-0.4745,0.4707,-0.28,0.2516,1.2245,0.0],[0.14874,0.03827,-1.0797,1.4516,2.5901,-0.0024,0.0829,0.0018,-0.4747,0.4712,-0.2804,0.2517,1.2245,0.0],[0.15103,0.04228,-1.0755,1.4461,2.5881,-0.0029,0.0835,0.0022,-0.4751,0.4719,-0.2809,0.2518,1.2245,0.0],[0.15321,0.04629,-1.0709,1.4402,2.5861,-0.0034,0.0841,0.0026,-0.4755,0.4725,-0.2814,0.2519,1.2245,0.0],[0.15536,0.05031,-1.0659,1.4339,2.5839,-0.0039,0.0848,0.003,-0.4759,0.4732,-0.2819,0.252,1.2245,0.0],[0.15751,0.05432,-1.0605,1.4272,2.5816,-0.0045,0.0855,0.0034,-0.4763,0.474,-0.2825,0.2521,1.2245,0.0],[0.15965,0.05833,-1.0547,1.4202,2.5793,-0.005,0.0862,0.0039,-0.4767,0.4747,-0.283,0.2522,1.2245,0.0],[0.16179,0.06234,-1.0486,1.4129,2.5768,-0.0057,0.087,0.0044,-0.4772,0.4756,-0.2836,0.2523,1.2245,0.0],[0.16394,0.06634,-1.0421,1.4053,2.5743,-0.0063,0.0878,0.0049,-0.4776,0.4764,-0.2843,0.2524,1.2245,0.0],[0.16608,0.07034,-1.0352,1.3974,2.5717,-0.0069,0.0886,0.0054,-0.4781,0.4773,-0.2849,0.2525,1.2245,0.0],[0.16822,0.07434,-1.028,1.3893,2.569,-0.0076,0.0894,0.0059,-0.4786,0.4783,-0.2856,0.2526,1.2245,0.0],[0.17035,0.07833,-1.0204,1.381,2.5663,-0.0082,0.0903,0.0064,-0.4791,0.4792,-0.2863,0.2527,1.2245,0.0],[0.17249,0.08232,-1.0125,1.3725,2.5636,-0.0089,0.0911,0.007,-0.4796,0.4802,-0.287,0.2529,1.2245,0.0],[0.17462,0.08631,-1.0043,1.3638,2.5608,-0.0096,0.092,0.0075,-0.4801,0.4812,-0.2878,0.253,1.2245,0.0],[0.17675,0.09029,-0.9957,1.3549,2.558,-0.0103,0.0929,0.0081,-0.4807,0.4823,-0.2886,0.2531,1.2245,0.0],[0.17889,0.09428,-0.9869,1.346,2.5553,-0.0109,0.0938,0.0087,-0.4812,0.4833,-0.2893,0.2532,1.2245,0.0],[0.18101,0.09826,-0.9777,1.3369,2.5525,-0.0116,0.0947,0.0093,-0.4817,0.4844,-0.2901,0.2533,1.2245,0.0],[0.18314,0.10223,-0.9681,1.3277,2.5497,-0.0123,0.0956,0.0099,-0.4822,0.4855,-0.2909,0.2534,1.2245,0.0],[0.18527,0.10621,-0.9583,1.3185,2.5469,-0.0129,0.0965,0.0104,-0.4827,0.4866,-0.2917,0.2535,1.2245,0.0],[0.18739,0.11018,-0.9482,1.3092,2.5442,-0.0136,0.0974,0.011,-0.4832,0.4877,-0.2925,0.2536,1.2245,0.0],[0.18952,0.11415,-0.9377,1.2999,2.5415,-0.0142,0.0983,0.0116,-0.4837,0.4888,-0.2933,0.2538,1.2245,0.0],[0.19164,0.11811,-0.927,1.2906,2.5388,-0.0148,0.0991,0.0122,-0.4842,0.4899,-0.2941,0.2539,1.2245,0.0],[0.19376,0.12208,-0.916,1.2813,2.5362,-0.0154,0.1,0.0127,-0.4847,0.4911,-0.2949,0.254,1.2245,0.0],[0.19588,0.12604,-0.9047,1.2721,2.5337,-0.016,0.1008,0.0133,-0.4852,0.4922,-0.2957,0.2541,1.2245,0.0],[0.198,0.13,-0.8931,1.2628,2.5312,-0.0165,0.1017,0.0139,-0.4856,0.4933,-0.2965,0.2542,1.2245,0.0],[0.20012,0.13396,-0.8813,1.2537,2.5288,-0.017,0.1025,0.0144,-0.4862,0.4943,-0.2973,0.2543,1.2245,0.0],[0.20223,0.13791,-0.8691,1.2446,2.5265,-0.0175,0.1033,0.0149,-0.4868,0.4952,-0.2981,0.2543,1.2245,0.0],[0.20435,0.14186,-0.8567,1.2356,2.5243,-0.018,0.104,0.0154,-0.4874,0.4961,-0.2988,0.2545,1.2245,0.0],[0.20646,0.14581,-0.844,1.2267,2.5222,-0.0184,0.1047,0.0159,-0.488,0.497,-0.2995,0.2545,1.2245,0.0],[0.20857,0.14976,-0.8311,1.218,2.5202,-0.0188,0.1054,0.0164,-0.4886,0.4978,-0.3002,0.2546,1.2245,0.0],[0.21069,0.15371,-0.8178,1.2094,2.5183,-0.0191,0.1061,0.0169,-0.4893,0.4985,-0.3009,0.2547,1.2245,0.0],[0.2128,0.15765,-0.8043,1.2009,2.5165,-0.0195,0.1067,0.0173,-0.4898,0.4993,-0.3016,0.2548,1.2245,0.0],[0.21491,0.1616,-0.7906,1.1926,2.5149,-0.0197,0.1073,0.0177,-0.4904,0.5,-0.3022,0.2549,1.2245,0.0],[0.21702,0.16554,-0.7765,1.1845,2.5134,-0.0199,0.1078,0.0181,-0.491,0.5006,-0.3028,0.255,1.2245,0.0],[0.21912,0.16948,-0.7623,1.1766,2.5121,-0.0201,0.1083,0.0185,-0.4916,0.5013,-0.3034,0.255,1.2245,0.0],[0.22123,0.17342,-0.7477,1.1688,2.5109,-0.0202,0.1087,0.0189,-0.4921,0.5019,-0.304,0.2551,1.2245,0.0],[0.22334,0.17735,-0.7329,1.1613,2.5099,-0.0202,0.1091,0.0192,-0.4926,0.5025,-0.3046,0.2552,1.2245,0.0],[0.22544,0.18129,-0.7178,1.1541,2.509,-0.0202,0.1095,0.0195,-0.4931,0.5031,-0.3051,0.2553,1.2245,0.0],[0.22755,0.18522,-0.7024,1.147,2.5083,-0.0202,0.1097,0.0197,-0.4936,0.5036,-0.3055,0.2554,1.2245,0.0],[0.22965,0.18916,-0.6868,1.1403,2.5079,-0.0201,0.1099,0.0199,-0.4939,0.5041,-0.3059,0.2555,1.2245,0.0],[0.23176,0.19309,-0.6707,1.1336,2.5075,-0.0199,0.1101,0.0201,-0.4943,0.5045,-0.3063,0.2555,1.2245,0.0],[0.23386,0.19701,-0.6534,1.1267,2.5073,-0.0196,0.1102,0.0203,-0.4948,0.5048,-0.3066,0.2556,1.2245,0.0],[0.23595,0.20092,-0.635,1.1196,2.5071,-0.0193,0.1103,0.0205,-0.4951,0.5051,-0.3069,0.2557,1.2245,0.0],[0.23804,0.20483,-0.6156,1.1122,2.5069,-0.0189,0.1104,0.0207,-0.4955,0.5054,-0.3072,0.2558,1.2245,0.0],[0.24013,0.20873,-0.5952,1.1046,2.5066,-0.0184,0.1104,0.0208,-0.4959,0.5057,-0.3075,0.2559,1.2245,0.0],[0.24221,0.21262,-0.574,1.0968,2.5064,-0.018,0.1105,0.021,-0.4962,0.5059,-0.3077,0.256,1.2245,0.0],[0.24429,0.2165,-0.5519,1.0889,2.506,-0.0174,0.1104,0.0211,-0.4965,0.5061,-0.3078,0.2561,1.2245,0.0],[0.24636,0.22038,-0.5291,1.0808,2.5056,-0.0168,0.1104,0.0213,-0.4969,0.5061,-0.308,0.2562,1.2245,0.0],[0.24843,0.22426,-0.5056,1.0726,2.505,-0.0162,0.1103,0.0214,-0.4973,0.5061,-0.308,0.2564,1.2245,0.0],[0.2505,0.22812,-0.4815,1.0643,2.5043,-0.0155,0.1103,0.0215,-0.4979,0.5063,-0.3084,0.2565,1.2245,0.0],[0.25257,0.23199,-0.4568,1.056,2.5034,-0.0148,0.1102,0.0216,-0.4988,0.5069,-0.3091,0.2566,1.2245,0.0],[0.25464,0.23585,-0.4317,1.0476,2.5024,-0.014,0.11,0.0217,-0.4997,0.5073,-0.3098,0.2567,1.2245,0.0],[0.2567,0.23971,-0.4062,1.0392,2.5012,-0.0132,0.1099,0.0218,-0.501,0.5075,-0.3104,0.2568,1.2245,0.0],[0.25877,0.24357,-0.3803,1.0307,2.4998,-0.0124,0.1097,0.0219,-0.5023,0.5075,-0.3111,0.257,1.2245,0.0],[0.26083,0.24742,-0.3542,1.0223,2.4982,-0.0116,0.1095,0.022,-0.5035,0.5076,-0.3116,0.2571,1.2245,0.0],[0.26289,0.25128,-0.3278,1.0139,2.4963,-0.0107,0.1093,0.0221,-0.5047,0.5077,-0.3122,0.2572,1.2245,0.0],[0.26496,0.25513,-0.3013,1.0056,2.4943,-0.0099,0.1091,0.0221,-0.5057,0.5078,-0.3127,0.2574,1.2245,0.0],[0.26702,0.25899,-0.2747,0.9974,2.492,-0.009,0.1089,0.0222,-0.5068,0.5078,-0.3132,0.2575,1.2245,0.0],[0.26908,0.26284,-0.2481,0.9892,2.4896,-0.0081,0.1086,0.0222,-0.5077,0.5079,-0.3136,0.2576,1.2245,0.0],[0.27114,0.26669,-0.2215,0.9812,2.4869,-0.0071,0.1083,0.0222,-0.5087,0.5079,-0.314,0.2578,1.2245,0.0],[0.2732,0.27054,-0.1951,0.9732,2.484,-0.0062,0.1081,0.0223,-0.5094,0.508,-0.3144,0.2579,1.2245,0.0],[0.27526,0.27439,-0.1687,0.9655,2.4809,-0.0053,0.1078,0.0223,-0.5102,0.5081,-0.3147,0.2581,1.2245,0.0],[0.27732,0.27824,-0.1426,0.9579,2.4777,-0.0044,0.1075,0.0223,-0.5108,0.5082,-0.315,0.2582,1.2245,0.0],[0.27939,0.2821,-0.1168,0.9505,2.4743,-0.0034,0.1071,0.0223,-0.5115,0.5082,-0.3151,0.2584,1.2245,0.0],[0.28145,0.28596,-0.0914,0.9433,2.4707,-0.0025,0.1068,0.0223,-0.5121,0.5082,-0.3153,0.2586,1.2245,0.0],[0.28351,0.28981,-0.0663,0.9363,2.4669,-0.0016,0.1065,0.0222,-0.5126,0.5082,-0.3155,0.2587,1.2245,0.0],[0.28558,0.29368,-0.0416,0.9295,2.4631,-0.0007,0.1061,0.0222,-0.5136,0.5087,-0.3161,0.2589,1.2245,0.0],[0.28765,0.29754,-0.0175,0.923,2.4592,0.0002,0.1058,0.0222,-0.5147,0.5094,-0.317,0.2591,1.2245,0.0],[0.28972,0.30141,0.0061,0.9168,2.4551,0.0011,0.1054,0.0221,-0.5157,0.5101,-0.3178,0.2593,1.2245,0.0],[0.29179,0.30529,0.029,0.9108,2.4511,0.0019,0.1051,0.022,-0.5167,0.5108,-0.3186,0.2594,1.2245,0.0],[0.29387,0.30917,0.0513,0.9052,2.447,0.0028,0.1047,0.022,-0.5177,0.5114,-0.3192,0.2596,1.2245,0.0],[0.29595,0.31305,0.0728,0.8999,2.4429,0.0036,0.1043,0.0219,-0.5186,0.5119,-0.3199,0.2598,1.2245,0.0],[0.29803,0.31695,0.0936,0.8949,2.4389,0.0044,0.104,0.0218,-0.5195,0.5125,-0.3206,0.2599,1.2245,0.0],[0.30012,0.32084,0.1135,0.8904,2.435,0.0051,0.1036,0.0217,-0.5204,0.5131,-0.3212,0.2601,1.2245,0.0],[0.30221,0.32475,0.1325,0.8861,2.4311,0.0058,0.1032,0.0215,-0.5212,0.5136,-0.3218,0.2603,1.2245,0.0],[0.3043,0.32866,0.1506,0.8823,2.4274,0.0065,0.1028,0.0214,-0.5219,0.5141,-0.3223,0.2605,1.2245,0.0],[0.3064,0.33259,0.1676,0.8789,2.4239,0.0071,0.1024,0.0213,-0.5226,0.5146,-0.3228,0.2607,1.2245,0.0],[0.3085,0.33652,0.1836,0.876,2.4206,0.0077,0.102,0.0211,-0.5232,0.515,-0.3232,0.2608,1.2245,0.0],[0.31061,0.34046,0.1984,0.8735,2.4175,0.0083,0.1017,0.0209,-0.5238,0.5154,-0.3236,0.261,1.2245,0.0],[0.31273,0.34441,0.212,0.8715,2.4148,0.0088,0.1013,0.0208,-0.5243,0.5157,-0.3238,0.2611,1.2245,0.0],[0.31485,0.34837,0.2244,0.87,2.4123,0.0092,0.1009,0.0206,-0.5247,0.5161,-0.3241,0.2613,1.2245,0.0],[0.31697,0.35234,0.2355,0.8691,2.4103,0.0096,0.1005,0.0203,-0.525,0.5163,-0.3243,0.2615,1.2245,0.0],[0.3191,0.35633,0.2452,0.8687,2.4086,0.0099,0.1002,0.0201,-0.5252,0.5166,-0.3245,0.2616,1.2245,0.0],[0.32124,0.36033,0.2534,0.869,2.4075,0.0101,0.0998,0.0199,-0.5254,0.5168,-0.3245,0.2617,1.2245,0.0],[0.32339,0.36434,0.2603,0.8704,2.4079,0.0103,0.0994,0.0196,-0.5253,0.5167,-0.3244,0.2618,1.2245,0.0],[0.32553,0.36834,0.266,0.8729,2.4098,0.0104,0.099,0.0193,-0.5249,0.5163,-0.3239,0.2617,1.2245,0.0],[0.32767,0.37235,0.2706,0.8766,2.4133,0.0105,0.0986,0.0189,-0.5242,0.5156,-0.3233,0.2616,1.2245,0.0],[0.32981,0.37634,0.2741,0.8813,2.4181,0.0105,0.0981,0.0185,-0.5232,0.5147,-0.3224,0.2614,1.2245,0.0],[0.33194,0.38032,0.2765,0.8869,2.4244,0.0105,0.0976,0.0181,-0.522,0.5134,-0.3213,0.2611,1.2245,0.0],[0.33407,0.38429,0.2779,0.8935,2.4318,0.0105,0.0971,0.0176,-0.5206,0.5119,-0.3201,0.2607,1.2245,0.0],[0.33618,0.38825,0.2784,0.901,2.4404,0.0104,0.0965,0.0171,-0.519,0.5103,-0.3187,0.2603,1.2245,0.0],[0.33829,0.39219,0.2779,0.9093,2.4502,0.0102,0.096,0.0166,-0.5171,0.5084,-0.3171,0.2597,1.2245,0.0],[0.3404,0.39612,0.2767,0.9184,2.4609,0.0101,0.0954,0.0161,-0.5151,0.5064,-0.3154,0.2592,1.2245,0.0],[0.34249,0.40004,0.2746,0.9282,2.4726,0.0099,0.0948,0.0155,-0.513,0.5042,-0.3136,0.2586,1.2245,0.0],[0.34459,0.40395,0.2717,0.9387,2.4851,0.0096,0.0942,0.0149,-0.5107,0.5019,-0.3117,0.2579,1.2245,0.0],[0.34668,0.40786,0.2682,0.9499,2.4985,0.0094,0.0936,0.0144,-0.5083,0.4995,-0.3096,0.2572,1.2245,0.0],[0.34876,0.41175,0.2639,0.9616,2.5126,0.0091,0.093,0.0138,-0.5057,0.497,-0.3075,0.2565,1.2245,0.0],[0.35084,0.41564,0.259,0.974,2.5273,0.0088,0.0924,0.0131,-0.5031,0.4944,-0.3054,0.2557,1.2245,0.0],[0.35292,0.41953,0.2535,0.9868,2.5427,0.0085,0.0918,0.0125,-0.5003,0.4917,-0.3032,0.2548,1.2245,0.0],[0.355,0.42341,0.2474,1.0002,2.5585,0.0081,0.0912,0.0119,-0.4975,0.489,-0.301,0.254,1.2245,0.0],[0.35707,0.42729,0.2408,1.0139,2.5748,0.0078,0.0905,0.0112,-0.4947,0.4862,-0.2987,0.2531,1.2245,0.0],[0.35915,0.43117,0.2337,1.0281,2.5915,0.0074,0.0899,0.0106,-0.4918,0.4835,-0.2964,0.2522,1.2245,0.0],[0.36122,0.43504,0.2261,1.0425,2.6085,0.007,0.0893,0.01,-0.4889,0.4807,-0.2941,0.2513,1.2245,0.0],[0.3633,0.43892,0.2182,1.0573,2.6258,0.0066,0.0887,0.0093,-0.4859,0.4779,-0.2918,0.2504,1.2245,0.0],[0.36537,0.44279,0.2098,1.0723,2.6431,0.0062,0.0881,0.0087,-0.4829,0.4752,-0.2895,0.2495,1.2245,0.0],[0.36745,0.44667,0.2012,1.0874,2.6606,0.0058,0.0875,0.0081,-0.48,0.4724,-0.2872,0.2485,1.2245,0.0],[0.36952,0.45055,0.1922,1.1027,2.6781,0.0054,0.0869,0.0074,-0.477,0.4697,-0.285,0.2476,1.2245,0.0],[0.3716,0.45443,0.1831,1.118,2.6955,0.005,0.0863,0.0068,-0.4741,0.467,-0.2827,0.2467,1.2245,0.0],[0.37368,0.45832,0.1738,1.1332,2.7128,0.0046,0.0857,0.0062,-0.4712,0.4644,-0.2806,0.2457,1.2245,0.0],[0.37576,0.46221,0.1644,1.1484,2.7298,0.0042,0.0852,0.0056,-0.4684,0.4619,-0.2785,0.2448,1.2245,0.0],[0.37784,0.4661,0.1549,1.1634,2.7466,0.0038,0.0846,0.0051,-0.4657,0.4593,-0.2764,0.244,1.2245,0.0],[0.37993,0.47,0.1455,1.1782,2.7629,0.0034,0.0841,0.0045,-0.4631,0.4569,-0.2744,0.2431,1.2245,0.0],[0.38202,0.47391,0.1361,1.1926,2.7788,0.003,0.0836,0.004,-0.4606,0.4546,-0.2725,0.2422,1.2245,0.0],[0.38412,0.47783,0.1269,1.2066,2.7941,0.0026,0.0832,0.0035,-0.4581,0.4524,-0.2707,0.2414,1.2245,0.0],[0.38621,0.48175,0.118,1.2201,2.8088,0.0023,0.0827,0.003,-0.4558,0.4502,-0.269,0.2406,1.2245,0.0],[0.38832,0.48568,0.1093,1.233,2.8227,0.0019,0.0823,0.0025,-0.4536,0.4482,-0.2674,0.2399,1.2245,0.0],[0.39042,0.48962,0.101,1.2452,2.8358,0.0016,0.0819,0.0021,-0.4516,0.4464,-0.2659,0.2392,1.2245,0.0],[0.39254,0.49357,0.0932,1.2566,2.848,0.0013,0.0815,0.0017,-0.4496,0.4447,-0.2645,0.2386,1.2245,0.0],[0.39466,0.49753,0.0859,1.2671,2.8592,0.001,0.0812,0.0013,-0.4479,0.4431,-0.2632,0.238,1.2245,0.0],[0.39678,0.5015,0.0793,1.2766,2.8693,0.0008,0.0809,0.001,-0.4463,0.4417,-0.262,0.2375,1.2245,0.0],[0.39891,0.50548,0.0734,1.285,2.8781,0.0006,0.0806,0.0007,-0.445,0.4405,-0.261,0.237,1.2245,0.0],[0.40105,0.50948,0.0683,1.2922,2.8857,0.0004,0.0804,0.0005,-0.4438,0.4394,-0.2602,0.2366,1.2245,0.0],[0.4032,0.51348,0.0642,1.2981,2.8918,0.0002,0.0803,0.0003,-0.4428,0.4386,-0.2595,0.2363,1.2245,0.0],[0.40538,0.51751,0.061,1.3025,2.8965,0.0001,0.0801,0.0001,-0.4421,0.438,-0.259,0.236,1.2245,0.0],[0.40766,0.52153,0.0589,1.3054,2.8995,0.0,0.08,0.0,-0.4416,0.4376,-0.2587,0.2359,1.2245,0.0],[0.41008,0.52557,0.0581,1.3066,2.9007,0.0,0.08,0.0,-0.4415,0.4374,-0.2585,0.2358,1.2245,0.0],[0.41264,0.5296,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.41536,0.53361,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.41829,0.53761,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.42147,0.54158,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.42498,0.54552,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.42897,0.54942,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.43369,0.55324,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.43982,0.55693,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.45247,0.56,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.7285,0.56,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.73599,0.56298,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.73968,0.56663,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.74253,0.57044,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.74493,0.57433,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.74705,0.57827,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.74897,0.58225,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.75074,0.58625,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.4414,0.4374,-0.2585,0.2358,1.2245,0.0],[0.75237,0.59026,0.0555,1.3053,2.8996,-0.0001,0.08,0.0001,-0.4416,0.4375,-0.2586,0.2359,1.2245,0.0],[0.7539,0.59425,0.0478,1.3011,2.8961,-0.0002,0.0802,0.0002,-0.442,0.438,-0.2589,0.2361,1.2245,0.0],[0.75534,0.59821,0.0354,1.2943,2.8904,-0.0005,0.0804,0.0005,-0.4426,0.4388,-0.2593,0.2365,1.2245,0.0],[0.75677,0.60215,0.0187,1.2852,2.8826,-0.0008,0.0807,0.0009,-0.4435,0.4399,-0.2598,0.2371,1.2245,0.0],[0.75819,0.60606,-0.0017,1.274,2.873,-0.0013,0.0811,0.0014,-0.4445,0.4412,-0.2605,0.2377,1.2245,0.0],[0.7596,0.60994,-0.0254,1.2609,2.8615,-0.0018,0.0815,0.002,-0.4457,0.4428,-0.2613,0.2385,1.2245,0.0],[0.761,0.61381,-0.052,1.2462,2.8483,-0.0023,0.082,0.0027,-0.447,0.4446,-0.2621,0.2394,1.2245,0.0],[0.76239,0.61765,-0.0811,1.23,2.8336,-0.003,0.0826,0.0034,-0.4484,0.4465,-0.2631,0.2403,1.2245,0.0],[0.76378,0.62147,-0.1123,1.2127,2.8174,-0.0037,0.0832,0.0042,-0.4505,0.4492,-0.2648,0.2412,1.2245,0.0],[0.76516,0.62527,-0.1452,1.1942,2.7998,-0.0044,0.0838,0.005,-0.4529,0.4523,-0.2669,0.2422,1.2245,0.0],[0.76653,0.62906,-0.1794,1.1749,2.7809,-0.0051,0.0845,0.006,-0.4554,0.4554,-0.2691,0.2433,1.2245,0.0],[0.7679,0.63284,-0.2147,1.1549,2.7608,-0.0059,0.0852,0.0069,-0.458,0.4587,-0.2713,0.2444,1.2245,0.0],[0.76926,0.6366,-0.2507,1.1344,2.7397,-0.0068,0.086,0.0079,-0.4606,0.4621,-0.2736,0.2454,1.2245,0.0],[0.77063,0.64036,-0.287,1.1135,2.7177,-0.0076,0.0867,0.009,-0.4632,0.4655,-0.2759,0.2465,1.2245,0.0],[0.77198,0.6441,-0.3235,1.0923,2.6949,-0.0085,0.0875,0.01,-0.4658,0.4689,-0.2783,0.2475,1.2245,0.0],[0.77334,0.64784,-0.3599,1.071,2.6714,-0.0093,0.0883,0.0111,-0.4684,0.4723,-0.2806,0.2485,1.2245,0.0],[0.77469,0.65158,-0.3959,1.0497,2.6474,-0.0102,0.0891,0.0122,-0.4708,0.4758,-0.283,0.2495,1.2245,0.0],[0.77605,0.65531,-0.4313,1.0285,2.623,-0.0111,0.0899,0.0134,-0.4731,0.4793,-0.2853,0.2505,1.2245,0.0],[0.7774,0.65904,-0.4659,1.0076,2.5984,-0.012,0.0907,0.0145,-0.4757,0.4824,-0.2876,0.2514,1.2245,0.0],[0.77875,0.66277,-0.4995,0.9869,2.5738,-0.0128,0.0915,0.0157,-0.4782,0.4852,-0.2897,0.2522,1.2245,0.0],[0.78011,0.6665,-0.532,0.9667,2.5493,-0.0136,0.0923,0.0168,-0.4806,0.488,-0.2919,0.253,1.2245,0.0],[0.78146,0.67024,-0.5631,0.9469,2.5251,-0.0144,0.0931,0.018,-0.4829,0.4906,-0.2939,0.2537,1.2245,0.0],[0.78282,0.67398,-0.5928,0.9277,2.5014,-0.0152,0.0939,0.0191,-0.4851,0.493,-0.2959,0.2543,1.2245,0.0],[0.78418,0.67773,-0.6208,0.9092,2.4784,-0.016,0.0946,0.0203,-0.4872,0.4952,-0.2977,0.2549,1.2245,0.0],[0.78554,0.6815,-0.6471,0.8914,2.4563,-0.0167,0.0953,0.0214,-0.4891,0.4971,-0.2994,0.2553,1.2245,0.0],[0.78691,0.68527,-0.6716,0.8743,2.4353,-0.0173,0.096,0.0225,-0.4907,0.4989,-0.301,0.2557,1.2245,0.0],[0.78829,0.68906,-0.694,0.8582,2.4156,-0.0179,0.0967,0.0235,-0.4923,0.5006,-0.3025,0.256,1.2245,0.0],[0.78967,0.69287,-0.7143,0.843,2.3975,-0.0185,0.0973,0.0245,-0.4939,0.5022,-0.3041,0.2562,1.2245,0.0],[0.79106,0.6967,-0.7323,0.8288,2.3812,-0.0189,0.0979,0.0255,-0.4953,0.5034,-0.3054,0.2563,1.2245,0.0],[0.79245,0.70055,-0.7479,0.8156,2.3669,-0.0193,0.0984,0.0265,-0.4962,0.5044,-0.3065,0.2564,1.2245,0.0],[0.79386,0.70443,-0.761,0.8037,2.355,-0.0197,0.0989,0.0274,-0.4969,0.5051,-0.3074,0.2563,1.2245,0.0],[0.79528,0.70833,-0.7714,0.793,2.3456,-0.0199,0.0993,0.0282,-0.4975,0.5056,-0.3081,0.2561,1.2245,0.0],[0.7967,0.71227,-0.7788,0.7836,2.3391,-0.02,0.0996,0.029,-0.4976,0.5056,-0.3084,0.2559,1.2245,0.0],[0.79814,0.71625,-0.7831,0.7758,2.3358,-0.02,0.0999,0.0297,-0.4975,0.5052,-0.3085,0.2555,1.2245,0.0],[0.7996,0.72025,-0.784,0.7693,2.3357,-0.0199,0.1001,0.0303,-0.4969,0.5044,-0.3082,0.255,1.2245,0.0],[0.80105,0.72425,-0.7818,0.7632,2.3369,-0.0197,0.1002,0.0309,-0.4963,0.5035,-0.3079,0.2545,1.2245,0.0],[0.80249,0.72823,-0.7766,0.7573,2.339,-0.0194,0.1003,0.0315,-0.4958,0.5027,-0.3076,0.2541,1.2245,0.0],[0.80393,0.73219,-0.7688,0.7516,2.342,-0.019,0.1003,0.0321,-0.4953,0.5017,-0.3072,0.2537,1.2245,0.0],[0.80536,0.73614,-0.7583,0.7461,2.3457,-0.0185,0.1003,0.0327,-0.4949,0.5008,-0.3068,0.2533,1.2245,0.0],[0.80679,0.74008,-0.7454,0.7408,2.35,-0.0179,0.1002,0.0333,-0.4946,0.4999,-0.3064,0.253,1.2245,0.0],[0.80821,0.74399,-0.7303,0.7356,2.355,-0.0172,0.1002,0.0339,-0.4942,0.4989,-0.306,0.2526,1.2245,0.0],[0.80962,0.7479,-0.7131,0.7306,2.3604,-0.0165,0.1,0.0344,-0.4938,0.498,-0.3056,0.2523,1.2245,0.0],[0.81103,0.75179,-0.6939,0.7259,2.3662,-0.0157,0.0999,0.035,-0.4934,0.4971,-0.3052,0.252,1.2245,0.0],[0.81244,0.75567,-0.6728,0.7213,2.3723,-0.0148,0.0997,0.0356,-0.493,0.4963,-0.3047,0.2518,1.2245,0.0],[0.81384,0.75954,-0.6501,0.7169,2.3786,-0.0139,0.0994,0.0361,-0.4926,0.4954,-0.3042,0.2516,1.2245,0.0],[0.81524,0.7634,-0.6258,0.7127,2.3851,-0.0129,0.0992,0.0366,-0.4925,0.4945,-0.3038,0.2514,1.2245,0.0],[0.81664,0.76725,-0.6001,0.7088,2.3917,-0.0119,0.0989,0.0371,-0.4925,0.4939,-0.3036,0.2513,1.2245,0.0],[0.81803,0.77109,-0.5731,0.705,2.3982,-0.0109,0.0986,0.0376,-0.4925,0.4933,-0.3034,0.2511,1.2245,0.0],[0.81942,0.77493,-0.5449,0.7014,2.4047,-0.0098,0.0983,0.0381,-0.4925,0.4927,-0.3031,0.251,1.2245,0.0],[0.82081,0.77876,-0.5157,0.698,2.411,-0.0087,0.098,0.0385,-0.4928,0.4918,-0.3029,0.2509,1.2245,0.0],[0.8222,0.78258,-0.4856,0.6949,2.4171,-0.0076,0.0976,0.0389,-0.4933,0.4909,-0.3027,0.2509,1.2245,0.0],[0.82358,0.7864,-0.4547,0.6919,2.423,-0.0065,0.0973,0.0393,-0.4937,0.49,-0.3025,0.2508,1.2245,0.0],[0.82497,0.79022,-0.4231,0.6892,2.4286,-0.0054,0.0969,0.0397,-0.4941,0.4891,-0.3023,0.2508,1.2245,0.0],[0.82635,0.79403,-0.391,0.6867,2.4338,-0.0043,0.0965,0.04,-0.4927,0.4865,-0.302,0.2488,1.2245,0.0],[0.82773,0.79784,-0.3586,0.6844,2.4386,-0.0031,0.0961,0.0403,-0.4885,0.481,-0.3017,0.2436,1.2245,0.0],[0.82911,0.80165,-0.3258,0.6823,2.443,-0.002,0.0957,0.0406,-0.465,0.4565,-0.3014,0.217,1.2245,0.0],[0.83049,0.80546,-0.293,0.6805,2.4469,-0.0009,0.0953,0.0409,-0.4559,0.4465,-0.301,0.2066,1.2245,0.0],[0.83188,0.80927,-0.2601,0.6789,2.4504,0.0002,0.0949,0.0411,-0.4493,0.439,-0.3007,0.199,1.2245,0.0],[0.83326,0.81308,-0.2273,0.6775,2.4534,0.0012,0.0944,0.0412,-0.4498,0.4388,-0.3003,0.1996,1.2245,0.0],[0.83464,0.81689,-0.1948,0.6764,2.4559,0.0023,0.094,0.0414,-0.4502,0.4385,-0.2999,0.2001,1.2245,0.0],[0.83602,0.82071,-0.1627,0.6755,2.4579,0.0032,0.0936,0.0415,-0.4504,0.4385,-0.2995,0.2005,1.2245,0.0],[0.83741,0.82452,-0.1311,0.6749,2.4594,0.0042,0.0932,0.0416,-0.4506,0.4383,-0.2991,0.201,1.2245,0.0],[0.83879,0.82835,-0.1002,0.6745,2.4605,0.0051,0.0928,0.0416,-0.4507,0.4383,-0.2986,0.2014,1.2245,0.0],[0.84018,0.83218,-0.0701,0.6744,2.4611,0.006,0.0924,0.0416,-0.4507,0.4382,-0.2982,0.2018,1.2245,0.0],[0.84157,0.83602,-0.0409,0.6746,2.4613,0.0068,0.092,0.0415,-0.4506,0.4382,-0.2978,0.2021,1.2245,0.0],[0.84297,0.83986,-0.0127,0.675,2.4611,0.0075,0.0916,0.0414,-0.4505,0.4382,-0.2974,0.2025,1.2245,0.0],[0.84437,0.84371,0.0142,0.6757,2.4605,0.0082,0.0913,0.0412,-0.4504,0.4382,-0.2971,0.2028,1.2245,0.0],[0.84577,0.84757,0.0397,0.6767,2.4596,0.0087,0.0909,0.041,-0.4501,0.4384,-0.2967,0.2031,1.2245,0.0],[0.84717,0.85145,0.0638,0.678,2.4584,0.0093,0.0906,0.0407,-0.4499,0.4384,-0.2964,0.2033,1.2245,0.0],[0.84858,0.85533,0.0862,0.6796,2.4569,0.0097,0.0903,0.0404,-0.4497,0.4386,-0.2961,0.2035,1.2245,0.0],[0.84999,0.85922,0.1068,0.6815,2.4552,0.01,0.09,0.04,-0.4495,0.4387,-0.2959,0.2037,1.2245,0.0],[0.8514,0.86312,0.1266,0.6843,2.4545,0.0102,0.0897,0.0395,-0.4489,0.4387,-0.2956,0.2037,1.2245,0.0],[0.85282,0.86702,0.1467,0.6885,2.4558,0.0104,0.0894,0.0389,-0.4479,0.4382,-0.2949,0.2035,1.2245,0.0],[0.85423,0.87091,0.167,0.6941,2.4588,0.0105,0.0891,0.0382,-0.4464,0.4373,-0.294,0.203,1.2245,0.0],[0.85563,0.87478,0.1876,0.7008,2.4636,0.0105,0.0888,0.0373,-0.4444,0.436,-0.2929,0.2024,1.2245,0.0],[0.85703,0.87864,0.2084,0.7087,2.4699,0.0105,0.0885,0.0364,-0.4427,0.4349,-0.2921,0.2015,1.2245,0.0],[0.85842,0.88248,0.2295,0.7177,2.4777,0.0104,0.0881,0.0354,-0.4408,0.4337,-0.2914,0.2005,1.2245,0.0],[0.85981,0.88631,0.2507,0.7277,2.4867,0.0103,0.0878,0.0342,-0.4388,0.4321,-0.2905,0.1994,1.2245,0.0],[0.8612,0.89012,0.2722,0.7387,2.497,0.0101,0.0874,0.0331,-0.4366,0.4301,-0.2894,0.1981,1.2245,0.0],[0.86258,0.89393,0.2938,0.7506,2.5084,0.0099,0.0871,0.0318,-0.4342,0.4279,-0.2882,0.1967,1.2245,0.0],[0.86396,0.89773,0.3157,0.7634,2.5207,0.0096,0.0867,0.0305,-0.4316,0.4255,-0.2869,0.1953,1.2245,0.0],[0.86533,0.90153,0.3377,0.7769,2.534,0.0093,0.0864,0.0291,-0.4288,0.4229,-0.2854,0.1937,1.2245,0.0],[0.86671,0.90532,0.3598,0.7912,2.5481,0.009,0.086,0.0277,-0.4259,0.42,-0.2838,0.1921,1.2245,0.0],[0.86808,0.90911,0.382,0.8062,2.5628,0.0086,0.0856,0.0263,-0.4228,0.4172,-0.2821,0.1904,1.2245,0.0],[0.86945,0.9129,0.4044,0.8218,2.5782,0.0082,0.0853,0.0248,-0.4196,0.4142,-0.2803,0.1887,1.2245,0.0],[0.87083,0.91669,0.4267,0.8379,2.5942,0.0078,0.0849,0.0233,-0.4163,0.4111,-0.2784,0.187,1.2245,0.0],[0.8722,0.92048,0.4491,0.8545,2.6106,0.0074,0.0846,0.0218,-0.413,0.4079,-0.2766,0.1852,1.2245,0.0],[0.87358,0.92427,0.4714,0.8716,2.6273,0.0069,0.0842,0.0203,-0.4094,0.405,-0.2746,0.1835,1.2245,0.0],[0.87496,0.92807,0.4935,0.889,2.6442,0.0064,0.0839,0.0187,-0.4057,0.4022,-0.2727,0.1817,1.2245,0.0],[0.87633,0.93187,0.5155,0.9067,2.6614,0.006,0.0835,0.0172,-0.4021,0.3993,-0.2707,0.18,1.2245,0.0],[0.87771,0.93568,0.5372,0.9245,2.6786,0.0055,0.0832,0.0157,-0.3985,0.3964,-0.2688,0.1783,1.2245,0.0],[0.8791,0.93949,0.5585,0.9423,2.6957,0.005,0.0829,0.0142,-0.3949,0.3935,-0.2669,0.1766,1.2245,0.0],[0.88048,0.94331,0.5795,0.9602,2.7127,0.0045,0.0826,0.0128,-0.3915,0.3907,-0.265,0.175,1.2245,0.0],[0.88187,0.94714,0.5999,0.9779,2.7294,0.0041,0.0823,0.0114,-0.3882,0.3879,-0.2631,0.1734,1.2245,0.0],[0.88326,0.95098,0.6196,0.9953,2.7458,0.0036,0.082,0.01,-0.3851,0.3851,-0.2613,0.1719,1.2245,0.0],[0.88466,0.95483,0.6387,1.0123,2.7618,0.0031,0.0817,0.0087,-0.382,0.3825,-0.2596,0.1705,1.2245,0.0],[0.88606,0.95869,0.6568,1.0288,2.7771,0.0027,0.0815,0.0074,-0.3792,0.38,-0.2579,0.1691,1.2245,0.0],[0.88746,0.96256,0.6741,1.0447,2.7917,0.0023,0.0812,0.0062,-0.3765,0.3775,-0.2564,0.1678,1.2245,0.0],[0.88888,0.96644,0.6902,1.0597,2.8055,0.0019,0.081,0.0051,-0.374,0.3753,-0.2549,0.1666,1.2245,0.0],[0.89038,0.97033,0.705,1.0737,2.8183,0.0015,0.0808,0.0041,-0.3717,0.3732,-0.2536,0.1654,1.2245,0.0],[0.89198,0.97421,0.7185,1.0865,2.83,0.0012,0.0806,0.0031,-0.3696,0.3713,-0.2523,0.1644,1.2245,0.0],[0.89371,0.97809,0.7304,1.098,2.8404,0.0009,0.0804,0.0023,-0.3678,0.3696,-0.2512,0.1636,1.2245,0.0],[0.89559,0.98196,0.7406,1.1079,2.8494,0.0006,0.0803,0.0016,-0.3663,0.3682,-0.2503,0.1628,1.2245,0.0],[0.89768,0.98581,0.7491,1.1162,2.857,0.0004,0.0802,0.001,-0.365,0.367,-0.2495,0.1622,1.2245,0.0],[0.90005,0.98963,0.7557,1.1227,2.8628,0.0002,0.0801,0.0005,-0.364,0.3661,-0.249,0.1617,1.2245,0.0],[0.90287,0.9934,0.7602,1.1273,2.867,0.0001,0.08,0.0002,-0.3633,0.3654,-0.2485,0.1614,1.2245,0.0],[0.90655,0.99703,0.7628,1.1298,2.8693,0.0,0.08,0.0,-0.3629,0.365,-0.2483,0.1612,1.2245,0.0],[0.91402,1.0,0.7634,1.1305,2.8699,0.0,0.08,0.0,-0.3628,0.3649,-0.2482,0.1611,1.2245,0.0],[2,1,0.6985,1.3065,2.8161,0.0,0.08,0.0,-0.3719,0.3743,-0.2633,0.1564,1.2245,0.0],[2,1,0.5941,1.5363,2.7293,0.0,0.08,0.0,-0.3806,0.3812,-0.281,0.1475,1.2245,0.0],[2,1,0.4526,1.7838,2.6105,0.0,0.08,0.0,-0.4032,0.3985,-0.2969,0.154,1.2245,0.0],[2,1,0.2731,2.0327,2.4566,0.0,0.08,0.0,-0.4348,0.4251,-0.309,0.1747,1.2245,0.0],[2,1,0.0458,2.2808,2.2532,0.0,0.08,0.0,-0.4665,0.4599,-0.3251,0.196,1.2245,0.0],[2,1,-0.24,2.5182,1.9799,0.0,0.08,0.0,-0.4894,0.4907,-0.336,0.2153,1.2245,0.0],[2,1,-0.6125,2.7311,1.5871,0.0,0.08,0.0,-0.5138,0.5231,-0.3488,0.2345,1.2245,0.0]],"far":{"cols":16,"w":256,"h":144,"span":[[0.7852,1.3594],[0.7852,1.3594],[0.7847,1.3594],[0.7891,1.3594],[0.7886,1.3594],[0.7886,1.3594],[0.7881,1.3604],[0.7876,1.3604],[0.7871,1.3594],[0.7866,1.3613],[0.7861,1.3613],[0.7852,1.3633],[0.7832,1.3652],[0.7852,1.3662],[0.7842,1.3662],[0.7822,1.3672],[0.7812,1.3682],[0.7812,1.3701],[0.7798,1.3711],[0.7793,1.3721],[0.7754,1.373],[0.7788,1.376],[0.7764,1.3779],[0.7754,1.3789],[0.7725,1.3809],[0.7754,1.3828],[0.7744,1.3838],[0.7729,1.3867],[0.7734,1.3887],[0.772,1.3896],[0.769,1.3926],[0.7681,1.3926],[0.7671,1.3975],[0.769,1.3965],[0.7676,1.4014],[0.7637,1.4004],[0.7671,1.4033],[0.7642,1.4033],[0.7632,1.4062],[0.7642,1.4072],[0.7617,1.4102],[0.7607,1.4121],[0.7593,1.4131],[0.7578,1.415],[0.7568,1.417],[0.7568,1.4199],[0.7554,1.4199],[0.7598,1.4209],[0.7593,1.4229],[0.7539,1.4258],[0.7554,1.4277],[0.7578,1.4268],[0.7549,1.4268],[0.7529,1.4287],[0.7539,1.4307],[0.7495,1.4316],[0.75,1.4336],[0.752,1.4365],[0.7485,1.4375],[0.7476,1.4375],[0.751,1.4404],[0.75,1.4434],[0.75,1.4463],[0.749,1.4492],[0.75,1.4521],[0.7456,1.4551],[0.7476,1.458],[0.7451,1.4609],[0.7437,1.4639],[0.7432,1.4678],[0.7427,1.4707],[0.7432,1.4736],[0.7456,1.4766],[0.7393,1.4795],[0.7412,1.4824],[0.7451,1.4844],[0.7407,1.4863],[0.7412,1.4893],[0.7402,1.4922],[0.7422,1.4951],[0.7397,1.498],[0.7407,1.5],[0.7397,1.5029],[0.7407,1.5049],[0.7397,1.5078],[0.7358,1.5098],[0.7383,1.5117],[0.7344,1.5137],[0.7334,1.5146],[0.7319,1.5146],[0.7388,1.5166],[0.7402,1.5176],[0.7407,1.5166],[0.7412,1.5176],[0.7402,1.5166],[0.7427,1.5137],[0.7437,1.5117],[0.7412,1.5098],[0.7451,1.5068],[0.7461,1.5029],[0.7466,1.499],[0.749,1.4961],[0.7515,1.4912],[0.749,1.4854],[0.7471,1.4805],[0.7495,1.4766],[0.752,1.4707],[0.7539,1.4668],[0.751,1.46],[0.7583,1.4551],[0.7544,1.4492],[0.7573,1.4443],[0.7656,1.4385],[0.7661,1.4336],[0.7681,1.4277],[0.77,1.4229],[0.7695,1.418],[0.7705,1.4131],[0.771,1.4082],[0.7729,1.4033],[0.7749,1.3984],[0.7773,1.3936],[0.7788,1.3896],[0.7803,1.3857],[0.7822,1.3818],[0.7842,1.3789],[0.7847,1.377],[0.7856,1.373],[0.7827,1.3701],[0.7842,1.3691],[0.7827,1.3672],[0.7827,1.3652],[0.7891,1.3643],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.7876,1.3633],[0.791,1.3643],[0.7876,1.3652],[0.7871,1.3672],[0.7832,1.3691],[0.7837,1.3711],[0.7812,1.374],[0.7832,1.376],[0.7832,1.3809],[0.7803,1.3857],[0.7773,1.3896],[0.7744,1.3955],[0.7798,1.4004],[0.7764,1.4053],[0.7715,1.4121],[0.769,1.418],[0.7729,1.4248],[0.7695,1.4307],[0.7661,1.4365],[0.77,1.4434],[0.7681,1.4531],[0.769,1.46],[0.7607,1.4678],[0.7456,1.4766],[0.7529,1.4824],[0.749,1.4912],[0.7456,1.498],[0.7427,1.5059],[0.7393,1.5107],[0.7344,1.5156],[0.7441,1.5215],[0.7427,1.5244],[0.7402,1.5283],[0.7383,1.5293],[0.7368,1.5312],[0.7349,1.5303],[0.7334,1.5322],[0.7314,1.5332],[0.73,1.5342],[0.7407,1.5361],[0.7393,1.5342],[0.7378,1.5332],[0.7363,1.5342],[0.7349,1.5352],[0.7334,1.5332],[0.7319,1.5312],[0.731,1.5322],[0.73,1.5303],[0.729,1.5303],[0.7285,1.5283],[0.7271,1.5293],[0.7378,1.5293],[0.7358,1.5303],[0.7295,1.5312],[0.7339,1.5322],[0.7295,1.5312],[0.7285,1.5322],[0.729,1.5322],[0.728,1.5332],[0.7241,1.5332],[0.7271,1.5332],[0.731,1.5342],[0.7266,1.5342],[0.7261,1.5342],[0.7285,1.5342],[0.7236,1.5342],[0.7285,1.5342],[0.728,1.5342],[0.7285,1.5342],[0.729,1.5342],[0.7285,1.5342],[0.73,1.5342],[0.7314,1.5332],[0.7329,1.5312],[0.7339,1.5283],[0.7373,1.5254],[0.7334,1.5234],[0.7378,1.5195],[0.7393,1.5146],[0.7383,1.5107],[0.7437,1.5059],[0.7505,1.499],[0.7451,1.4932],[0.7505,1.4883],[0.7471,1.4824],[0.7505,1.4766],[0.7495,1.4707],[0.7554,1.4648],[0.7617,1.458],[0.7578,1.4512],[0.7637,1.4453],[0.769,1.4395],[0.7744,1.4326],[0.7798,1.4268],[0.7842,1.4209],[0.7886,1.416],[0.793,1.4121],[0.7983,1.4062],[0.7925,1.4023],[0.8052,1.3984],[0.8159,1.3955],[0.8169,1.3916],[0.8125,1.3896],[0.8057,1.3877],[0.8071,1.3848],[0.8076,1.3838],[0.8081,1.3838],[0.8086,1.3828],[0.8208,1.3672],[0.7993,1.3438],[0.8018,1.3145],[0.8008,1.2803],[0.8179,1.2402],[0.8262,1.2236],[0.8384,1.2822]]}}`),tall:JSON.parse(`{"n":[96,80],"ar":0.62,"fx":0.5,"d":3.15,"pitch":[0.3991,0.4788,0.5701,0.6684,0.7734,0.8843,1.0],"frames":[[0.10405,0.0,-1.0992,1.4784,2.5998,0.0,0.08,0.0,-0.3303,0.3255,-0.5423,0.5153,0.9004,0.0],[0.12007,0.00492,-1.0989,1.478,2.5997,-0.0,0.0801,0.0,-0.3303,0.3255,-0.5424,0.5153,0.9004,0.0],[0.12761,0.01064,-1.0978,1.4766,2.5997,-0.0001,0.0802,0.0002,-0.3304,0.3256,-0.5426,0.5155,0.9004,0.0],[0.13341,0.01651,-1.096,1.4741,2.5997,-0.0002,0.0806,0.0004,-0.3306,0.3258,-0.543,0.5157,0.9004,0.0],[0.13829,0.02246,-1.0933,1.4706,2.5997,-0.0004,0.0811,0.0007,-0.3308,0.3261,-0.5435,0.516,0.9004,0.0],[0.14259,0.02845,-1.0898,1.4661,2.5997,-0.0005,0.0817,0.001,-0.3311,0.3265,-0.5443,0.5164,0.9004,0.0],[0.14647,0.03447,-1.0855,1.4606,2.5997,-0.0008,0.0824,0.0015,-0.3315,0.327,-0.5451,0.5169,0.9004,0.0],[0.15004,0.04052,-1.0803,1.4543,2.5998,-0.0011,0.0832,0.002,-0.3319,0.3275,-0.5461,0.5175,0.9004,0.0],[0.15336,0.04657,-1.0743,1.4471,2.6,-0.0014,0.0841,0.0026,-0.3324,0.3281,-0.5472,0.5182,0.9004,0.0],[0.1566,0.05262,-1.0675,1.4393,2.6002,-0.0017,0.0852,0.0032,-0.3329,0.3288,-0.5485,0.5189,0.9004,0.0],[0.15983,0.05866,-1.0599,1.4307,2.6005,-0.002,0.0863,0.0039,-0.3335,0.3296,-0.5498,0.5197,0.9004,0.0],[0.16306,0.0647,-1.0515,1.4216,2.6008,-0.0024,0.0874,0.0046,-0.3341,0.3304,-0.5512,0.5206,0.9004,0.0],[0.16628,0.07072,-1.0423,1.4119,2.6013,-0.0028,0.0886,0.0054,-0.3348,0.3312,-0.5527,0.5215,0.9004,0.0],[0.1695,0.07674,-1.0324,1.4017,2.6018,-0.0032,0.0899,0.0062,-0.3354,0.3322,-0.5543,0.5224,0.9004,0.0],[0.17272,0.08275,-1.0217,1.3912,2.6024,-0.0036,0.0912,0.007,-0.3361,0.3331,-0.556,0.5234,0.9004,0.0],[0.17593,0.08874,-1.0102,1.3803,2.6032,-0.004,0.0925,0.0079,-0.3368,0.3341,-0.5577,0.5245,0.9004,0.0],[0.17913,0.09474,-0.998,1.3691,2.604,-0.0044,0.0939,0.0088,-0.3375,0.3352,-0.5595,0.5255,0.9004,0.0],[0.18233,0.10072,-0.9851,1.3576,2.605,-0.0048,0.0952,0.0096,-0.3382,0.3363,-0.5613,0.5266,0.9004,0.0],[0.18553,0.10669,-0.9714,1.346,2.6061,-0.0052,0.0966,0.0105,-0.3389,0.3374,-0.5631,0.5277,0.9004,0.0],[0.18872,0.11266,-0.957,1.3343,2.6073,-0.0056,0.0979,0.0114,-0.3395,0.3385,-0.5648,0.5288,0.9004,0.0],[0.19191,0.11862,-0.942,1.3225,2.6086,-0.006,0.0992,0.0122,-0.3402,0.3397,-0.5666,0.5299,0.9004,0.0],[0.1951,0.12458,-0.9262,1.3106,2.6101,-0.0063,0.1005,0.0131,-0.3408,0.3408,-0.5684,0.531,0.9004,0.0],[0.19828,0.13053,-0.9097,1.2988,2.6117,-0.0066,0.1018,0.0139,-0.3414,0.3419,-0.5702,0.532,0.9004,0.0],[0.20146,0.13647,-0.8925,1.2871,2.6134,-0.0069,0.103,0.0147,-0.342,0.343,-0.5719,0.5331,0.9004,0.0],[0.20464,0.14241,-0.8746,1.2755,2.6153,-0.0072,0.1041,0.0155,-0.3431,0.3442,-0.5739,0.5345,0.9004,0.0],[0.20781,0.14834,-0.856,1.2641,2.6173,-0.0075,0.1052,0.0162,-0.3442,0.3453,-0.5761,0.536,0.9004,0.0],[0.21098,0.15426,-0.8368,1.2529,2.6195,-0.0077,0.1062,0.0169,-0.3452,0.3463,-0.5781,0.5374,0.9004,0.0],[0.21415,0.16018,-0.8168,1.2419,2.6219,-0.0078,0.1071,0.0176,-0.3464,0.3474,-0.5801,0.5389,0.9004,0.0],[0.21732,0.1661,-0.7962,1.2313,2.6244,-0.008,0.1079,0.0182,-0.3475,0.3485,-0.5821,0.5404,0.9004,0.0],[0.22048,0.17201,-0.7749,1.221,2.6271,-0.0081,0.1086,0.0187,-0.3485,0.3495,-0.584,0.5418,0.9004,0.0],[0.22364,0.17792,-0.7529,1.211,2.63,-0.0081,0.1092,0.0192,-0.3495,0.3506,-0.5858,0.5433,0.9004,0.0],[0.2268,0.18382,-0.7302,1.2015,2.633,-0.0081,0.1096,0.0196,-0.3504,0.3516,-0.5875,0.5448,0.9004,0.0],[0.22996,0.18972,-0.7068,1.1925,2.6363,-0.008,0.11,0.02,-0.3513,0.3525,-0.589,0.5461,0.9004,0.0],[0.23311,0.19561,-0.6819,1.1835,2.6398,-0.0079,0.1102,0.0203,-0.3521,0.3534,-0.5904,0.5475,0.9004,0.0],[0.23625,0.20148,-0.6544,1.1739,2.6436,-0.0077,0.1103,0.0205,-0.3531,0.3543,-0.5919,0.5491,0.9004,0.0],[0.23938,0.20733,-0.6246,1.1638,2.6476,-0.0074,0.1104,0.0208,-0.3541,0.3552,-0.5933,0.5507,0.9004,0.0],[0.2425,0.21316,-0.5926,1.1533,2.6516,-0.0072,0.1105,0.021,-0.355,0.3561,-0.5947,0.5523,0.9004,0.0],[0.24561,0.21897,-0.5586,1.1425,2.6556,-0.0068,0.1104,0.0212,-0.356,0.3571,-0.5961,0.554,0.9004,0.0],[0.24871,0.22477,-0.523,1.1313,2.6594,-0.0064,0.1103,0.0214,-0.357,0.3581,-0.598,0.5554,0.9004,0.0],[0.2518,0.23055,-0.486,1.12,2.663,-0.006,0.1102,0.0216,-0.3582,0.359,-0.5999,0.5568,0.9004,0.0],[0.25489,0.23632,-0.4477,1.1085,2.6662,-0.0056,0.11,0.0217,-0.3592,0.36,-0.6017,0.5582,0.9004,0.0],[0.25798,0.24209,-0.4084,1.0969,2.669,-0.0051,0.1098,0.0219,-0.3605,0.3609,-0.6037,0.5599,0.9004,0.0],[0.26106,0.24784,-0.3682,1.0853,2.6714,-0.0046,0.1095,0.022,-0.3625,0.3619,-0.6063,0.5622,0.9004,0.0],[0.26413,0.25359,-0.3275,1.0737,2.6732,-0.0041,0.1092,0.0221,-0.3645,0.363,-0.6089,0.5646,0.9004,0.0],[0.26721,0.25934,-0.2864,1.0622,2.6744,-0.0036,0.1088,0.0222,-0.3664,0.3642,-0.6113,0.567,0.9004,0.0],[0.27028,0.26509,-0.2451,1.0509,2.6751,-0.003,0.1084,0.0222,-0.3682,0.3653,-0.6137,0.5694,0.9004,0.0],[0.27336,0.27083,-0.2039,1.0399,2.6752,-0.0025,0.108,0.0223,-0.3698,0.3663,-0.6158,0.5716,0.9004,0.0],[0.27643,0.27658,-0.1629,1.0291,2.6746,-0.0019,0.1076,0.0223,-0.3714,0.3673,-0.6178,0.5736,0.9004,0.0],[0.27951,0.28233,-0.1224,1.0186,2.6735,-0.0014,0.1071,0.0223,-0.3727,0.3683,-0.6195,0.5757,0.9004,0.0],[0.28259,0.28809,-0.0825,1.0086,2.6719,-0.0008,0.1066,0.0223,-0.374,0.3692,-0.6211,0.5776,0.9004,0.0],[0.28567,0.29385,-0.0435,0.999,2.6698,-0.0003,0.1061,0.0222,-0.375,0.3701,-0.6225,0.5793,0.9004,0.0],[0.28876,0.29962,-0.0057,0.9899,2.6672,0.0003,0.1056,0.0221,-0.376,0.3708,-0.6237,0.5808,0.9004,0.0],[0.29186,0.30541,0.0309,0.9814,2.6642,0.0008,0.1051,0.022,-0.3768,0.3716,-0.6251,0.582,0.9004,0.0],[0.29496,0.3112,0.066,0.9735,2.6609,0.0013,0.1045,0.0219,-0.3775,0.3723,-0.6264,0.5829,0.9004,0.0],[0.29807,0.31702,0.0994,0.9664,2.6574,0.0018,0.1039,0.0218,-0.378,0.3729,-0.6274,0.5837,0.9004,0.0],[0.30119,0.32285,0.1309,0.96,2.6538,0.0022,0.1034,0.0216,-0.3784,0.3734,-0.6284,0.5843,0.9004,0.0],[0.30432,0.32871,0.1602,0.9544,2.6501,0.0026,0.1028,0.0214,-0.3788,0.374,-0.6292,0.5849,0.9004,0.0],[0.30747,0.33458,0.1871,0.9498,2.6464,0.003,0.1022,0.0212,-0.379,0.3745,-0.6299,0.5854,0.9004,0.0],[0.31063,0.34049,0.2114,0.9461,2.643,0.0033,0.1017,0.0209,-0.3791,0.3749,-0.6304,0.5857,0.9004,0.0],[0.3138,0.34642,0.2329,0.9435,2.6398,0.0036,0.1011,0.0207,-0.3791,0.3753,-0.6307,0.586,0.9004,0.0],[0.31699,0.35238,0.2513,0.942,2.637,0.0038,0.1005,0.0203,-0.379,0.3755,-0.6308,0.5861,0.9004,0.0],[0.3202,0.35837,0.2663,0.9418,2.6348,0.004,0.1,0.02,-0.3789,0.3755,-0.6308,0.5861,0.9004,0.0],[0.32342,0.3644,0.2779,0.9434,2.6339,0.0041,0.0994,0.0196,-0.3786,0.3754,-0.6303,0.5857,0.9004,0.0],[0.32666,0.37044,0.2864,0.9473,2.6352,0.0042,0.0988,0.0191,-0.3779,0.3748,-0.6292,0.5849,0.9004,0.0],[0.32989,0.37648,0.2921,0.9534,2.6387,0.0042,0.0981,0.0185,-0.377,0.3739,-0.6275,0.5836,0.9004,0.0],[0.33312,0.38252,0.295,0.9614,2.644,0.0042,0.0973,0.0178,-0.3758,0.3726,-0.6252,0.582,0.9004,0.0],[0.33633,0.38853,0.2953,0.9713,2.651,0.0041,0.0965,0.0171,-0.3744,0.3712,-0.6225,0.58,0.9004,0.0],[0.33954,0.39452,0.2934,0.9828,2.6596,0.0041,0.0956,0.0163,-0.3728,0.3694,-0.6194,0.5777,0.9004,0.0],[0.34273,0.40049,0.2894,0.9957,2.6695,0.0039,0.0948,0.0155,-0.371,0.3675,-0.616,0.5751,0.9004,0.0],[0.34592,0.40644,0.2835,1.01,2.6806,0.0038,0.0938,0.0146,-0.3691,0.3653,-0.6122,0.5724,0.9004,0.0],[0.34909,0.41237,0.2758,1.0254,2.6927,0.0036,0.0929,0.0137,-0.367,0.3631,-0.6082,0.5694,0.9004,0.0],[0.35226,0.41828,0.2666,1.0419,2.7056,0.0034,0.092,0.0127,-0.3649,0.3608,-0.6041,0.5663,0.9004,0.0],[0.35542,0.42419,0.256,1.0592,2.7192,0.0032,0.091,0.0118,-0.3626,0.3583,-0.5997,0.5631,0.9004,0.0],[0.35857,0.43009,0.2442,1.0772,2.7333,0.003,0.0901,0.0108,-0.3603,0.3558,-0.5953,0.5597,0.9004,0.0],[0.36172,0.43598,0.2314,1.0957,2.7477,0.0028,0.0891,0.0098,-0.3579,0.3533,-0.5908,0.5564,0.9004,0.0],[0.36487,0.44186,0.2177,1.1146,2.7623,0.0025,0.0882,0.0088,-0.3555,0.3508,-0.5863,0.553,0.9004,0.0],[0.36802,0.44775,0.2034,1.1337,2.7768,0.0023,0.0873,0.0079,-0.3531,0.3484,-0.5818,0.5496,0.9004,0.0],[0.37117,0.45364,0.1886,1.1529,2.7913,0.002,0.0864,0.0069,-0.3507,0.3459,-0.5773,0.5462,0.9004,0.0],[0.37433,0.45953,0.1736,1.1719,2.8054,0.0018,0.0856,0.006,-0.3483,0.3435,-0.573,0.543,0.9004,0.0],[0.37748,0.46543,0.1585,1.1905,2.8192,0.0015,0.0847,0.0052,-0.346,0.3413,-0.5687,0.5398,0.9004,0.0],[0.38065,0.47134,0.1435,1.2085,2.8323,0.0013,0.084,0.0043,-0.3438,0.3391,-0.5647,0.5367,0.9004,0.0],[0.38381,0.47726,0.129,1.2258,2.8447,0.0011,0.0832,0.0035,-0.3417,0.337,-0.5609,0.5339,0.9004,0.0],[0.38699,0.4832,0.1151,1.2421,2.8563,0.0009,0.0826,0.0028,-0.3397,0.3351,-0.5573,0.5311,0.9004,0.0],[0.39018,0.48915,0.1021,1.2571,2.8668,0.0007,0.0819,0.0021,-0.3379,0.3334,-0.554,0.5287,0.9004,0.0],[0.39337,0.49512,0.0903,1.2706,2.8762,0.0005,0.0814,0.0015,-0.3363,0.3318,-0.5511,0.5265,0.9004,0.0],[0.39658,0.50112,0.0799,1.2824,2.8843,0.0003,0.0809,0.001,-0.3348,0.3305,-0.5486,0.5246,0.9004,0.0],[0.3998,0.50714,0.0711,1.2922,2.891,0.0002,0.0806,0.0006,-0.3337,0.3294,-0.5465,0.523,0.9004,0.0],[0.40304,0.51319,0.0644,1.2997,2.896,0.0001,0.0803,0.0003,-0.3328,0.3286,-0.5449,0.5218,0.9004,0.0],[0.40636,0.51926,0.0599,1.3046,2.8993,0.0,0.0801,0.0001,-0.3322,0.3281,-0.5439,0.521,0.9004,0.0],[0.40994,0.52535,0.0581,1.3066,2.9007,0.0,0.08,0.0,-0.332,0.3278,-0.5435,0.5207,0.9004,0.0],[0.41385,0.53142,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207,0.9004,0.0],[0.41818,0.53747,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207,0.9004,0.0],[0.42308,0.54345,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207,0.9004,0.0],[0.42889,0.54935,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207,0.9004,0.0],[0.43645,0.55508,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207,0.9004,0.0],[0.45247,0.56,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207,0.9004,0.0],[0.7285,0.56,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207,0.9004,0.0],[0.73786,0.56465,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207,0.9004,0.0],[0.74234,0.57018,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207,0.9004,0.0],[0.7458,0.57589,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207,0.9004,0.0],[0.74871,0.58169,0.058,1.3067,2.9008,0.0,0.08,0.0,-0.3319,0.3278,-0.5434,0.5207,0.9004,0.0],[0.75128,0.58756,0.0578,1.3066,2.9007,-0.0,0.08,0.0,-0.332,0.3278,-0.5435,0.5207,0.9004,0.0],[0.75359,0.59341,0.05,1.3031,2.8991,-0.0001,0.0801,0.0002,-0.3323,0.3282,-0.5439,0.5213,0.9004,0.0],[0.7557,0.59919,0.032,1.2951,2.8953,-0.0002,0.0805,0.0006,-0.333,0.3289,-0.5451,0.5226,0.9004,0.0],[0.75777,0.60491,0.0054,1.2831,2.8895,-0.0004,0.081,0.0013,-0.3341,0.3302,-0.5468,0.5246,0.9004,0.0],[0.75982,0.61055,-0.0285,1.2678,2.8817,-0.0007,0.0816,0.0021,-0.3355,0.3318,-0.5491,0.5272,0.9004,0.0],[0.76185,0.61615,-0.0686,1.2497,2.872,-0.0011,0.0824,0.0031,-0.337,0.3338,-0.5517,0.5302,0.9004,0.0],[0.76386,0.62169,-0.1137,1.2292,2.8603,-0.0015,0.0832,0.0042,-0.3388,0.336,-0.5552,0.5331,0.9004,0.0],[0.76585,0.62719,-0.1627,1.2068,2.8466,-0.0019,0.0842,0.0055,-0.3407,0.3385,-0.5592,0.5361,0.9004,0.0],[0.76783,0.63266,-0.2146,1.1828,2.8311,-0.0024,0.0852,0.0069,-0.3426,0.341,-0.5633,0.5392,0.9004,0.0],[0.76981,0.6381,-0.2687,1.1577,2.8139,-0.0028,0.0863,0.0083,-0.3446,0.3436,-0.5676,0.5424,0.9004,0.0],[0.77177,0.64352,-0.3239,1.1318,2.7949,-0.0033,0.0874,0.0099,-0.3466,0.3463,-0.572,0.5456,0.9004,0.0],[0.77373,0.64892,-0.3795,1.1054,2.7746,-0.0038,0.0885,0.0115,-0.3485,0.349,-0.5762,0.5488,0.9004,0.0],[0.77569,0.65431,-0.4348,1.0787,2.753,-0.0043,0.0897,0.0131,-0.3509,0.3518,-0.581,0.5524,0.9004,0.0],[0.77764,0.6597,-0.489,1.0522,2.7305,-0.0048,0.0909,0.0147,-0.3539,0.3548,-0.5864,0.5567,0.9004,0.0],[0.77959,0.66509,-0.5415,1.026,2.7074,-0.0053,0.092,0.0164,-0.3568,0.3578,-0.5917,0.5609,0.9004,0.0],[0.78155,0.67048,-0.5917,1.0003,2.6841,-0.0058,0.0932,0.0181,-0.3598,0.3606,-0.5968,0.565,0.9004,0.0],[0.78351,0.67589,-0.639,0.9754,2.6611,-0.0062,0.0943,0.0197,-0.3628,0.3633,-0.6019,0.5691,0.9004,0.0],[0.78548,0.68133,-0.6829,0.9515,2.6388,-0.0067,0.0953,0.0213,-0.3655,0.3657,-0.6065,0.5729,0.9004,0.0],[0.78747,0.6868,-0.7229,0.9289,2.6178,-0.007,0.0963,0.0229,-0.3681,0.3678,-0.6107,0.5763,0.9004,0.0],[0.78946,0.69231,-0.7583,0.9077,2.5987,-0.0074,0.0972,0.0244,-0.3705,0.37,-0.6149,0.5794,0.9004,0.0],[0.79148,0.69786,-0.7886,0.8881,2.582,-0.0076,0.0981,0.0258,-0.3727,0.3718,-0.6188,0.582,0.9004,0.0],[0.79352,0.70348,-0.8132,0.8705,2.5686,-0.0078,0.0988,0.0272,-0.3746,0.3732,-0.6219,0.5842,0.9004,0.0],[0.79558,0.70917,-0.8313,0.8552,2.5592,-0.008,0.0994,0.0284,-0.376,0.3743,-0.6242,0.5858,0.9004,0.0],[0.79767,0.71494,-0.842,0.8423,2.5546,-0.008,0.0998,0.0294,-0.3769,0.3749,-0.6257,0.5869,0.9004,0.0],[0.79979,0.72078,-0.8446,0.8321,2.5552,-0.008,0.1001,0.0304,-0.3774,0.3751,-0.6264,0.5873,0.9004,0.0],[0.8019,0.72661,-0.84,0.8228,2.5587,-0.0078,0.1003,0.0313,-0.3778,0.3751,-0.6268,0.5877,0.9004,0.0],[0.804,0.7324,-0.8289,0.8139,2.5641,-0.0076,0.1003,0.0321,-0.3782,0.3753,-0.6272,0.5881,0.9004,0.0],[0.80609,0.73815,-0.8119,0.8054,2.5712,-0.0073,0.1003,0.033,-0.3786,0.3754,-0.6276,0.5885,0.9004,0.0],[0.80816,0.74386,-0.7896,0.7974,2.5797,-0.0069,0.1002,0.0339,-0.3789,0.3755,-0.628,0.5889,0.9004,0.0],[0.81021,0.74953,-0.7626,0.7898,2.5892,-0.0065,0.1,0.0347,-0.3791,0.3757,-0.6282,0.5892,0.9004,0.0],[0.81226,0.75517,-0.7312,0.7826,2.5996,-0.006,0.0997,0.0355,-0.3795,0.3757,-0.6284,0.5897,0.9004,0.0],[0.8143,0.76079,-0.6959,0.7759,2.6104,-0.0054,0.0994,0.0363,-0.3798,0.3757,-0.6285,0.5901,0.9004,0.0],[0.81632,0.76637,-0.6571,0.7697,2.6215,-0.0049,0.099,0.037,-0.38,0.3759,-0.6286,0.5905,0.9004,0.0],[0.81834,0.77194,-0.6154,0.7639,2.6326,-0.0043,0.0986,0.0377,-0.3802,0.3761,-0.6289,0.5909,0.9004,0.0],[0.82035,0.77749,-0.5711,0.7586,2.6434,-0.0036,0.0981,0.0384,-0.3805,0.3762,-0.6292,0.5914,0.9004,0.0],[0.82236,0.78302,-0.5246,0.7537,2.6537,-0.003,0.0976,0.039,-0.3806,0.3763,-0.6292,0.5917,0.9004,0.0],[0.82436,0.78854,-0.4764,0.7493,2.6634,-0.0024,0.097,0.0395,-0.3813,0.3764,-0.6296,0.5925,0.9004,0.0],[0.82636,0.79406,-0.4268,0.7455,2.6723,-0.0017,0.0965,0.04,-0.3825,0.3765,-0.6314,0.5928,0.9004,0.0],[0.82836,0.79956,-0.3763,0.7421,2.6803,-0.0011,0.0959,0.0405,-0.3836,0.3765,-0.636,0.59,0.9004,0.0],[0.83035,0.80507,-0.3253,0.7392,2.6872,-0.0004,0.0953,0.0408,-0.3845,0.3766,-0.6515,0.5761,0.9004,0.0],[0.83235,0.81057,-0.2742,0.7369,2.6931,0.0002,0.0947,0.0411,-0.3852,0.3768,-0.6589,0.5701,0.9004,0.0],[0.83434,0.81608,-0.2234,0.7351,2.6978,0.0008,0.0941,0.0414,-0.3857,0.377,-0.6587,0.5713,0.9004,0.0],[0.83634,0.82159,-0.1734,0.7338,2.7013,0.0014,0.0935,0.0415,-0.386,0.3773,-0.6587,0.5725,0.9004,0.0],[0.83835,0.82712,-0.1246,0.7332,2.7037,0.0019,0.0929,0.0416,-0.3861,0.3775,-0.6583,0.5733,0.9004,0.0],[0.84036,0.83265,-0.0773,0.7331,2.705,0.0024,0.0924,0.0415,-0.3861,0.3777,-0.6579,0.574,0.9004,0.0],[0.84237,0.83821,-0.0322,0.7336,2.7053,0.0029,0.0918,0.0414,-0.386,0.3779,-0.6574,0.5746,0.9004,0.0],[0.84439,0.84379,0.0104,0.7347,2.7047,0.0033,0.0913,0.0412,-0.3857,0.378,-0.6569,0.5749,0.9004,0.0],[0.84642,0.84939,0.0501,0.7365,2.7032,0.0036,0.0908,0.0409,-0.3854,0.3781,-0.6563,0.5752,0.9004,0.0],[0.84846,0.85501,0.0862,0.739,2.7011,0.0039,0.0903,0.0404,-0.385,0.3783,-0.6558,0.5753,0.9004,0.0],[0.85051,0.86067,0.1185,0.7422,2.6986,0.004,0.0899,0.0398,-0.3845,0.3784,-0.6552,0.5753,0.9004,0.0],[0.85257,0.86633,0.1501,0.7476,2.6976,0.0042,0.0895,0.039,-0.3837,0.3781,-0.6541,0.5746,0.9004,0.0],[0.85461,0.87197,0.1823,0.7556,2.6987,0.0042,0.089,0.0379,-0.3823,0.3775,-0.6522,0.5731,0.9004,0.0],[0.85666,0.87761,0.215,0.7659,2.7017,0.0042,0.0885,0.0366,-0.3804,0.3764,-0.6498,0.5709,0.9004,0.0],[0.85869,0.88323,0.2481,0.7782,2.7063,0.0042,0.0881,0.0351,-0.3782,0.375,-0.647,0.5679,0.9004,0.0],[0.86073,0.88883,0.2814,0.7925,2.7123,0.0041,0.0875,0.0335,-0.3756,0.3733,-0.6435,0.5644,0.9004,0.0],[0.86275,0.89442,0.3149,0.8084,2.7195,0.0039,0.087,0.0316,-0.3727,0.3712,-0.6395,0.5602,0.9004,0.0],[0.86477,0.89999,0.3485,0.8259,2.7277,0.0038,0.0865,0.0297,-0.3696,0.3688,-0.6352,0.5558,0.9004,0.0],[0.86679,0.90555,0.382,0.8447,2.7367,0.0036,0.086,0.0276,-0.3665,0.3663,-0.6308,0.5511,0.9004,0.0],[0.86881,0.91111,0.4154,0.8646,2.7463,0.0034,0.0855,0.0255,-0.364,0.3635,-0.627,0.5464,0.9004,0.0],[0.87082,0.91667,0.4484,0.8854,2.7564,0.0031,0.0849,0.0233,-0.3614,0.3609,-0.6232,0.5418,0.9004,0.0],[0.87284,0.92224,0.481,0.9069,2.7669,0.0029,0.0844,0.0211,-0.3587,0.3588,-0.6197,0.5376,0.9004,0.0],[0.87486,0.92781,0.513,0.929,2.7775,0.0026,0.0839,0.0188,-0.3559,0.3566,-0.6161,0.5331,0.9004,0.0],[0.87688,0.93339,0.5441,0.9513,2.7881,0.0023,0.0834,0.0166,-0.3531,0.3543,-0.6123,0.5287,0.9004,0.0],[0.87891,0.93898,0.5743,0.9736,2.7987,0.002,0.0829,0.0144,-0.3504,0.3519,-0.6084,0.5242,0.9004,0.0],[0.88094,0.94458,0.6032,0.9957,2.8091,0.0017,0.0825,0.0123,-0.3477,0.3494,-0.6045,0.5198,0.9004,0.0],[0.88298,0.95021,0.6306,1.0173,2.819,0.0015,0.0821,0.0103,-0.3451,0.347,-0.6008,0.5156,0.9004,0.0],[0.88503,0.95586,0.6563,1.038,2.8285,0.0012,0.0817,0.0083,-0.3426,0.3447,-0.5971,0.5115,0.9004,0.0],[0.88709,0.96153,0.68,1.0576,2.8374,0.0009,0.0813,0.0065,-0.3403,0.3425,-0.5937,0.5077,0.9004,0.0],[0.88918,0.96723,0.7014,1.0757,2.8455,0.0007,0.081,0.0049,-0.3382,0.3404,-0.5905,0.5042,0.9004,0.0],[0.89144,0.97292,0.7201,1.0918,2.8527,0.0005,0.0807,0.0034,-0.3364,0.3386,-0.5877,0.5011,0.9004,0.0],[0.89395,0.97861,0.7358,1.1055,2.8588,0.0003,0.0804,0.0022,-0.3349,0.337,-0.5852,0.4985,0.9004,0.0],[0.89682,0.98428,0.7482,1.1166,2.8637,0.0002,0.0802,0.0012,-0.3336,0.3358,-0.5833,0.4964,0.9004,0.0],[0.90023,0.98989,0.757,1.1246,2.8672,0.0001,0.0801,0.0005,-0.3327,0.3348,-0.5819,0.4948,0.9004,0.0],[0.90468,0.99536,0.7621,1.1292,2.8693,0.0,0.08,0.0001,-0.3322,0.3343,-0.5811,0.494,0.9004,0.0],[0.91402,1.0,0.7634,1.1305,2.8699,0.0,0.08,0.0,-0.3321,0.3342,-0.5809,0.4937,0.9004,0.0],[2,1,0.6654,1.3041,2.8251,0.0,0.08,0.0,-0.3297,0.332,-0.5874,0.4798,0.9004,0.0],[2,1,0.4859,1.5313,2.7532,0.0,0.08,0.0,-0.3302,0.3283,-0.5992,0.4629,0.9004,0.0],[2,1,0.1926,1.7802,2.6448,0.0,0.08,0.0,-0.3312,0.3229,-0.5972,0.4579,0.9004,0.0],[2,1,-0.2918,2.0322,2.4548,0.0,0.08,0.0,-0.3241,0.3251,-0.5932,0.4539,0.9004,0.0],[2,1,-2.1543,2.2805,-0.6629,0.0,0.08,0.0,-0.3261,0.3301,-0.5916,0.4667,0.9004,0.0],[2,1,-1.9082,2.5165,-0.5872,0.0,0.08,0.0,-0.3244,0.3301,-0.5847,0.4709,0.9004,0.0],[2,1,-1.6267,2.7306,-0.5006,0.0,0.08,0.0,-0.3225,0.3298,-0.5752,0.477,0.9004,0.0]],"far":{"cols":16,"w":256,"h":413,"span":[[0.7881,1.3584],[0.7876,1.3584],[0.7871,1.3584],[0.7866,1.3584],[0.7861,1.3594],[0.7861,1.3604],[0.7852,1.3613],[0.7832,1.3623],[0.7856,1.3613],[0.7837,1.3633],[0.7837,1.3643],[0.7822,1.3662],[0.7817,1.3662],[0.7808,1.3691],[0.7817,1.3701],[0.7793,1.3711],[0.7764,1.373],[0.7778,1.374],[0.7783,1.376],[0.7729,1.3779],[0.7744,1.3799],[0.7749,1.3809],[0.7705,1.3838],[0.77,1.3848],[0.771,1.3857],[0.7715,1.3877],[0.769,1.3887],[0.77,1.3916],[0.7686,1.3926],[0.7681,1.3926],[0.7661,1.3945],[0.7646,1.3945],[0.7646,1.3975],[0.7646,1.3975],[0.7632,1.3994],[0.7627,1.3975],[0.7622,1.4004],[0.7612,1.4014],[0.7598,1.4014],[0.7598,1.4014],[0.7612,1.4033],[0.7588,1.4062],[0.7593,1.4092],[0.7598,1.4121],[0.7578,1.4141],[0.7563,1.417],[0.7559,1.4199],[0.7578,1.4229],[0.7573,1.4258],[0.7534,1.4287],[0.7583,1.4307],[0.7559,1.4326],[0.7544,1.4355],[0.7539,1.4385],[0.7554,1.4414],[0.7549,1.4434],[0.7573,1.4453],[0.7568,1.4473],[0.7563,1.4492],[0.751,1.4512],[0.75,1.4521],[0.7568,1.4531],[0.7578,1.4521],[0.7598,1.4531],[0.7554,1.4502],[0.7568,1.4492],[0.7598,1.4463],[0.7627,1.4424],[0.7632,1.4385],[0.7607,1.4346],[0.7642,1.4316],[0.7671,1.4268],[0.7661,1.4219],[0.7646,1.417],[0.7715,1.4121],[0.7715,1.4082],[0.7729,1.4023],[0.7759,1.3975],[0.7749,1.3936],[0.7783,1.3887],[0.7812,1.3848],[0.7783,1.3809],[0.7817,1.377],[0.7827,1.374],[0.7837,1.3701],[0.7866,1.3682],[0.7861,1.3662],[0.7881,1.3643],[0.7856,1.3633],[0.7861,1.3633],[0.7856,1.3633],[0.7856,1.3633],[0.7856,1.3633],[0.7856,1.3633],[0.7856,1.3633],[0.7856,1.3633],[0.7856,1.3633],[0.7856,1.3633],[0.7861,1.3633],[0.7861,1.3633],[0.7861,1.3633],[0.7861,1.3633],[0.7881,1.3633],[0.7871,1.3643],[0.7856,1.3652],[0.7837,1.3672],[0.7842,1.3691],[0.7798,1.373],[0.7812,1.377],[0.7842,1.3818],[0.7798,1.3857],[0.7769,1.3916],[0.7749,1.3975],[0.769,1.4023],[0.7715,1.4082],[0.7778,1.4141],[0.7651,1.4229],[0.7588,1.4307],[0.7593,1.4385],[0.7627,1.4443],[0.7573,1.4502],[0.7593,1.4561],[0.7544,1.4619],[0.751,1.4619],[0.7573,1.4639],[0.7544,1.4668],[0.751,1.4678],[0.748,1.4678],[0.7534,1.4697],[0.751,1.4668],[0.749,1.4668],[0.7461,1.4658],[0.7554,1.4639],[0.7534,1.4639],[0.7515,1.4619],[0.75,1.4609],[0.749,1.46],[0.7476,1.4609],[0.7471,1.4609],[0.749,1.4609],[0.7432,1.4609],[0.7456,1.4619],[0.7412,1.4619],[0.7446,1.4619],[0.7476,1.4629],[0.7456,1.4629],[0.7432,1.4629],[0.7476,1.4629],[0.748,1.4629],[0.7485,1.4629],[0.7505,1.4629],[0.7505,1.4629],[0.7544,1.4619],[0.7524,1.46],[0.7554,1.459],[0.7549,1.4551],[0.7573,1.4531],[0.7578,1.4492],[0.7578,1.4453],[0.7661,1.4404],[0.7622,1.4355],[0.7646,1.4316],[0.7734,1.4258],[0.7715,1.4219],[0.772,1.417],[0.7954,1.4111],[0.7803,1.4062],[0.793,1.4023],[0.7939,1.3975],[0.8091,1.3945],[0.7866,1.3916],[0.7905,1.3887],[0.7861,1.3857],[0.7881,1.3838],[0.7891,1.3838],[0.7896,1.3828],[0.8394,1.3682],[0.7979,1.3438],[0.7993,1.3135],[0.8071,1.2695],[0.8081,1.3301],[0.8247,1.3291],[0.8379,1.3164]]}}`)},metro:{m:60,wide:JSON.parse(`{"n":[144,88],"ar":1.77778,"fx":0.64,"d":3.1,"pitch":[0.2098,0.3151,0.434,0.5646,0.7032,0.8481,1.0029],"frames":[[0.10405,0.0,-0.8899,0.6369,2.8767,0.0,-0.1,0.0,-0.453,0.4182,-0.242,0.2481,1.2245,0.0],[0.11609,0.00198,-0.8898,0.6367,2.8766,-0.0,-0.1,0.0,-0.453,0.4183,-0.242,0.2481,1.2245,0.0],[0.12224,0.00451,-0.8897,0.6362,2.8762,-0.0002,-0.1001,0.0001,-0.453,0.4183,-0.242,0.2481,1.2245,0.0],[0.12699,0.00717,-0.8894,0.6352,2.8755,-0.0005,-0.1002,0.0002,-0.453,0.4185,-0.242,0.2482,1.2245,0.0],[0.13099,0.0099,-0.8889,0.6337,2.8744,-0.0009,-0.1003,0.0003,-0.453,0.4187,-0.2421,0.2483,1.2245,0.0],[0.13453,0.01266,-0.8883,0.6318,2.873,-0.0014,-0.1005,0.0005,-0.4531,0.419,-0.2421,0.2484,1.2245,0.0],[0.13772,0.01545,-0.8875,0.6294,2.8713,-0.002,-0.1008,0.0008,-0.4531,0.4194,-0.2422,0.2486,1.2245,0.0],[0.14065,0.01826,-0.8866,0.6265,2.8693,-0.0028,-0.1011,0.0011,-0.4531,0.4198,-0.2422,0.2488,1.2245,0.0],[0.14338,0.02108,-0.8854,0.6233,2.867,-0.0037,-0.1014,0.0014,-0.4532,0.4203,-0.2424,0.249,1.2245,0.0],[0.14594,0.02392,-0.8841,0.6196,2.8644,-0.0047,-0.1018,0.0018,-0.4532,0.4209,-0.2424,0.2492,1.2245,0.0],[0.14835,0.02676,-0.8826,0.6155,2.8615,-0.0058,-0.1022,0.0022,-0.4533,0.4215,-0.2426,0.2495,1.2245,0.0],[0.15065,0.0296,-0.881,0.6111,2.8584,-0.007,-0.1027,0.0027,-0.4533,0.4222,-0.2427,0.2498,1.2245,0.0],[0.15284,0.03245,-0.8791,0.6063,2.855,-0.0082,-0.1032,0.0032,-0.4535,0.4229,-0.2428,0.2501,1.2245,0.0],[0.15499,0.03531,-0.877,0.6012,2.8515,-0.0096,-0.1037,0.0037,-0.4535,0.4237,-0.2429,0.2505,1.2245,0.0],[0.15713,0.03815,-0.8748,0.5958,2.8478,-0.011,-0.1043,0.0043,-0.4536,0.4245,-0.2431,0.2508,1.2245,0.0],[0.15926,0.04099,-0.8723,0.5902,2.8438,-0.0125,-0.1049,0.0049,-0.4537,0.4254,-0.2432,0.2512,1.2245,0.0],[0.1614,0.04383,-0.8697,0.5843,2.8398,-0.0141,-0.1055,0.0055,-0.4537,0.4263,-0.2434,0.2516,1.2245,0.0],[0.16353,0.04667,-0.8668,0.5782,2.8355,-0.0157,-0.1062,0.0062,-0.4538,0.4273,-0.2435,0.252,1.2245,0.0],[0.16566,0.0495,-0.8638,0.5718,2.8312,-0.0173,-0.1069,0.0069,-0.4539,0.4282,-0.2437,0.2525,1.2245,0.0],[0.16779,0.05233,-0.8605,0.5653,2.8267,-0.019,-0.1076,0.0076,-0.4539,0.4292,-0.2439,0.2529,1.2245,0.0],[0.16991,0.05515,-0.8571,0.5586,2.8222,-0.0207,-0.1083,0.0083,-0.454,0.4303,-0.2441,0.2534,1.2245,0.0],[0.17203,0.05798,-0.8534,0.5518,2.8176,-0.0225,-0.109,0.009,-0.4541,0.4314,-0.2443,0.2539,1.2245,0.0],[0.17415,0.0608,-0.8496,0.5448,2.8129,-0.0243,-0.1098,0.0098,-0.4542,0.4326,-0.2444,0.2544,1.2245,0.0],[0.17627,0.06361,-0.8455,0.5378,2.8081,-0.0261,-0.1106,0.0106,-0.4543,0.4338,-0.2446,0.255,1.2245,0.0],[0.17839,0.06643,-0.8412,0.5306,2.8033,-0.0279,-0.1114,0.0114,-0.4544,0.4349,-0.2448,0.2555,1.2245,0.0],[0.18051,0.06924,-0.8367,0.5233,2.7985,-0.0297,-0.1122,0.0122,-0.4546,0.4361,-0.245,0.256,1.2245,0.0],[0.18262,0.07205,-0.832,0.5161,2.7937,-0.0315,-0.113,0.013,-0.4546,0.4374,-0.2452,0.2566,1.2245,0.0],[0.18473,0.07486,-0.827,0.5087,2.7888,-0.0333,-0.1138,0.0138,-0.4548,0.4386,-0.2454,0.2572,1.2245,0.0],[0.18684,0.07767,-0.8219,0.5013,2.784,-0.0351,-0.1146,0.0146,-0.4548,0.4399,-0.2456,0.2577,1.2245,0.0],[0.18896,0.08048,-0.8165,0.494,2.7792,-0.0369,-0.1154,0.0154,-0.4549,0.4411,-0.2458,0.2583,1.2245,0.0],[0.19107,0.08329,-0.8109,0.4866,2.7745,-0.0387,-0.1163,0.0163,-0.455,0.4424,-0.2459,0.2588,1.2245,0.0],[0.19318,0.08609,-0.805,0.4793,2.7698,-0.0404,-0.1171,0.0171,-0.4551,0.4436,-0.2461,0.2594,1.2245,0.0],[0.19528,0.0889,-0.7989,0.472,2.7651,-0.0421,-0.1179,0.0179,-0.4551,0.4449,-0.2463,0.2599,1.2245,0.0],[0.19739,0.0917,-0.7926,0.4647,2.7606,-0.0438,-0.1188,0.0188,-0.4552,0.4462,-0.2465,0.2605,1.2245,0.0],[0.1995,0.09451,-0.786,0.4575,2.7561,-0.0454,-0.1196,0.0196,-0.4553,0.4474,-0.2467,0.2611,1.2245,0.0],[0.20161,0.09731,-0.7792,0.4505,2.7518,-0.0469,-0.1204,0.0204,-0.4553,0.4486,-0.2468,0.2616,1.2245,0.0],[0.20372,0.10012,-0.7721,0.4435,2.7475,-0.0484,-0.1212,0.0212,-0.4554,0.4499,-0.247,0.2622,1.2245,0.0],[0.20583,0.10292,-0.7648,0.4366,2.7434,-0.0499,-0.122,0.022,-0.4554,0.4511,-0.2472,0.2627,1.2245,0.0],[0.20794,0.10573,-0.7571,0.4298,2.7394,-0.0512,-0.1228,0.0228,-0.4555,0.4523,-0.2474,0.2632,1.2245,0.0],[0.21005,0.10854,-0.7493,0.4232,2.7356,-0.0525,-0.1236,0.0236,-0.4555,0.4534,-0.2475,0.2638,1.2245,0.0],[0.21216,0.11134,-0.7411,0.4167,2.7319,-0.0538,-0.1243,0.0243,-0.4555,0.4546,-0.2477,0.2643,1.2245,0.0],[0.21427,0.11415,-0.7327,0.4104,2.7284,-0.0549,-0.1251,0.0251,-0.4555,0.4557,-0.2478,0.2648,1.2245,0.0],[0.21639,0.11696,-0.724,0.4043,2.7251,-0.0559,-0.1258,0.0258,-0.4556,0.4569,-0.248,0.2653,1.2245,0.0],[0.2185,0.11977,-0.715,0.3984,2.722,-0.0569,-0.1265,0.0265,-0.4557,0.458,-0.2482,0.2657,1.2245,0.0],[0.22061,0.12258,-0.7057,0.3927,2.7191,-0.0577,-0.1272,0.0272,-0.4557,0.4591,-0.2484,0.2662,1.2245,0.0],[0.22272,0.12539,-0.6961,0.3872,2.7164,-0.0584,-0.1279,0.0279,-0.4558,0.4601,-0.2485,0.2667,1.2245,0.0],[0.22484,0.1282,-0.6862,0.3819,2.7139,-0.059,-0.1285,0.0285,-0.4559,0.4611,-0.2487,0.2671,1.2245,0.0],[0.22695,0.13102,-0.676,0.3769,2.7117,-0.0595,-0.1291,0.0291,-0.4559,0.4621,-0.2489,0.2675,1.2245,0.0],[0.22907,0.13383,-0.6654,0.3722,2.7098,-0.0599,-0.1297,0.0297,-0.4559,0.463,-0.249,0.2679,1.2245,0.0],[0.23119,0.13665,-0.6544,0.3677,2.7081,-0.0601,-0.1302,0.0302,-0.456,0.4638,-0.2491,0.2682,1.2245,0.0],[0.23331,0.13946,-0.6427,0.3631,2.7064,-0.0602,-0.1308,0.0308,-0.4561,0.4647,-0.2493,0.2687,1.2245,0.0],[0.23542,0.14227,-0.63,0.3585,2.7048,-0.0603,-0.1313,0.0313,-0.4561,0.4656,-0.2494,0.269,1.2245,0.0],[0.23753,0.14508,-0.6165,0.3539,2.7032,-0.0602,-0.1319,0.0319,-0.4562,0.4664,-0.2495,0.2694,1.2245,0.0],[0.23963,0.14788,-0.6023,0.3492,2.7016,-0.0601,-0.1325,0.0324,-0.4563,0.4673,-0.2497,0.2699,1.2245,0.0],[0.24174,0.15067,-0.5874,0.3445,2.6999,-0.06,-0.1331,0.033,-0.4564,0.4682,-0.2498,0.2703,1.2245,0.0],[0.24384,0.15347,-0.5718,0.3398,2.6983,-0.0597,-0.1337,0.0335,-0.4566,0.4691,-0.2499,0.2708,1.2245,0.0],[0.24593,0.15625,-0.5556,0.335,2.6966,-0.0594,-0.1343,0.0341,-0.4567,0.4699,-0.2501,0.2712,1.2245,0.0],[0.24803,0.15904,-0.5388,0.3302,2.6948,-0.059,-0.1349,0.0346,-0.4569,0.4708,-0.2502,0.2717,1.2245,0.0],[0.25012,0.16183,-0.5216,0.3254,2.6931,-0.0586,-0.1356,0.0352,-0.4571,0.4717,-0.2503,0.2722,1.2245,0.0],[0.25221,0.16461,-0.5039,0.3207,2.6912,-0.0581,-0.1362,0.0357,-0.4573,0.4727,-0.2504,0.2727,1.2245,0.0],[0.2543,0.16739,-0.4859,0.3159,2.6894,-0.0576,-0.1368,0.0363,-0.4574,0.4736,-0.2505,0.2732,1.2245,0.0],[0.25639,0.17016,-0.4674,0.3112,2.6874,-0.057,-0.1374,0.0368,-0.4576,0.4746,-0.2507,0.2737,1.2245,0.0],[0.25848,0.17294,-0.4487,0.3064,2.6854,-0.0563,-0.1381,0.0374,-0.4579,0.4755,-0.2507,0.2743,1.2245,0.0],[0.26057,0.17572,-0.4298,0.3018,2.6833,-0.0557,-0.1387,0.0379,-0.458,0.4765,-0.2509,0.2748,1.2245,0.0],[0.26265,0.17849,-0.4106,0.2971,2.6812,-0.0549,-0.1393,0.0385,-0.4582,0.4774,-0.251,0.2753,1.2245,0.0],[0.26474,0.18127,-0.3913,0.2926,2.679,-0.0542,-0.1399,0.039,-0.4584,0.4784,-0.251,0.2759,1.2245,0.0],[0.26683,0.18404,-0.3719,0.288,2.6767,-0.0534,-0.1405,0.0395,-0.4585,0.4793,-0.2511,0.2764,1.2245,0.0],[0.26891,0.18682,-0.3524,0.2836,2.6744,-0.0526,-0.1411,0.0401,-0.4587,0.4803,-0.2512,0.277,1.2245,0.0],[0.271,0.18959,-0.3329,0.2792,2.672,-0.0517,-0.1417,0.0406,-0.4588,0.4812,-0.2513,0.2775,1.2245,0.0],[0.27309,0.19237,-0.3134,0.2748,2.6696,-0.0508,-0.1423,0.0411,-0.4589,0.4822,-0.2513,0.278,1.2245,0.0],[0.27518,0.19515,-0.294,0.2706,2.6671,-0.0499,-0.1429,0.0416,-0.4591,0.4831,-0.2514,0.2786,1.2245,0.0],[0.27726,0.19792,-0.2748,0.2665,2.6646,-0.049,-0.1434,0.0421,-0.4592,0.484,-0.2515,0.2791,1.2245,0.0],[0.27935,0.2007,-0.2557,0.2624,2.6621,-0.048,-0.144,0.0426,-0.4593,0.4849,-0.2515,0.2796,1.2245,0.0],[0.28144,0.20348,-0.2368,0.2585,2.6595,-0.0471,-0.1445,0.0431,-0.4593,0.4858,-0.2515,0.2801,1.2245,0.0],[0.28354,0.20626,-0.2181,0.2547,2.657,-0.0461,-0.145,0.0436,-0.4594,0.4866,-0.2515,0.2806,1.2245,0.0],[0.28563,0.20905,-0.1997,0.251,2.6544,-0.0451,-0.1455,0.044,-0.4595,0.4874,-0.2516,0.2811,1.2245,0.0],[0.28772,0.21183,-0.1817,0.2474,2.6519,-0.0441,-0.146,0.0445,-0.4598,0.4882,-0.2517,0.2815,1.2245,0.0],[0.28982,0.21462,-0.164,0.2439,2.6494,-0.0431,-0.1464,0.0449,-0.4601,0.4891,-0.252,0.282,1.2245,0.0],[0.29192,0.21742,-0.1468,0.2406,2.6469,-0.0421,-0.1469,0.0454,-0.4604,0.4899,-0.2521,0.2824,1.2245,0.0],[0.29403,0.22021,-0.13,0.2375,2.6446,-0.0411,-0.1473,0.0458,-0.4606,0.4906,-0.2523,0.2828,1.2245,0.0],[0.29613,0.22302,-0.1137,0.2344,2.6422,-0.0401,-0.1477,0.0462,-0.4609,0.4913,-0.2524,0.2832,1.2245,0.0],[0.29824,0.22582,-0.098,0.2316,2.64,-0.0391,-0.148,0.0466,-0.4611,0.492,-0.2526,0.2836,1.2245,0.0],[0.30036,0.22863,-0.0828,0.2289,2.638,-0.0381,-0.1484,0.047,-0.4613,0.4926,-0.2526,0.2839,1.2245,0.0],[0.30247,0.23145,-0.0683,0.2264,2.636,-0.0371,-0.1487,0.0474,-0.4615,0.4931,-0.2527,0.2842,1.2245,0.0],[0.3046,0.23427,-0.0545,0.2241,2.6342,-0.0362,-0.149,0.0478,-0.4617,0.4937,-0.2528,0.2845,1.2245,0.0],[0.30672,0.2371,-0.0413,0.2219,2.6326,-0.0352,-0.1492,0.0481,-0.4618,0.4941,-0.2529,0.2848,1.2245,0.0],[0.30885,0.23993,-0.029,0.22,2.6312,-0.0343,-0.1494,0.0485,-0.4619,0.4945,-0.253,0.285,1.2245,0.0],[0.31099,0.24277,-0.0175,0.2183,2.63,-0.0334,-0.1496,0.0488,-0.462,0.4948,-0.253,0.2852,1.2245,0.0],[0.31313,0.24562,-0.0068,0.2167,2.6291,-0.0326,-0.1498,0.0491,-0.4621,0.495,-0.253,0.2854,1.2245,0.0],[0.31528,0.24848,0.003,0.2154,2.6284,-0.0318,-0.1499,0.0494,-0.4621,0.4952,-0.253,0.2855,1.2245,0.0],[0.31743,0.25134,0.0118,0.2144,2.628,-0.031,-0.15,0.0497,-0.4621,0.4953,-0.253,0.2856,1.2245,0.0],[0.31959,0.25421,0.0195,0.2136,2.628,-0.0302,-0.15,0.0499,-0.4621,0.4953,-0.253,0.2856,1.2245,0.0],[0.32175,0.25709,0.0263,0.2131,2.6285,-0.0295,-0.15,0.0502,-0.4621,0.4951,-0.2529,0.2855,1.2245,0.0],[0.32391,0.25996,0.0322,0.2131,2.6305,-0.0287,-0.1499,0.0504,-0.4618,0.4947,-0.2527,0.2853,1.2245,0.0],[0.32607,0.26283,0.0372,0.2135,2.6339,-0.0279,-0.1498,0.0506,-0.4614,0.4939,-0.2524,0.285,1.2245,0.0],[0.32821,0.26568,0.0415,0.2145,2.6385,-0.0271,-0.1496,0.0507,-0.4609,0.4929,-0.252,0.2845,1.2245,0.0],[0.33034,0.26851,0.045,0.2158,2.6444,-0.0263,-0.1493,0.0509,-0.4602,0.4917,-0.2515,0.2839,1.2245,0.0],[0.33247,0.27134,0.0478,0.2176,2.6514,-0.0254,-0.149,0.051,-0.4594,0.4902,-0.2509,0.2832,1.2245,0.0],[0.33458,0.27415,0.0499,0.2197,2.6595,-0.0246,-0.1486,0.0511,-0.4584,0.4885,-0.2503,0.2824,1.2245,0.0],[0.33669,0.27695,0.0514,0.2222,2.6685,-0.0237,-0.1482,0.0512,-0.4573,0.4866,-0.2495,0.2815,1.2245,0.0],[0.33879,0.27974,0.0523,0.225,2.6785,-0.0228,-0.1478,0.0513,-0.4562,0.4846,-0.2487,0.2805,1.2245,0.0],[0.34088,0.28252,0.0527,0.2281,2.6894,-0.0219,-0.1473,0.0514,-0.4549,0.4824,-0.2478,0.2794,1.2245,0.0],[0.34296,0.2853,0.0525,0.2316,2.7011,-0.021,-0.1468,0.0514,-0.4535,0.48,-0.2469,0.2782,1.2245,0.0],[0.34504,0.28806,0.0518,0.2352,2.7135,-0.0201,-0.1463,0.0514,-0.4521,0.4776,-0.2459,0.277,1.2245,0.0],[0.34712,0.29082,0.0507,0.2391,2.7266,-0.0191,-0.1457,0.0515,-0.4506,0.475,-0.2449,0.2757,1.2245,0.0],[0.34919,0.29358,0.0491,0.2433,2.7403,-0.0182,-0.1451,0.0515,-0.4491,0.4723,-0.2439,0.2744,1.2245,0.0],[0.35126,0.29633,0.047,0.2477,2.7545,-0.0173,-0.1445,0.0515,-0.4474,0.4696,-0.2428,0.2731,1.2245,0.0],[0.35333,0.29908,0.0445,0.2522,2.7693,-0.0164,-0.1439,0.0515,-0.4458,0.4668,-0.2417,0.2717,1.2245,0.0],[0.35539,0.30182,0.0417,0.2569,2.7845,-0.0155,-0.1432,0.0514,-0.4441,0.464,-0.2406,0.2702,1.2245,0.0],[0.35745,0.30456,0.0385,0.2618,2.8001,-0.0146,-0.1425,0.0514,-0.4423,0.4611,-0.2394,0.2688,1.2245,0.0],[0.35951,0.3073,0.035,0.2668,2.816,-0.0137,-0.1419,0.0514,-0.4406,0.4582,-0.2383,0.2673,1.2245,0.0],[0.36157,0.31004,0.0312,0.2719,2.8322,-0.0128,-0.1412,0.0513,-0.4388,0.4553,-0.2371,0.2658,1.2245,0.0],[0.36363,0.31278,0.0271,0.2771,2.8486,-0.0119,-0.1405,0.0513,-0.437,0.4524,-0.236,0.2644,1.2245,0.0],[0.36569,0.31552,0.0227,0.2824,2.8651,-0.011,-0.1398,0.0512,-0.4353,0.4495,-0.2348,0.2629,1.2245,0.0],[0.36775,0.31826,0.0182,0.2878,2.8817,-0.0102,-0.1391,0.0512,-0.4335,0.4467,-0.2337,0.2614,1.2245,0.0],[0.36981,0.32101,0.0134,0.2932,2.8983,-0.0094,-0.1385,0.0511,-0.4317,0.4439,-0.2325,0.26,1.2245,0.0],[0.37188,0.32375,0.0085,0.2985,2.9148,-0.0085,-0.1378,0.051,-0.43,0.4411,-0.2314,0.2586,1.2245,0.0],[0.37395,0.3265,0.0034,0.3039,2.9312,-0.0078,-0.1371,0.051,-0.4282,0.4384,-0.2303,0.2572,1.2245,0.0],[0.37602,0.32926,-0.0017,0.3092,2.9474,-0.007,-0.1364,0.0509,-0.4265,0.4358,-0.2292,0.2558,1.2245,0.0],[0.37809,0.33201,-0.0069,0.3144,2.9633,-0.0063,-0.1358,0.0508,-0.4248,0.4332,-0.2282,0.2545,1.2245,0.0],[0.38017,0.33478,-0.0121,0.3196,2.9788,-0.0055,-0.1352,0.0507,-0.4233,0.4307,-0.2272,0.2532,1.2245,0.0],[0.38225,0.33755,-0.0173,0.3246,2.9939,-0.0049,-0.1346,0.0507,-0.4217,0.4284,-0.2262,0.252,1.2245,0.0],[0.38434,0.34032,-0.0225,0.3295,3.0085,-0.0042,-0.134,0.0506,-0.4202,0.4261,-0.2253,0.2508,1.2245,0.0],[0.38643,0.34311,-0.0275,0.3342,3.0225,-0.0036,-0.1334,0.0505,-0.4188,0.424,-0.2244,0.2496,1.2245,0.0],[0.38853,0.3459,-0.0324,0.3387,3.0358,-0.003,-0.1329,0.0504,-0.4174,0.4219,-0.2236,0.2486,1.2245,0.0],[0.39064,0.3487,-0.037,0.3429,3.0483,-0.0025,-0.1324,0.0504,-0.4161,0.4201,-0.2228,0.2476,1.2245,0.0],[0.39275,0.35151,-0.0414,0.3468,3.06,-0.002,-0.1319,0.0503,-0.415,0.4183,-0.2221,0.2466,1.2245,0.0],[0.39487,0.35433,-0.0455,0.3505,3.0707,-0.0016,-0.1315,0.0502,-0.4139,0.4168,-0.2214,0.2458,1.2245,0.0],[0.397,0.35716,-0.0493,0.3538,3.0803,-0.0012,-0.1312,0.0502,-0.4129,0.4153,-0.2208,0.2451,1.2245,0.0],[0.39914,0.36,-0.0527,0.3567,3.0887,-0.0008,-0.1308,0.0501,-0.4121,0.4141,-0.2203,0.2444,1.2245,0.0],[0.40128,0.36285,-0.0555,0.3591,3.0959,-0.0005,-0.1305,0.0501,-0.4114,0.4131,-0.2199,0.2439,1.2245,0.0],[0.40344,0.36572,-0.0579,0.3611,3.1017,-0.0003,-0.1303,0.0501,-0.4108,0.4122,-0.2195,0.2434,1.2245,0.0],[0.40564,0.3686,-0.0597,0.3626,3.106,-0.0001,-0.1301,0.05,-0.4104,0.4116,-0.2193,0.2431,1.2245,0.0],[0.40795,0.37148,-0.0608,0.3635,3.1088,-0.0,-0.13,0.05,-0.4101,0.4112,-0.2191,0.2429,1.2245,0.0],[0.41039,0.37436,-0.0612,0.3639,3.1098,-0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.41299,0.37724,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.41574,0.38011,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.41871,0.38295,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.42192,0.38578,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.42548,0.38856,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.42951,0.39131,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.43427,0.39398,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.44043,0.39652,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.45248,0.3985,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.7285,0.3985,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.73751,0.40439,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.7417,0.41114,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.74492,0.41807,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.74764,0.42509,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.75004,0.43217,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.41,0.4111,-0.219,0.2428,1.2245,0.0],[0.7522,0.43928,-0.0622,0.3637,3.1088,0.0,-0.13,0.05,-0.4102,0.4111,-0.2191,0.2429,1.2245,0.0],[0.75418,0.44637,-0.0675,0.3625,3.1034,0.0003,-0.1302,0.05,-0.4111,0.4115,-0.2194,0.2433,1.2245,0.0],[0.75606,0.45344,-0.0769,0.3604,3.0939,0.0007,-0.1305,0.05,-0.4126,0.4123,-0.22,0.244,1.2245,0.0],[0.75792,0.46046,-0.0898,0.3574,3.0807,0.0012,-0.1309,0.05,-0.4147,0.4133,-0.2209,0.2449,1.2245,0.0],[0.75978,0.46746,-0.1057,0.3538,3.0641,0.002,-0.1315,0.05,-0.4174,0.4146,-0.2219,0.2461,1.2245,0.0],[0.76162,0.47442,-0.124,0.3494,3.0447,0.0028,-0.1321,0.05,-0.4206,0.4161,-0.2231,0.2475,1.2245,0.0],[0.76346,0.48135,-0.1443,0.3446,3.0227,0.0038,-0.1328,0.05,-0.4243,0.4177,-0.2245,0.2491,1.2245,0.0],[0.7653,0.48826,-0.1661,0.3392,2.9985,0.0049,-0.1336,0.05,-0.4284,0.4196,-0.2261,0.2509,1.2245,0.0],[0.76712,0.49514,-0.189,0.3335,2.9725,0.006,-0.1345,0.05,-0.4329,0.4216,-0.2278,0.2528,1.2245,0.0],[0.76894,0.50201,-0.2125,0.3275,2.945,0.0073,-0.1354,0.05,-0.4379,0.4239,-0.2299,0.2549,1.2245,0.0],[0.77076,0.50886,-0.2363,0.3212,2.9165,0.0086,-0.1363,0.05,-0.4431,0.4262,-0.232,0.257,1.2245,0.0],[0.77257,0.51569,-0.26,0.3148,2.8872,0.01,-0.1373,0.05,-0.4486,0.4285,-0.2342,0.2592,1.2245,0.0],[0.77438,0.52252,-0.2832,0.3083,2.8574,0.0114,-0.1384,0.05,-0.4543,0.4309,-0.2364,0.2615,1.2245,0.0],[0.77619,0.52935,-0.3057,0.3017,2.8276,0.0129,-0.1394,0.05,-0.4601,0.4333,-0.2387,0.2638,1.2245,0.0],[0.778,0.53617,-0.3272,0.2952,2.7981,0.0144,-0.1404,0.05,-0.4659,0.4356,-0.241,0.2661,1.2245,0.0],[0.77981,0.54299,-0.3475,0.2887,2.7691,0.0159,-0.1415,0.05,-0.4718,0.4379,-0.2433,0.2684,1.2245,0.0],[0.78162,0.54981,-0.3662,0.2824,2.741,0.0175,-0.1425,0.05,-0.4776,0.44,-0.2455,0.2706,1.2245,0.0],[0.78344,0.55665,-0.3833,0.2763,2.7141,0.019,-0.1435,0.05,-0.4833,0.4421,-0.2477,0.2728,1.2245,0.0],[0.78525,0.5635,-0.3984,0.2704,2.6888,0.0205,-0.1445,0.05,-0.4887,0.444,-0.2498,0.2749,1.2245,0.0],[0.78708,0.57037,-0.4114,0.2648,2.6653,0.022,-0.1455,0.05,-0.4939,0.4458,-0.2517,0.2769,1.2245,0.0],[0.7889,0.57726,-0.4221,0.2595,2.6441,0.0234,-0.1464,0.05,-0.4986,0.4474,-0.2535,0.2787,1.2245,0.0],[0.79074,0.58418,-0.4304,0.2546,2.6255,0.0248,-0.1472,0.05,-0.5028,0.4488,-0.255,0.2803,1.2245,0.0],[0.79258,0.59113,-0.4359,0.2502,2.6098,0.0261,-0.148,0.05,-0.5065,0.45,-0.2564,0.2817,1.2245,0.0],[0.79444,0.59812,-0.4384,0.2462,2.5973,0.0274,-0.1487,0.05,-0.5095,0.451,-0.2574,0.2829,1.2245,0.0],[0.7963,0.60516,-0.4378,0.2428,2.5885,0.0285,-0.1493,0.05,-0.5117,0.4517,-0.2581,0.2837,1.2245,0.0],[0.79818,0.61223,-0.4336,0.2401,2.5838,0.0296,-0.1498,0.05,-0.513,0.452,-0.2585,0.2843,1.2245,0.0],[0.80006,0.61933,-0.4256,0.2378,2.5829,0.0306,-0.1502,0.05,-0.5134,0.4521,-0.2585,0.2846,1.2245,0.0],[0.80194,0.6264,-0.4135,0.2356,2.583,0.0316,-0.1506,0.05,-0.5135,0.4523,-0.2585,0.2848,1.2245,0.0],[0.80381,0.63345,-0.3975,0.2333,2.5838,0.0326,-0.1509,0.05,-0.5134,0.4527,-0.2584,0.2851,1.2245,0.0],[0.80568,0.64049,-0.378,0.2309,2.5852,0.0336,-0.1512,0.05,-0.513,0.4531,-0.2582,0.2853,1.2245,0.0],[0.80754,0.6475,-0.3553,0.2285,2.5871,0.0346,-0.1514,0.05,-0.5125,0.4537,-0.258,0.2855,1.2245,0.0],[0.80939,0.6545,-0.3297,0.2261,2.5892,0.0356,-0.1516,0.05,-0.5117,0.4544,-0.2577,0.2857,1.2245,0.0],[0.81124,0.66148,-0.3015,0.2237,2.5916,0.0366,-0.1518,0.05,-0.5108,0.4551,-0.2574,0.2859,1.2245,0.0],[0.81309,0.66845,-0.2709,0.2213,2.594,0.0376,-0.1519,0.05,-0.5097,0.456,-0.2571,0.2861,1.2245,0.0],[0.81494,0.6754,-0.2383,0.2188,2.5964,0.0385,-0.152,0.05,-0.5084,0.457,-0.2567,0.2863,1.2245,0.0],[0.81678,0.68234,-0.204,0.2164,2.5986,0.0395,-0.152,0.05,-0.5072,0.4578,-0.2564,0.2864,1.2245,0.0],[0.81861,0.68927,-0.1681,0.214,2.6006,0.0404,-0.1521,0.05,-0.5059,0.4587,-0.2559,0.2867,1.2245,0.0],[0.82045,0.69619,-0.131,0.2116,2.6023,0.0414,-0.1521,0.05,-0.5045,0.4596,-0.2555,0.2868,1.2245,0.0],[0.82229,0.70311,-0.093,0.2093,2.6036,0.0423,-0.1521,0.05,-0.5032,0.4608,-0.2552,0.287,1.2245,0.0],[0.82412,0.71002,-0.0543,0.2069,2.6045,0.0431,-0.152,0.05,-0.5019,0.4622,-0.2552,0.2872,1.2245,0.0],[0.82595,0.71693,-0.0152,0.2047,2.6048,0.044,-0.152,0.05,-0.5007,0.4636,-0.2551,0.2874,1.2245,0.0],[0.82778,0.72383,0.024,0.2025,2.6047,0.0447,-0.1519,0.05,-0.4993,0.4651,-0.255,0.2875,1.2245,0.0],[0.82962,0.73074,0.063,0.2003,2.604,0.0455,-0.1518,0.05,-0.498,0.4666,-0.2549,0.2877,1.2245,0.0],[0.83145,0.73765,0.1017,0.1983,2.6029,0.0462,-0.1517,0.05,-0.4967,0.468,-0.2548,0.2879,1.2245,0.0],[0.83328,0.74457,0.1397,0.1963,2.6013,0.0469,-0.1515,0.05,-0.4953,0.4695,-0.2547,0.288,1.2245,0.0],[0.83512,0.75149,0.1767,0.1944,2.5992,0.0475,-0.1514,0.05,-0.4944,0.4713,-0.255,0.2882,1.2245,0.0],[0.83696,0.75842,0.2125,0.1926,2.5968,0.048,-0.1512,0.05,-0.4936,0.4732,-0.2555,0.2883,1.2245,0.0],[0.8388,0.76536,0.2468,0.1909,2.5941,0.0485,-0.1511,0.05,-0.4928,0.4751,-0.256,0.2884,1.2245,0.0],[0.84064,0.77231,0.2793,0.1893,2.5911,0.049,-0.1509,0.05,-0.492,0.4768,-0.2564,0.2886,1.2245,0.0],[0.84249,0.77927,0.3098,0.1879,2.588,0.0493,-0.1507,0.05,-0.4913,0.4784,-0.2568,0.2887,1.2245,0.0],[0.84434,0.78625,0.3379,0.1866,2.5849,0.0496,-0.1506,0.05,-0.4905,0.48,-0.2571,0.2888,1.2245,0.0],[0.84619,0.79324,0.3634,0.1854,2.5818,0.0498,-0.1504,0.05,-0.4899,0.4814,-0.2574,0.2889,1.2245,0.0],[0.84805,0.80025,0.386,0.1844,2.579,0.05,-0.1502,0.05,-0.4893,0.4826,-0.2577,0.2889,1.2245,0.0],[0.84992,0.80729,0.4054,0.1836,2.5764,0.05,-0.15,0.05,-0.4886,0.4837,-0.258,0.289,1.2245,0.0],[0.85179,0.81433,0.4226,0.1831,2.5758,0.0499,-0.1498,0.05,-0.4875,0.4847,-0.2581,0.2888,1.2245,0.0],[0.85365,0.82136,0.4388,0.1833,2.5788,0.0497,-0.1495,0.05,-0.4859,0.4849,-0.2578,0.2883,1.2245,0.0],[0.85551,0.82836,0.4541,0.1841,2.585,0.0493,-0.1492,0.05,-0.4837,0.4845,-0.2572,0.2874,1.2245,0.0],[0.85736,0.83534,0.4686,0.1855,2.5943,0.0489,-0.1489,0.05,-0.4811,0.4835,-0.2563,0.2863,1.2245,0.0],[0.85921,0.84229,0.4824,0.1873,2.6064,0.0483,-0.1485,0.05,-0.478,0.482,-0.2551,0.2849,1.2245,0.0],[0.86105,0.84924,0.4955,0.1895,2.621,0.0476,-0.1481,0.05,-0.4746,0.4801,-0.2537,0.2833,1.2245,0.0],[0.86288,0.85616,0.508,0.1922,2.6379,0.0468,-0.1477,0.05,-0.4709,0.4778,-0.2522,0.2814,1.2245,0.0],[0.86472,0.86308,0.52,0.1952,2.6568,0.046,-0.1473,0.05,-0.467,0.4751,-0.2505,0.2794,1.2245,0.0],[0.86655,0.86997,0.5313,0.1986,2.6776,0.045,-0.1468,0.05,-0.4629,0.4721,-0.2486,0.2773,1.2245,0.0],[0.86837,0.87686,0.5421,0.2022,2.7,0.0441,-0.1463,0.05,-0.4586,0.4688,-0.2467,0.275,1.2245,0.0],[0.8702,0.88374,0.5524,0.206,2.7237,0.0431,-0.1458,0.05,-0.4543,0.4654,-0.2446,0.2727,1.2245,0.0],[0.87202,0.89061,0.5621,0.2101,2.7486,0.042,-0.1453,0.05,-0.4498,0.4618,-0.2425,0.2703,1.2245,0.0],[0.87385,0.89749,0.5713,0.2143,2.7744,0.041,-0.1448,0.05,-0.4454,0.4581,-0.2404,0.2678,1.2245,0.0],[0.87567,0.90437,0.58,0.2186,2.8008,0.0399,-0.1443,0.05,-0.441,0.4544,-0.2382,0.2654,1.2245,0.0],[0.8775,0.91125,0.5882,0.223,2.8276,0.0388,-0.1438,0.05,-0.4366,0.4506,-0.2361,0.263,1.2245,0.0],[0.87932,0.91814,0.5958,0.2274,2.8544,0.0378,-0.1434,0.05,-0.4324,0.4469,-0.234,0.2606,1.2245,0.0],[0.88115,0.92504,0.6029,0.2318,2.8811,0.0367,-0.1429,0.05,-0.4283,0.4433,-0.2319,0.2583,1.2245,0.0],[0.88299,0.93195,0.6094,0.2362,2.9073,0.0357,-0.1425,0.05,-0.4243,0.4397,-0.2299,0.2561,1.2245,0.0],[0.88482,0.93888,0.6154,0.2403,2.9326,0.0348,-0.142,0.05,-0.4206,0.4364,-0.2281,0.254,1.2245,0.0],[0.88667,0.94582,0.6208,0.2443,2.9568,0.0339,-0.1416,0.05,-0.4172,0.4332,-0.2263,0.252,1.2245,0.0],[0.88852,0.95278,0.6255,0.2481,2.9794,0.033,-0.1413,0.05,-0.414,0.4303,-0.2247,0.2502,1.2245,0.0],[0.89047,0.95974,0.6296,0.2515,3.0001,0.0323,-0.141,0.05,-0.4111,0.4276,-0.2232,0.2486,1.2245,0.0],[0.8926,0.9667,0.6331,0.2545,3.0184,0.0316,-0.1407,0.05,-0.4086,0.4253,-0.2219,0.2472,1.2245,0.0],[0.89497,0.97364,0.6359,0.2571,3.0341,0.031,-0.1404,0.05,-0.4065,0.4233,-0.2209,0.2459,1.2245,0.0],[0.89766,0.98056,0.6381,0.2592,3.0466,0.0306,-0.1402,0.05,-0.4049,0.4218,-0.22,0.245,1.2245,0.0],[0.90085,0.98741,0.6396,0.2607,3.0557,0.0302,-0.1401,0.05,-0.4037,0.4207,-0.2194,0.2443,1.2245,0.0],[0.90503,0.99412,0.6404,0.2616,3.061,0.0301,-0.14,0.05,-0.403,0.42,-0.219,0.2439,1.2245,0.0],[0.91402,1.0,0.6407,0.2619,3.0626,0.03,-0.14,0.05,-0.4028,0.4198,-0.2189,0.2438,1.2245,0.0],[2,1,0.5943,0.5056,3.029,0.03,-0.14,0.05,-0.4132,0.4269,-0.2175,0.255,1.2245,0.0],[2,1,0.5185,0.8208,2.9566,0.03,-0.14,0.05,-0.4272,0.4359,-0.2133,0.2721,1.2245,0.0],[2,1,0.4144,1.1636,2.8362,0.03,-0.14,0.05,-0.4398,0.4418,-0.2055,0.2904,1.2245,0.0],[2,1,0.2802,1.5186,2.657,0.03,-0.14,0.05,-0.4528,0.4467,-0.1933,0.3126,1.2245,0.0],[2,1,0.1181,1.8647,2.413,0.03,-0.14,0.05,-0.4682,0.4506,-0.1766,0.3402,1.2245,0.0],[2,1,-0.0695,2.1851,2.0979,0.03,-0.14,0.05,-0.471,0.4424,-0.1612,0.3527,1.2245,0.0],[2,1,-0.2894,2.4734,1.6865,0.03,-0.14,0.05,-0.4793,0.4351,-0.1617,0.3527,1.2245,0.0]],"far":{"cols":16,"w":256,"h":144,"span":[[0.7827,1.1934],[0.7827,1.1934],[0.7827,1.1934],[0.7827,1.1934],[0.7822,1.1934],[0.7817,1.1934],[0.7817,1.1934],[0.7812,1.1924],[0.7808,1.1924],[0.7803,1.1865],[0.7798,1.1885],[0.7793,1.1904],[0.7783,1.1924],[0.7778,1.1846],[0.7773,1.1865],[0.7764,1.1855],[0.7759,1.1855],[0.7749,1.1885],[0.7739,1.1904],[0.7734,1.1904],[0.7725,1.1885],[0.7715,1.1826],[0.7705,1.1826],[0.7695,1.1865],[0.7686,1.1807],[0.7817,1.1807],[0.7817,1.1865],[0.7686,1.1836],[0.7671,1.1846],[0.7637,1.1768],[0.7627,1.1777],[0.7617,1.1768],[0.7607,1.1816],[0.7598,1.1816],[0.7593,1.1738],[0.7583,1.1729],[0.7573,1.1729],[0.7563,1.1768],[0.7554,1.1768],[0.7539,1.1689],[0.769,1.168],[0.7681,1.167],[0.7539,1.1689],[0.7529,1.1709],[0.752,1.1631],[0.751,1.1621],[0.75,1.1611],[0.7485,1.166],[0.7607,1.1631],[0.7588,1.1631],[0.7612,1.1611],[0.7617,1.1533],[0.7612,1.1572],[0.7583,1.1504],[0.7559,1.1494],[0.7534,1.1533],[0.7583,1.1514],[0.7568,1.1426],[0.7573,1.1406],[0.7456,1.1445],[0.7441,1.1367],[0.7437,1.1338],[0.7427,1.1377],[0.75,1.1348],[0.7417,1.127],[0.7573,1.125],[0.7568,1.127],[0.7568,1.123],[0.7559,1.1211],[0.7632,1.1201],[0.7554,1.1191],[0.7539,1.1172],[0.7534,1.1162],[0.7441,1.1152],[0.7314,1.1133],[0.7305,1.1123],[0.7305,1.1113],[0.7324,1.1104],[0.7495,1.1094],[0.752,1.1074],[0.7222,1.1064],[0.7227,1.1055],[0.7227,1.1045],[0.7412,1.1045],[0.7456,1.1035],[0.7446,1.1025],[0.7451,1.1016],[0.7446,1.1016],[0.7451,1.1006],[0.7451,1.1006],[0.7417,1.1006],[0.7407,1.0996],[0.7427,1.0996],[0.7427,1.0986],[0.7441,1.0986],[0.7446,1.0977],[0.7427,1.0977],[0.7432,1.0977],[0.7441,1.0967],[0.7446,1.0967],[0.7451,1.0957],[0.7461,1.0957],[0.7471,1.0957],[0.748,1.0947],[0.749,1.0947],[0.7495,1.0938],[0.7505,1.0928],[0.7524,1.0928],[0.749,1.0918],[0.751,1.0918],[0.7544,1.0918],[0.7563,1.0908],[0.7588,1.0908],[0.7593,1.0898],[0.7607,1.0889],[0.7407,1.0889],[0.7422,1.0879],[0.7437,1.0879],[0.7451,1.0869],[0.748,1.0869],[0.7495,1.0869],[0.7505,1.0859],[0.7534,1.0859],[0.7544,1.085],[0.7656,1.085],[0.7671,1.085],[0.7729,1.084],[0.7739,1.084],[0.7749,1.084],[0.7759,1.083],[0.7764,1.083],[0.7769,1.083],[0.7773,1.083],[0.7773,1.083],[0.7773,1.083],[0.7773,1.083],[0.7773,1.083],[0.7773,1.083],[0.7773,1.083],[0.7773,1.083],[0.7773,1.083],[0.7773,1.083],[0.7773,1.083],[0.7773,1.082],[0.7773,1.082],[0.7773,1.082],[0.7773,1.082],[0.7773,1.082],[0.7773,1.082],[0.7773,1.082],[0.7773,1.082],[0.7783,1.082],[0.7778,1.083],[0.7764,1.083],[0.7773,1.083],[0.7764,1.084],[0.7754,1.0869],[0.7744,1.0898],[0.7734,1.0889],[0.7725,1.0928],[0.771,1.0977],[0.7769,1.1025],[0.7676,1.1094],[0.7734,1.1172],[0.7637,1.1211],[0.7383,1.127],[0.7695,1.1318],[0.769,1.1309],[0.7583,1.1396],[0.7568,1.1445],[0.7554,1.1426],[0.7544,1.1455],[0.7534,1.1484],[0.7524,1.1504],[0.752,1.1514],[0.7515,1.1572],[0.7515,1.1572],[0.7603,1.1553],[0.7617,1.1523],[0.7505,1.1494],[0.75,1.1465],[0.7471,1.1396],[0.7339,1.1309],[0.73,1.1328],[0.7329,1.123],[0.7559,1.1152],[0.7222,1.1152],[0.7446,1.1055],[0.7476,1.0977],[0.7456,1.0977],[0.7456,1.0996],[0.7427,1.1016],[0.7373,1.1045],[0.7388,1.1084],[0.731,1.1113],[0.7305,1.1143],[0.7295,1.1182],[0.7295,1.1221],[0.728,1.126],[0.7275,1.1289],[0.7271,1.1328],[0.73,1.1357],[0.7314,1.1387],[0.731,1.1416],[0.731,1.1416],[0.728,1.1426],[0.7319,1.1406],[0.7344,1.1436],[0.7334,1.1377],[0.7324,1.1387],[0.7324,1.1387],[0.7344,1.1387],[0.7358,1.1387],[0.7373,1.1387],[0.7393,1.1377],[0.7407,1.1377],[0.7427,1.1377],[0.7446,1.1367],[0.7451,1.1348],[0.7476,1.1348],[0.7495,1.1338],[0.752,1.1318],[0.7534,1.1318],[0.7549,1.1299],[0.7563,1.1289],[0.7578,1.1289],[0.7588,1.127],[0.7598,1.127],[0.7607,1.126],[0.7612,1.126],[0.7617,1.126],[0.7617,1.126],[0.7681,1.1221],[0.7715,1.1201],[0.7856,1.1172],[0.7939,1.1113],[0.8154,1.1006],[0.8452,1.1113],[0.8687,1.1445]]}}`),tall:JSON.parse(`{"n":[96,60],"ar":0.62,"fx":0.5,"d":3.1,"pitch":[0.2085,0.3123,0.4318,0.5625,0.7023,0.8486,1.0],"frames":[[0.10405,0.0,-0.8899,0.6369,2.8767,0.0,-0.1,0.0,-0.3673,0.3325,-0.5614,0.5675,0.9004,0.0],[0.11945,0.00323,-0.8897,0.6366,2.8766,-0.0,-0.1,0.0,-0.3673,0.3326,-0.5614,0.5675,0.9004,0.0],[0.12703,0.0072,-0.8893,0.6354,2.8761,-0.0002,-0.1002,0.0002,-0.3674,0.3327,-0.5615,0.5677,0.9004,0.0],[0.13287,0.01132,-0.8885,0.6332,2.8754,-0.0004,-0.1004,0.0004,-0.3676,0.3329,-0.5618,0.568,0.9004,0.0],[0.13779,0.01552,-0.8872,0.6301,2.8744,-0.0008,-0.1008,0.0008,-0.3677,0.3333,-0.5622,0.5685,0.9004,0.0],[0.14212,0.01975,-0.8856,0.6261,2.873,-0.0013,-0.1013,0.0013,-0.368,0.3337,-0.5626,0.5692,0.9004,0.0],[0.14603,0.02402,-0.8834,0.6212,2.8714,-0.0019,-0.1018,0.0018,-0.3683,0.3343,-0.5632,0.57,0.9004,0.0],[0.14962,0.0283,-0.8809,0.6156,2.8696,-0.0026,-0.1025,0.0025,-0.3686,0.3349,-0.5639,0.5709,0.9004,0.0],[0.15295,0.0326,-0.8779,0.6092,2.8675,-0.0033,-0.1032,0.0032,-0.3691,0.3357,-0.5647,0.572,0.9004,0.0],[0.15618,0.0369,-0.8744,0.6022,2.8653,-0.0042,-0.1041,0.0041,-0.3695,0.3365,-0.5655,0.5732,0.9004,0.0],[0.15941,0.04119,-0.8704,0.5945,2.8629,-0.005,-0.105,0.005,-0.37,0.3374,-0.5665,0.5744,0.9004,0.0],[0.16263,0.04547,-0.866,0.5864,2.8605,-0.006,-0.1059,0.0059,-0.3705,0.3383,-0.5675,0.5758,0.9004,0.0],[0.16584,0.04974,-0.8611,0.5778,2.8579,-0.007,-0.1069,0.0069,-0.3711,0.3394,-0.5686,0.5773,0.9004,0.0],[0.16905,0.054,-0.8558,0.5688,2.8552,-0.008,-0.108,0.008,-0.3717,0.3405,-0.5698,0.5788,0.9004,0.0],[0.17225,0.05826,-0.8499,0.5594,2.8525,-0.0091,-0.1091,0.0091,-0.3722,0.3417,-0.571,0.5805,0.9004,0.0],[0.17545,0.06252,-0.8436,0.5498,2.8498,-0.0102,-0.1103,0.0103,-0.3729,0.3429,-0.5722,0.5822,0.9004,0.0],[0.17864,0.06676,-0.8367,0.5399,2.8471,-0.0112,-0.1115,0.0115,-0.3735,0.3441,-0.5735,0.584,0.9004,0.0],[0.18183,0.071,-0.8294,0.5299,2.8444,-0.0123,-0.1127,0.0127,-0.3742,0.3454,-0.5748,0.5858,0.9004,0.0],[0.18501,0.07524,-0.8215,0.5197,2.8417,-0.0134,-0.1139,0.0139,-0.3749,0.3468,-0.5762,0.5877,0.9004,0.0],[0.1882,0.07947,-0.8131,0.5095,2.8391,-0.0145,-0.1151,0.0151,-0.3755,0.3482,-0.5776,0.5897,0.9004,0.0],[0.19138,0.0837,-0.8042,0.4993,2.8366,-0.0156,-0.1164,0.0164,-0.3762,0.3496,-0.5789,0.5917,0.9004,0.0],[0.19455,0.08793,-0.7948,0.489,2.8343,-0.0166,-0.1176,0.0176,-0.3769,0.351,-0.5804,0.5936,0.9004,0.0],[0.19773,0.09215,-0.7848,0.4789,2.832,-0.0176,-0.1189,0.0189,-0.3776,0.3525,-0.5818,0.5957,0.9004,0.0],[0.2009,0.09637,-0.7743,0.4689,2.83,-0.0186,-0.1201,0.0201,-0.3782,0.354,-0.5833,0.5977,0.9004,0.0],[0.20407,0.10059,-0.7632,0.4591,2.8281,-0.0195,-0.1213,0.0213,-0.3789,0.3555,-0.5848,0.5997,0.9004,0.0],[0.20725,0.1048,-0.7515,0.4495,2.8264,-0.0203,-0.1225,0.0225,-0.3796,0.357,-0.5862,0.6018,0.9004,0.0],[0.21042,0.10902,-0.7393,0.4402,2.8249,-0.0211,-0.1237,0.0237,-0.3802,0.3585,-0.5876,0.6038,0.9004,0.0],[0.21359,0.11324,-0.7265,0.4312,2.8236,-0.0218,-0.1248,0.0248,-0.3808,0.3599,-0.5891,0.6057,0.9004,0.0],[0.21676,0.11746,-0.713,0.4225,2.8227,-0.0224,-0.1259,0.0259,-0.3814,0.3614,-0.5905,0.6076,0.9004,0.0],[0.21993,0.12167,-0.6989,0.4142,2.822,-0.023,-0.127,0.027,-0.382,0.3629,-0.5919,0.6095,0.9004,0.0],[0.2231,0.1259,-0.6842,0.4064,2.8216,-0.0234,-0.128,0.028,-0.3825,0.3643,-0.5933,0.6113,0.9004,0.0],[0.22628,0.13012,-0.6688,0.3991,2.8215,-0.0237,-0.1289,0.0289,-0.383,0.3657,-0.5946,0.6131,0.9004,0.0],[0.22946,0.13434,-0.6528,0.3923,2.8217,-0.024,-0.1298,0.0298,-0.3834,0.3671,-0.5958,0.6148,0.9004,0.0],[0.23263,0.13857,-0.6357,0.3859,2.8223,-0.0241,-0.1306,0.0306,-0.3838,0.3685,-0.597,0.6164,0.9004,0.0],[0.2358,0.14278,-0.6166,0.3794,2.823,-0.0241,-0.1315,0.0314,-0.3842,0.37,-0.5983,0.6181,0.9004,0.0],[0.23896,0.14698,-0.5958,0.3728,2.8239,-0.0241,-0.1323,0.0322,-0.3846,0.3715,-0.5996,0.6199,0.9004,0.0],[0.24211,0.15117,-0.5733,0.366,2.8248,-0.024,-0.1332,0.0331,-0.385,0.3731,-0.601,0.6218,0.9004,0.0],[0.24526,0.15536,-0.5494,0.3593,2.8257,-0.0238,-0.1341,0.0339,-0.3857,0.3748,-0.6026,0.6239,0.9004,0.0],[0.24839,0.15953,-0.5242,0.3524,2.8266,-0.0236,-0.1351,0.0347,-0.3863,0.3765,-0.6042,0.6261,0.9004,0.0],[0.25153,0.16369,-0.4979,0.3456,2.8274,-0.0233,-0.136,0.0356,-0.3868,0.3782,-0.6058,0.6282,0.9004,0.0],[0.25465,0.16785,-0.4706,0.3388,2.8281,-0.023,-0.1369,0.0364,-0.3874,0.38,-0.6073,0.6304,0.9004,0.0],[0.25778,0.17201,-0.4426,0.332,2.8287,-0.0226,-0.1379,0.0372,-0.3879,0.3818,-0.6088,0.6326,0.9004,0.0],[0.2609,0.17616,-0.4139,0.3253,2.8291,-0.0222,-0.1388,0.038,-0.3883,0.3836,-0.6103,0.6347,0.9004,0.0],[0.26402,0.1803,-0.3848,0.3187,2.8293,-0.0218,-0.1397,0.0388,-0.3887,0.3854,-0.6117,0.6368,0.9004,0.0],[0.26713,0.18445,-0.3554,0.3122,2.8293,-0.0213,-0.1406,0.0396,-0.389,0.3871,-0.613,0.6388,0.9004,0.0],[0.27025,0.18859,-0.3258,0.3058,2.8291,-0.0208,-0.1415,0.0404,-0.3893,0.3889,-0.6143,0.6408,0.9004,0.0],[0.27337,0.19274,-0.2962,0.2995,2.8287,-0.0203,-0.1424,0.0412,-0.3894,0.3906,-0.6154,0.6427,0.9004,0.0],[0.27649,0.19689,-0.2668,0.2935,2.8281,-0.0197,-0.1432,0.0419,-0.3896,0.3922,-0.6165,0.6444,0.9004,0.0],[0.27961,0.20104,-0.2376,0.2876,2.8273,-0.0192,-0.144,0.0427,-0.3897,0.3938,-0.6175,0.6461,0.9004,0.0],[0.28273,0.20519,-0.2089,0.2819,2.8263,-0.0186,-0.1448,0.0434,-0.3897,0.3953,-0.6184,0.6477,0.9004,0.0],[0.28586,0.20935,-0.1808,0.2765,2.8251,-0.018,-0.1455,0.0441,-0.3897,0.3967,-0.6192,0.6491,0.9004,0.0],[0.28899,0.21351,-0.1534,0.2714,2.8239,-0.0174,-0.1463,0.0448,-0.3896,0.3981,-0.62,0.6504,0.9004,0.0],[0.29213,0.21769,-0.1269,0.2665,2.8226,-0.0168,-0.1469,0.0454,-0.3896,0.3993,-0.6209,0.6516,0.9004,0.0],[0.29527,0.22187,-0.1015,0.2619,2.8212,-0.0162,-0.1475,0.0461,-0.3897,0.4005,-0.6217,0.6528,0.9004,0.0],[0.29843,0.22607,-0.0772,0.2577,2.8198,-0.0156,-0.1481,0.0467,-0.3896,0.4016,-0.6223,0.6538,0.9004,0.0],[0.30159,0.23027,-0.0544,0.2538,2.8185,-0.015,-0.1486,0.0473,-0.3896,0.4025,-0.6228,0.6547,0.9004,0.0],[0.30476,0.23449,-0.033,0.2503,2.8172,-0.0144,-0.149,0.0478,-0.3895,0.4033,-0.6233,0.6555,0.9004,0.0],[0.30795,0.23873,-0.0133,0.2472,2.8162,-0.0139,-0.1494,0.0483,-0.3893,0.4041,-0.6236,0.656,0.9004,0.0],[0.31114,0.24298,0.0046,0.2446,2.8153,-0.0134,-0.1496,0.0488,-0.3891,0.4047,-0.6239,0.6565,0.9004,0.0],[0.31435,0.24725,0.0204,0.2424,2.8147,-0.0128,-0.1498,0.0493,-0.389,0.4051,-0.624,0.6568,0.9004,0.0],[0.31758,0.25154,0.034,0.2407,2.8145,-0.0124,-0.15,0.0497,-0.3887,0.4054,-0.624,0.6569,0.9004,0.0],[0.32082,0.25585,0.0452,0.2395,2.8147,-0.0119,-0.15,0.0501,-0.3885,0.4055,-0.6239,0.6569,0.9004,0.0],[0.32407,0.26017,0.0541,0.2392,2.8164,-0.0115,-0.1499,0.0504,-0.3881,0.4054,-0.6234,0.6564,0.9004,0.0],[0.32731,0.26448,0.061,0.2399,2.8201,-0.011,-0.1496,0.0507,-0.3875,0.4048,-0.6226,0.6554,0.9004,0.0],[0.33054,0.26878,0.066,0.2414,2.8257,-0.0105,-0.1493,0.0509,-0.3867,0.4039,-0.6212,0.654,0.9004,0.0],[0.33376,0.27305,0.0691,0.2438,2.8328,-0.01,-0.1488,0.0511,-0.3858,0.4027,-0.6196,0.6521,0.9004,0.0],[0.33696,0.27731,0.0706,0.2469,2.8415,-0.0094,-0.1482,0.0512,-0.3847,0.4011,-0.6176,0.6499,0.9004,0.0],[0.34014,0.28154,0.0707,0.2506,2.8514,-0.0089,-0.1475,0.0513,-0.3835,0.3994,-0.6154,0.6474,0.9004,0.0],[0.34332,0.28576,0.0693,0.2549,2.8626,-0.0083,-0.1467,0.0514,-0.3822,0.3974,-0.613,0.6445,0.9004,0.0],[0.34648,0.28997,0.0668,0.2598,2.8748,-0.0078,-0.1459,0.0515,-0.3808,0.3953,-0.6103,0.6415,0.9004,0.0],[0.34963,0.29416,0.0631,0.2651,2.8878,-0.0072,-0.145,0.0515,-0.3793,0.393,-0.6075,0.6382,0.9004,0.0],[0.35277,0.29834,0.0583,0.2708,2.9016,-0.0067,-0.144,0.0515,-0.3778,0.3906,-0.6045,0.6348,0.9004,0.0],[0.35591,0.30251,0.0527,0.2768,2.916,-0.0061,-0.143,0.0514,-0.3762,0.3881,-0.6015,0.6313,0.9004,0.0],[0.35904,0.30667,0.0463,0.2832,2.9309,-0.0055,-0.142,0.0514,-0.3746,0.3856,-0.5984,0.6277,0.9004,0.0],[0.36217,0.31083,0.0392,0.2897,2.9461,-0.005,-0.141,0.0513,-0.3729,0.383,-0.5952,0.624,0.9004,0.0],[0.36529,0.31499,0.0315,0.2963,2.9614,-0.0045,-0.14,0.0512,-0.3713,0.3805,-0.5921,0.6204,0.9004,0.0],[0.36842,0.31915,0.0234,0.3031,2.9768,-0.004,-0.1389,0.0512,-0.3696,0.3779,-0.5889,0.6168,0.9004,0.0],[0.37155,0.32332,0.015,0.3098,2.9921,-0.0035,-0.1379,0.0511,-0.368,0.3754,-0.5858,0.6132,0.9004,0.0],[0.37469,0.32749,0.0063,0.3165,3.0071,-0.003,-0.1369,0.0509,-0.3664,0.3729,-0.5828,0.6097,0.9004,0.0],[0.37783,0.33166,-0.0024,0.3231,3.0217,-0.0025,-0.1359,0.0508,-0.3649,0.3706,-0.5799,0.6063,0.9004,0.0],[0.38097,0.33585,-0.0111,0.3295,3.0358,-0.0021,-0.1349,0.0507,-0.3634,0.3683,-0.5771,0.6031,0.9004,0.0],[0.38413,0.34004,-0.0196,0.3356,3.0492,-0.0017,-0.134,0.0506,-0.362,0.3662,-0.5745,0.6001,0.9004,0.0],[0.3873,0.34425,-0.0278,0.3414,3.0617,-0.0013,-0.1332,0.0505,-0.3607,0.3642,-0.572,0.5972,0.9004,0.0],[0.39047,0.34848,-0.0354,0.3467,3.0731,-0.001,-0.1324,0.0504,-0.3595,0.3624,-0.5698,0.5947,0.9004,0.0],[0.39367,0.35273,-0.0424,0.3514,3.0833,-0.0007,-0.1318,0.0503,-0.3585,0.3609,-0.5678,0.5924,0.9004,0.0],[0.39687,0.35699,-0.0486,0.3556,3.0922,-0.0005,-0.1312,0.0502,-0.3576,0.3595,-0.5661,0.5904,0.9004,0.0],[0.4001,0.36128,-0.0537,0.359,3.0995,-0.0003,-0.1307,0.0501,-0.3568,0.3584,-0.5647,0.5888,0.9004,0.0],[0.40334,0.3656,-0.0577,0.3616,3.1049,-0.0001,-0.1303,0.0501,-0.3563,0.3575,-0.5637,0.5876,0.9004,0.0],[0.4067,0.36993,-0.0602,0.3633,3.1085,-0.0,-0.1301,0.05,-0.3559,0.357,-0.563,0.5868,0.9004,0.0],[0.41032,0.37427,-0.0612,0.3639,3.1098,-0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865,0.9004,0.0],[0.41427,0.3786,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865,0.9004,0.0],[0.41864,0.3829,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865,0.9004,0.0],[0.4236,0.38713,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865,0.9004,0.0],[0.42946,0.39128,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865,0.9004,0.0],[0.43707,0.39526,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865,0.9004,0.0],[0.45247,0.3985,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865,0.9004,0.0],[0.7285,0.3985,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865,0.9004,0.0],[0.73967,0.40756,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865,0.9004,0.0],[0.74477,0.41772,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865,0.9004,0.0],[0.74869,0.42808,-0.0612,0.3639,3.1098,0.0,-0.13,0.05,-0.3558,0.3568,-0.5628,0.5865,0.9004,0.0],[0.75199,0.43855,-0.062,0.3638,3.1093,0.0,-0.13,0.05,-0.3559,0.3568,-0.5629,0.5866,0.9004,0.0],[0.75488,0.44901,-0.0709,0.3624,3.1041,0.0002,-0.1303,0.05,-0.3568,0.3571,-0.5638,0.5877,0.9004,0.0],[0.75764,0.45939,-0.0886,0.3596,3.0934,0.0005,-0.1309,0.05,-0.3586,0.3578,-0.5657,0.5898,0.9004,0.0],[0.76037,0.4697,-0.1134,0.3557,3.0782,0.0009,-0.1317,0.05,-0.3611,0.3587,-0.5683,0.5927,0.9004,0.0],[0.76309,0.47995,-0.1437,0.3507,3.059,0.0014,-0.1327,0.05,-0.3643,0.3598,-0.5716,0.5963,0.9004,0.0],[0.7658,0.49014,-0.1781,0.3449,3.0366,0.0021,-0.1338,0.05,-0.3681,0.361,-0.5754,0.6005,0.9004,0.0],[0.76849,0.50029,-0.2152,0.3385,3.0115,0.0028,-0.1352,0.05,-0.3722,0.3623,-0.5797,0.6049,0.9004,0.0],[0.77117,0.51042,-0.2536,0.3317,2.9844,0.0036,-0.1366,0.05,-0.3766,0.3636,-0.5842,0.6096,0.9004,0.0],[0.77385,0.52052,-0.2922,0.3245,2.956,0.0044,-0.1381,0.05,-0.3812,0.3649,-0.5889,0.6145,0.9004,0.0],[0.77653,0.53062,-0.3299,0.3171,2.9269,0.0053,-0.1396,0.05,-0.386,0.3661,-0.5936,0.6193,0.9004,0.0],[0.77921,0.54071,-0.3657,0.3098,2.898,0.0062,-0.1411,0.05,-0.3906,0.3672,-0.5983,0.6241,0.9004,0.0],[0.78189,0.55083,-0.3986,0.3025,2.8699,0.0071,-0.1427,0.05,-0.3952,0.3683,-0.6027,0.6288,0.9004,0.0],[0.78458,0.56097,-0.4277,0.2954,2.8435,0.008,-0.1442,0.05,-0.3995,0.3693,-0.6069,0.6332,0.9004,0.0],[0.78728,0.57114,-0.4521,0.2887,2.8196,0.0088,-0.1456,0.05,-0.4035,0.3702,-0.6107,0.6372,0.9004,0.0],[0.78999,0.58137,-0.4709,0.2825,2.799,0.0097,-0.1469,0.05,-0.407,0.3711,-0.6141,0.6408,0.9004,0.0],[0.79272,0.59166,-0.4833,0.2769,2.7827,0.0105,-0.1481,0.05,-0.4098,0.3718,-0.6169,0.6439,0.9004,0.0],[0.79547,0.60203,-0.4883,0.2721,2.7716,0.0112,-0.1491,0.05,-0.4119,0.3726,-0.619,0.6463,0.9004,0.0],[0.79825,0.61248,-0.4847,0.2681,2.7667,0.0119,-0.1498,0.05,-0.4131,0.3732,-0.6204,0.6479,0.9004,0.0],[0.80101,0.62292,-0.4714,0.2649,2.7672,0.0124,-0.1504,0.05,-0.4135,0.374,-0.6211,0.649,0.9004,0.0],[0.80377,0.6333,-0.449,0.2615,2.7696,0.013,-0.1509,0.05,-0.4136,0.3752,-0.6219,0.6503,0.9004,0.0],[0.80651,0.64362,-0.4183,0.258,2.7732,0.0136,-0.1513,0.05,-0.4135,0.3767,-0.6228,0.6517,0.9004,0.0],[0.80923,0.65389,-0.3806,0.2544,2.7776,0.0142,-0.1516,0.05,-0.4131,0.3786,-0.6238,0.6533,0.9004,0.0],[0.81194,0.66412,-0.3368,0.2508,2.7825,0.0148,-0.1518,0.05,-0.4125,0.3807,-0.6246,0.6547,0.9004,0.0],[0.81465,0.6743,-0.2878,0.2471,2.7873,0.0154,-0.152,0.05,-0.4117,0.3829,-0.6254,0.6562,0.9004,0.0],[0.81734,0.68446,-0.2346,0.2434,2.7918,0.0159,-0.152,0.05,-0.4105,0.3853,-0.626,0.6574,0.9004,0.0],[0.82002,0.69458,-0.1781,0.2398,2.7955,0.0165,-0.1521,0.05,-0.4091,0.3876,-0.6264,0.6586,0.9004,0.0],[0.82271,0.70469,-0.1193,0.2362,2.7984,0.017,-0.152,0.05,-0.4077,0.3899,-0.627,0.6595,0.9004,0.0],[0.82538,0.71479,-0.059,0.2327,2.8002,0.0175,-0.152,0.05,-0.4063,0.3921,-0.6274,0.6603,0.9004,0.0],[0.82806,0.72488,0.0018,0.2293,2.8007,0.0179,-0.1519,0.05,-0.4046,0.3942,-0.6276,0.6608,0.9004,0.0],[0.83074,0.73498,0.0624,0.2261,2.8,0.0184,-0.1517,0.05,-0.4027,0.3961,-0.6276,0.6609,0.9004,0.0],[0.83342,0.74508,0.1217,0.223,2.7981,0.0188,-0.1515,0.05,-0.4007,0.3978,-0.6272,0.6608,0.9004,0.0],[0.8361,0.7552,0.1789,0.2201,2.7952,0.0191,-0.1513,0.05,-0.3986,0.3993,-0.6269,0.6601,0.9004,0.0],[0.83879,0.76534,0.233,0.2174,2.7914,0.0194,-0.1511,0.05,-0.3965,0.4005,-0.6264,0.6591,0.9004,0.0],[0.84149,0.77551,0.2831,0.215,2.787,0.0197,-0.1508,0.05,-0.3943,0.4016,-0.6257,0.658,0.9004,0.0],[0.8442,0.78572,0.3284,0.2129,2.7822,0.0198,-0.1506,0.05,-0.3923,0.4024,-0.625,0.6568,0.9004,0.0],[0.84692,0.79598,0.3678,0.2111,2.7776,0.02,-0.1503,0.05,-0.3904,0.4034,-0.6244,0.6559,0.9004,0.0],[0.84965,0.80629,0.4004,0.2097,2.7734,0.02,-0.15,0.05,-0.3888,0.4046,-0.6243,0.6554,0.9004,0.0],[0.8524,0.81664,0.4273,0.2089,2.7717,0.0199,-0.1497,0.05,-0.3871,0.4053,-0.6236,0.6544,0.9004,0.0],[0.85514,0.82697,0.4518,0.2091,2.7749,0.0198,-0.1493,0.05,-0.3849,0.4051,-0.6219,0.6523,0.9004,0.0],[0.85788,0.83728,0.4741,0.2102,2.7825,0.0195,-0.1488,0.05,-0.3822,0.4042,-0.6192,0.6492,0.9004,0.0],[0.8606,0.84756,0.4944,0.2122,2.7939,0.0191,-0.1482,0.05,-0.3791,0.4028,-0.6158,0.6454,0.9004,0.0],[0.86332,0.85782,0.5128,0.2148,2.8088,0.0186,-0.1476,0.05,-0.3758,0.4008,-0.6117,0.6409,0.9004,0.0],[0.86604,0.86807,0.5295,0.2179,2.8265,0.0181,-0.1469,0.05,-0.3723,0.3983,-0.6071,0.6358,0.9004,0.0],[0.86876,0.8783,0.5447,0.2216,2.8466,0.0176,-0.1462,0.05,-0.3687,0.3955,-0.6022,0.6304,0.9004,0.0],[0.87147,0.88853,0.5583,0.2256,2.8685,0.0169,-0.1455,0.05,-0.365,0.3925,-0.5971,0.6248,0.9004,0.0],[0.87418,0.89875,0.5704,0.2299,2.8917,0.0163,-0.1447,0.05,-0.3614,0.3894,-0.5918,0.6191,0.9004,0.0],[0.8769,0.90898,0.5812,0.2344,2.9157,0.0157,-0.144,0.05,-0.3578,0.3862,-0.5866,0.6134,0.9004,0.0],[0.87961,0.91922,0.5906,0.2389,2.9399,0.015,-0.1433,0.05,-0.3544,0.383,-0.5815,0.6079,0.9004,0.0],[0.88233,0.92947,0.5987,0.2433,2.9637,0.0144,-0.1426,0.05,-0.3511,0.38,-0.5766,0.6026,0.9004,0.0],[0.88506,0.93975,0.6055,0.2476,2.9865,0.0139,-0.142,0.05,-0.3482,0.377,-0.572,0.5977,0.9004,0.0],[0.88779,0.95005,0.6112,0.2515,3.0075,0.0133,-0.1414,0.05,-0.3455,0.3744,-0.568,0.5933,0.9004,0.0],[0.89066,0.96037,0.6156,0.255,3.0262,0.0129,-0.1409,0.05,-0.3433,0.3721,-0.5644,0.5894,0.9004,0.0],[0.89392,0.97066,0.6189,0.2579,3.0417,0.0125,-0.1405,0.05,-0.3414,0.3702,-0.5615,0.5863,0.9004,0.0],[0.8978,0.98089,0.6211,0.2601,3.0533,0.0122,-0.1402,0.05,-0.34,0.3688,-0.5593,0.584,0.9004,0.0],[0.90286,0.99096,0.6223,0.2615,3.0604,0.0121,-0.1401,0.05,-0.3392,0.368,-0.558,0.5826,0.9004,0.0],[0.91402,1.0,0.6227,0.2619,3.0626,0.012,-0.14,0.05,-0.339,0.3677,-0.5576,0.5822,0.9004,0.0],[2,1,0.558,0.5016,3.0366,0.03,-0.14,0.05,-0.348,0.3595,-0.5517,0.5893,0.9004,0.0],[2,1,0.4145,0.8124,2.9749,0.03,-0.14,0.05,-0.3538,0.3562,-0.5426,0.6025,0.9004,0.0],[2,1,0.2017,1.1574,2.8602,0.03,-0.14,0.05,-0.361,0.3504,-0.5292,0.6182,0.9004,0.0],[2,1,-0.0892,1.5133,2.6696,0.03,-0.14,0.05,-0.3712,0.3418,-0.5147,0.6353,0.9004,0.0],[2,1,-0.4752,1.8624,2.3619,0.03,-0.14,0.05,-0.3847,0.3304,-0.505,0.6485,0.9004,0.0],[2,1,-1.0312,2.186,1.8032,0.03,-0.14,0.05,-0.3896,0.2883,-0.4884,0.6051,0.9004,0.0],[2,1,-1.5888,2.4686,-0.3801,0.03,-0.14,0.05,-0.3996,0.1743,-0.4977,0.4281,0.9004,0.0]],"far":{"cols":16,"w":256,"h":413,"span":[[0.7827,1.1934],[0.7827,1.1924],[0.7827,1.1924],[0.7822,1.1924],[0.7822,1.1914],[0.7817,1.1924],[0.7812,1.1934],[0.7808,1.1865],[0.7803,1.1904],[0.7793,1.1895],[0.7783,1.1885],[0.7764,1.1904],[0.7759,1.1875],[0.7749,1.1865],[0.7744,1.1875],[0.7734,1.1855],[0.7725,1.1836],[0.771,1.1816],[0.7729,1.1846],[0.7705,1.1807],[0.7671,1.1816],[0.7656,1.1807],[0.7646,1.1787],[0.7642,1.1758],[0.7656,1.1729],[0.7617,1.1738],[0.7607,1.1709],[0.7603,1.1641],[0.7593,1.168],[0.7607,1.1641],[0.771,1.1582],[0.7583,1.1621],[0.7563,1.1592],[0.7686,1.1562],[0.7686,1.1553],[0.7671,1.1523],[0.7607,1.1494],[0.7588,1.1455],[0.7568,1.1416],[0.7705,1.1377],[0.7666,1.1357],[0.7578,1.1309],[0.752,1.1289],[0.7515,1.124],[0.7681,1.1201],[0.7666,1.1152],[0.7671,1.1133],[0.7656,1.1113],[0.7573,1.1094],[0.7456,1.1074],[0.7397,1.1055],[0.7393,1.1035],[0.7612,1.1016],[0.7568,1.0996],[0.7358,1.0986],[0.7598,1.0967],[0.752,1.0957],[0.7393,1.0947],[0.7378,1.0938],[0.7363,1.0928],[0.7383,1.0928],[0.7397,1.0928],[0.7334,1.0918],[0.7344,1.0908],[0.7349,1.0908],[0.7358,1.0908],[0.7363,1.0898],[0.7417,1.0898],[0.7402,1.0898],[0.7515,1.0889],[0.7598,1.0889],[0.7612,1.0879],[0.7627,1.0879],[0.7607,1.0879],[0.7632,1.0869],[0.7646,1.0869],[0.7461,1.0859],[0.7476,1.0859],[0.751,1.085],[0.7529,1.085],[0.7656,1.085],[0.7725,1.085],[0.7739,1.084],[0.7749,1.084],[0.7744,1.084],[0.7764,1.083],[0.7769,1.083],[0.7783,1.083],[0.7803,1.083],[0.7788,1.083],[0.7788,1.083],[0.7788,1.083],[0.7788,1.083],[0.7788,1.083],[0.7788,1.083],[0.7788,1.082],[0.7788,1.082],[0.7788,1.082],[0.7788,1.082],[0.7788,1.082],[0.7808,1.082],[0.7769,1.082],[0.7764,1.082],[0.7783,1.083],[0.7773,1.083],[0.7798,1.0889],[0.7749,1.0947],[0.7749,1.1006],[0.7725,1.1055],[0.748,1.1113],[0.7705,1.1182],[0.769,1.125],[0.7778,1.125],[0.7769,1.1338],[0.7598,1.1367],[0.7603,1.1406],[0.7593,1.1426],[0.7588,1.1426],[0.7578,1.1426],[0.7725,1.1387],[0.7578,1.1348],[0.7476,1.1299],[0.7437,1.124],[0.7607,1.1123],[0.7651,1.1094],[0.7671,1.0967],[0.7407,1.0928],[0.7368,1.0908],[0.7549,1.0938],[0.7539,1.0986],[0.7515,1.1035],[0.75,1.1084],[0.7485,1.1133],[0.7476,1.1182],[0.7456,1.123],[0.7456,1.127],[0.7432,1.1309],[0.7432,1.1318],[0.7432,1.1328],[0.7432,1.1328],[0.7441,1.1299],[0.7451,1.1318],[0.7461,1.1328],[0.7476,1.1328],[0.749,1.1338],[0.7505,1.1338],[0.752,1.1318],[0.7534,1.1318],[0.7554,1.1309],[0.7568,1.1299],[0.7578,1.1299],[0.7603,1.1289],[0.7612,1.1279],[0.7617,1.1279],[0.7612,1.127],[0.7622,1.127],[0.7554,1.1172],[0.7744,1.1094],[0.7783,1.0957],[0.7998,1.0938],[0.8125,1.1309],[0.8486,1.2012],[0.8701,1.415]]}}`)},tower:{m:78,wide:JSON.parse(`{"n":[144,88],"ar":1.77778,"fx":0.64,"d":3.65,"pitch":[0.2522,0.3533,0.4668,0.5876,0.7223,0.8592,1.0037],"frames":[[0.10405,0.0,-1.2426,1.2583,3.3012,0.0,0.32,0.0,-0.4659,0.4611,-0.2991,0.2224,1.2245,0.0],[0.11649,0.00275,-1.2425,1.2582,3.3012,0.0,0.32,0.0,-0.4659,0.4611,-0.2991,0.2224,1.2245,0.0],[0.12258,0.00611,-1.2419,1.2578,3.3011,0.0001,0.3199,0.0,-0.4659,0.4611,-0.2991,0.2224,1.2245,0.0],[0.12727,0.00959,-1.241,1.257,3.301,0.0001,0.3198,0.0,-0.4659,0.4612,-0.299,0.2225,1.2245,0.0],[0.13124,0.01315,-1.2397,1.2558,3.3009,0.0002,0.3197,0.0,-0.466,0.4612,-0.299,0.2225,1.2245,0.0],[0.13473,0.01674,-1.2378,1.2542,3.3006,0.0004,0.3195,0.0,-0.4661,0.4612,-0.299,0.2226,1.2245,0.0],[0.13789,0.02037,-1.2356,1.2523,3.3004,0.0006,0.3192,0.0,-0.4662,0.4612,-0.299,0.2227,1.2245,0.0],[0.14079,0.02401,-1.2329,1.2501,3.3001,0.0008,0.319,0.0,-0.4663,0.4612,-0.2989,0.2228,1.2245,0.0],[0.1435,0.02768,-1.2297,1.2475,3.2998,0.001,0.3186,0.0,-0.4664,0.4613,-0.2989,0.2229,1.2245,0.0],[0.14603,0.03135,-1.2261,1.2446,3.2994,0.0013,0.3183,0.0,-0.4665,0.4613,-0.2988,0.223,1.2245,0.0],[0.14843,0.03504,-1.2221,1.2414,3.299,0.0016,0.3179,0.0,-0.4667,0.4613,-0.2988,0.2232,1.2245,0.0],[0.15072,0.03874,-1.2176,1.238,3.2986,0.0019,0.3174,0.0,-0.4668,0.4614,-0.2987,0.2234,1.2245,0.0],[0.1529,0.04244,-1.2127,1.2342,3.2982,0.0022,0.317,0.0,-0.467,0.4614,-0.2987,0.2236,1.2245,0.0],[0.15503,0.04615,-1.2074,1.2303,3.2977,0.0026,0.3165,0.0,-0.4672,0.4615,-0.2986,0.2238,1.2245,0.0],[0.15717,0.04985,-1.2016,1.226,3.2972,0.003,0.316,0.0,-0.4674,0.4615,-0.2985,0.224,1.2245,0.0],[0.1593,0.05356,-1.1955,1.2216,3.2967,0.0034,0.3154,0.0,-0.4676,0.4616,-0.2985,0.2242,1.2245,0.0],[0.16143,0.05726,-1.1889,1.217,3.2962,0.0038,0.3149,0.0,-0.4678,0.4617,-0.2984,0.2245,1.2245,0.0],[0.16356,0.06096,-1.1819,1.2122,3.2957,0.0043,0.3143,0.0,-0.4681,0.4618,-0.2984,0.2247,1.2245,0.0],[0.1657,0.06465,-1.1746,1.2072,3.2952,0.0048,0.3137,0.0,-0.4684,0.4619,-0.2983,0.225,1.2245,0.0],[0.16782,0.06835,-1.1668,1.2021,3.2947,0.0052,0.3131,0.0,-0.4686,0.462,-0.2982,0.2252,1.2245,0.0],[0.16995,0.07204,-1.1587,1.1969,3.2942,0.0057,0.3125,0.0,-0.4689,0.4621,-0.2982,0.2255,1.2245,0.0],[0.17208,0.07573,-1.1501,1.1916,3.2937,0.0063,0.3119,0.0,-0.4692,0.4622,-0.2981,0.2258,1.2245,0.0],[0.17421,0.07942,-1.1413,1.1861,3.2931,0.0068,0.3112,0.0,-0.4695,0.4623,-0.2981,0.2261,1.2245,0.0],[0.17633,0.08311,-1.132,1.1806,3.2926,0.0073,0.3106,0.0,-0.4697,0.4625,-0.298,0.2264,1.2245,0.0],[0.17846,0.0868,-1.1223,1.175,3.2921,0.0078,0.3099,0.0,-0.47,0.4627,-0.2979,0.2267,1.2245,0.0],[0.18058,0.09049,-1.1124,1.1693,3.2917,0.0084,0.3093,0.0,-0.4703,0.4628,-0.2979,0.227,1.2245,0.0],[0.18271,0.09417,-1.102,1.1636,3.2912,0.0089,0.3087,0.0,-0.4706,0.463,-0.2979,0.2273,1.2245,0.0],[0.18483,0.09786,-1.0913,1.1579,3.2907,0.0095,0.308,0.0,-0.4709,0.4632,-0.2978,0.2276,1.2245,0.0],[0.18695,0.10154,-1.0802,1.1522,3.2903,0.0101,0.3074,0.0,-0.4712,0.4634,-0.2978,0.2279,1.2245,0.0],[0.18907,0.10522,-1.0688,1.1465,3.2898,0.0106,0.3068,0.0,-0.4715,0.4636,-0.2977,0.2283,1.2245,0.0],[0.19119,0.1089,-1.0571,1.1408,3.2894,0.0112,0.3062,0.0,-0.4718,0.4638,-0.2977,0.2286,1.2245,0.0],[0.19331,0.11258,-1.045,1.1351,3.289,0.0117,0.3056,0.0,-0.4721,0.464,-0.2977,0.2289,1.2245,0.0],[0.19543,0.11625,-1.0327,1.1295,3.2887,0.0123,0.305,0.0,-0.4724,0.4642,-0.2976,0.2292,1.2245,0.0],[0.19755,0.11993,-1.0199,1.1239,3.2883,0.0128,0.3045,0.0,-0.4727,0.4645,-0.2976,0.2295,1.2245,0.0],[0.19967,0.12361,-1.0069,1.1185,3.288,0.0134,0.3039,0.0,-0.473,0.4647,-0.2976,0.2299,1.2245,0.0],[0.20178,0.12728,-0.9935,1.1131,3.2877,0.0139,0.3034,0.0,-0.4733,0.465,-0.2976,0.2302,1.2245,0.0],[0.2039,0.13095,-0.9799,1.1078,3.2874,0.0145,0.303,0.0,-0.4737,0.4652,-0.2977,0.2305,1.2245,0.0],[0.20602,0.13463,-0.9659,1.1027,3.2872,0.015,0.3025,0.0,-0.4742,0.4653,-0.2977,0.2308,1.2245,0.0],[0.20813,0.1383,-0.9516,1.0977,3.287,0.0155,0.3021,0.0,-0.4747,0.4654,-0.2977,0.2311,1.2245,0.0],[0.21025,0.14197,-0.937,1.0928,3.2868,0.016,0.3017,0.0,-0.4752,0.4656,-0.2977,0.2314,1.2245,0.0],[0.21236,0.14564,-0.9222,1.0881,3.2867,0.0165,0.3013,0.0,-0.4756,0.4657,-0.2978,0.2317,1.2245,0.0],[0.21448,0.14931,-0.907,1.0836,3.2866,0.017,0.301,0.0,-0.4761,0.466,-0.2979,0.232,1.2245,0.0],[0.21659,0.15298,-0.8916,1.0793,3.2865,0.0175,0.3007,0.0,-0.4766,0.4662,-0.298,0.2323,1.2245,0.0],[0.2187,0.15664,-0.8758,1.0752,3.2864,0.0179,0.3005,0.0,-0.4771,0.4664,-0.2982,0.2326,1.2245,0.0],[0.22082,0.16031,-0.8598,1.0713,3.2864,0.0183,0.3003,0.0,-0.4777,0.4667,-0.2983,0.2329,1.2245,0.0],[0.22293,0.16398,-0.8435,1.0676,3.2865,0.0187,0.3001,0.0,-0.4783,0.467,-0.2984,0.2333,1.2245,0.0],[0.22504,0.16764,-0.8269,1.0642,3.2866,0.0191,0.3,0.0,-0.4789,0.4672,-0.2986,0.2336,1.2245,0.0],[0.22715,0.17131,-0.8101,1.061,3.2867,0.0195,0.3,0.0,-0.4794,0.4675,-0.2988,0.2339,1.2245,0.0],[0.22927,0.17497,-0.793,1.0581,3.2868,0.0198,0.3,0.0,-0.48,0.4678,-0.299,0.2341,1.2245,0.0],[0.23138,0.17863,-0.7755,1.0554,3.287,0.0202,0.3,0.0,-0.4806,0.4681,-0.2992,0.2344,1.2245,0.0],[0.23348,0.18229,-0.7566,1.0528,3.2872,0.0205,0.3001,0.0,-0.4811,0.4685,-0.2995,0.2347,1.2245,0.0],[0.23559,0.18594,-0.7364,1.0502,3.2872,0.0208,0.3003,0.0,-0.4817,0.4689,-0.2997,0.2349,1.2245,0.0],[0.23769,0.18959,-0.7148,1.0477,3.2872,0.0212,0.3005,0.0,-0.4824,0.4693,-0.3001,0.2352,1.2245,0.0],[0.23978,0.19322,-0.6921,1.0452,3.287,0.0216,0.3007,0.0,-0.4831,0.4697,-0.3004,0.2355,1.2245,0.0],[0.24188,0.19686,-0.6683,1.0427,3.2866,0.0219,0.301,0.0,-0.4838,0.4701,-0.3007,0.2358,1.2245,0.0],[0.24397,0.20049,-0.6434,1.0403,3.2861,0.0223,0.3013,0.0,-0.4845,0.4706,-0.3011,0.2361,1.2245,0.0],[0.24606,0.20412,-0.6177,1.0379,3.2854,0.0227,0.3017,0.0,-0.4853,0.471,-0.3015,0.2364,1.2245,0.0],[0.24815,0.20774,-0.5911,1.0356,3.2845,0.0231,0.302,0.0,-0.4861,0.4715,-0.3019,0.2368,1.2245,0.0],[0.25023,0.21136,-0.5638,1.0333,3.2834,0.0235,0.3024,0.0,-0.4869,0.472,-0.3023,0.2371,1.2245,0.0],[0.25232,0.21497,-0.5358,1.0311,3.2821,0.0239,0.3029,0.0,-0.4877,0.4725,-0.3027,0.2374,1.2245,0.0],[0.2544,0.21858,-0.5073,1.0289,3.2805,0.0242,0.3033,0.0,-0.4886,0.4731,-0.3032,0.2377,1.2245,0.0],[0.25648,0.22219,-0.4783,1.0268,3.2786,0.0246,0.3038,0.0,-0.4898,0.474,-0.3041,0.2381,1.2245,0.0],[0.25856,0.2258,-0.4489,1.0247,3.2765,0.025,0.3044,0.0,-0.4909,0.4749,-0.3049,0.2384,1.2245,0.0],[0.26063,0.22941,-0.4192,1.0227,3.2742,0.0254,0.3049,0.0,-0.4922,0.4757,-0.3057,0.2387,1.2245,0.0],[0.26271,0.23301,-0.3894,1.0208,3.2716,0.0258,0.3054,0.0,-0.4933,0.4766,-0.3065,0.2391,1.2245,0.0],[0.26479,0.23661,-0.3593,1.0189,3.2687,0.0262,0.306,0.0,-0.4945,0.4775,-0.3074,0.2394,1.2245,0.0],[0.26686,0.24021,-0.3293,1.0171,3.2656,0.0265,0.3066,0.0,-0.4956,0.4784,-0.3082,0.2397,1.2245,0.0],[0.26894,0.24381,-0.2992,1.0153,3.2623,0.0269,0.3072,0.0,-0.4968,0.4792,-0.3089,0.24,1.2245,0.0],[0.27101,0.24742,-0.2693,1.0136,3.2587,0.0273,0.3078,0.0,-0.498,0.48,-0.3097,0.2403,1.2245,0.0],[0.27309,0.25102,-0.2395,1.012,3.2549,0.0276,0.3084,0.0,-0.499,0.4808,-0.3105,0.2407,1.2245,0.0],[0.27516,0.25462,-0.21,1.0105,3.2509,0.0279,0.309,0.0,-0.5001,0.4817,-0.3112,0.241,1.2245,0.0],[0.27724,0.25822,-0.1809,1.009,3.2467,0.0283,0.3096,0.0,-0.5011,0.4825,-0.312,0.2413,1.2245,0.0],[0.27931,0.26182,-0.1521,1.0076,3.2424,0.0286,0.3103,0.0,-0.5027,0.4838,-0.3133,0.2416,1.2245,0.0],[0.28139,0.26543,-0.1239,1.0063,3.2379,0.0288,0.3109,0.0,-0.5043,0.485,-0.3146,0.2419,1.2245,0.0],[0.28347,0.26904,-0.0962,1.005,3.2333,0.0291,0.3115,0.0,-0.5058,0.4863,-0.3159,0.2422,1.2245,0.0],[0.28555,0.27265,-0.0692,1.0038,3.2286,0.0294,0.3121,0.0,-0.5072,0.4876,-0.3171,0.2424,1.2245,0.0],[0.28763,0.27626,-0.0428,1.0027,3.2239,0.0296,0.3127,0.0,-0.5086,0.4888,-0.3183,0.2427,1.2245,0.0],[0.28972,0.27987,-0.0173,1.0017,3.2191,0.0298,0.3134,0.0,-0.51,0.49,-0.3195,0.2429,1.2245,0.0],[0.2918,0.28349,0.0074,1.0008,3.2144,0.03,0.314,0.0,-0.5113,0.4911,-0.3207,0.2432,1.2245,0.0],[0.29389,0.28712,0.0312,0.9999,3.2097,0.0302,0.3145,0.0,-0.5125,0.4921,-0.3217,0.2434,1.2245,0.0],[0.29598,0.29074,0.054,0.9992,3.205,0.0304,0.3151,0.0,-0.5138,0.4931,-0.3228,0.2436,1.2245,0.0],[0.29807,0.29438,0.0757,0.9985,3.2006,0.0305,0.3157,0.0,-0.5148,0.4941,-0.3237,0.2438,1.2245,0.0],[0.30017,0.29801,0.0963,0.9979,3.1962,0.0306,0.3162,0.0,-0.5157,0.4951,-0.3246,0.244,1.2245,0.0],[0.30226,0.30165,0.1156,0.9974,3.1921,0.0307,0.3167,0.0,-0.5167,0.4959,-0.3255,0.2441,1.2245,0.0],[0.30437,0.3053,0.1337,0.997,3.1882,0.0307,0.3172,0.0,-0.5175,0.4967,-0.3263,0.2442,1.2245,0.0],[0.30647,0.30895,0.1504,0.9967,3.1846,0.0307,0.3177,0.0,-0.5183,0.4975,-0.327,0.2443,1.2245,0.0],[0.30858,0.31261,0.1657,0.9965,3.1814,0.0307,0.3181,0.0,-0.519,0.4981,-0.3277,0.2444,1.2245,0.0],[0.31069,0.31628,0.1795,0.9964,3.1785,0.0307,0.3186,0.0,-0.5197,0.4987,-0.3284,0.2445,1.2245,0.0],[0.31281,0.31995,0.1917,0.9964,3.1761,0.0306,0.3189,0.0,-0.5201,0.4992,-0.3289,0.2445,1.2245,0.0],[0.31493,0.32364,0.2022,0.9965,3.1741,0.0305,0.3193,0.0,-0.5205,0.4997,-0.3293,0.2445,1.2245,0.0],[0.31706,0.32733,0.211,0.9967,3.1726,0.0303,0.3196,0.0,-0.5207,0.5001,-0.3297,0.2445,1.2245,0.0],[0.31919,0.33103,0.2179,0.997,3.1717,0.0301,0.3199,0.0,-0.5208,0.5003,-0.3299,0.2445,1.2245,0.0],[0.32133,0.33473,0.2228,0.9975,3.1714,0.0299,0.3201,0.0,-0.5208,0.5005,-0.3301,0.2444,1.2245,0.0],[0.32347,0.33845,0.2257,0.9983,3.1724,0.0295,0.3203,0.0,-0.5205,0.5004,-0.33,0.2442,1.2245,0.0],[0.32561,0.34217,0.2264,0.9994,3.1747,0.0292,0.3205,0.0,-0.5199,0.5001,-0.3298,0.244,1.2245,0.0],[0.32775,0.34588,0.2252,1.001,3.1781,0.0287,0.3207,0.0,-0.5191,0.4997,-0.3295,0.2436,1.2245,0.0],[0.32988,0.34958,0.2221,1.0028,3.1827,0.0282,0.3209,0.0,-0.5181,0.499,-0.329,0.2432,1.2245,0.0],[0.33201,0.35328,0.2172,1.005,3.1884,0.0276,0.321,0.0,-0.5168,0.4981,-0.3283,0.2427,1.2245,0.0],[0.33414,0.35696,0.2106,1.0074,3.195,0.027,0.3211,0.0,-0.5154,0.4971,-0.3274,0.2421,1.2245,0.0],[0.33626,0.36065,0.2025,1.0101,3.2025,0.0263,0.3212,0.0,-0.5137,0.496,-0.3265,0.2415,1.2245,0.0],[0.33838,0.36432,0.1928,1.013,3.2109,0.0255,0.3213,0.0,-0.5119,0.4947,-0.3254,0.2408,1.2245,0.0],[0.34049,0.36799,0.1818,1.0162,3.2201,0.0248,0.3214,0.0,-0.5099,0.4933,-0.3243,0.24,1.2245,0.0],[0.3426,0.37165,0.1694,1.0196,3.23,0.0239,0.3214,0.0,-0.5078,0.4918,-0.323,0.2393,1.2245,0.0],[0.3447,0.3753,0.1558,1.0232,3.2405,0.0231,0.3214,0.0,-0.5055,0.4901,-0.3216,0.2384,1.2245,0.0],[0.34681,0.37895,0.1411,1.027,3.2515,0.0222,0.3215,0.0,-0.5031,0.4885,-0.3202,0.2376,1.2245,0.0],[0.34891,0.3826,0.1253,1.0309,3.263,0.0213,0.3215,0.0,-0.5007,0.4867,-0.3187,0.2367,1.2245,0.0],[0.35101,0.38624,0.1085,1.035,3.275,0.0204,0.3215,0.0,-0.4982,0.4848,-0.3172,0.2358,1.2245,0.0],[0.3531,0.38987,0.0908,1.0392,3.2873,0.0194,0.3215,0.0,-0.4956,0.483,-0.3156,0.2348,1.2245,0.0],[0.3552,0.39351,0.0723,1.0436,3.2999,0.0185,0.3215,0.0,-0.493,0.481,-0.314,0.2339,1.2245,0.0],[0.35729,0.39714,0.0531,1.048,3.3127,0.0175,0.3214,0.0,-0.4904,0.479,-0.3123,0.233,1.2245,0.0],[0.35938,0.40077,0.0333,1.0525,3.3257,0.0165,0.3214,0.0,-0.4877,0.477,-0.3107,0.232,1.2245,0.0],[0.36147,0.4044,0.0129,1.0571,3.3387,0.0155,0.3213,0.0,-0.485,0.4751,-0.3089,0.2311,1.2245,0.0],[0.36356,0.40803,-0.0079,1.0618,3.3518,0.0145,0.3213,0.0,-0.4823,0.473,-0.3072,0.2301,1.2245,0.0],[0.36565,0.41166,-0.0291,1.0665,3.3649,0.0135,0.3212,0.0,-0.4795,0.471,-0.3055,0.2291,1.2245,0.0],[0.36774,0.41529,-0.0506,1.0711,3.3779,0.0125,0.3212,0.0,-0.4768,0.4689,-0.3038,0.2282,1.2245,0.0],[0.36984,0.41892,-0.0722,1.0758,3.3908,0.0116,0.3211,0.0,-0.4742,0.4669,-0.3021,0.2273,1.2245,0.0],[0.37193,0.42255,-0.0938,1.0805,3.4034,0.0106,0.321,0.0,-0.4716,0.4651,-0.3004,0.2265,1.2245,0.0],[0.37402,0.42618,-0.1154,1.0851,3.4158,0.0097,0.321,0.0,-0.4691,0.4632,-0.2988,0.2257,1.2245,0.0],[0.37611,0.42981,-0.1368,1.0896,3.4279,0.0087,0.3209,0.0,-0.4666,0.4614,-0.2971,0.2249,1.2245,0.0],[0.37821,0.43345,-0.158,1.0941,3.4396,0.0078,0.3208,0.0,-0.4643,0.4595,-0.2955,0.2241,1.2245,0.0],[0.38031,0.43709,-0.1788,1.0984,3.451,0.007,0.3207,0.0,-0.462,0.4577,-0.294,0.2234,1.2245,0.0],[0.38241,0.44073,-0.199,1.1026,3.4618,0.0061,0.3207,0.0,-0.4598,0.4561,-0.2925,0.2227,1.2245,0.0],[0.38451,0.44437,-0.2186,1.1066,3.4722,0.0053,0.3206,0.0,-0.4577,0.4545,-0.291,0.222,1.2245,0.0],[0.38661,0.44802,-0.2374,1.1105,3.482,0.0046,0.3205,0.0,-0.4557,0.4529,-0.2897,0.2214,1.2245,0.0],[0.38872,0.45168,-0.2554,1.1142,3.4912,0.0039,0.3204,0.0,-0.4539,0.4515,-0.2885,0.2208,1.2245,0.0],[0.39083,0.45534,-0.2723,1.1176,3.4998,0.0032,0.3204,0.0,-0.4524,0.4504,-0.2876,0.2203,1.2245,0.0],[0.39294,0.45901,-0.288,1.1208,3.5077,0.0026,0.3203,0.0,-0.451,0.4494,-0.2867,0.2198,1.2245,0.0],[0.39505,0.46268,-0.3025,1.1238,3.5148,0.002,0.3202,0.0,-0.4497,0.4484,-0.2859,0.2193,1.2245,0.0],[0.39717,0.46636,-0.3155,1.1264,3.5212,0.0015,0.3202,0.0,-0.4485,0.4476,-0.2852,0.2189,1.2245,0.0],[0.3993,0.47004,-0.3269,1.1287,3.5267,0.0011,0.3201,0.0,-0.4476,0.4468,-0.2846,0.2186,1.2245,0.0],[0.40143,0.47373,-0.3366,1.1306,3.5314,0.0007,0.3201,0.0,-0.4467,0.4462,-0.284,0.2182,1.2245,0.0],[0.40356,0.47744,-0.3444,1.1322,3.5351,0.0004,0.32,0.0,-0.446,0.4457,-0.2836,0.218,1.2245,0.0],[0.40574,0.48114,-0.3502,1.1333,3.5379,0.0002,0.32,0.0,-0.4455,0.4454,-0.2833,0.2178,1.2245,0.0],[0.40802,0.48485,-0.3539,1.1341,3.5396,0.0001,0.32,0.0,-0.4452,0.4451,-0.2831,0.2177,1.2245,0.0],[0.41043,0.48855,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.41298,0.49225,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.41569,0.49593,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.4186,0.49959,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.42177,0.50323,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.42527,0.50684,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.42924,0.5104,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.43394,0.51389,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.44004,0.51725,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.45247,0.52,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.7285,0.52,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.73729,0.52447,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.74148,0.52976,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.74472,0.53523,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.74745,0.54079,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.74985,0.54641,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.4451,0.4451,-0.283,0.2177,1.2245,0.0],[0.75203,0.55206,-0.3562,1.134,3.5396,0.0,0.32,0.0,-0.4452,0.4451,-0.2831,0.2177,1.2245,0.0],[0.75402,0.55772,-0.3622,1.1318,3.5357,0.0002,0.3201,0.0,-0.4457,0.4455,-0.2834,0.2179,1.2245,0.0],[0.7559,0.56337,-0.3734,1.1278,3.5285,0.0005,0.3202,0.0,-0.4466,0.4462,-0.284,0.2182,1.2245,0.0],[0.75778,0.569,-0.389,1.1222,3.5183,0.0009,0.3203,0.0,-0.4478,0.4472,-0.2848,0.2187,1.2245,0.0],[0.75964,0.57462,-0.4085,1.115,3.5053,0.0014,0.3205,0.0,-0.4494,0.4485,-0.2859,0.2192,1.2245,0.0],[0.7615,0.58021,-0.4314,1.1065,3.4898,0.0021,0.3207,0.0,-0.4526,0.4514,-0.2871,0.2214,1.2245,0.0],[0.76336,0.58579,-0.457,1.0969,3.472,0.0028,0.3209,0.0,-0.4563,0.4547,-0.2885,0.2239,1.2245,0.0],[0.76521,0.59136,-0.4848,1.0863,3.4522,0.0036,0.3212,0.0,-0.4602,0.4581,-0.2901,0.2265,1.2245,0.0],[0.76705,0.59691,-0.5143,1.0749,3.4306,0.0044,0.3215,0.0,-0.4644,0.4617,-0.2918,0.2291,1.2245,0.0],[0.76889,0.60245,-0.5449,1.0628,3.4075,0.0054,0.3219,0.0,-0.4688,0.4656,-0.2939,0.2318,1.2245,0.0],[0.77073,0.60799,-0.5763,1.0502,3.3832,0.0063,0.3223,0.0,-0.4735,0.4698,-0.2962,0.2344,1.2245,0.0],[0.77257,0.61352,-0.6079,1.0372,3.3579,0.0073,0.3227,0.0,-0.4784,0.4739,-0.2985,0.2372,1.2245,0.0],[0.77441,0.61904,-0.6392,1.024,3.332,0.0084,0.3231,0.0,-0.4833,0.4781,-0.3009,0.2399,1.2245,0.0],[0.77625,0.62457,-0.67,1.0106,3.3056,0.0094,0.3235,0.0,-0.4883,0.4824,-0.3034,0.2426,1.2245,0.0],[0.77808,0.63009,-0.6998,0.9973,3.2791,0.0105,0.324,0.0,-0.4932,0.4867,-0.3059,0.2453,1.2245,0.0],[0.77992,0.63562,-0.7282,0.984,3.2529,0.0116,0.3245,0.0,-0.4982,0.4908,-0.3083,0.248,1.2245,0.0],[0.78176,0.64115,-0.755,0.971,3.2272,0.0126,0.325,0.0,-0.5029,0.495,-0.3106,0.2507,1.2245,0.0],[0.7836,0.64668,-0.7796,0.9583,3.2023,0.0136,0.3255,0.0,-0.5077,0.4991,-0.3129,0.2534,1.2245,0.0],[0.78544,0.65223,-0.802,0.9461,3.1787,0.0146,0.326,0.0,-0.5123,0.503,-0.3151,0.256,1.2245,0.0],[0.78728,0.65778,-0.8216,0.9344,3.1567,0.0156,0.3265,0.0,-0.5168,0.5067,-0.3172,0.2585,1.2245,0.0],[0.78914,0.66335,-0.8383,0.9233,3.1365,0.0165,0.3271,0.0,-0.5211,0.5103,-0.3191,0.261,1.2245,0.0],[0.79099,0.66893,-0.8518,0.913,3.1187,0.0173,0.3276,0.0,-0.525,0.5137,-0.3208,0.2635,1.2245,0.0],[0.79285,0.67454,-0.8616,0.9035,3.1035,0.0181,0.3282,0.0,-0.5287,0.5169,-0.3223,0.2658,1.2245,0.0],[0.79472,0.68015,-0.8676,0.8949,3.0913,0.0188,0.3287,0.0,-0.5321,0.5197,-0.3235,0.2681,1.2245,0.0],[0.79659,0.68579,-0.8692,0.8874,3.0826,0.0194,0.3293,0.0,-0.5351,0.5223,-0.3244,0.2703,1.2245,0.0],[0.79847,0.69144,-0.8662,0.8809,3.0776,0.0199,0.3299,0.0,-0.5376,0.5245,-0.3251,0.2724,1.2245,0.0],[0.80035,0.69709,-0.8585,0.8754,3.0759,0.0203,0.3305,0.0,-0.5399,0.5264,-0.3254,0.2743,1.2245,0.0],[0.80223,0.70273,-0.8465,0.8701,3.0755,0.0207,0.3311,0.0,-0.5421,0.5283,-0.3257,0.2763,1.2245,0.0],[0.80409,0.70835,-0.8305,0.8648,3.0763,0.021,0.3319,0.0,-0.5442,0.5301,-0.326,0.2783,1.2245,0.0],[0.80596,0.71396,-0.8109,0.8596,3.0782,0.0213,0.3327,0.0,-0.5462,0.532,-0.3263,0.2802,1.2245,0.0],[0.80782,0.71955,-0.7879,0.8546,3.0809,0.0216,0.3335,0.0,-0.5484,0.5337,-0.3264,0.2822,1.2245,0.0],[0.80967,0.72512,-0.7618,0.8497,3.0844,0.0218,0.3345,0.0,-0.5504,0.5354,-0.3266,0.2841,1.2245,0.0],[0.81152,0.73069,-0.7328,0.845,3.0884,0.022,0.3354,0.0,-0.5524,0.5372,-0.3268,0.2861,1.2245,0.0],[0.81337,0.73624,-0.7013,0.8404,3.0929,0.0222,0.3364,0.0,-0.5543,0.5389,-0.3268,0.2881,1.2245,0.0],[0.81521,0.74179,-0.6675,0.8359,3.0977,0.0223,0.3374,0.0,-0.5561,0.5406,-0.3269,0.2901,1.2245,0.0],[0.81705,0.74732,-0.6316,0.8317,3.1027,0.0224,0.3384,0.0,-0.5579,0.5423,-0.3268,0.2921,1.2245,0.0],[0.81889,0.75285,-0.5939,0.8276,3.1077,0.0225,0.3394,0.0,-0.5602,0.5445,-0.3273,0.2941,1.2245,0.0],[0.82072,0.75837,-0.5546,0.8237,3.1127,0.0226,0.3405,0.0,-0.5626,0.5466,-0.3278,0.2961,1.2245,0.0],[0.82255,0.76389,-0.514,0.82,3.1176,0.0226,0.3415,0.0,-0.565,0.5487,-0.3283,0.2982,1.2245,0.0],[0.82439,0.7694,-0.4724,0.8164,3.1222,0.0226,0.3425,0.0,-0.5674,0.5508,-0.3287,0.3003,1.2245,0.0],[0.82622,0.77491,-0.4299,0.8131,3.1265,0.0226,0.3435,0.0,-0.5696,0.553,-0.3291,0.3024,1.2245,0.0],[0.82805,0.78041,-0.3868,0.81,3.1304,0.0226,0.3444,0.0,-0.5718,0.5553,-0.3294,0.3045,1.2245,0.0],[0.82988,0.78591,-0.3434,0.8072,3.1339,0.0225,0.3453,0.0,-0.5739,0.5575,-0.3297,0.3067,1.2245,0.0],[0.83171,0.79142,-0.2999,0.8045,3.1369,0.0224,0.3461,0.0,-0.5759,0.5598,-0.3299,0.309,1.2245,0.0],[0.83354,0.79692,-0.2566,0.8022,3.1395,0.0223,0.3469,0.0,-0.577,0.5613,-0.3301,0.3102,1.2245,0.0],[0.83537,0.80243,-0.2137,0.8,3.1416,0.0221,0.3476,0.0,-0.5772,0.5616,-0.3302,0.3104,1.2245,0.0],[0.8372,0.80794,-0.1714,0.7981,3.1432,0.0219,0.3483,0.0,-0.5774,0.5618,-0.3302,0.3106,1.2245,0.0],[0.83903,0.81345,-0.1301,0.7965,3.1443,0.0217,0.3488,0.0,-0.5775,0.5621,-0.3302,0.3108,1.2245,0.0],[0.84086,0.81897,-0.0899,0.7952,3.145,0.0215,0.3493,0.0,-0.5775,0.5623,-0.3301,0.3111,1.2245,0.0],[0.8427,0.8245,-0.0511,0.7942,3.1453,0.0212,0.3497,0.0,-0.5776,0.5625,-0.33,0.3113,1.2245,0.0],[0.84454,0.83003,-0.0141,0.7934,3.1452,0.021,0.3499,0.0,-0.5781,0.5631,-0.3303,0.3116,1.2245,0.0],[0.84638,0.83558,0.0211,0.793,3.1449,0.0207,0.3501,0.0,-0.5786,0.564,-0.3308,0.3119,1.2245,0.0],[0.84823,0.84113,0.054,0.7929,3.1444,0.0203,0.3501,0.0,-0.5791,0.5648,-0.3311,0.3123,1.2245,0.0],[0.85008,0.8467,0.0845,0.7931,3.1438,0.02,0.35,0.0,-0.5796,0.5654,-0.3314,0.3126,1.2245,0.0],[0.85193,0.85226,0.1143,0.7942,3.1447,0.0196,0.3497,0.0,-0.5797,0.5657,-0.3314,0.3129,1.2245,0.0],[0.85378,0.85782,0.1452,0.7963,3.1484,0.019,0.3492,0.0,-0.5791,0.5656,-0.3309,0.313,1.2245,0.0],[0.85562,0.86338,0.177,0.7994,3.1545,0.0184,0.3485,0.0,-0.5779,0.565,-0.33,0.3129,1.2245,0.0],[0.85747,0.86892,0.2096,0.8035,3.1629,0.0178,0.3477,0.0,-0.5706,0.5581,-0.3287,0.3062,1.2245,0.0],[0.85931,0.87446,0.2429,0.8085,3.1733,0.017,0.3468,0.0,-0.5436,0.5317,-0.3271,0.2778,1.2245,0.0],[0.86114,0.87998,0.2769,0.8142,3.1853,0.0162,0.3457,0.0,-0.5071,0.4959,-0.3253,0.2389,1.2245,0.0],[0.86298,0.8855,0.3114,0.8207,3.1989,0.0154,0.3445,0.0,-0.5042,0.4937,-0.3231,0.2382,1.2245,0.0],[0.86481,0.891,0.3463,0.8278,3.2138,0.0145,0.3431,0.0,-0.501,0.4911,-0.3207,0.2373,1.2245,0.0],[0.86664,0.8965,0.3815,0.8355,3.2297,0.0135,0.3418,0.0,-0.4975,0.4884,-0.3182,0.2363,1.2245,0.0],[0.86846,0.902,0.4169,0.8437,3.2466,0.0126,0.3403,0.0,-0.4938,0.4854,-0.3155,0.2353,1.2245,0.0],[0.87029,0.90749,0.4524,0.8524,3.2641,0.0116,0.3388,0.0,-0.49,0.4823,-0.3127,0.2341,1.2245,0.0],[0.87212,0.91299,0.4877,0.8614,3.2822,0.0106,0.3373,0.0,-0.486,0.479,-0.3099,0.2329,1.2245,0.0],[0.87394,0.91848,0.5228,0.8707,3.3005,0.0096,0.3357,0.0,-0.4819,0.4757,-0.307,0.2317,1.2245,0.0],[0.87577,0.92399,0.5574,0.8802,3.319,0.0086,0.3342,0.0,-0.4778,0.4724,-0.3041,0.2304,1.2245,0.0],[0.8776,0.92949,0.5913,0.8899,3.3375,0.0076,0.3326,0.0,-0.4738,0.469,-0.3012,0.2292,1.2245,0.0],[0.87943,0.935,0.6243,0.8995,3.3558,0.0067,0.3311,0.0,-0.4698,0.4657,-0.2983,0.2279,1.2245,0.0],[0.88127,0.94053,0.6562,0.9091,3.3736,0.0058,0.3296,0.0,-0.466,0.4624,-0.2956,0.2266,1.2245,0.0],[0.88311,0.94606,0.6868,0.9185,3.3908,0.0049,0.3281,0.0,-0.4622,0.4593,-0.2929,0.2254,1.2245,0.0],[0.88495,0.9516,0.7157,0.9276,3.4073,0.004,0.3267,0.0,-0.4587,0.4563,-0.2904,0.2242,1.2245,0.0],[0.8868,0.95715,0.7427,0.9362,3.4228,0.0032,0.3254,0.0,-0.4554,0.4534,-0.2881,0.2231,1.2245,0.0],[0.88865,0.96272,0.7676,0.9443,3.4372,0.0025,0.3242,0.0,-0.4523,0.4508,-0.2859,0.2221,1.2245,0.0],[0.89062,0.96828,0.7898,0.9516,3.4502,0.0019,0.3231,0.0,-0.4495,0.4485,-0.284,0.2211,1.2245,0.0],[0.89277,0.97383,0.8092,0.9581,3.4615,0.0013,0.3222,0.0,-0.4471,0.4464,-0.2823,0.2203,1.2245,0.0],[0.89515,0.97936,0.8253,0.9636,3.4711,0.0008,0.3214,0.0,-0.4451,0.4447,-0.2809,0.2196,1.2245,0.0],[0.89785,0.98485,0.8381,0.968,3.4787,0.0005,0.3208,0.0,-0.4436,0.4433,-0.2798,0.219,1.2245,0.0],[0.90106,0.99027,0.8471,0.9712,3.4841,0.0002,0.3203,0.0,-0.4424,0.4424,-0.2791,0.2187,1.2245,0.0],[0.90525,0.99554,0.8522,0.973,3.4872,0.0,0.3201,0.0,-0.4418,0.4418,-0.2786,0.2184,1.2245,0.0],[0.91402,1.0,0.8536,0.9735,3.4881,0.0,0.32,0.0,-0.4416,0.4417,-0.2785,0.2184,1.2245,0.0],[2,1,0.8068,1.2308,3.4412,0.0,0.32,0.0,-0.4549,0.4549,-0.2961,0.2157,1.2245,0.0],[2,1,0.7186,1.5829,3.3483,0.0,0.32,0.0,-0.4741,0.4742,-0.3173,0.2161,1.2245,0.0],[2,1,0.5877,1.9627,3.206,0.0,0.32,0.0,-0.4922,0.4922,-0.3384,0.2153,1.2245,0.0],[2,1,0.4146,2.3433,3.0095,0.0,0.32,0.0,-0.5034,0.5034,-0.3527,0.2136,1.2245,0.0],[2,1,0.1878,2.7331,2.7321,0.0,0.32,0.0,-0.5026,0.5027,-0.3527,0.2128,1.2245,0.0],[2,1,-0.0715,3.0842,2.3825,0.0,0.32,0.0,-0.5047,0.5048,-0.3527,0.2152,1.2245,0.0],[2,1,-0.3745,3.3986,1.9247,0.0,0.32,0.0,-0.5144,0.5145,-0.3527,0.2261,1.2245,0.0]],"far":{"cols":16,"w":256,"h":144,"span":[[0.7515,1.4023],[0.7515,1.4023],[0.7515,1.4023],[0.751,1.4023],[0.751,1.4023],[0.7505,1.4023],[0.75,1.4033],[0.7495,1.4033],[0.749,1.4043],[0.7485,1.4043],[0.7583,1.4053],[0.7573,1.4062],[0.7563,1.4072],[0.7559,1.4082],[0.7549,1.4082],[0.7544,1.4092],[0.7534,1.4102],[0.7524,1.4121],[0.7515,1.4131],[0.7505,1.4141],[0.7495,1.415],[0.748,1.417],[0.7471,1.418],[0.7563,1.4199],[0.7549,1.4209],[0.7539,1.4229],[0.7529,1.4238],[0.7515,1.4248],[0.7505,1.4268],[0.7485,1.4277],[0.7476,1.4297],[0.7466,1.4307],[0.7451,1.4326],[0.7549,1.4336],[0.7534,1.4346],[0.752,1.4365],[0.751,1.4375],[0.7505,1.4395],[0.748,1.4404],[0.7476,1.4414],[0.7466,1.4434],[0.7451,1.4443],[0.7437,1.4453],[0.7432,1.4473],[0.7534,1.4482],[0.7524,1.4492],[0.7515,1.4502],[0.75,1.4512],[0.7495,1.4521],[0.7485,1.4531],[0.7476,1.4551],[0.7466,1.4561],[0.7456,1.457],[0.7451,1.458],[0.7446,1.459],[0.7432,1.46],[0.7422,1.4609],[0.7412,1.4619],[0.7407,1.4639],[0.7397,1.4648],[0.7388,1.4668],[0.7383,1.4678],[0.7378,1.4688],[0.7373,1.4707],[0.7368,1.4717],[0.7363,1.4736],[0.7358,1.4746],[0.7354,1.4756],[0.7349,1.4775],[0.7339,1.4785],[0.7339,1.4795],[0.7329,1.4814],[0.7344,1.4824],[0.7349,1.4834],[0.7349,1.4844],[0.7456,1.4854],[0.7354,1.4863],[0.7358,1.4873],[0.7358,1.4883],[0.7363,1.4893],[0.7368,1.4902],[0.7368,1.4902],[0.7373,1.4912],[0.7378,1.4922],[0.7378,1.4922],[0.7383,1.4932],[0.7388,1.4932],[0.7388,1.4941],[0.7393,1.4951],[0.7271,1.4951],[0.7271,1.4951],[0.7397,1.4951],[0.7275,1.4951],[0.728,1.4951],[0.728,1.4941],[0.7285,1.4932],[0.729,1.4922],[0.7295,1.4912],[0.7295,1.4893],[0.73,1.4873],[0.73,1.4854],[0.7314,1.4834],[0.7319,1.4805],[0.7324,1.4785],[0.7324,1.4756],[0.7334,1.4736],[0.7456,1.4707],[0.7339,1.4678],[0.7354,1.4658],[0.7471,1.4629],[0.748,1.46],[0.7368,1.457],[0.7485,1.4541],[0.7495,1.4521],[0.75,1.4492],[0.75,1.4463],[0.7505,1.4434],[0.7505,1.4414],[0.751,1.4385],[0.751,1.4365],[0.7515,1.4336],[0.751,1.4316],[0.7515,1.4297],[0.7515,1.4268],[0.752,1.4248],[0.752,1.4229],[0.7524,1.4219],[0.7534,1.4199],[0.7534,1.4189],[0.7539,1.417],[0.7539,1.416],[0.7544,1.415],[0.7544,1.415],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7544,1.4141],[0.7539,1.415],[0.7534,1.416],[0.752,1.418],[0.751,1.4209],[0.7471,1.4238],[0.752,1.4268],[0.7476,1.4307],[0.7544,1.4346],[0.7495,1.4395],[0.7451,1.4434],[0.7524,1.4482],[0.7476,1.4531],[0.7559,1.46],[0.79,1.4648],[0.7847,1.4707],[0.7871,1.4756],[0.7861,1.4814],[0.7866,1.4863],[0.7856,1.4912],[0.7861,1.4961],[0.7852,1.501],[0.7827,1.5059],[0.7832,1.5098],[0.7788,1.5127],[0.7812,1.5146],[0.7793,1.5166],[0.7778,1.5186],[0.792,1.5195],[0.7847,1.5205],[0.7817,1.5215],[0.791,1.5234],[0.7783,1.5244],[0.7808,1.5264],[0.791,1.5273],[0.7769,1.5293],[0.7764,1.5303],[0.7979,1.5312],[0.7959,1.5322],[0.7739,1.5332],[0.8081,1.5342],[0.7993,1.5352],[0.7812,1.5352],[0.7773,1.5361],[0.7847,1.5371],[0.7847,1.5371],[0.7881,1.5381],[0.7783,1.5381],[0.7915,1.5381],[0.7866,1.5391],[0.7852,1.5391],[0.7739,1.5391],[0.7764,1.5381],[0.7822,1.5381],[0.7817,1.5371],[0.7739,1.5361],[0.8003,1.5332],[0.7773,1.5303],[0.7788,1.5264],[0.7788,1.5215],[0.7798,1.5166],[0.7817,1.5117],[0.7812,1.5059],[0.7793,1.501],[0.7817,1.4951],[0.7925,1.4893],[0.7964,1.4824],[0.791,1.4766],[0.8013,1.4717],[0.7993,1.4658],[0.8062,1.46],[0.792,1.4551],[0.7983,1.4502],[0.7939,1.4463],[0.7969,1.4424],[0.7964,1.4385],[0.7983,1.4355],[0.7988,1.4326],[0.7983,1.4307],[0.7998,1.4287],[0.7988,1.4287],[0.7988,1.4277],[0.7974,1.4043],[0.7705,1.3691],[0.7534,1.3232],[0.7593,1.2734],[0.7671,1.2178],[0.7798,1.168],[0.7983,1.1641]]}}`),tall:JSON.parse(`{"n":[96,60],"ar":0.62,"fx":0.5,"d":3.65,"pitch":[0.2533,0.3513,0.4662,0.5888,0.7198,0.8603,1.0033],"frames":[[0.10405,0.0,-1.2426,1.2583,3.3012,0.0,0.32,0.0,-0.3458,0.341,-0.5923,0.5156,0.9004,0.0],[0.11986,0.00444,-1.2423,1.2581,3.3012,0.0,0.32,0.0,-0.3458,0.3411,-0.5923,0.5156,0.9004,0.0],[0.12737,0.00967,-1.2412,1.257,3.3014,0.0001,0.3198,0.0,-0.3459,0.3411,-0.5923,0.5157,0.9004,0.0],[0.13315,0.01506,-1.2392,1.2552,3.3016,0.0001,0.3196,0.0,-0.346,0.3412,-0.5924,0.516,0.9004,0.0],[0.13802,0.02053,-1.2364,1.2527,3.3019,0.0002,0.3192,0.0,-0.3461,0.3413,-0.5925,0.5163,0.9004,0.0],[0.14231,0.02604,-1.2326,1.2494,3.3023,0.0004,0.3188,0.0,-0.3463,0.3415,-0.5926,0.5167,0.9004,0.0],[0.14619,0.03159,-1.228,1.2454,3.3028,0.0005,0.3182,0.0,-0.3465,0.3417,-0.5927,0.5173,0.9004,0.0],[0.14976,0.03716,-1.2224,1.2408,3.3035,0.0007,0.3176,0.0,-0.3468,0.3419,-0.5929,0.5179,0.9004,0.0],[0.15308,0.04275,-1.2159,1.2356,3.3043,0.0009,0.3169,0.0,-0.3471,0.3421,-0.5931,0.5185,0.9004,0.0],[0.1563,0.04834,-1.2086,1.2299,3.3052,0.0011,0.3162,0.0,-0.3474,0.3424,-0.5933,0.5193,0.9004,0.0],[0.15952,0.05393,-1.2003,1.2238,3.3062,0.0014,0.3154,0.0,-0.3477,0.3427,-0.5936,0.52,0.9004,0.0],[0.16273,0.05951,-1.1913,1.2172,3.3073,0.0016,0.3145,0.0,-0.348,0.3431,-0.5938,0.5209,0.9004,0.0],[0.16594,0.06508,-1.1814,1.2103,3.3085,0.0019,0.3136,0.0,-0.3484,0.3434,-0.5941,0.5218,0.9004,0.0],[0.16915,0.07065,-1.1706,1.2031,3.3098,0.0022,0.3127,0.0,-0.3488,0.3438,-0.5943,0.5227,0.9004,0.0],[0.17236,0.07621,-1.159,1.1956,3.3113,0.0025,0.3118,0.0,-0.3492,0.3442,-0.5946,0.5236,0.9004,0.0],[0.17556,0.08177,-1.1466,1.1879,3.3128,0.0028,0.3108,0.0,-0.3495,0.3446,-0.5949,0.5246,0.9004,0.0],[0.17876,0.08733,-1.1334,1.18,3.3145,0.0032,0.3099,0.0,-0.3499,0.345,-0.5953,0.5257,0.9004,0.0],[0.18196,0.09288,-1.1194,1.1721,3.3163,0.0035,0.3089,0.0,-0.3503,0.3455,-0.5956,0.5267,0.9004,0.0],[0.18516,0.09843,-1.1045,1.1641,3.3181,0.0038,0.3079,0.0,-0.3507,0.346,-0.5959,0.5277,0.9004,0.0],[0.18835,0.10397,-1.0889,1.1561,3.3201,0.0042,0.307,0.0,-0.351,0.3464,-0.5962,0.5288,0.9004,0.0],[0.19155,0.10951,-1.0725,1.1481,3.3221,0.0045,0.3061,0.0,-0.3514,0.3469,-0.5965,0.5298,0.9004,0.0],[0.19474,0.11505,-1.0553,1.1402,3.3243,0.0048,0.3052,0.0,-0.3517,0.3474,-0.5968,0.5308,0.9004,0.0],[0.19793,0.12059,-1.0374,1.1325,3.3265,0.0052,0.3044,0.0,-0.352,0.3478,-0.5971,0.5317,0.9004,0.0],[0.20111,0.12612,-1.0187,1.1249,3.3288,0.0055,0.3036,0.0,-0.3523,0.3483,-0.5973,0.5326,0.9004,0.0],[0.2043,0.13165,-0.9992,1.1176,3.3312,0.0058,0.3029,0.0,-0.3525,0.3488,-0.5976,0.5335,0.9004,0.0],[0.20749,0.13718,-0.979,1.1105,3.3336,0.0061,0.3022,0.0,-0.3529,0.3492,-0.598,0.5344,0.9004,0.0],[0.21067,0.1427,-0.958,1.1037,3.3361,0.0064,0.3016,0.0,-0.3535,0.3497,-0.5987,0.5356,0.9004,0.0],[0.21385,0.14822,-0.9363,1.0974,3.3387,0.0067,0.3011,0.0,-0.3542,0.3502,-0.5994,0.5367,0.9004,0.0],[0.21703,0.15375,-0.9139,1.0914,3.3413,0.007,0.3007,0.0,-0.3548,0.3507,-0.6001,0.5378,0.9004,0.0],[0.22021,0.15926,-0.8908,1.0859,3.3439,0.0073,0.3003,0.0,-0.3554,0.3512,-0.6008,0.5388,0.9004,0.0],[0.22339,0.16478,-0.8669,1.0809,3.3467,0.0075,0.3001,0.0,-0.356,0.3516,-0.6015,0.5398,0.9004,0.0],[0.22657,0.17029,-0.8424,1.0764,3.3494,0.0078,0.3,0.0,-0.3566,0.352,-0.6022,0.5407,0.9004,0.0],[0.22974,0.1758,-0.8171,1.0725,3.3522,0.008,0.3,0.0,-0.3572,0.3523,-0.6028,0.5416,0.9004,0.0],[0.23291,0.1813,-0.7903,1.0691,3.355,0.0082,0.3001,0.0,-0.3577,0.3528,-0.6035,0.5424,0.9004,0.0],[0.23607,0.18678,-0.7603,1.0658,3.3579,0.0084,0.3003,0.0,-0.3583,0.3532,-0.6043,0.5434,0.9004,0.0],[0.23922,0.19225,-0.7274,1.0626,3.3608,0.0086,0.3007,0.0,-0.3589,0.3537,-0.6051,0.5442,0.9004,0.0],[0.24236,0.1977,-0.6919,1.0596,3.3636,0.0088,0.3011,0.0,-0.3596,0.3542,-0.6061,0.5452,0.9004,0.0],[0.2455,0.20314,-0.6541,1.0567,3.3662,0.009,0.3016,0.0,-0.3603,0.3547,-0.607,0.5462,0.9004,0.0],[0.24862,0.20857,-0.6144,1.0539,3.3685,0.0093,0.3021,0.0,-0.361,0.3553,-0.608,0.5472,0.9004,0.0],[0.25175,0.21398,-0.573,1.0512,3.3704,0.0095,0.3028,0.0,-0.3616,0.3559,-0.6091,0.5482,0.9004,0.0],[0.25486,0.21939,-0.5301,1.0487,3.3719,0.0097,0.3035,0.0,-0.3625,0.3565,-0.6102,0.5493,0.9004,0.0],[0.25798,0.2248,-0.4862,1.0464,3.3728,0.01,0.3042,0.0,-0.3632,0.357,-0.6113,0.5503,0.9004,0.0],[0.26109,0.23019,-0.4414,1.0441,3.3733,0.0102,0.305,0.0,-0.364,0.3576,-0.6127,0.5512,0.9004,0.0],[0.26419,0.23559,-0.396,1.042,3.3731,0.0104,0.3058,0.0,-0.3649,0.3583,-0.6142,0.5521,0.9004,0.0],[0.2673,0.24098,-0.3504,1.0401,3.3724,0.0106,0.3067,0.0,-0.3656,0.3588,-0.6156,0.5529,0.9004,0.0],[0.27041,0.24637,-0.3047,1.0383,3.3712,0.0109,0.3076,0.0,-0.3664,0.3594,-0.6169,0.5537,0.9004,0.0],[0.27351,0.25176,-0.2593,1.0366,3.3693,0.0111,0.3085,0.0,-0.367,0.36,-0.6182,0.5545,0.9004,0.0],[0.27662,0.25715,-0.2144,1.0351,3.3669,0.0113,0.3095,0.0,-0.3678,0.3606,-0.6198,0.5551,0.9004,0.0],[0.27973,0.26255,-0.1702,1.0337,3.3641,0.0114,0.3104,0.0,-0.3684,0.3611,-0.6213,0.5554,0.9004,0.0],[0.28284,0.26794,-0.1272,1.0324,3.3607,0.0116,0.3113,0.0,-0.3691,0.3618,-0.623,0.5558,0.9004,0.0],[0.28596,0.27335,-0.0854,1.0313,3.357,0.0118,0.3123,0.0,-0.3698,0.3623,-0.6247,0.5562,0.9004,0.0],[0.28907,0.27876,-0.0452,1.0304,3.3531,0.0119,0.3132,0.0,-0.3704,0.3628,-0.6262,0.5565,0.9004,0.0],[0.2922,0.28418,-0.0068,1.0295,3.3489,0.012,0.3141,0.0,-0.3709,0.3632,-0.6275,0.5566,0.9004,0.0],[0.29533,0.28962,0.0296,1.0289,3.3446,0.0121,0.3149,0.0,-0.3715,0.3637,-0.6289,0.557,0.9004,0.0],[0.29847,0.29506,0.0635,1.0283,3.3403,0.0122,0.3158,0.0,-0.372,0.3642,-0.6302,0.5572,0.9004,0.0],[0.30161,0.30052,0.0949,1.028,3.3361,0.0123,0.3166,0.0,-0.3725,0.3645,-0.6313,0.5574,0.9004,0.0],[0.30477,0.306,0.1234,1.0278,3.3321,0.0123,0.3173,0.0,-0.3728,0.3648,-0.6322,0.5575,0.9004,0.0],[0.30793,0.31149,0.1488,1.0277,3.3285,0.0123,0.318,0.0,-0.373,0.3651,-0.633,0.5575,0.9004,0.0],[0.31111,0.317,0.1707,1.0278,3.3254,0.0123,0.3186,0.0,-0.3733,0.3654,-0.6338,0.5575,0.9004,0.0],[0.3143,0.32254,0.1888,1.0281,3.3229,0.0122,0.3192,0.0,-0.3735,0.3656,-0.6345,0.5575,0.9004,0.0],[0.3175,0.3281,0.2029,1.0285,3.3212,0.0121,0.3197,0.0,-0.3735,0.3657,-0.6349,0.5574,0.9004,0.0],[0.32072,0.33368,0.2127,1.0291,3.3203,0.012,0.3201,0.0,-0.3735,0.3658,-0.6351,0.5573,0.9004,0.0],[0.32396,0.3393,0.2175,1.0302,3.3211,0.0118,0.3204,0.0,-0.3733,0.3657,-0.635,0.5569,0.9004,0.0],[0.3272,0.34492,0.2175,1.0319,3.3237,0.0115,0.3207,0.0,-0.3728,0.3654,-0.6345,0.5563,0.9004,0.0],[0.33043,0.35052,0.2129,1.0342,3.3281,0.0112,0.3209,0.0,-0.3722,0.365,-0.6336,0.5554,0.9004,0.0],[0.33364,0.35611,0.2042,1.037,3.3341,0.0108,0.3211,0.0,-0.3714,0.3644,-0.6324,0.5543,0.9004,0.0],[0.33685,0.36167,0.1917,1.0403,3.3415,0.0104,0.3212,0.0,-0.3704,0.3637,-0.6309,0.553,0.9004,0.0],[0.34004,0.36721,0.1758,1.044,3.35,0.01,0.3213,0.0,-0.3692,0.3629,-0.6292,0.5516,0.9004,0.0],[0.34322,0.37273,0.1569,1.048,3.3596,0.0095,0.3214,0.0,-0.368,0.3619,-0.6272,0.55,0.9004,0.0],[0.34639,0.37823,0.1352,1.0524,3.37,0.009,0.3215,0.0,-0.3667,0.3609,-0.6251,0.5484,0.9004,0.0],[0.34956,0.38373,0.111,1.0571,3.3811,0.0084,0.3215,0.0,-0.3652,0.3599,-0.6229,0.5466,0.9004,0.0],[0.35272,0.38921,0.0848,1.0619,3.3926,0.0078,0.3215,0.0,-0.3637,0.3588,-0.6205,0.5448,0.9004,0.0],[0.35587,0.39468,0.0568,1.067,3.4045,0.0073,0.3214,0.0,-0.3622,0.3576,-0.618,0.5429,0.9004,0.0],[0.35902,0.40015,0.0273,1.0722,3.4165,0.0067,0.3214,0.0,-0.3605,0.3564,-0.6154,0.541,0.9004,0.0],[0.36217,0.40561,-0.0033,1.0775,3.4285,0.0061,0.3213,0.0,-0.359,0.3552,-0.6127,0.5391,0.9004,0.0],[0.36532,0.41107,-0.0348,1.0829,3.4405,0.0055,0.3212,0.0,-0.3574,0.3539,-0.61,0.5372,0.9004,0.0],[0.36846,0.41653,-0.0667,1.0883,3.4521,0.0049,0.3212,0.0,-0.3557,0.3527,-0.6073,0.5354,0.9004,0.0],[0.37161,0.42199,-0.0988,1.0936,3.4634,0.0043,0.321,0.0,-0.3541,0.3515,-0.6046,0.5336,0.9004,0.0],[0.37476,0.42745,-0.1307,1.0988,3.4743,0.0037,0.3209,0.0,-0.3526,0.3504,-0.602,0.5318,0.9004,0.0],[0.37791,0.43292,-0.162,1.1039,3.4845,0.0032,0.3208,0.0,-0.3511,0.3492,-0.5995,0.5302,0.9004,0.0],[0.38106,0.4384,-0.1923,1.1088,3.4941,0.0027,0.3207,0.0,-0.3497,0.3481,-0.597,0.5285,0.9004,0.0],[0.38422,0.44388,-0.2213,1.1134,3.503,0.0022,0.3206,0.0,-0.3484,0.347,-0.5946,0.527,0.9004,0.0],[0.38739,0.44938,-0.2486,1.1177,3.5111,0.0017,0.3205,0.0,-0.3472,0.3461,-0.5925,0.5256,0.9004,0.0],[0.39057,0.45489,-0.2737,1.1217,3.5183,0.0013,0.3204,0.0,-0.3461,0.3452,-0.5907,0.5243,0.9004,0.0],[0.39375,0.46041,-0.2963,1.1252,3.5246,0.0009,0.3203,0.0,-0.3451,0.3445,-0.5892,0.5231,0.9004,0.0],[0.39694,0.46595,-0.3159,1.1283,3.5299,0.0006,0.3202,0.0,-0.3443,0.3438,-0.5878,0.522,0.9004,0.0],[0.40015,0.47151,-0.332,1.1308,3.5342,0.0004,0.3201,0.0,-0.3436,0.3432,-0.5867,0.5211,0.9004,0.0],[0.40336,0.4771,-0.3443,1.1327,3.5374,0.0002,0.3201,0.0,-0.3431,0.3428,-0.5859,0.5204,0.9004,0.0],[0.40668,0.48269,-0.3522,1.1339,3.5394,0.0,0.32,0.0,-0.3427,0.3426,-0.5853,0.5199,0.9004,0.0],[0.41025,0.48829,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198,0.9004,0.0],[0.41415,0.49388,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198,0.9004,0.0],[0.41846,0.49942,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198,0.9004,0.0],[0.42335,0.50491,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198,0.9004,0.0],[0.42914,0.51032,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198,0.9004,0.0],[0.43667,0.51555,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198,0.9004,0.0],[0.45247,0.52,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198,0.9004,0.0],[0.7285,0.52,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198,0.9004,0.0],[0.73949,0.52699,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198,0.9004,0.0],[0.74461,0.53503,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198,0.9004,0.0],[0.74855,0.54329,-0.3552,1.1343,3.5402,0.0,0.32,0.0,-0.3426,0.3425,-0.5851,0.5198,0.9004,0.0],[0.75188,0.55165,-0.356,1.1341,3.5399,0.0,0.32,0.0,-0.3426,0.3425,-0.5852,0.5198,0.9004,0.0],[0.75479,0.56002,-0.3666,1.131,3.5357,0.0001,0.3201,0.0,-0.343,0.3428,-0.5859,0.5204,0.9004,0.0],[0.75756,0.56835,-0.3883,1.1246,3.5269,0.0003,0.3203,0.0,-0.3439,0.3436,-0.5873,0.5215,0.9004,0.0],[0.76031,0.57663,-0.4191,1.1153,3.5141,0.0007,0.3205,0.0,-0.3451,0.3446,-0.5892,0.5233,0.9004,0.0],[0.76305,0.58486,-0.4571,1.1036,3.4978,0.0011,0.3209,0.0,-0.3467,0.3461,-0.5906,0.5268,0.9004,0.0],[0.76577,0.59306,-0.5006,1.0901,3.4782,0.0015,0.3213,0.0,-0.3486,0.3477,-0.5924,0.5305,0.9004,0.0],[0.76849,0.60122,-0.548,1.0749,3.456,0.0021,0.3218,0.0,-0.3507,0.3494,-0.5947,0.5345,0.9004,0.0],[0.77119,0.60937,-0.5976,1.0587,3.4316,0.0026,0.3224,0.0,-0.353,0.3514,-0.5975,0.5387,0.9004,0.0],[0.7739,0.6175,-0.648,1.0416,3.4055,0.0032,0.323,0.0,-0.3555,0.3534,-0.6005,0.5429,0.9004,0.0],[0.7766,0.62562,-0.6977,1.0242,3.3783,0.0039,0.3236,0.0,-0.358,0.3556,-0.6037,0.5473,0.9004,0.0],[0.7793,0.63375,-0.7455,1.0066,3.3509,0.0045,0.3243,0.0,-0.3605,0.3578,-0.6068,0.5516,0.9004,0.0],[0.782,0.64189,-0.79,0.9893,3.3238,0.0051,0.325,0.0,-0.363,0.3599,-0.61,0.556,0.9004,0.0],[0.78472,0.65005,-0.83,0.9725,3.2981,0.0057,0.3258,0.0,-0.3655,0.362,-0.613,0.5603,0.9004,0.0],[0.78744,0.65825,-0.8643,0.9565,3.2745,0.0063,0.3266,0.0,-0.3678,0.3639,-0.6156,0.5644,0.9004,0.0],[0.79017,0.66647,-0.8918,0.9416,3.254,0.0068,0.3274,0.0,-0.3698,0.3655,-0.6178,0.5682,0.9004,0.0],[0.79293,0.67475,-0.911,0.9281,3.2377,0.0073,0.3282,0.0,-0.3716,0.3671,-0.6196,0.5718,0.9004,0.0],[0.7957,0.68309,-0.9208,0.9164,3.2266,0.0077,0.329,0.0,-0.373,0.3683,-0.6207,0.575,0.9004,0.0],[0.79848,0.69146,-0.9196,0.9067,3.2216,0.008,0.3299,0.0,-0.3741,0.3691,-0.621,0.5776,0.9004,0.0],[0.80126,0.69982,-0.9072,0.8987,3.2223,0.0082,0.3308,0.0,-0.3747,0.3696,-0.6207,0.5798,0.9004,0.0],[0.80402,0.70813,-0.8852,0.8909,3.2257,0.0084,0.3318,0.0,-0.3754,0.3701,-0.6204,0.582,0.9004,0.0],[0.80677,0.71639,-0.8548,0.8833,3.2314,0.0086,0.333,0.0,-0.3761,0.3706,-0.62,0.5842,0.9004,0.0],[0.8095,0.72461,-0.8168,0.8761,3.2388,0.0087,0.3344,0.0,-0.3767,0.3711,-0.6197,0.5865,0.9004,0.0],[0.81222,0.7328,-0.7723,0.8691,3.2475,0.0088,0.3358,0.0,-0.3775,0.3716,-0.6194,0.5887,0.9004,0.0],[0.81493,0.74095,-0.722,0.8624,3.257,0.0089,0.3372,0.0,-0.3781,0.3719,-0.6192,0.5906,0.9004,0.0],[0.81764,0.74909,-0.6669,0.8561,3.2669,0.009,0.3387,0.0,-0.3786,0.3724,-0.6189,0.5924,0.9004,0.0],[0.82033,0.7572,-0.6077,0.8502,3.2766,0.009,0.3403,0.0,-0.3789,0.3728,-0.6185,0.594,0.9004,0.0],[0.82302,0.7653,-0.5453,0.8446,3.286,0.0091,0.3417,0.0,-0.3795,0.3731,-0.618,0.5959,0.9004,0.0],[0.82571,0.77338,-0.4804,0.8395,3.2947,0.009,0.3432,0.0,-0.3801,0.3735,-0.6176,0.5979,0.9004,0.0],[0.82839,0.78145,-0.414,0.8349,3.3024,0.009,0.3446,0.0,-0.3806,0.3737,-0.6169,0.5997,0.9004,0.0],[0.83108,0.78953,-0.3469,0.8308,3.3089,0.009,0.3458,0.0,-0.3808,0.3741,-0.616,0.6016,0.9004,0.0],[0.83376,0.7976,-0.2798,0.8272,3.3143,0.0089,0.347,0.0,-0.3808,0.3743,-0.6154,0.6026,0.9004,0.0],[0.83645,0.80568,-0.2136,0.8241,3.3183,0.0088,0.348,0.0,-0.3806,0.3746,-0.6154,0.6027,0.9004,0.0],[0.83914,0.81378,-0.1491,0.8216,3.3211,0.0087,0.3489,0.0,-0.3806,0.3748,-0.6154,0.603,0.9004,0.0],[0.84183,0.82189,-0.0872,0.8198,3.3228,0.0085,0.3495,0.0,-0.3807,0.375,-0.6154,0.6034,0.9004,0.0],[0.84454,0.83002,-0.0288,0.8186,3.3234,0.0084,0.3499,0.0,-0.3807,0.3752,-0.6153,0.6038,0.9004,0.0],[0.84725,0.83817,0.0254,0.818,3.3231,0.0082,0.3501,0.0,-0.3807,0.3752,-0.615,0.6043,0.9004,0.0],[0.84997,0.84636,0.0742,0.8183,3.3223,0.008,0.35,0.0,-0.3806,0.3753,-0.6148,0.6045,0.9004,0.0],[0.85269,0.85455,0.1213,0.82,3.323,0.0077,0.3495,0.0,-0.3802,0.3751,-0.6141,0.6041,0.9004,0.0],[0.85541,0.86272,0.1705,0.8238,3.327,0.0074,0.3486,0.0,-0.3793,0.3743,-0.6123,0.6031,0.9004,0.0],[0.85812,0.87088,0.2216,0.8293,3.3336,0.007,0.3474,0.0,-0.3778,0.3732,-0.6164,0.5949,0.9004,0.0],[0.86083,0.87903,0.2739,0.8365,3.3424,0.0065,0.3459,0.0,-0.3758,0.3717,-0.6416,0.564,0.9004,0.0],[0.86353,0.88717,0.3272,0.8451,3.3528,0.006,0.3441,0.0,-0.3737,0.3697,-0.6377,0.5613,0.9004,0.0],[0.86623,0.8953,0.381,0.8548,3.3645,0.0055,0.3421,0.0,-0.3712,0.3677,-0.6334,0.5584,0.9004,0.0],[0.86893,0.90342,0.4348,0.8655,3.3771,0.0049,0.3399,0.0,-0.3685,0.3654,-0.6285,0.5551,0.9004,0.0],[0.87163,0.91154,0.488,0.8769,3.3902,0.0043,0.3377,0.0,-0.3657,0.363,-0.6236,0.5517,0.9004,0.0],[0.87433,0.91966,0.5402,0.8888,3.4035,0.0038,0.3354,0.0,-0.3629,0.3605,-0.6186,0.5482,0.9004,0.0],[0.87704,0.92779,0.5907,0.901,3.4166,0.0032,0.3331,0.0,-0.36,0.358,-0.6134,0.5447,0.9004,0.0],[0.87974,0.93593,0.639,0.9132,3.4294,0.0026,0.3308,0.0,-0.3572,0.3556,-0.6084,0.5413,0.9004,0.0],[0.88246,0.9441,0.6843,0.925,3.4415,0.0021,0.3286,0.0,-0.3545,0.3533,-0.6037,0.538,0.9004,0.0],[0.88518,0.95228,0.7259,0.9363,3.4528,0.0016,0.3266,0.0,-0.3521,0.3511,-0.5993,0.5349,0.9004,0.0],[0.88791,0.9605,0.7632,0.9467,3.4629,0.0011,0.3247,0.0,-0.3498,0.3492,-0.5953,0.5322,0.9004,0.0],[0.89079,0.96872,0.7951,0.9559,3.4717,0.0007,0.3231,0.0,-0.3479,0.3475,-0.5918,0.5298,0.9004,0.0],[0.89406,0.97692,0.8207,0.9635,3.4788,0.0004,0.3217,0.0,-0.3463,0.3461,-0.589,0.5278,0.9004,0.0],[0.89796,0.98506,0.8394,0.9691,3.484,0.0002,0.3208,0.0,-0.3452,0.3451,-0.5869,0.5263,0.9004,0.0],[0.90305,0.99303,0.8504,0.9725,3.4872,0.0,0.3202,0.0,-0.3444,0.3445,-0.5857,0.5254,0.9004,0.0],[0.91402,1.0,0.8536,0.9735,3.4881,0.0,0.32,0.0,-0.3442,0.3443,-0.5853,0.5252,0.9004,0.0],[2,1,0.8023,1.2347,3.4412,0.0,0.32,0.0,-0.3413,0.3413,-0.5908,0.5101,0.9004,0.0],[2,1,0.6965,1.5762,3.3555,0.0,0.32,0.0,-0.3372,0.3372,-0.594,0.4938,0.9004,0.0],[2,1,0.5163,1.9606,3.2194,0.0,0.32,0.0,-0.3324,0.3324,-0.5969,0.4752,0.9004,0.0],[2,1,0.2702,2.3471,3.0233,0.0,0.32,0.0,-0.3274,0.3274,-0.5984,0.4577,0.9004,0.0],[2,1,-0.0341,2.7261,2.7444,0.0,0.32,0.0,-0.3224,0.3223,-0.5944,0.4454,0.9004,0.0],[2,1,-0.3978,3.0869,2.3471,0.0,0.32,0.0,-0.3174,0.3175,-0.5845,0.4395,0.9004,0.0],[2,1,-0.8237,3.3979,1.7805,0.0,0.32,0.0,-0.3138,0.3131,-0.5652,0.446,0.9004,0.0]],"far":{"cols":16,"w":256,"h":413,"span":[[0.7554,1.4023],[0.7554,1.4023],[0.7554,1.4023],[0.7549,1.4033],[0.7544,1.4033],[0.7534,1.4043],[0.7524,1.4043],[0.7515,1.4053],[0.7505,1.4062],[0.749,1.4072],[0.7544,1.4092],[0.7524,1.4102],[0.751,1.4111],[0.749,1.4121],[0.7476,1.4131],[0.7544,1.4141],[0.7524,1.416],[0.7505,1.417],[0.7485,1.4199],[0.7466,1.4209],[0.7515,1.4219],[0.7495,1.4238],[0.7476,1.4248],[0.7529,1.4268],[0.751,1.4277],[0.749,1.4297],[0.7466,1.4316],[0.7549,1.4326],[0.7534,1.4336],[0.752,1.4346],[0.7505,1.4355],[0.7495,1.4365],[0.7476,1.4385],[0.7466,1.4385],[0.7451,1.4404],[0.7441,1.4414],[0.75,1.4424],[0.7485,1.4434],[0.7476,1.4443],[0.7466,1.4463],[0.7446,1.4473],[0.7437,1.4482],[0.7427,1.4492],[0.7422,1.4512],[0.7417,1.4521],[0.7412,1.4531],[0.7407,1.4541],[0.7407,1.4551],[0.7407,1.4561],[0.7417,1.457],[0.7432,1.458],[0.7432,1.459],[0.7437,1.46],[0.7446,1.4609],[0.7368,1.4609],[0.7378,1.4619],[0.7383,1.4619],[0.7388,1.4629],[0.7397,1.4629],[0.7397,1.4629],[0.7397,1.4629],[0.7407,1.4629],[0.7412,1.4629],[0.7417,1.4619],[0.7417,1.4609],[0.7422,1.46],[0.7432,1.458],[0.7437,1.457],[0.7441,1.4551],[0.7446,1.4521],[0.7456,1.4502],[0.7461,1.4482],[0.7466,1.4453],[0.7476,1.4434],[0.7485,1.4404],[0.749,1.4385],[0.7485,1.4355],[0.75,1.4326],[0.75,1.4297],[0.7495,1.4277],[0.7495,1.4258],[0.7495,1.4238],[0.75,1.4219],[0.7505,1.4199],[0.7515,1.418],[0.7515,1.417],[0.752,1.416],[0.7524,1.415],[0.7529,1.4141],[0.7524,1.4141],[0.7524,1.4141],[0.7524,1.4141],[0.7524,1.4141],[0.7524,1.4141],[0.7524,1.4141],[0.7524,1.4141],[0.7524,1.4141],[0.7524,1.4141],[0.7524,1.4141],[0.7524,1.4141],[0.7529,1.4141],[0.752,1.415],[0.751,1.417],[0.749,1.4189],[0.7495,1.4219],[0.7524,1.4258],[0.7456,1.4307],[0.7466,1.4346],[0.75,1.4395],[0.7427,1.4443],[0.7896,1.4502],[0.7866,1.4551],[0.7886,1.46],[0.7866,1.4648],[0.7891,1.4688],[0.7881,1.4727],[0.7886,1.4766],[0.7881,1.4795],[0.7837,1.4805],[0.7905,1.4814],[0.7871,1.4834],[0.7832,1.4844],[0.7983,1.4854],[0.7983,1.4873],[0.7876,1.4883],[0.79,1.4893],[0.7949,1.4902],[0.7949,1.4912],[0.7891,1.4932],[0.7871,1.4932],[0.7891,1.4941],[0.79,1.4941],[0.792,1.4951],[0.7832,1.4951],[0.7852,1.4961],[0.7866,1.4951],[0.7837,1.4951],[0.7847,1.4941],[0.7817,1.4922],[0.7808,1.4902],[0.793,1.4863],[0.7842,1.4824],[0.7842,1.4775],[0.791,1.4727],[0.7896,1.4678],[0.791,1.4619],[0.792,1.457],[0.7944,1.4512],[0.7959,1.4473],[0.7939,1.4424],[0.792,1.4385],[0.7939,1.4346],[0.7974,1.4326],[0.7959,1.4307],[0.7993,1.4287],[0.7969,1.4287],[0.7925,1.4043],[0.7515,1.3691],[0.7554,1.3242],[0.7583,1.2744],[0.7676,1.2178],[0.7812,1.1602],[0.7983,1.1348]]}}`)}};function lC(e,t,n,r){let i=new ho,o=Math.min(innerWidth,innerHeight)<700,s=cC[e],c=[[`wide`,o?`m`:`l`],[`tall`,`s`]].map(([i,o])=>sC(s[i],`/film/${e}/${o}`,{light:o===`m`,still:n,changed:r,glow:t,tone:[.05,1,.45],stops:[.2,.6,.95].map(a)}));return c.forEach(e=>{e.mesh.visible=!1,i.add(e.mesh)}),{group:i,films:c,film:c[0],use(e){let t=c[+e];return this.film!==t&&(this.film.drop(),this.film=t),t}}}var uC={transparent:!0,depthWrite:!1,blending:5,blendSrc:204,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201},dC=`uniform float uTime, uCut, uFloor; uniform vec3 uTone;
float level(vec3 w){ return (w.y-uFloor)/2.4; }
vec3 cut(vec3 w){ float y = level(w)+.012*sin(w.x*9.+w.z*7.); if(y > uCut) discard; return uCut < 1.3 ? uTone*2.2*exp(-(uCut-y)*15.) : vec3(0.); }`,fC={dam:`float h = noise(vP*1.9+3.)*.75+.42*noise(vP*4.1+9.)+.10*noise(vP*9.), lv = floor(h*13.)/13., wave = .05+.035*sin(vP.x*5.+uTime*.7)+.03*sin(vP.z*6.-uTime*.5), wet = smoothstep(.012,-.012,vP.y-wave);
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
    col = vec3(.001,.014,.014)+mix(vec3(.004,.050,.045),mix(vec3(.02,.62,.28),vec3(.55,1.15,.85),step(.80,id)),done*on)*cell*(.3+1.05*sun); col += vec3(.65,1.3,1.)*exp(-pow((la-up)*1.5,2.))*.9+vec3(.03,.5,.25)*smoothstep(.40,.48,f.x)*.25; col += vec3(.05,1.,.45)*rim*1.35;`},pC={dam:[.06,.55,1],airport:[.3,.8,1],metro:[1,.52,.14],tower:[.05,1,.45]},mC=e=>e*e*(3-2*e),hC={dam:Array.from({length:20},(e,t)=>[i.pv(t+1),t<11?i.ev(t+1):0]),airport:Array.from({length:24},(t,n)=>[e.pv(n+1),n<14?e.ev(n+1):0]),metro:Array.from({length:24},(e,t)=>[.92,t<12?o.rings[t]/54:0]),tower:Array.from({length:20},(e,t)=>[mC((t+1)/20)*.9+.1,t<12?mC((t+1)/20)*.9+.1:0])},gC=(e,t,n,r)=>a7(pC[e],t,n,60+r);function _C(e,t,n){let r={uTime:t,uCut:{value:9},uFloor:{value:n},uTone:{value:new K(...pC[e])},uRing:{value:1}},i=new ho,a=new pd(new dm(1,96,64),new nh({uniforms:r,vertexShader:`varying vec3 vP, vN, vW; void main(){ vP = position; vN = mat3(modelMatrix)*normal; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`${t5}${dC} varying vec3 vP, vN, vW;
      float iso(float h, float w){ float f = fwidth(h); return (1.-smoothstep(w,w+1.3,abs(fract(h-.5)-.5)/max(f,1e-5)))*(1.-smoothstep(.25,.7,f)); }
      void main(){ vec3 burn = cut(vW), N = normalize(vN), V = normalize(cameraPosition-vW), col = vec3(0.); float nv = clamp(dot(N,V),0.,1.), rim = pow(1.-nv,3.2), sun = clamp(dot(N,normalize(V+vec3(-.7,.8,.1)))*1.1-.1,0.,1.);
      ${fC[e]} gl_FragColor = vec4(col+burn,1.); }`})),o=new mp(1,1,1,1,1,10),s=new o_,c=[],l=hC[e];l.forEach(([e,t],n)=>{let r=n/l.length*Math.PI*2,i=Math.PI*2/l.length*.66;c.push(r,i,e,0),t&&c.push(r,i,t,1)}),s.index=o.index,s.setAttribute(`position`,o.attributes.position),s.setAttribute(`aBar`,new _d(new Float32Array(c),4)),s.instanceCount=c.length/4;let u=new pd(s,new nh({uniforms:r,side:2,...uC,vertexShader:`attribute vec4 aBar; uniform float uTime; varying vec3 vQ, vW; varying vec2 vI;
      void main(){ vQ = position+.5; float a = aBar.x+(position.z)*aBar.y-uTime*.045, r = 1.34+vQ.x*(.08+aBar.z*.86); vI = vec2(aBar.w,aBar.z); vec4 w = modelMatrix*vec4(cos(a)*r,position.y*mix(.02,.05,aBar.w),sin(a)*r,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`${dC} uniform float uRing; varying vec3 vQ, vW; varying vec2 vI;
      void main(){ vec3 burn = cut(vW); vec2 e = min(vQ.xz,1.-vQ.xz)/max(fwidth(vQ.xz),1e-5); float line = 1.-smoothstep(.5,1.9,min(e.x,e.y)), n = vQ.x*floor(1.5+vI.y*11.), gap = smoothstep(.07,.13+fwidth(n),min(fract(n),1.-fract(n)));
      float run = exp(-pow((vQ.x-fract(uTime*.14)*1.5+.25)*6.,2.)); vec3 plan = mix(uTone,vec3(.6,.85,1.),.35)*(line*.42+.030), earned = mix(vec3(.02,.42,.30),vec3(.05,.78,.36),vQ.x)*(gap*(.20+.30*vQ.x+.45*run)+line*.42)+vec3(.35,.5,.42)*run*gap*.30;
      gl_FragColor = vec4((mix(plan,earned,vI.x)+burn*.35)*uRing,1.); }`}));u.frustumCulled=!1;let d=(t,n)=>{let r=[];for(let e=0;e<180;e++){let n=e/180*Math.PI*2;r.push(Math.cos(n)*t,0,Math.sin(n)*t)}let i=new np(new tu().setAttribute(`position`,new X(r,3)),new sf({...uC,color:new Y(...pC[e]),opacity:n}));return i.userData.o=n,i},f=[d(1.3,.75),d(1.81,.22),d(2.32,.5)],p=new ho;p.rotation.set(.4,0,e===`airport`||e===`tower`?-.2:.2),p.add(u,...f);let m=new pd(new lm(5.6,5.6),new nh({...uC,uniforms:{uC:r.uTone,uI:{value:.24}},vertexShader:`varying vec2 vU; void main(){ vU = uv*2.-1.; vec4 c = modelViewMatrix*vec4(0.,0.,0.,1.); gl_Position = projectionMatrix*(c+vec4(position.xy*length(modelMatrix[0].xyz),0.,0.)); }`,fragmentShader:`varying vec2 vU; uniform vec3 uC; uniform float uI; void main(){ gl_FragColor = vec4(uC*uI*pow(max(0.,1.-length(vU)),3.),1.); }`}));m.renderOrder=-1;let h=o7(pC[e],t);return i.add(a,p,m,h.group),i.visible=!1,{group:i,set(e,t,n,o=800){h.set(gx(1-t*2.2),o),i.visible=t<1,r.uCut.value=t>0?n:9,a.rotation.y=e*.05;let s=gx(1-t*2.2);r.uRing.value=1-$(.1,.62,t),u.visible=r.uRing.value>.01,m.material.uniforms.uI.value=.17*s,f.forEach(e=>{e.material.opacity=e.userData.o*s})}}}async function ew(e,t,n){let r=e5(19),i=new ho,a=[[.05,1,.45],[.05,.85,.55],[.1,.45,1],[.55,.8,1],[1,.5,.1]],o=[],s=[3,0,4];for(let c of e){await r5();let e=new sm(c.map(e=>e.clone())),l=[],u=new K,d=new K,f=new K,p=new K,m=new K(0,1,0),h=(t,n,r)=>(e.getPoint(t,u),e.getTangent(t,d),f.crossVectors(d,m).normalize(),p.crossVectors(f,d),u.addScaledVector(f,Math.cos(n)*r).addScaledVector(p,Math.sin(n)*r*.55)),g=new K,_=(e,t,n,r)=>{let i=Math.sin(Math.PI*e);h(e,n,r*(.35+.9*i)),g.copy(u);let a=Math.cos(t*2.094+e*5.2)*1.35*i,o=Math.sin(t*2.094+e*5.2)*1.05*i;return u.copy(g).addScaledVector(f,a).addScaledVector(p,o)};for(let e=0;e<24;e++){let t=e%3,n=r()*6.283,i=e<3?.04:.1+r()**1.4*.75,o=[];for(let e=0;e<=14;e++){let r=e/14;o.push(_(r,t,n+r*1.6,i).toArray())}l.push({pts:o,color:a[s[t]],w:e<3?.055:.014+r()*.014,gain:e<3?.55:.34,live:.05,start:.16,end:.1,seg:110})}await r5();let v=p7(l,t);await r5(),v.mesh.material.depthTest=!0,v.mesh.renderOrder=1;let y=new Float32Array(n*3),b=new Float32Array(n*3),x=new Float32Array(n*3);for(let e=0;e<n;e++){let t=r(),n=e%3,i=r()<.3;(i?h(t,r()*6.283,1.5+r()**1.5*6):_(t,n,r()*6.283,r()**1.3*.95)).toArray(y,e*3),d.toArray(b,e*3),x.set([r(),i?r()*5|0:s[n],i?.45:1],e*3)}let S=new tu;S.setAttribute(`position`,new rl(y,3)),S.setAttribute(`aT`,new rl(b,3)),S.setAttribute(`aI`,new rl(x,3));let C={uTime:t,uFade:v.u.uFade,uHeight:{value:800},uCols:{value:a.map(e=>new K(...e))}},w=new cp(S,new nh({...uC,uniforms:C,vertexShader:`attribute vec3 aT, aI; uniform float uTime, uHeight; uniform vec3 uCols[5]; varying vec3 vC;
        void main(){ float f = fract(aI.x+uTime*.09); vec4 mv = viewMatrix*vec4(position+aT*(f-.5)*3.2,1.); gl_Position = projectionMatrix*mv; float d = -mv.z, big = pow(fract(aI.x*37.),14.), px = (.020+.035*big)*uHeight*projectionMatrix[1][1]*.5/max(d,.1), size = clamp(px,1.3,7.);
        gl_PointSize = size; vC = mix(uCols[int(aI.y+.5)],vec3(.8,1.,1.),.25+.5*big)*sin(f*3.1416)*aI.z*(.55+1.4*big)*min(1.,px/size+.25)*smoothstep(.3,1.6,d); }`,fragmentShader:`varying vec3 vC; uniform float uFade; void main(){ float c = 1.-length(gl_PointCoord-.5)*2.; if(c < 0.) discard; gl_FragColor = vec4(vC*c*c*uFade*1.5,1.); }`}));w.frustumCulled=!1,w.renderOrder=1;let T=new ho;T.add(v.mesh,w),T.visible=!1,i.add(T),o.push({set(e,t){T.visible=e>.01,v.u.uFade.value=e,C.uHeight.value=t}})}return{group:i,parts:o}}var tw=[{id:`dam`,chart:async function(e){let t=new s9(e,{span:i.months,pad:[52,44]}),n=i.today,a=[];for(let e=0;e<u9;e++)for(let t=0;t<l9;t++){if(.035+.7*((2*e+1+t*7%5/5*2.6)/28.6)>r[0])continue;let n=f9((t+.5)/l9),i=(e+.5)/u9*c9,o=(p9(i)+m9(i))/2;a.push({p:[n.x+n.ox*o,i,n.z+n.oz*o],s:[.083,c9/u9,p9(i)-m9(i)],ry:Math.atan2(n.ox,n.oz)})}let o=Array.from({length:n},(e,t)=>t+1);t.blocks(a,t.cells(a.length,o.map(e=>i.ev(e)*t.h),o.map(e=>t.X(e-.5)),.047)),t.axes([0,5,10,15,20],[[.5,`p50`],[1,`p100`]]),t.curve(i.pv,0,20,{color:t9,dash:30,at:[.12,.36],w:.024}),t.curve(i.ev,0,n,{color:_7,at:[.22,.46],w:.036,pulse:1}),t.curve(i.ac,0,n,{color:e9,at:[.32,.54],w:.03,pulse:1}),t.today(n,.52),t.glow(t.X(n),t.Y(i.ev(n)),.055,{color:_7,at:[.52,.56]});let s=t.lens(n,i.ev(n),.42,.33,.185,6.2,[{fn:i.pv,color:t9,dash:34},{fn:i.ev,color:_7},{fn:i.ac,color:e9}],[.56,.74]),[c,l]=s(i.ev(n)),u=s(i.pv(n))[1],d=s(i.ac(n))[1];return t.round(t.bracket(c-.012,u,l,-1,{color:t9,at:[.72,.78]}),.33),t.round(t.bracket(c+.012,d,l,1,{color:e9,at:[.78,.84]}),.33),t.curve(i.ev,n,i.finish,{color:_7,dash:30,at:[.86,1],w:.026,gain:.8}),t.tag(`pv`,t.X(15.4),t.Y(i.pv(15.4))-.075,.34,`l ice`),t.tag(`ev`,t.X(7.4),t.Y(i.ev(7.4))+.085,.44,`r mint`),t.tag(`ac`,t.X(5),t.Y(i.ac(5))+.09,.52,`r gold`),t.tag(`sv`,.42,.565,.74,`c mint big`),t.tag(`cv`,.42,.33-.235,.8,`c gold big`),t.tag(`fc`,t.X(16.6),t.Y(i.ev(16.6))+.1,.94,`r mint`),t},yaw:-.22,pitch:.33,dist:3.45,glow:0},{id:`airport`,chart:async function(t){let n=new s9(t,{span:28.6,h:.76,pad:[52,40]}),i=e.today,a=[];for(let e=0;e<16;e++)for(let t=0;t<4;t++){let n=-.67+e*.0893,r=.14+t*.24;a.push({p:[n,.016,rS(n,r)],s:[.084,.008,.135]})}for(let e=0;e<eS;e++)for(let t=0;t<6;t++){if(.42+e/eS*.26+(t+.5)/6*.07>r[1])continue;let n=-.74+2*h9*(e+.5)/eS,i=(t+.5)/6;a.push({p:[n,nS(n,i)+.004,rS(n,i)],s:[.076,.01,.095]})}let o=Array.from({length:i},(e,t)=>t+1),s=e.ev(i),c=e.es;n.blocks(a,n.cells(a.length,o.map(t=>e.ev(t)*n.h),o.map(e=>n.X(e-.5)),.034)),n.axes([0,6,12,18,24],[[.5,`p50`],[1,`p100`]]),n.curve(e.pv,0,24,{color:t9,dash:28,at:[.12,.36],w:.026}),n.curve(e.ev,0,i,{color:_7,at:[.24,.48],w:.036,pulse:1}),n.today(i,.46),n.glow(n.X(i),n.Y(s),.05,{color:_7,at:[.48,.52]}),await r5(),n.strip([[n.X(i),n.Y(s)],[n.X(c),n.Y(s)]],{color:_7,at:[.54,.6],w:.022}),n.strip([[n.X(c),n.Y(s)],[n.X(c),n.y0]],{color:_7,at:[.6,.66],w:.022}),n.area(()=>s,()=>0,c,i,{color:r9,at:[.64,.7],hatch:34,gain:2.2}),n.glow(n.X(c),n.Y(s),.045,{color:t9,at:[.6,.63]}),n.curve(e.ev,i,e.finish,{color:e9,dash:28,at:[.76,.94],w:.03});for(let[t,r,i]of[[24,t9,.36],[e.finish,e9,.92]])n.strip([[n.X(t),n.y0],[n.X(t),n.Y(1.02)]],{color:r,at:[i,i+.05],w:.014,dash:24,gain:.8}),n.glow(n.X(t),n.Y(1),.04,{color:r,at:[i,i+.05]});n.tag(`pv`,n.X(9.9),n.Y(.46),.34,`r ice`),n.tag(`ev`,n.X(5.4),n.Y(e.ev(5.4))+.13,.46,`r mint`),n.tag(`es`,n.X(c)-.02,n.Y(s)+.035,.64,`r mint`),n.tag(`late`,n.X(i)+.03,n.Y(s*.42),.69,`l red big`),n.tag(`plan`,n.X(24)-.01,n.Y(1.02)+.045,.4,`r ice`),n.tag(`finish`,n.X(e.finish)+.02,n.Y(1.02)+.115,.94,`c gold big`),await r5();let l=n.put(iS(),{uS:{value:0}},`varying vec3 vN; uniform float uS; void main(){ vN = normal.zyx*vec3(-1.,1.,1.); vec3 p = vec3(-position.z,position.y,position.x)*1.15+vec3(uS,`+(n.y0+.002).toFixed(3)+`,`+(n.z+.02).toFixed(3)+`); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }`,`varying vec3 vN; uniform float uFade; void main(){ float f = pow(1.-abs(normalize(vN).z),1.6); gl_FragColor = vec4(mix(vec3(.10,.55,.42),vec3(.75,1.,.95),f)*(.16+.75*f)*uFade,1.); }`,6);return n.round(l,n.y0),n.ticks.push(t=>{l.material.uniforms.uS.value=_x(_x(n.x0-.3,n.X(i)+.16,1-(1-gx(t.k/.5))**2.4),n.X(e.finish)-.15,$(.76,.95,t.k))}),n},yaw:.26,pitch:.34,dist:3.5,glow:.04},{id:`metro`,chart:async function(e){let t=o.rings.length,n=new s9(e,{span:t,h:.74,pad:[26,60]}),r=e=>e/62,i=[],a=.08;for(let e=0;e<uS;e++){let t=_x(cS,lS,(e+.5)/uS);if(t>_x(cS,lS,o.today/o.all))break;for(let e=0;e<7;e++){let n=Math.PI*(.5+(e+.5)/7);i.push({p:[t,oS+Math.sin(n)*sS,aS+Math.cos(n)*sS],s:[.023,.04,.014]})}}let s=o.rings.map((e,t)=>n.X(t+.5)),c=e=>e>5&&e<10;n.blocks(i,n.cells(i.length,o.rings.map(e=>r(e)*n.h),s,a,{color:e=>c(e)?[.55,.42,.22]:[.1,.62,.85]})),n.axes([0,3,6,9,12],[]),n.area(()=>1.06,()=>0,...o.rock,{color:e9,at:[.1,.24],hatch:22,gain:.75,order:3}),o.rings.forEach((e,t)=>{let i=.36+t*.012,l=n.Y(r(o.cost[t])),u=n.Y(r(o.planCost[t]));n.box(s[t],l,.088,Math.max(.006,n.Y(r(e))-l),{color:c(t)?r9:_7,d:.1,at:[i,i+.06],gain:2.4}),n.strip([[s[t]-a*.62,u],[s[t]+a*.62,u]],{color:t9,at:[.54+t*.008,.58+t*.008],w:.012,gain:1.1,order:7})});let l=e=>[[n.x0+.01,n.Y(r(e[0]))],...dS(e.map((e,t)=>[s[t],n.Y(r(e))])),[n.x1-.01,n.Y(r(e.at(-1)))]];return n.strip(l(o.cost),{color:e9,at:[.16,.38],w:.034,pulse:1,order:7}),n.strip(l(o.bill),{color:n9,at:[.66,.8],w:.026,dash:26,gain:1.5,order:7}),n.today(t,.8,1.02),n.tag(`rev`,s[1],n.Y(r(52))+.085,.1,`c sky`),n.tag(`cost`,s[3],n.Y(r(o.cost[3]))-.075,.38,`c gold`),n.tag(`margin`,s[10]+.045,n.Y(r(54))+.055,.5,`c mint`),n.tag(`plan`,s[4]+.06,n.Y(r(20)),.62,`c ice`),n.tag(`rock`,n.X((o.rock[0]+o.rock[1])/2),n.Y(1.06)-.055,.48,`c red big`),n.tag(`bill`,s[7]+.06,n.Y(r(o.bill[8]))-.095,.8,`c sky`),n},yaw:.2,pitch:.13,dist:3.52,away:1.45,glow:.1},{id:`tower`,chart:async function(e){let n=new s9(e,{y0:.05,h:.7,z:1.1,pad:[26,40]}),r=[],i=[],a=-.5,o=-.1,s=.27,c=.2,l=t.today;for(let e=0;e<l;e++)for(let o=0;o<4;o++){let[u,d,f]=nC(tC(e)+(1-tC(e))*((o+.5)/4)),p=t.ev*n.h/l;r.push({p:[u,eC(e+1)-.004,d],s:[(1-tC(e))*_S/4,.012,gS],ry:-f}),i.push({p:[a+(o%2?.25:-.25)*s,n.y0+p*(e+.5),n.z-.05-(o>1?c/2:0)],s:[s/2,p*.9,c/2]})}n.blocks(r,i),n.strip([[-.72,n.y0],[.74,n.y0]],{at:[0,.1],w:.01,gain:.8});let u=t.ac*n.h/13;for(let e=0;e<13;e++)n.box(o,n.y0+u*(e+.04),s,u*.9,{color:e9,d:c,at:[.16+e*.012,.21+e*.012],gain:1.1});n.strip([[-.72,n.Y(1)],[.74,n.Y(1)]],{color:t9,at:[.06,.18],w:.022,dash:26}),n.tag(`bac`,-.72,n.Y(1)+.04,.16,`l ice`),n.strip([[-.355,n.Y(t.ev)],[o-s/2-.02,n.Y(t.ev)]],{color:_7,at:[.36,.4],w:.014}),n.bracket(o-s/2-.02,n.Y(t.ev),n.Y(t.ac),-1,{color:r9,at:[.38,.44]}),await r5();let d=.44,f=[.5,.74];n.box(o,n.Y(t.ac)+.004,s,n.h*(1-t.ac)-.006,{color:t9,d:c,at:f,drop:d,hatch:20,gain:.95}),n.box(o,n.Y(1)+.002,s,n.h*(t.eac-1),{color:r9,d:c,at:f,drop:d,hatch:30,gain:2.4});let p=n.strip([[o,0],[o,1]],{at:[.44,.5],w:.01,gain:1.2}),m=[-.07,.07].map(e=>n.strip([[o+e,0],[o,.07]],{at:[.44,.5],w:.009,gain:1.1}));return n.ticks.push(e=>{let r=gx((e.k-f[0])/(f[1]-f[0])),i=n.Y(t.eac)+d*(1-r*r*(3-2*r))+.9*gx((e.k-.78)/.1)**2;p.position.y=i+.07,m.forEach(e=>{e.position.y=i})}),n.bracket(.065,n.Y(1),n.Y(t.eac),1,{color:r9,at:[.8,.86]}),n.tag(`ev`,a,n.y0-.055,.12,`c mint`),n.tag(`ac`,o,n.y0-.055,.3,`c gold`),n.tag(`cv`,a-s/2-.07,n.Y(t.ac)+.045,.43,`l red`),n.tag(`etc`,.085,n.Y((t.ac+1)/2),.76,`l ice`),n.tag(`over`,.035+.085,n.Y(t.eac)+.012,.86,`l red big`),n.tag(`eac`,.085,n.Y(t.ac*.45),.94,`l gold`),n},yaw:.24,pitch:.18,dist:3.85,glow:.6}],nw=2.4,rw=5.985,iw=tw.length,aw=(...e)=>new K(...e),ow=e=>{let t=gx(e-2,0,iw-.001),n=Math.floor(t);return[n,t-n]},sw=e=>{for(let t=-1;t<iw;t++){let n=t<0?1.6:2+t+.925,r=t<0?2.03:t===iw-1?rw:2+t+1.03;if(e>n&&e<r)return{b:t,f:(e-n)/(r-n)}}return null},cw=[aw(5,.4,-27)];for(let e=0;e<iw;e++){let{yaw:t,pitch:n}=tw[e],r=aw(-Math.sin(t)*Math.cos(n),-Math.sin(n),-Math.cos(t)*Math.cos(n));cw.push(cw[e].clone().addScaledVector(r,30).add(aw(e%2?-2:2,e===iw-1?6:6.2,0)))}var lw=.2*nw,uw=cw.map((e,t)=>{let n=t?cw[t-1].clone().add(aw(0,-2.4,-1)):aw(3,0,0),r=e.clone().add(aw(0,t<iw?lw:-3,t<iw?0:-14)),i=t%2?-4:4;return[n,n.clone().lerp(r,.25).add(aw(i*.7,-1.2,0)),n.clone().lerp(r,.55).add(aw(i,-1.6,0)),n.clone().lerp(r,.82).add(aw(i*.3,-.5,0)),r]});function dw(e,t,r,i,a){let o=new ho;o.scale.setScalar(nw);let c=tw.map(e=>({...e,...lC(e.id,e.glow,r,a)})),l=new ho,u=0,d=!1,f;c.forEach((e,t)=>{e.place=cw[t],e.rise=0,e.group.visible=!1,e.group.position.copy(e.place).divideScalar(nw),o.add(e.group)});let p=(e,t)=>Math.min($(.035,s+.015,t),c[e].rise),m=(e,t,r,i,a,o,s)=>{let l=(s.b-s.t)/s.h,u=tw[e],d=n(t,e),f=_x(Math.max(1,.82/a.aspect,.74/l),Math.max(1,1.62/a.aspect),r),m=1+(u.away||.85)*(1-p(e,t)),h=c[e].use(r<.3).pose(t),g=u.dist*f/h.d*m;i.look.copy(h.at).multiplyScalar(nw),i.pos.copy(h.eye).sub(h.at).multiplyScalar(g*nw).add(i.look),i.cam=d.cam;let _=c[e].board;if(d.cam>0&&_){let e=Math.tan(o*Math.PI/360),t=s.small?.8:1,[n,a]=_.pad,c=26*t,l=_.x1-_.x0,u=_.y0-.07,f=_.y0+_.h*1.17,p=s.b-s.t-c*2,m=Math.min((s.r-s.l-(n+a)*t)/(l+.05),p/(f-u)),h=gx(p/(f-u)/m,1,1.5);_.stretch(h);let g=(_.x0+_.x1)/2-(n-a)*t/2/m,v=(u+f)/2*h+r*((s.t+s.b)/2-s.h/2)/m,y=1.05,b=s.h/m/(2*e);i.side=(s.l+s.r)/2/s.w-.5,fw.set(g,v,y).multiplyScalar(nw),i.look.lerp(fw,d.cam),fw.set(g-.1*(1-d.k),v+.03,y+b).multiplyScalar(nw),i.pos.lerp(fw,d.cam)}return i.pos.add(cw[e]),i.look.add(cw[e]),i},h={pos:aw(),look:aw()},g={pos:aw(),look:aw()},_=aw(),v=aw();return{group:o,extra:l,worlds:c,flight:sw,start(){d=!0},async planets(){for(let[e,n]of c.entries())n.planet=_C(n.id,t,cw[e].y),n.planet.group.position.copy(cw[e]).y+=lw,n.planet.group.scale.setScalar(.86*nw),l.add(n.planet.group),n.swarm=gC(n.id,t,i,e),n.swarm.points.position.copy(cw[e]),n.swarm.points.scale.setScalar(nw),l.add(n.swarm.points),await r5();f=await ew(uw,t,i?2600:6e3),l.add(f.group)},async prepare(e,n,r,i,a){let o=c[e];if(o.board)return;let s=await o.chart(t);s.group.renderOrder=3,o.group.add(s.group),s.tick({k:1,fade:1,fly:1});let l=[];o.group.traverse(e=>{e.isMesh&&l.push(e)});let u=l.map(e=>e.visible),d=l.map(e=>e.frustumCulled);l.forEach(e=>{e.visible=!0,e.frustumCulled=!1}),o.group.visible=!0,n.setRenderTarget(a);let f=n.compileAsync(o.group,r,i);n.setRenderTarget(null),o.group.visible=!1,await f;for(let e of l)await new Promise(e=>setTimeout(e,16)),l.forEach(t=>{t.visible=t===e}),o.group.visible=!0,n.setRenderTarget(a),n.render(o.group,r),n.setRenderTarget(null),o.group.visible=!1,l.forEach((e,t)=>{e.visible=u[t]});l.forEach((e,t)=>{e.frustumCulled=d[t]}),o.board=s,o.ready=!0},films:c,draw(e,t,i,a,o,s=1,l=1){if(!d)return null;let m=gx(t-u,0,.1);if(u=t,c.forEach(e=>{e.group.visible=!1,e.planet.group.visible=!1,e.swarm.hide(),e.rise=e.ready&&e.film.any?r.matches?1:Math.min(1,e.rise+m/1.2):0}),f.parts.forEach((t,n)=>{let r=2+n-(n===iw?.105:.29),i=e<r&&n?0:n?$(r,r+(n===iw?.05:.09),e):$(1.05,1.6,e);t.set(e<5.985?i*(n<iw?1-$(2+n+.03,2+n+.1,e):1-$(5.9670000000000005,5.9830000000000005,e)):0,o)}),c.forEach((t,n)=>{let r=t.use(l<.3),i=e-2-n;if(e>=6.385000000000001)return r.drop();i>-1.15&&i<1.3?r.load():(!n||i>-1.7&&i<1.6)&&r.load(!0),i<-.45||i>1.2?r.drop():i<0?r.prepare(.04,a):i>=1?r.prepare(.99,a):r.any||r.prepare(i,a)}),e<.8||e>=5.985)return null;let h=sw(e),[g,_]=ow(e),v=e<2?0:g+1,y=c[g];if(v<iw){let n=c[v],r=e<2?$(.85,1.15,e):$(.735,.82,_);n.planet.set(t,r>0?0:1,9,o),n.swarm.set(r,0,0,0,o,s),n.planet.group.scale.setScalar(.86*nw*Math.max(.001,r))}if(e<2)return null;let b=p(g,_),x=_x(1.42,-.95,b);y.planet.group.scale.setScalar(.86*nw),y.planet.set(t,b,x,o);{let e=n(_,g);y.swarm.set(1,b,e.before<1?1:.35,$(.925,.995,_),o,s*(e.dim>.98?.4:1))}if(!y.ready||!y.film.any||b<=0||h&&h.b===g&&h.f>.55)return null;let S=n(_,g);return y.group.visible=!0,y.board.tick(S),y.group.updateMatrixWorld(!0),y.film.show(_,fw.copy(i.position).sub(y.place).divideScalar(nw),b>=1?-9:x,h&&h.b===g,S,a,r.matches?1:m),{id:y.id,board:y.board,st:S,place:y.place}},pose(e,t,n,r,i,a,o,s){let c=sw(e),[l,u]=ow(e);if(!c)return m(l,u,t,n,r,i,a);let{b:d,f}=c;d<0?(h.pos.copy(o),h.look.copy(s)):m(d,Math.min(e-2-d,.999),t,h,r,i,a),d<iw-1?m(d+1,Math.max(0,e-2-d-1),t,g,r,i,a):(g.pos.copy(cw[iw]).add(fw.set(0,0,10)),g.look.copy(g.pos).add(fw.set(0,0,-20))),n.cam=0;let p=$(0,1,f),y=1-p;return _.copy(h.pos).lerp(g.pos,.16).add(fw.set(0,d<0?2.6:5.6,0)),v.copy(g.pos).lerp(h.pos,.3).add(fw.set(0,d<iw-1?2.4:0,0)),n.pos.set(0,0,0).addScaledVector(h.pos,y*y*y).addScaledVector(_,3*y*y*p).addScaledVector(v,3*y*p*p).addScaledVector(g.pos,p*p*p),n.look.copy(h.look).lerp(g.look,$(0,.62,f)),n}}}var fw=new K,pw={transparent:!0,depthWrite:!1,blending:2,side:2},mw=1.95,hw=.9;function gw(e){let t=new ho,n={uTime:e,uA:{value:0},uB:{value:0},uC:{value:0},uOn:{value:0},uFocus:{value:new K(1,1,1)}},r=e5(5),i=(e,r,i,a={},o=3)=>{let s=new pd(e,new nh({...pw,uniforms:{...n,...a},vertexShader:r,fragmentShader:i}));return s.frustumCulled=!1,s.renderOrder=o,t.add(s),s},a=(e,t,n,r)=>{for(let a=0;a<4;a++){let o=i(new gp(.4*t,.4*t,.15*t,64,1),`varying vec3 vN, vV; varying vec2 vU; varying float vK; void main(){ vU = uv; vK = abs(normal.y); vec4 p = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix*p; }`,`varying vec3 vN, vV; varying vec2 vU; varying float vK; uniform float uTime, uOn; void main(){ float f = pow(1.-abs(dot(vN,vV)),2.), d; vec2 q = vU*2.-1.; if(vK > .5) d = smoothstep(.90,.97,length(q))*.9+.05; else d = smoothstep(.12,.0,min(vU.y,1.-vU.y))*.8+.10+step(.62,fract(vU.x*22.+uTime*${(.1+a*.05).toFixed(2)}))*step(abs(vU.y-.5),.14)*.75; gl_FragColor = vec4(vec3(${n.join(`,`)})*(d+f*.30)*${r.toFixed(2)}*uOn,1.); }`);o.position.y=(a-1.5)*.205*t,e.add(o)}},o=new ho;a(o,1,_7,.9),t.add(o);let s=(e,t,n)=>{let r=new cm(e,t),a=r.attributes.position.count,o=new Float32Array(a*3);for(let e=0;e<a;e++)o[e*3+e%3]=1;return r.setAttribute(`aB`,new rl(o,3)),i(r,`attribute vec3 aB; varying vec3 vB, vP, vN, vV; void main(){ vB = aB; vP = position; vec4 p = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normalize(position)); vV = normalize(-p.xyz); gl_Position = projectionMatrix*p; }`,`varying vec3 vB, vP, vN, vV; uniform float uTime, uOn, uA; uniform vec3 uFocus, uHit[4]; void main(){ float g = ${n?`uA`:`1.`}, y = vP.y/${e.toFixed(2)}*.5+.5; if(y > g*1.04) discard; vec3 w = fwidth(vB); float m = min(min(vB.x/w.x,vB.y/w.y),vB.z/w.z), l = 1.-smoothstep(.3,1.5,m), f = pow(1.-abs(dot(vN,vV)),2.6); vec3 c = ${n?`vec3(.10,.62,1.)`:`vec3(.12,.30,.48)`}; float edge = exp(-abs(y-g*1.02)*30.)*step(g,.995), hit = 0.;
        ${n?`for(int i=0;i<4;i++){ float t = fract(uTime*.31+float(i)*.25), d = distance(normalize(vP),uHit[i]); hit += smoothstep(.10,.0,abs(d-t*.9))*(1.-t)*(1.-t)+exp(-d*d*90.)*(1.-t); }`:``}
        gl_FragColor = vec4((c*(l*(.16+.5*f)+f*.34+edge*(.5+l))+vec3(1.,.42,.10)*hit*(.35+l*1.4)*smoothstep(.9,1.,g))*uOn*${n?`uFocus.x`:`.9`},1.); }`,n?{uHit:{value:c}}:{})},c=[[-.8,.42,.42],[-.62,-.5,.6],[.3,.86,.42],[.78,-.18,.6]].map(e=>new K(...e).normalize()),l=s(mw,3,!0),u=[[4.35,1.25,-4.2,.62],[3.9,-2.3,-3.6,.52],[-4.1,-4.2,-5.2,.5]].map(([e,n,r,i])=>{let o=new ho,c=s(mw*.8,2,!1);return o.add(c),a(o,1.1,[.1,.34,.52],.55),o.scale.setScalar(i),o.position.set(e,n,r),t.add(o),o}),d=i(new um(1.2100000000000002,1.4900000000000002,160,1),`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,`varying vec3 vP; uniform float uTime, uOn, uB; uniform vec3 uFocus; void main(){ float r = length(vP.xy), a = atan(vP.y,vP.x)/6.28318+.5, n = a*12., i = floor(n), x = fract(n), y = (r-${1.2100000000000002.toFixed(2)})/.28; if(a > uB*1.01) discard;
      float open = step(.5,fract(sin(i*12.7)*43.7)), gap = smoothstep(.0,.03,x-.05)*smoothstep(.0,.03,.95-x), fx = fwidth(n)*1.4, fy = fwidth(y)*1.4, bx = min(x-.05,.95-x), by = min(y,1.-y); float line = max(1.-smoothstep(0.,fx,bx),1.-smoothstep(0.,fy,by))*gap;
      float bars = step(.55,fract(x*9.))*step(.18,y)*step(y,.82)*(1.-open), pass = open*smoothstep(.10,.0,abs(y-fract(uTime*.5+i*.37)))*smoothstep(.35,.0,abs(x-.5)); vec3 c = mix(vec3(1.,.50,.10),vec3(.05,1.,.45),open);
      gl_FragColor = vec4(c*(line*1.15+gap*(.07+.10*open)+bars*.34+pass*.9)*uOn*uFocus.y,1.); }`);d.rotation.x=-1.12;let f=i(new gp(hw,hw,.44,160,1,!0),`varying vec2 vU; varying float vF; void main(){ vU = uv; vec3 n = normalize(normalMatrix*normal); vF = n.z; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,`varying vec2 vU; varying float vF; uniform float uTime, uOn, uC; uniform vec3 uFocus; float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
      void main(){ float rows = 5., head = fract(uTime*.045), row = floor(vU.y*rows), y = fract(vU.y*rows), age = fract(head-vU.x+1.), col = floor(vU.x*110.), word = step(.24,h(vec2(floor(col/5.),row)))*step(.16,h(vec2(col,row+7.))), ink = word*smoothstep(.22,.30,y)*smoothstep(.70,.62,y)*step(.22,fract(vU.x*110.)); float vis = step(age,uC*1.001), fresh = exp(-age*22.); 
      float edge = smoothstep(.035,.0,min(vU.y,1.-vU.y))*.5; gl_FragColor = vec4(vec3(.55,.82,1.)*(ink*(.42+2.*fresh)+edge+.03+fresh*.35)*vis*uOn*uFocus.z*mix(.35,1.,smoothstep(-.2,.3,vF)),1.); }`);f.rotation.x=.14;let p=new Float32Array(1680);for(let e=0;e<1680;e++)p[e]=r();let m=new tu;m.setAttribute(`position`,new rl(new Float32Array(1260),3)),m.setAttribute(`aS`,new rl(p,4));let h=new cp(m,new nh({...pw,uniforms:{...n,uRatio:{value:1},uHit:{value:c}},vertexShader:`attribute vec4 aS; uniform float uTime, uRatio, uA, uB; uniform vec3 uHit[4]; varying vec3 vC; varying float vL;
      void main(){ float own = step(aS.x,.42), t = fract(uTime*(.07+.05*aS.y)+aS.z); vec3 d, p; float r;
        if(own > .5){ float a = floor(aS.w*5.)*1.2566+.4+aS.y*.22; d = normalize(vec3(cos(a),.22*sin(a*2.)+.10,sin(a))); r = mix(4.6,.34,t); p = d*r; p.y *= smoothstep(.3,3.,r); vC = vec3(.10,1.,.50); vL = smoothstep(0.,.12,t)*smoothstep(1.,.92,t); }
        else { d = normalize(uHit[int(aS.w*3.99)]+(aS.xyz-.5)*.26); float k = min(t*1.6,1.), b = max(0.,t*1.6-1.); r = mix(5.2,${1.97.toFixed(2)},k)+b*1.6*uA; p = d*r+cross(d,vec3(.2,1.,.3))*b*b*1.8; if(uA < .95 && k >= 1.) p = d*mix(${mw.toFixed(2)},.4,b); vC = vec3(1.,.45,.12); vL = smoothstep(0.,.1,t)*(1.-b*1.6); }
        vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; gl_PointSize = uRatio*clamp(26./-mv.z,2.,7.)*(.6+.8*aS.y); }`,fragmentShader:`varying vec3 vC; varying float vL; uniform float uOn; void main(){ float d = length(gl_PointCoord-.5)*2.; if(d > 1.) discard; gl_FragColor = vec4(vC*(pow(1.-d,2.)*.9+pow(1.-d,6.)*2.)*vL*uOn,1.); }`}));return h.frustumCulled=!1,h.renderOrder=4,t.add(h),{group:t,tags:[{id:`a`,x:0,y:2.11,z:0,at:0,align:`c sky`},{id:`b`,x:0,y:-.84,z:1.22,at:1,align:`c mint`},{id:`c`,x:0,y:.6,z:0,at:2,align:`c ice`},{id:`o`,x:4.35,y:.3,z:-4.2,at:0,align:`c axis`}],tick(e,r,i){let a=$(-.06,.04,e)*(1-$(.8,.92,e));if(t.visible=a>.01,!t.visible)return null;let s=$(.02,.17,e),c=$(.24,.38,e),p=$(.45,.6,e),m=e<.23?0:e<.44?1:e<.64?2:3;n.uOn.value=a,n.uA.value=s,n.uB.value=c,n.uC.value=p;let g=[0,1,2].map(e=>m===3||m===e?1.12:.5);return n.uFocus.value.lerp(new K(...g),.12),h.material.uniforms.uRatio.value=i,o.rotation.y=r*.12,l.rotation.y=0,d.rotation.z=r*.05,f.rotation.y=-r*.06,u.forEach((e,t)=>{e.rotation.y=r*.05*(t%2?1:-1)}),{on:a,step:m,shown:[s,c,p]}}}}async function _w(e,{stage:t,still:n,labels:r=[],tags:i={},upright:o,textHeight:s=()=>null,textRight:c=()=>480}){let l=Math.min(innerWidth,innerHeight)<700||matchMedia(`(pointer: coarse)`).matches,u=new ex({canvas:e,antialias:!1,powerPreference:`high-performance`});u.debug.checkShaderErrors=!1,u.toneMapping=7,u.toneMappingExposure=1.15;let d=new as,f=new i_(38,1,.05,120),p=i5(u,l?768:1536),m=p.texture;d.background=m;let h=l?6e4:11e4,g=a5(l?900:2e3,e5(5)),_=await p5(h,m),v=_.uniforms.uTime,y=h7(v,innerWidth<innerHeight*.8),b=g7(v),x=gw(v),S=function(){let e={uDim:{value:0},uRatio:{value:1}},t=new pd(new lm(2,2),new nh({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:`void main(){ gl_Position = vec4(position.xy,0.,1.); }`,fragmentShader:`uniform float uDim, uRatio; void main(){ vec2 p = gl_FragCoord.xy/uRatio, a = abs(fract(p/28.)-.5)*28., b = abs(fract(p/140.)-.5)*140.; float l = smoothstep(13.2,14.,max(a.x,a.y))*.35+smoothstep(69.,70.,max(b.x,b.y)); gl_FragColor = vec4(vec3(.002,.014,.026)+vec3(.010,.050,.058)*l, .90*uDim); }`}));return t.frustumCulled=!1,t.renderOrder=2,t.visible=!1,{mesh:t,set(n,r){e.uDim.value=n,e.uRatio.value=r,t.visible=n>.002}}}(),C=dw(m,v,n,l,()=>{le=-1}),T=i7(v,l,1.75),E={pos:new K,look:new K},D=new K,O=new K;T.group.rotation.set(.3,0,.16),d.add(g,T.group,_.glass,_.dust,y.group,b.group,x.group,S.mesh,C.group,C.extra),x.group.visible=!1;let k=new lx(u,new _i(1,1,{type:w,samples:l||devicePixelRatio>1.1?2:4})),A=new hx(new G(1,1),.32,.32,.62);k.addPass(new ux(d,f)),k.addPass(A),k.addPass(function(e){let t=new fx,n=`gl_FragColor = texture2D( tDiffuse, vUv );`;return t.uniforms.tGlow={value:e.glow},t.material.fragmentShader=t.material.fragmentShader.replace(`uniform sampler2D tDiffuse;`,`uniform sampler2D tDiffuse, tGlow;`).replace(n,`${n} gl_FragColor.rgb += texture2D( tGlow, vUv ).rgb;`),t}(A));let j=1,M=1,N=Math.min(devicePixelRatio,2),P=1,F=``;function ee(){let t=`${e.clientWidth||innerWidth} ${e.clientHeight||innerHeight} ${N}`;t!==F&&(F=t,j=e.clientWidth||innerWidth,M=e.clientHeight||innerHeight,P=o?.matches?0:gx((j/M-.8)/.45),u.setPixelRatio(N),u.setSize(j,M,!1),k.setPixelRatio(N),k.setSize(j,M),A.setSize(j*N*.5,M*N*.5),f.aspect=j/M,_.uniforms.uRatio.value=g.material.uniforms.uRatio.value=N,_.uniforms.uHeight.value=M*N)}addEventListener(`resize`,ee),ee();let te=new G,ne=new G,re=new o1,ie=new K,I=new K,ae=new au(new K(0,0,1),-.6),oe=new na,L=!1;addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(te.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),L=!0)},{passive:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{L=!1,te.set(0,0)});let se=null;function ce(e,t,n,r,a,o,s=1){if(se&&se!==e)for(let e of Object.values(i[se]||{}))e.style.visibility=`hidden`;if(se=e,e)for(let c of t){let t=i[e]?.[c.id];if(!t)continue;let l=a*gx((r(c)-c.at)*28);if(t.style.visibility=l>.02?`visible`:`hidden`,l<=.02)continue;I.set(c.x,c.y*s,c.z).multiplyScalar(n),o&&I.add(o),I.project(f);let u=t.offsetWidth,d=c.align[0],p=d===`l`?0:d===`r`?u:u/2,m=gx((I.x*.5+.5)*j-p,6,j-u-6);t.style.opacity=l,t.style.transform=`translate(${m.toFixed(1)}px, ${((.5-I.y*.5)*M).toFixed(1)}px) translateY(-50%)`}}let le=-1,ue=0,de=!1,fe=1,pe=innerHeight;function me(e,t,n){let i=e,a=i>=rw,o=0;a&&(n=i>8.85?$(8.9,9.1,i):0,o=$(9.56,9.84,i),e=0);let l=_.uniforms,p=$(.06,.94,e),m=1-$(.02,.32,e),v=!a||i>8.88&&o<1;d.backgroundIntensity=l.uSkyOn.value=ue*ue*(3-2*ue),l.uTime.value=g.material.uniforms.uTime.value=t,l.uForm.value=gx(n*1.7),l.uPour.value=p,l.uSolid.value=gx((n-.36)/.5)*(1-$(.03,.3,e))*(1-o),_.glass.visible=v&&l.uSolid.value>0,_.dust.visible=v&&e<1.97,l.uOut.value=Math.max(o,$(1.8,1.97,e)),_.dust.geometry.setDrawRange(0,Math.floor(h*fe)),_.glass.rotation.set(-ne.y*.16+Math.sin(t*.37)*.025,ne.x*.3+Math.sin(t*.27)*.13,0),l.uTilt.value.setFromMatrix4(oe.makeRotationFromEuler(_.glass.rotation));let w=s(i),A=.5,F=.31;if(w!==null){let e=Math.max(156,pe-w-10);A=(e-66)/M,F=(e+66)/2/M}let ee=w===null?{l:c()+(M<521?10:28),r:j-(j>1180?58:34),t:M<521?62:80,b:M-(M<521?14:34),w:j,h:M,small:M<521}:{l:10,r:j-10,t:62,b:Math.max(150,pe-w-6),w:j,h:M,small:!0},le=P*Math.max(0,1.6/(j/M)-1)*6,de=$(1.6,1.98,e),me=$(rw-.055,rw,e);f.fov=_x(56,38,P),O.set(_x(0,.5,p),_x(.05,1.1,p),_x(6+le,_x(10.4,7.6,P)+le*.5,p)),D.set(0,0,0);let he=_x(.158,.17,p),ge=.5-F;if(P<1){let e=Math.max(6.5,3.05/A,2.95/f.aspect);O.z=_x(_x(e,Math.max(10.4,4.6/A),p),O.z,P)}if(de>0){let t=_x(46,38,P);C.pose(e,P,E,f,t,ee,O,D),O.copy(E.pos),D.copy(E.look),f.fov=_x(f.fov,t,de*(1-me)),he*=1-me,ge*=1-me}let _e=i>7.9&&i<8.88;if(a&&!v){let e=_x(Math.max(4.55/(1.063*A),4.1/(1.063*f.aspect)),8.2,P)+le*.6;O.set(0,_e?e*.2:0,_e?e:8.4),he=_e?.19:0,ge=_e?.5-F:0}f.position.copy(O),f.lookAt(D),f.translateX(ne.x*_x(.22,.5,de)),f.translateY(ne.y*_x(.14,.25,de)),f.lookAt(D),f.setViewOffset(j,M,-(de>0&&E.cam?_x(he*P,E.side,E.cam):he*P)*j,ge*(1-P)*M,j,M),f.updateMatrixWorld(),y.tick(gx((n-.1)/.9),v?m*(1-o):0,f),T.set(gx(n*1.15)*_x(1,.22,p),v?_x(1,.6,p)*(1-o)*(1-$(1.8,1.97,e)):0,M*N,fe);let et=C.draw(a?99:e,t,f,u,M*N,fe,P);S.set(et?et.st.dim:0,N),b.tick(a?[$(rw,6.07,i)*(1-$(6.92,7,i)),((e,t,n)=>$(6.87,6.97,n)*(1-$(7.8500000000000005,7.930000000000001,n)))(6.92,7.9,i),$(9.8,10,i)]:[0,0,0],[Math.sin((i-6)*5)*.5,(i-7.4)*1.6,0],M*N);let tt=x.tick(a?i-8:-1,t,N);et?ce(et.id,et.board.tags,nw,()=>et.st.k,et.st.fade,et.place,et.board.sy):tt?ce(`security`,x.tags,1,e=>tt.shown[e.at]-.6+e.at,tt.on):se&&ce(null),L&&m>.6?(re.setFromCamera(te,f),re.ray.intersectPlane(ae,ie)&&l.uPointer.value.lerp(ie,.14)):l.uPointer.value.set(9,9,0);let nt=$(.72,.94,e)*(1-$(1.52,1.68,e));r.forEach((e,t)=>{if(e.style.visibility=nt>.02?`visible`:`hidden`,e.style.opacity=nt,nt<=.02)return;t<3?I.set(-1.95,d5[t].from[1]+.58,d5[t].from[2]):I.set(2.75,.62,0),I.project(f);let n=e.offsetWidth/2;e.style.transform=`translate(${gx((I.x*.5+.5)*j,n+8,j-n-8).toFixed(1)}px, ${((.5-I.y*.5)*M).toFixed(1)}px) translate(-50%, -50%)`}),k.render()}let he=0,ge=0;function _e(e){if(e>.12||(he+=e,++ge<60))return;let t=he/ge;ge=he=0,t<.0205||(N>1?(N=Math.max(1,N*.9),ee()):t>.027&&fe>.6&&(fe-=.2))}let et=e=>{u.setRenderTarget(k.renderTarget1);let t=e.map(e=>u.compileAsync(e,f,d));return u.setRenderTarget(null),Promise.all(t)},tt=new ho,nt=new lm(2,2);for(let e of[A.materialHighPassFilter,...A.separableBlurMaterials,A.compositeMaterial])tt.add(new pd(nt,e));let rt=et([T.group,_.glass,_.dust,y.group,g,tt]),it=p.bake().then(()=>{de=!0,le=-1,n.matches&&(ue=1)});for(let e of[_.uniforms.uMap.value,_.uniforms.uShape.value])await e.image.decode?.(),await r5(),u.initTexture(e);await rt;let at=t(),ot=performance.now(),st=0,ct=0,lt=0,ut=e=>{let t=Math.max(0,Math.floor(e-2+.04));return e<1.6?Math.round(e):e<5.95?2+t+a(e-2-t):e>7.95&&e<8.86?8.7:e<8.86?e<7?6.5:7.5:e<9.7?9.3:10};addEventListener(`resize`,()=>{le=-1}),me(n.matches?ut(at):at,0,+!!n.matches),u.setAnimationLoop(function(e){let r=(e-ot)/1e3,i=Math.min(r,.05);if(ot=e,n.matches){let e=ut(t());e!==le&&(le=e,pe=innerHeight,ne.set(0,0),me(e,4,1));return}le=-1,st+=i,de&&(ue=Math.min(1,ue+i/1.8)),pe+=(innerHeight-pe)*(1-Math.exp(-i*7)),ct=Math.min(1,ct+i/3.8);let a=t();Math.abs(a-at)>1.3&&(at=a),at+=(a-at)*(1-Math.exp(-Math.min(r,.12)*4.5)),ne.lerp(te,1-Math.exp(-i*3)),(at>6.05&&at<7.9||at>9.99)&&Math.abs(a-at)<2e-4&&lt++%2||(me(at,st,1-(1-ct)**2.2),st>4&&_e(r))}),(async()=>{let e=e=>new Promise(t=>setTimeout(()=>window.requestIdleCallback?requestIdleCallback(t,{timeout:600}):t(),e));await rt,await C.planets(),await et([C.extra]),C.start(),le=-1,t()<1&&!n.matches&&await e(2600),await it;let r=gx(Math.round(t())-2,0,3);for(let t of[r,0,1,2,3])await C.prepare(t,u,f,d,k.renderTarget1),le=-1,await e(60);for(let t of[x.group,b.group,S.mesh]){let n=t.visible,r=t.children.map(e=>e.visible);t.visible=!0,t.children.forEach(e=>{e.visible=!0}),u.setRenderTarget(k.renderTarget1);let i=u.compileAsync(t,f,d);u.setRenderTarget(null),t.visible=n,t.children.forEach((e,t)=>{e.visible=r[t]}),await i,await e(40)}document.documentElement.dataset.scenes=`ready`})()}export{_w as createScene};