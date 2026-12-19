
const first=(lo,hi,p)=>{while(lo<hi){const m=lo+Math.floor((hi-lo)/2);if(p(m))hi=m;else lo=m+1;}return lo;};  // hi is an allowed sentinel
const fl=p=>Math.floor(p/2),ce=p=>Math.ceil(p/2);
function solve(c,k,mu,stats={}){
 const Z=2*c,INF=Z+1,outer=(p,q)=>mu(fl(p),ce(q)),inner=(p,q)=>mu(ce(p),fl(q));
 function L(T,p){stats.lower=(stats.lower??0)+1;return p> Z?INF:first(0,INF,q=>outer(p,q)>=T);}
 function U(T,p){return first(0,INF,q=>inner(p,q)>T)-1;}
 function test(T){let p=0;for(let j=0;j<k&&p<=Z;j++)p=L(T,p);return p<=Z;}
 const T=first(1,mu(0,c)+1,t=>!test(t))-1;
 if(T===0)return null;
 const last=first(0,INF,p=>outer(p,Z)<T)-1;
 let a=[0],b=[0];
 for(let i=1;i<=k;i++){
  a.push(L(T,a[i-1]));b.push(U(T,Math.min(last,b[i-1])));
  if(a[i]>b[i]||a[i]>Z)throw Error('window');
 }
 if(b[k]!==Z)throw Error('not reached');
 const P=[Z];
 for(let j=k;j>=1;j--){
  const q=P.at(-1),hi=Math.min(last,b[j-1]),p=first(a[j-1],hi+1,p=>outer(p,q)<T)-1;
  if(p<a[j-1]||inner(p,q)>T||outer(p,q)<T||p>=q)throw Error('backtrack');
  P.push(p);
 }
 P.reverse();
 return {T,P,a,b,last};
}
function literal(c,k,mu){
 let result={T:0,K:null},Z=2*c;
 for(let T=1;T<=mu(0,c);T++){
  let A=new Set([0]),sets=[A];
  for(let i=0;i<k;i++){let B=new Set();
   for(const p of A)for(let q=p+1;q<=Z;q++)if(mu(ce(p),fl(q))<=T&&mu(fl(p),ce(q))>=T)B.add(q);
   A=B;sets.push(A);
  }
  if(A.has(Z))result={T,sets};
 }
 return result;
}
function testMu(){
 let nCases=0,nTables=0,maxk=0,thresholdFeasibilities=0;
 for(let c=1;c<=7;c++){
  const M=Array.from({length:c+1},()=>Array(c+1).fill(0));
  const A=[];for(let d=2;d<=c;d++)for(let i=0;i+d<=c;i++)A.push([i,i+d]);
  const mu=(i,j)=>M[i][j];
  function visit(z){
   if(z===A.length){nTables++;
    for(let k=1;k<=c+1;k++){
     const x=solve(c,k,mu),y=literal(c,k,mu);
     if((x?.T??0)!==y.T)throw Error('optimal threshold');
     if(x)for(let j=0;j<=k;j++){
      const target=Array.from({length:x.b[j]-x.a[j]+1},(_,i)=>x.a[j]+i);
      if(y.sets[j].size!==target.length||target.some(t=>!y.sets[j].has(t)))throw Error('inexact window');
     }
     nCases++;thresholdFeasibilities+=M[0][c];maxk=Math.max(maxk,k);
    }return;
   }
   const [i,j]=A[z],low=Math.max(M[i+1][j],M[i][j-1]);
   for(let v=low;v<=2;v++){M[i][j]=v;visit(z+1);}
  }
  visit(0);
 }
 return {nTables,nCases,maxk,thresholdFeasibilities};
}

