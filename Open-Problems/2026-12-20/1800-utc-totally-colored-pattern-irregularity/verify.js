"use strict";
const assert=(x)=>{if(!x)throw Error("check failed")};
const bin=(n,k)=>{if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n+1-i)/BigInt(i);return z;};
const uniq=x=>new Set(x.map(String)).size===x.length;
const calc=(M,N,a,b,ed)=>{
 const raw=Array(M+N).fill(0n);
 for(const [x,y] of ed){raw[x]++;raw[M+y]++}
 const T=BigInt(ed.length), A=M-1, B=N-1;
 return raw.map((d,i)=>i<M
 ? (d*bin(A,a)+(T-d)*bin(A-1,a-1))*bin(B,b)
 : (d*bin(B,b)+(T-d)*bin(B-1,b-1))*bin(A,a));
};
const subsets=(U,k)=>{
 const out=[];
 const walk=(j,a)=>{if(a.length===k){out.push(a);return;}
  for(let i=j;i<U.length;i++)walk(i+1,[...a,U[i]]);};
 walk(0,[]);return out;
};
const literal=(M,N,a,b,ed,fresh)=>{
 const counts=Array(M+N+(fresh?1:0)).fill(0n);
 for(const [x,y] of ed){
  const A=subsets(Array.from({length:M},(_,i)=>i).filter(i=>i!==x),a);
  const B=subsets(Array.from({length:N},(_,i)=>M+i).filter(i=>i!==M+y),b);
  for(const s of A)for(const t of B){
   for(const z of [x,M+y,...s,...t])counts[z]++;
   if(fresh)counts[M+N]++;
  }
 }
 return counts;
};
const ferrers=(m)=>{let ed=[];for(let x=0;x<m;x++)for(let y=0;y<=x;y++)ed.push([x,y]);return ed;};
let graphCount=0,literalCount=0,largeCount=0,bands=0,unbalanced=0,obstructions=0;
for(let m=1;m<=4;m++)for(let n=1;n<=4;n++)for(let x=0;x<(1<<(m*n));x++){
 const ed=[];for(let j=0;j<m*n;j++)if(x>>j&1)ed.push([Math.floor(j/n),j%n]);
 assert(!uniq(calc(m,n,0,0,ed)));graphCount++;
 if(m<=3&&n<=3)for(let a=0;a<m;a++)for(let b=0;b<n;b++)for(const fresh of [false,true]){
  const L=literal(m,n,a,b,ed,fresh),C=calc(m,n,a,b,ed);
  if(fresh)C.push(BigInt(ed.length)*bin(m-1,a)*bin(n-1,b));
  assert(C.every((x,i)=>x===L[i]));literalCount++;
 }
}
// Every tested choice of the isolate counts in the proved range.
for(let a=0;a<=18;a++)for(let b=0;b<=18;b++)if(a+b>0){
 const s=Math.min(a,b), diff=Math.abs(a-b);
 for(let t=0;t<8;t++){
  let m=4+2*(s+2)*(s+3)+2*t;
  if(diff===1 && (m-1-s)%2) m++;
  if(diff>=2)m=Math.max(m,Math.max(a,b)+2);
  const n=m+(a===b?1:0), Am=m-1, Bm=n-1, T=BigInt(m*(m+1)/2);
  const rawA=Array.from({length:m},(_,j)=>BigInt(j+1));
  const rawB=Array.from({length:n},(_,j)=>BigInt(j+(a===b?0:1)));
  const Wa=a>b?b:a,Wb=a>b?a:b;
  const x=rawA.map(d=>BigInt(Bm)*(BigInt(Am-Wa)*d+BigInt(Wa)*T));
  const y=rawB.map(d=>BigInt(Am)*(BigInt(Bm-Wb)*d+BigInt(Wb)*T));
  assert(uniq([...x,...y]));assert([...x,...y].every(z=>z>0n&&z<BigInt(Am*Bm)*T));
  if(t===0){
   const mx=2+2*(s+1)*(s+2)+(diff===1?(s%2===0?1:0):0)+Math.max(0,Math.max(a,b)-2);
   const mm=diff===1&&((mx-1-s)%2)?mx+1:mx;
   const C=calc(mm,mm+(a===b?1:0),Wa,Wb,ferrers(mm));
   assert(uniq(C));unbalanced++;
  }
  largeCount++;
 }
}
for(let n=5;n<=38;n++)for(let a=0;a<3;a++)for(let b=a;b<3;b++)if(a+b>0){
 const M=48+n, N=M+(a===b?1:0);
 if(b-a===1&&(M-1-a)%2)continue;
 const G=calc(M,N,a,b,ferrers(M)), T=BigInt(M*(M+1)/2)*bin(M-1,a)*bin(N-1,b);
 assert(uniq(G));assert(G.every(d=>2n*d<T));bands++;
}
for(let t=1;t<=6;t++)for(let a=1;a<=t;a++){
 const S=subsets(Array.from({length:t},(_,i)=>i),a);
 const counts=Array.from({length:t},(_,i)=>S.filter(s=>s.includes(i)).length);
 assert(counts.every(x=>x===counts[0]));
 if(t>=2)assert(!uniq(counts));obstructions++;
}
console.log(JSON.stringify({exhaustive_bipartite_without_core_isolates:graphCount,literal_copy_formula_replays:literalCount,large_parameter_checks:largeCount,full_adjacency_checks:unbalanced,small_normalized_band_checks:bands,isolated_only_color_counts:obstructions}));