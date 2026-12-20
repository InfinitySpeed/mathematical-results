"use strict";
function prep(ds) {
 const d=ds.length,V=[],rec=(ar)=>{if(ar.length==d)V.push(ar);else for(let j=0;j<ds[ar.length];j++)rec([...ar,j]);};rec([]);
 const n=V.length,I=V.map((_,i)=>1n<<BigInt(i)),all=I.reduce((a,b)=>a|b,0n);
 const A=V.map(x=>V.map(y=>x.every((z,j)=>z!=y[j]))), D=A.map((row,i)=>row.reduce((s,z,j)=>z?s|I[j]:s,I[i]));
 const M=V.map((x,i)=>V.map((_,j)=>j).filter(j=>A[i][j]||i==j));
 const y=V.findIndex(a=>a.every(x=>x==1)), seen=new Set(), reps=[];
 for(const p of M[0]) for(const q of M[y]) {
  if(!A[0][p]||!A[y][q]||(D[p]&I[y])||(D[q]&I[0]))continue;
  const type=V[p].map((x,j)=>[ds[j],x==1?1:2,V[q][j]==0?0:V[q][j]==x&&x>=2?2:3]).sort().map(x=>x.join(",")).join(";");
  if(seen.has(type))continue;seen.add(type);reps.push([p,q,type]);
 }
 return {V,I,all,A,D,M,y,reps,n};
}
function mc(g,k,cap=1e6) {
 const n=g.length,ix=new Map(), B=g.map((_,i)=>{const a=1n<<BigInt(i);ix.set(a,i);return a});
 const all=B.reduce((a,b)=>a|b,0n);let nodes=0,best=[],overflow=false;
 function rec(P,R){
  if(R.length>best.length)best=R.slice();if(best.length>=k||overflow)return;
  if(++nodes>cap){overflow=true;return;}
  let Q=P,c=0,L=[],C=[];
  while(Q){c++;let T=Q;while(T){const a=T&-T,v=ix.get(a);L.push(v);C.push(c);Q^=a;T&=~(g[v]|a);}}
  for(let j=L.length-1;j>=0;j--){if(R.length+C[j]<=best.length)return;const v=L[j];R.push(v);rec(P&g[v],R);R.pop();if(best.length>=k||overflow)return;P^=B[v];}
 }
 rec(all,[]);return {nodes,best,overflow};
}
function run(ds,cap=20000,order=[0,1,2]) {
 const {V,I,A,D,M,y,reps,n}=prep(ds), alpha=n/Math.min(...ds),stats={ds,alpha,reps:reps.length,lonely:0,projection:0,exact:0,cap:0,wit:0,nodes:0,maxLonely:0,examples:[]};
 for(const [p,q,type] of reps){
  const valid=V.map((_,v)=>v!=0&&v!=y&&!(I[v]&(D[p]|D[q]))?M[v].filter(w=>!(I[w]&(D[0]|D[y]))):[]);
  let cleared=false;
  for(const mode of order){
  const P=mode==0?valid.flatMap((m,v)=>m.includes(v)?[[v,[v]]]:[]):mode==1?valid.flatMap((m,v)=>m.length?[[v,m]]:[]):valid.flatMap((m,v)=>m.map(w=>[v,[w]]));
  const B=P.map((_,i)=>1n<<BigInt(i)),g=P.map(()=>0n);
  for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){
   const [u,W]=P[i],[v,X]=P[j];if(u!=v&&W.some(w=>!(D[w]&I[v]))&&X.some(w=>!(D[w]&I[u]))){g[i]|=B[j];g[j]|=B[i];}
  }
  const k=mode==0?alpha+1-2**ds.length:alpha-1;
  const ans=k<1?{best:[],overflow:true,nodes:0}:mc(g,k,cap);stats.nodes+=ans.nodes;
  if(mode==0)stats.maxLonely=Math.max(stats.maxLonely,ans.best.length);
  if(!ans.overflow&&ans.best.length<k){stats[['lonely','projection','exact'][mode]]++;cleared=true;break;}
  if(mode==2&&!ans.overflow&&ans.best.length>=k){stats.wit++;stats.examples.push([type,[[0,p],[y,q],...ans.best.map(i=>[P[i][0],P[i][1][0]])].map(([v,w])=>[V[v],V[w]])]);cleared=true;break;}
  }
  if(!cleared){stats.cap++;if(stats.examples.length<5)stats.examples.push([type]);}
 }
 return stats;
}
function joint(ds,strict=false,cap=30000){
 const {V,I,A,D,M,y,reps,n,all}=prep(ds); const k=n/Math.min(...ds)+Number(!strict), limit=2**ds.length;
 const index=new Map(I.map((b,i)=>[b,i])); const c=(s)=>{let n=0;while(s){s&=s-1n;n++;}return n};
 const C=D.map(b=>all&~b);
 const cache=new Map();
 function alpha(U){
 if(!U)return 0; const prior=cache.get(U);if(prior!==undefined)return prior;
 const ids=[];for(let P=U;P;P&=P-1n)ids.push(index.get(P&-P));
 const ix=new Map(ids.map(i=>[I[i],i])),G=ids.map(i=>ids.reduce((s,j)=>s|(!A[i][j]&&i!=j?I[j]:0n),0n)); const gm=new Map(ids.map((i,j)=>[i,G[j]]));
 let best=0;
 function rec(P,r){
 if(r>best)best=r;const L=[],S=[];let z=0;
 for(let Q=P;Q;){z++;let T=Q;while(T){const b=T&-T,j=ix.get(b);Q^=b;T&=~(gm.get(j)|b);L.push(j);S.push(z);}}
 for(let j=L.length-1;j>=0;j--){if(S[j]+r<=best)return;const i=L[j];P^=I[i];rec(P&gm.get(i),r+1);}
 }
 rec(U,0);cache.set(U,best);return best;
 }
 let output=[],total=0;
 for(const [p,q,name] of reps){
  const L0=C[0]&C[y]&C[p]&C[q];const P=[];for(let v=0;v<n;v++)if((I[v]&C[p]&C[q])&&v!=0&&v!=y)for(const w of M[v])if(w!=v&&(I[w]&C[0]&C[y]))P.push([v,w,C[v]&C[w]]);
  const B=P.map((_,i)=>1n<<BigInt(i)),ix=new Map(B.map((b,i)=>[b,i])),g=P.map(()=>0n);
  for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){const [x,u]=P[i],[z,t]=P[j];if(x!=z&&(C[u]&I[z])&&(C[t]&I[x])){g[i]|=B[j];g[j]|=B[i];}}
  let nodes=0,over=false,hit=false;
  function rec(S,L,r){
   if(++nodes>cap){over=true;return;}
   if(r+c(L)+Math.min(limit-r,c(S))<k)return;
   const a=alpha(L);if(r+a>=k){hit=true;return;}if(a+limit<k)return;
   const F=[],H=[];let z=0;
   for(let Q=S;Q;){z++;let T=Q;while(T){const b=T&-T,i=ix.get(b);Q^=b;T&=~(g[i]|b);F.push(i);H.push(z);}}
   for(let j=F.length-1;j>=0&&!hit&&!over;j--){if(r+a+Math.min(limit-r,H[j])<k)return;const i=F[j];S^=B[i];rec(S&g[i],L&P[i][2],r+1);}
  }
  rec(B.reduce((a,b)=>a|b,0n),L0,2);output.push([name,nodes,over?"cap":hit?"hit":"clear"]);total+=nodes;
 }
 return {ds,strict,total,cache:cache.size,output};
}function fast(ds,strict=false,cap=30000){
 const {V,I,A,D,M,y,reps,n,all}=prep(ds),K=n/Math.min(...ds)-Number(strict)-1;let out=[];
 const index=new Map(I.map((b,i)=>[b,i])); const c=(s)=>{let n=0; for(const h of s.toString(16))n+=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4][parseInt(h,16)];return n};
 for(const [p,q,name] of reps){
  const P=[];for(let v=0;v<n;v++)if(!(I[v]&(D[p]|D[q]))&&v!=0&&v!=y)for(const w of M[v])if(!(I[w]&(D[0]|D[y])))P.push([v,w]);
  const m=P.length;
  function graph(){
   const B=P.map((_,i)=>1n<<BigInt(i)), sites=Array(n).fill(0n),ws=Array(n).fill(0n);
   for(let i=0;i<m;i++){const [v,w]=P[i];sites[v]|=B[i];ws[w]|=B[i];}
   const J=D.map(S=>{let T=0n;for(let W=S;W;W&=W-1n)T|=sites[index.get(W&-W)];return T;});
   const H=D.map(S=>{let T=0n;for(let W=S;W;W&=W-1n)T|=ws[index.get(W&-W)];return T;});
   const U=(1n<<BigInt(m))-1n;
   return [P.map(([v,w])=>U&~(J[w]|H[v])),B,U];
  }
  const [un]=graph(),deg=new Map(P.map((a,i)=>[a,c(un[i])]));P.sort((a,b)=>deg.get(b)-deg.get(a));
  const [G,B,U]=graph(),JB=new Map(B.map((b,i)=>[b,i]));let nodes=0,cut=false;
  function rec(S,k){
   if(k===0)return true;if(++nodes>cap){cut=true;return false;}
   const L=[],H=[];let z=0;
   for(let Q=S;Q;){z++;let T=Q;while(T){const b=T&-T,i=JB.get(b);Q^=b;T&=~(G[i]|b);L.push(i);H.push(z);}}
   for(let j=L.length-1;j>=0&&!cut;j--){if(H[j]<k)return false;const i=L[j];S^=B[i];if(rec(S&G[i],k-1))return true;}
   return false;
  }
  const hit=rec(U,K);out.push([name,nodes,cut?"cap":hit?"hit":"clear",m]);
 }
 return {ds,strict,out,counts:out.reduce((s,[_,n,k,m])=>({...s,[k]:(s[k]??0)+1}),{}),nodes:out.reduce((s,[_,n])=>s+n,0)};
}
for(const parts of [[3,3,3,3],[3,3,3,4]]){const a=fast(parts,false,100000),b=joint(parts,false,250000);if(a.out.some(x=>x[2]!=="clear")||b.output.some(x=>x[2]!=="clear"))throw Error("Not completely excluded");console.log(parts.join("x"),a.counts,a.nodes,b.total);}