function extendHas(n,topo,K,lt){
 const keep=new Set(K), forced=topo.filter(v=>keep.has(v)), out=[];
 let j=0,last=-1, next=forced[j]??-1;
 for(const x of topo){
  if(x===next){out.push(x);last=x;next=forced[++j]??-1;}
  else if((last<0||lt(last,x))&&(next<0||lt(x,next))){out.push(x);last=x;}
 }
 return out;
}
function makeOracle(n,C,lt){
 const c=C.length-1, below=[],above=[];
 for(let x=0;x<n;x++){
  below.push(first(0,c+1,i=>!lt(C[i],x))-1);
  above.push(first(0,c+1,j=>lt(x,C[j])));
 }
 const list=Array.from({length:c+1},()=>[]);
 for(let x=0;x<n;x++)if(above[x]<=c&&below[x]>=0)list[above[x]].push(below[x]);
 // Persistent prefix histograms, where root[j] includes all vertices with above<=j.
 const A=[{sum:0,L:0,R:0}], roots=[];
 function insert(old,lo,hi,x){
  const v={...A[old]};v.sum++;
  if(hi>lo){const h=lo+Math.floor((hi-lo)/2);if(x<=h)v.L=insert(v.L,lo,h,x);else v.R=insert(v.R,h+1,hi,x);}
  A.push(v);return A.length-1;
 }
 let t=0;for(let j=0;j<=c;j++){for(const x of list[j])t=insert(t,0,c,x);roots.push(t);}
 function count(t,lo,hi,i){if(!t||hi<i)return 0;if(lo>=i)return A[t].sum;
  const h=lo+Math.floor((hi-lo)/2);return count(A[t].L,lo,h,i)+count(A[t].R,h+1,hi,i);}
 const mu=(i,j)=>i>=j?0:count(roots[j],0,c,i);
 return {mu,below,above};
}
function materialize(n,C,P,T,below,above){
 const k=P.length-1;
 const big=Array.from({length:k},()=>[]),small=Array.from({length:k},()=>[]);
 for(let v=0;v<n;v++){
  const i=first(0,k,j=>ce(P[j+1])>=above[v]);
  if(i===k||fl(P[i])>below[v])continue;
  if(i+1<k&&ce(P[i+2])>=above[v]&&fl(P[i+1])<=below[v])throw Error('outer overlap');
  if(ce(P[i])<=below[v]&&fl(P[i+1])>=above[v])small[i].push(v);else big[i].push(v);
 }
 const blocks=small.map((S,i)=>{
  if(S.length>T||S.length+big[i].length<T)throw Error('padding size');
  return S.concat(big[i].slice(0,T-S.length));
 });
 const boundary=new Set(P.flatMap(p=>[C[fl(p)],C[ce(p)]]));
 const X=new Set([...boundary,...blocks.flat()]);
 return {X,blocks,boundary};
}
function query(n,topo,K,lt,k){
 const C=extendHas(n,topo,K,lt),c=C.length-1;
 if(c<=k)return {C,X:new Set(C),short:true};
 const {mu,below,above}=makeOracle(n,C,lt),s=solveQuantile(c,k,mu,below,above),other=solve(c,k,mu);
 if(JSON.stringify(s)!==JSON.stringify(other))throw Error('quantile/endpoint discrepancy');
 if(!s)throw Error('large chain without feasible threshold');
 return {C,...s,...materialize(n,C,s.P,s.T,below,above)};
}
let seed=3671281;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%n}
function testGraph(){
 const stats={graphs:0,smallAndLargeQueries:0,large:0,oracle:0,nearBoundary:0,minimumDegreeChecks:0,nonEdges:0,uniqueOutputs:0};
 for(let trial=0;trial<288;trial++){
  const n=14+rnd(101),B=Array.from({length:n},()=>Array(n).fill(false));
  const keys=[];
  // Plant an ordered chain, then add interval-type and arbitrary forward edges.
  for(let i=0;i<n;i++)if(i<4||rnd(5)<trial%4+1)keys.push(i);
  for(let i=1;i<keys.length;i++)B[keys[i-1]][keys[i]]=true;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(31)<trial%7)B[i][j]=true;
  for(let j=1;j<n;j++)for(let i=0;i<j;i++)if(B[i][j])for(let t=j+1;t<n;t++)B[i][t] ||= B[j][t];
  const lt=(a,b)=>B[a][b],topo=Array.from({length:n},(_,i)=>i),ids=new Set();
  stats.graphs++;
  for(let lane=0;lane<7;lane++){
   const K=keys.filter((x,i)=>lane===0||rnd(10)<lane),k=5+rnd(9),g=query(n,topo,K,lt,k);
   const {C,X}=g;stats.smallAndLargeQueries++;
   for(const v of topo)if(!C.includes(v)&&!C.some(w=>!lt(v,w)&&!lt(w,v)))throw Error('not maximal');
   if(K.some(v=>!X.has(v))||C.some(v=>!X.has(v)))throw Error('not contained');
   const code=[...X].sort((a,b)=>a-b).join();ids.add(code);
   if(g.short)continue;
   stats.large++;
   let {mu}=makeOracle(n,C,lt);const c=C.length-1;
   for(let i=0;i<=c;i++)for(let j=i;j<=c;j++){
    const amt=topo.reduce((s,v)=>s+Number(lt(C[i],v)&&lt(v,C[j])),0);
    if(mu(i,j)!==amt)throw Error('dominance oracle');stats.oracle++;
   }
   if(g.blocks.flat().length!==new Set(g.blocks.flat()).size||X.size<k*g.T+2)throw Error('disjoint blocks');
   for(let i=0;i<k;i++){let p=g.P[i],q=g.P[i+1];
    if(fl(p)+1>=ce(q))throw Error('no strict integer passage');
    if(mu(ce(p),fl(q))>g.T||mu(fl(p),ce(q))<g.T)throw Error('block size violation');
    stats.nearBoundary+=Number(p%2===1)+Number(q%2===1);
   }
   let total=0;
   for(const v of X){let d=0;for(const w of X)if(w!==v&&!lt(v,w)&&!lt(w,v))d++;
    if(d>4*g.T||k*d>4*X.size)throw Error('degree guarantee');
    total+=d;stats.minimumDegreeChecks++;
   }
   if(k*total>4*X.size*(X.size-1))throw Error('density');stats.nonEdges+=total/2;
  }
  stats.uniqueOutputs+=ids.size;
 }
 return stats;
}

