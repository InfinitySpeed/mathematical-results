function finiteChecks(){

const assert=(x,m)=>{if(!x)throw Error(m)};
const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k};
const gap=(L,k)=>L<=k?Math.max(k,2*L-4):L+k-3;
function cycles(A){
 let n=A.length, M=1<<n, C=new Uint8Array(M),D=new Uint8Array(M);
 // Literal DFS with smallest vertex as root.
 for(let i=0;i<n;i++){
  const dfs=(v,S)=>{if(pc(S)>=3&&(A[v]>>i&1))C[S]=1;
  for(let u=i+1;u<n;u++)if((A[v]>>u&1)&&!(S>>u&1))dfs(u,S|1<<u);};
  dfs(i,1<<i);
 }
 // Independent endpoint subset recurrence per smallest vertex.
 for(let i=0;i<n;i++){
  const E=new Uint32Array(M);E[1<<i]=1<<i;
  for(let S=1<<i;S<M;S+=1<<i)if((S>>i&1)){ 
   for(let v=i;v<n;v++)if(E[S]>>v&1){
    if(pc(S)>=3&&(A[v]>>i&1))D[S]=1;
    let F=A[v]&~S&~((1<<(i+1))-1); while(F){let b=F&-F;F^=b;E[S|b]|=b;}
   }
  }
 }
 assert(String(C)===String(D),"cycle algorithms disagree");
 return [...C.keys()].filter(m=>C[m]);
}
function tw2(A){
 const B=A.slice();let rem=(1<<A.length)-1;
 while(rem){
 let v=B.findIndex((a,i)=>(rem>>i&1)&&pc(a&rem)<=2); if(v<0)return false;
 const S=B[v]&rem; rem^=1<<v;
 if(pc(S)===2){const a=Math.log2(S&-S),b=Math.log2(S^(S&-S));B[a]|=1<<b;B[b]|=1<<a;}
 }return true;
}
let stats={graphs:0,levels:0,cycleMasks:0,packChecks:0,covers:0,attains2:0,sharpFans:0,fanCycles:0,singleInduced:0};
for(let n=1;n<=6;n++){
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 for(let w=0;w<1<<E.length;w++){
  let A=Array(n).fill(0);
  for(let j=0;j<E.length;j++)if(w>>j&1){const [a,b]=E[j];A[a]|=1<<b;A[b]|=1<<a;}
  stats.graphs++;const C=cycles(A);stats.cycleMasks+=C.length;const k=Math.max(3,...C.filter(S=>A.every((a,i)=>!(S>>i&1)||pc(a&S)===2)).map(pc));
  const ok=tw2(A);
  for(let L=3;L<=n;L++){
   const H=C.filter(S=>pc(S)>=L);if(!H.length)continue;
   stats.levels++;assert(Math.min(...H.map(pc))<=gap(L,k),"length bound");
   if(!ok)continue;stats.packChecks++;
   let nu=H.some(S=>H.some(T=>!(S&T)))?2:1, tau=n;
   for(let X=0;X<1<<n;X++)if(pc(X)<tau&&H.every(S=>S&X))tau=pc(X);
   stats.covers+=tau;
   assert(tau<=2*nu,"width-two packing");if(tau===2*nu)stats.attains2++;
  }
 }
}
function chain(L,k){
 const d=k-2,t=L-2;
 if(L<=k) return k>=2*L-4?[d]:[L-3,L-3];
 const m=Math.floor((t-1)/d),a=(t-1)%d;
 return a?[d,a,...Array(m).fill(d)]:Array(m+1).fill(d);
}
for(let k=3;k<=32;k++)for(let L=3;L<=80;L++){
 const W=chain(L,k), P=[0];for(let x of W)P.push(P.at(-1)+x);
 const Q=[];for(let i=0;i<W.length;i++)for(let j=i+1;j<P.length;j++)Q.push(2+P[j]-P[i]);
 assert(Math.min(...Q.filter(x=>x>=L))===gap(L,k),"sharp formula");
 assert(W.every(x=>x+2<=k),"induced cap");stats.sharpFans++;stats.fanCycles+=Q.length;
 if(Math.max(...W)+2<k)stats.singleInduced++;
}
return stats;

}
function decompositionChecks(){

const assert=(x,m)=>{if(!x)throw Error(m)};
const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k};
let state=16777259;
const rr=n=>{state=(1664525*state+1013904223)>>>0;return Number(BigInt(state)*BigInt(n)>>32n)};
function induced(A,M){
 if(!M)return false;
 let X=M&-M,R=0;
 while(X){let b=X&-X;X^=b;R|=b;X|=A[Math.log2(b)]&M&~R;}
 return R===M;
}
function kapp(A,V,k){
 if(pc(V)<=k)return false;
 for(let X=V; ; X=(X-1)&V){if(pc(X)<k&&!induced(A,V^X))return false;if(!X)break;}
 return true;
}
let stats={decompositions:0,protoFamilies:0,nonempty:0,checkedObjects:0,selectionSteps:0,witnessBoundStrict:0,triggerAdhesion:0,triggerBag:0,sharpTw2:0,leafDualTrees:0,leafAssignments:0,leafComparisons:0};
for(let z=0;z<350;z++){
 let T=Array.from({length:6},(_,i)=>i?rr(i):-1), B=[15],n=4;
 for(let i=1;i<T.length;i++){
  const p=B[T[i]];let X=p&rr(1<<n); if(X===p)X^=X&-X;
  if(n<10){X|=1<<n;n++;} B.push(X);
 }
 let A=Array(n).fill(0);
 for(const X of B)for(let i=0;i<n;i++)if(X>>i&1)for(let j=i+1;j<n;j++)
   if((X>>j&1)&&rr(5)!==0){A[i]|=1<<j;A[j]|=1<<i;}
 const U=B.slice(), dep=T.map((p,i)=>{let d=0;while(p>=0){d++;p=T[p];}return d;});
 for(let i=T.length-1;i>0;i--)U[T[i]]|=U[i];
 stats.decompositions++;
 for(let k=1;k<=4;k++)for(let lane=0;lane<2;lane++){
  stats.protoFamilies++;
  const H=[];for(let S=1;S<1<<n;S++)if(pc(S)>=k+2&&kapp(A,S,k)&&(!lane||pc(S)%2))H.push(S);
  stats.checkedObjects+=H.length;if(!H.length)continue;stats.nonempty++;
  let Q=H,W=[],X=0,D=0;
  while(Q.length){
   let i=-1;
   for(let j=0;j<T.length;j++)if((i<0||dep[j]>dep[i])&&Q.some(S=>!(S&~U[j])))i=j;
   const C=Q.find(S=>!(S&~U[i])),V=B[i]&~X,S=i?V&B[T[i]]:0;
   let Z=S;
   while(pc(V&~Z)>=k){const f=V&~Z;Z|=f&-f;}
   assert(pc(Z)===Math.max(pc(S),pc(V)-k+1),"separator cost");
   if(pc(S)>=pc(V)-k+1)stats.triggerAdhesion++;else stats.triggerBag++;
   const Q1=Q.filter(O=>!(O&Z));assert(Q1.every(O=>!(O&C)),"witness isolation");
   assert(Z&C,"witness not hit");assert(W.every(O=>!(O&C)),"disjoint witness");
   W.push(C);Q=Q1;X|=Z;D+=pc(Z);stats.selectionSteps++;
  }
  assert(H.every(O=>O&X)&&D===pc(X),"hitting certificate");
  let hist=Array(1<<n).fill(0);
  for(let S=1;S<1<<n;S++)for(const Y of H)if(!(Y&~S))hist[S]=Math.max(hist[S],1+hist[S^Y]);
  assert(hist.at(-1)>=W.length,"independent literal packing");
  if(hist.at(-1)>W.length)stats.witnessBoundStrict++;
 }
}
// Extremizers with three corner-to-corner routes. Each side additionally has
// a direct edge. Every simple cycle uses exactly two or exactly three corners.
for(let L=3;L<=65;L++)for(let p=1;p<=7;p++){
  const cycleMasks=[3,6,5,...Array(8).fill(7)];
  const cycLengths=[L,L,L,...Array.from({length:8},(_,m)=>3+pc(m)*(L-2))];
  const H=cycleMasks.filter((_,i)=>cycLengths[i]>=L);
  assert(H.every(x=>H.every(y=>x&y))&&H.reduce((x,y)=>x&y,7)===0,"sharp corner example");
  const X=[1,2,4,3,5,6,7].filter(x=>H.every(h=>x&h));
  assert(Math.min(...X.map(pc))*p===2*p,"sharp cover sum");
  stats.sharpTw2++;
}
// Connected subtrees in every labelled recursive tree, direct frontier test
// versus the least leaf weight deletion formula (dual graph model).
for(let n=2;n<=6;n++){
 const f=(P)=>{
  if(P.length<n){for(let j=0;j<P.length;j++)f([...P,j]);return;}
  const A=Array(n).fill(0);for(let i=1;i<n;i++){A[i]|=1<<P[i];A[P[i]]|=1<<i;}
  const V=(1<<n)-1, C=Array.from({length:V-1},(_,i)=>1+i).filter(S=>induced(A,S));
  stats.leafDualTrees++;
  for(let key=0;key<3**n;key++){
   const W=A.map((_,i)=>1+Math.floor(key/3**i)%3);
   let tot=W.reduce((a,b)=>a+b,0), max=-1;stats.leafAssignments++;
   for(const S of C){max=Math.max(max,W.reduce((a,b,i)=>a+(S>>i&1?b:0),0));stats.leafComparisons++;}
   assert(tot-max===Math.min(...W.filter((_,i)=>pc(A[i])===1)),"dual leaf"); 
  }
 };f([-1]);
}
return stats;

}
console.log(JSON.stringify({finite:finiteChecks(),decomposition:decompositionChecks()},null,2));
