"use strict";
const d=JSON.parse(require("fs").readFileSync(process.argv[2],"utf8"));
const ans={};const witnesses={};
function pw(A,edge){
  const n=A.length, N=1<<n, all=N-1, sum=new Uint32Array(N), pop=new Uint8Array(N), f=new Uint8Array(N), c=new Uint8Array(N);
  for(let s=1;s<N;s++){
    const u=s&-s,t=s^u;
    sum[s]=sum[t]|A[31-Math.clz32(u)];
    pop[s]=pop[t]+1;
    const D=A[31-Math.clz32(u)]; c[s]=c[t]+D.toString(2).replaceAll("0","").length-2*pop[D&t];
  }
  for(let s=1;s<N;s++){
    let q=255;
    for(let rem=s;rem;rem&=rem-1) q=Math.min(q,f[s^(rem&-rem)]);
    f[s]=Math.max(q,edge?c[s]:pop[s&sum[all^s]]);
  }
  return f[all];
}
for(const [n,B] of Object.entries(d.buckets)){
  const C={};
  for(const [delta,A] of B){
    const w=[pw(A,false),pw(A,true)].join(":");
    C[w]=(C[w]??0)+1;
    witnesses[w]??=[n,delta,A];
  }
  ans[n]=C;
}
console.log(JSON.stringify({ans,witnesses}));