function persistentIndex(samples,c,rev,branch){
 const S=Array.from({length:c+1},()=>[]);
 for(const [a,b] of samples)if(a>=0&&a<=c&&b>=0&&b<=c)S[rev?c-a:a].push(b);
 const A=[{sum:0,L:0,R:0}], B=[];let root=0;
 function add(t,l,r,x){
  const u={...A[t]};u.sum++;
  if(l<r){const m=l+Math.floor((r-l)/2);if(x<=m)u.L=add(u.L,l,m,x);else u.R=add(u.R,m+1,r,x);}
  A.push(u);return A.length-1;
 }
 for(let j=0;j<=c;j++){for(const b of S[j])root=add(root,0,c,b);B.push(root);}
 function kth(t,l,r,k){
  if(k>A[t].sum||k<=0)return null;if(l===r)return l;
  const h=l+Math.floor((r-l)/2),s=branch?A[A[t].R].sum:A[A[t].L].sum;
  if(branch)return k<=s?kth(A[t].R,h+1,r,k):kth(A[t].L,l,h,k-s);
  return k<=s?kth(A[t].L,l,h,k):kth(A[t].R,h+1,r,k-s);
 }
 return (a,k)=>a<0||a>c?null:kth(B[rev?c-a:a],0,c,k);
}
function solveQuantile(c,k,mu,below,above){
 const dualUp=persistentIndex(below.map((a,i)=>[a,above[i]]),c,true,false);
 const dualDown=persistentIndex(above.map((a,i)=>[a,below[i]]),c,false,true);
 const Z=2*c,INF=Z+1;
 function L(T,p){
  if(p> Z)return INF;
  const j=dualUp(fl(p),T);
  return j===null?INF:2*j-1;
 }
 function U(T,p){
  const j=dualUp(ce(p),T+1);
  return j===null?Z:2*j-1;
 }
 function maxStart(T,q){
  const i=dualDown(ce(q),T);
  return i===null?-1:Math.min(2*i+1,Z);
 }
 function test(T){let p=0;for(let j=0;j<k&&p<=Z;j++)p=L(T,p);return p<=Z;}
 const T=first(1,mu(0,c)+1,t=>!test(t))-1;
 if(T===0)return null;
 const last=maxStart(T,Z),a=[0],b=[0];
 for(let i=1;i<=k;i++){
  a.push(L(T,a[i-1]));b.push(U(T,Math.min(last,b[i-1])));
  if(a[i]>b[i]||a[i]>Z)throw Error('window');
 }
 if(b[k]!==Z)throw Error('not reached');
 const P=[Z];
 for(let j=k;j>=1;j--){
  const q=P.at(-1),hi=Math.min(last,b[j-1]),p=Math.min(hi,maxStart(T,q));
  if(p<a[j-1]||mu(ce(p),fl(q))>T||mu(fl(p),ce(q))<T||p>=q)throw Error('backtrack');
  P.push(p);
 }
 P.reverse();
 return {T,P,a,b,last};
}

function failWitnesses(){
const chain=(i,j)=>Math.max(0,j-i-1);
const ex=solve(7,2,chain),msts=[];
for(let c=2;c<=20;c++)for(let k=1;k<c;k++){
 const x=solve(c,k,chain);if(x){
  let p=0;for(let i=0;i<k;i++)p=first(0,2*c+1,q=>chain(fl(p),ce(q))>=x.T);
  if(p<2*c)msts.push([c,k,x.T,p,x.P]);
 }
}
return {ex,greedyStopsEarly:msts.length,counterexamples:[msts[0],msts.at(-1)],noIntegerEqual:[1,2,3,4].every(i=>chain(0,i)!==chain(i,5))};}
console.log(JSON.stringify({intervals:testMu(),graphs:testGraph(),failures:failWitnesses()},null,2));
