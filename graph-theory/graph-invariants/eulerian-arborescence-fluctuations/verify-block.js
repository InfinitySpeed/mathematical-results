"use strict";
function C(n,k){if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z;}
function pop(a){let s=0;while(a){s+=a&1;a>>>=1;}return s;}
let regimes=0,types=0,masks=0,literal=0;let max=0;
for(let p=3;p<=102;p++){
 let N=2n**BigInt(p),a=BigInt(p*(p-1)),L=a/2n;
 let mu1=0n,mu2=0n,cross=0n,asym=0n;
 for(let t=0;t<=p;t++){
  let W=C(p,t),S=BigInt(2*t-p),R=S*S-BigInt(p);
  mu1+=W*R;mu2+=W*R*R;cross+=W*R*S;asym+=W*S*S;types++;
 }
 if(mu1!==0n||cross!==0n||mu2*L!==N*a*a||asym!==N*BigInt(p))throw Error("total covariance decomposition");
 if(p<=20){
  let s0=0n,s1=0n,s2=0n,s3=0n,s4=0n;
  for(let x=0;x<(1<<p);x++){
   let y=Array.from({length:p},(_,i)=>((x>>i)&1)?1:-1),S=BigInt(2*pop(x)-p),R=S*S-BigInt(p);
   // centered pair variables multiplied by p(p−1).
   let q=a*BigInt(y[0]*y[1])-R;
   let r=a*BigInt(y[0]*y[2])-R;
   let t=p>=4?a*BigInt(y[2]*y[3])-R:0n;
   s0+=q*q;s1+=q*r;s2+=q*t;s3+=q*(BigInt(p*y[0])-S);s4+=q*(BigInt(p*y[2])-S);masks++;
  }
  if(s0*L!==N*a*a*(L-1n)||s1*L!==-N*a*a||(p>=4&&s2*L!==-N*a*a)||s3||s4)throw Error("literal block covariance "+p);
  literal++;
 }
 regimes++;
}
console.log(JSON.stringify({regimes,types,masks,literal}));
