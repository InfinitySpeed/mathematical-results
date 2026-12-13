'use strict';
const assert=require('node:assert/strict');
function choose(n,k){if(k<0||k>n||n<0)return 0n; let w=1n;for(let i=1;i<=k;i++)w=w*BigInt(n+1-i)/BigInt(i);return w}
function eh(k,n,m){
 const d=k+n-1,r=k-1;
 let ans=0n;
 for(let j=0;j<=Math.min(r,Math.floor(d/2));j++){
  let g=0n;for(let b=0;b<=j;b++)g+=choose(n,b)*choose(r,2*j-b);
  g*=choose(2*j,j);
  for(let l=j;l<=d-j;l++)ans+=g*choose(d-2*j,l-j)*choose(m+d-l,d);
 }
 return ans;
}
function lattice(k,n,M){
 const d=k+n-1,rad=2*M+1, pw=Array.from({length:d},(_,i)=>rad**i), edges=[0];
 // Omit singleton vertex 0. Edge endpoints inside the final n vertices are disallowed.
 for(let i=0;i<=d;i++)for(let j=i+1;j<=d;j++)if(i<k){
  const u=(i?pw[i-1]:0)-pw[j-1];edges.push(u,-u);
 }
 let S=new Set([0]),a=[1];
 for(let m=1;m<=M;m++){let T=new Set;for(let x of S)for(let y of edges)T.add(x+y);S=T;a.push(S.size);}
 return a;
}
let checked=0;
for(let d=1;d<=7;d++)for(let k=1;k<=d;k++){
 const n=d+1-k, L=lattice(k,n,4);
 for(let m=0;m<=4;m++){assert(BigInt(L[m])===eh(k,n,m));checked++;}
}
console.log('PASS literal convex-edge integer count',checked);
