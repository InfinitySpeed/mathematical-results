"use strict";
function pop(a){let s=0;while(a){s+=a&1;a>>>=1;}return s;}
let cases=0,masks=0,covariances=0;
for(let b=3;b<=14;b++)for(let [u,v] of [[1,3],[1,4],[2,5],[3,5],[1,2],[4,5]]){
 let D=BigInt(b*(b-1)),L=D/2n,N=BigInt(v)**BigInt(b),sig=BigInt(u*(v-u))**2n;
 let v0=0n,v1=0n,v2=0n,c0=0n,c1=0n,mean=0n;
 for(let mask=0;mask<(1<<b);mask++){
  let t=pop(mask),w=BigInt(u)**BigInt(t)*BigInt(v-u)**BigInt(b-t),x=Array.from({length:b},(_,i)=>BigInt((mask>>i&1)?v-u:-u));
  let S=BigInt(v*t-b*u),T=BigInt(t*(v-u)**2+(b-t)*u*u),R=S*S-T;
  let y=D*x[0]*x[1]-R,z=D*x[0]*x[2]-R,a=b>=4?D*x[2]*x[3]-R:0n;
  v0+=w*y*y;v1+=w*y*z;v2+=w*y*a;c0+=w*y*(BigInt(b)*x[0]-S);c1+=w*y*(BigInt(b)*x[2]-S);mean+=w*y;masks++;
 }
 if(mean||c0||c1||v0*L!==N*D*D*sig*(L-1n)||v1*L!==-N*D*D*sig||(b>=4&&v2*L!==-N*D*D*sig))throw Error("nonfair block covariance");
 cases++;covariances+=b>=4?6:5;
}
console.log(JSON.stringify({cases,masks,covariances}));
