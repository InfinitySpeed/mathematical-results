'use strict';
const assert=require('node:assert/strict');

const edges=(n,f)=>{let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(f(i,j))E.push([i,j]);return E};
const clique=m=>edges(m,()=>true), cycle=m=>edges(m,(i,j)=>j===i+1||(i===0&&j===m-1));
const graph=(n,E)=>{let A=Array.from({length:n},()=>[]);for(let [x,y] of E) A[x].push(y),A[y].push(x);return A}
function path(A,k,goal=-1,raised=-1){
 let D=A.map((a,i)=>a.length+ +(i===raised)),seen=Array(A.length).fill(false);
 function f(x,d){if(d===1)return goal<0||x===goal;if(x===goal)return false;seen[x]=true;
  for(let u of A[x])if(!seen[u]&&D[x]<=D[u]&&f(u,d-1)){seen[x]=false;return true}seen[x]=false;return false;}
 return A.some((_,i)=>f(i,k));
}
function inspect(n,E,q){
 const A=graph(n,E), forbid=path(A,q+1),fail=[],bad=[];
 if(!forbid)for(let [u,v] of edges(n,(i,j)=>!A[i].includes(j))){
  A[u].push(v);A[v].push(u);
  if(!path(A,q+1))fail.push([u,v]);A[u].pop();A[v].pop();
 }
 for(let x=0;x<n;x++)if(!path(A,q,x,x))bad.push(x);
 return {n,m:E.length,forbid,fail,bad,good:!forbid&&!fail.length&&!bad.length};
}
function pairblock(H,J,m=4,r=4,p=null){
 let E=[...H,...J.map(([i,j])=>[i+m,j+m])], n=m+r;
 for(let [i,j] of p??Array.from({length:Math.min(m,r)},(_,a)=>[a,a])){
   E.push([i,n],[n,n+1],[n+1,m+j]);n+=2;
 } return [n,E];
}

function canon(n,E){
 let A=graph(n,E), best=null;
 function rec(P){
  while(true){
   let Q=[];
   for(let C of P){
    let M=new Map;
    for(let i of C){
     let k=P.map(D=>D.reduce((z,j)=>z+ +A[i].includes(j),0)).join('');
     if(!M.has(k))M.set(k,[]);M.get(k).push(i);
    }
    for(let k of Array.from(M.keys()).sort())Q.push(M.get(k));
   }
   if(Q.length===P.length)break;P=Q;
  }
  let i=P.findIndex(C=>C.length>1);
  if(i<0){let a=P.flat(),s=a.map((v,i)=>a.slice(0,i).map(u=>+A[u].includes(v)).join('')).join('');
   if(best===null||s<best)best=s;return;}
  for(let v of P[i])rec([...P.slice(0,i),[v],P[i].filter(u=>u!==v),...P.slice(i+1)]);
 }
 rec([Array.from({length:n},(_,i)=>i)]);return best;
}
function hasP7(n,E){
 let A=graph(n,E);
 function dfs(v,S,l){if(l===7)return true;return A[v].some(w=>!(S>>w&1)&&dfs(w,S|1<<w,l+1));}
 return A.some((_,v)=>dfs(v,1<<v,1));
}
function ears(){
 let layers=Array.from({length:13},()=>Array.from({length:24},()=>new Map)),trials=0;
 function put(n,E){let k=canon(n,E);layers[n][E.length].set(k,E);}
 for(let n=3;n<=6;n++)put(n,cycle(n));
 for(let n=3;n<layers.length;n++)for(let m=3;m<layers[n].length;m++)for(let E of layers[n][m].values()){
   let A=graph(n,E),low=Array.from({length:n},(_,i)=>i).filter(i=>A[i].length<3);
   for(let u of low)for(let v of low)if(u<v)for(let k=A[u].includes(v)?1:0;k<=4;k++){
    let F=E.slice(),p=u;for(let i=0;i<k;i++){F.push([p,n+i]);p=n+i;}F.push([p,v]);trials++;
    if(!hasP7(n+k,F)){if(n+k>=layers.length)throw Error('overflow');put(n+k,F);}
   }
 }
 return {trials,cases:layers.flatMap((L,n)=>L.flatMap(M=>Array.from(M.values(),E=>[n,E])))};
}
function labels(n,E){
 let A=graph(n,E),ports=A.map((a,i)=>a.length===2?i:-1).filter(i=>i>=0);
 function rec(v,S,avoid,L){
  let z=L[v];
  for(let w of A[v])if(w!==avoid&&!(S>>w&1))z=Math.max(z,rec(w,S|1<<w,avoid,L));
  return z+1;
 }
 let counts=[0,0,0,0,0],ok=[];
 for(let mask=0;mask<1<<ports.length;mask++){
  let L=A.map(()=>0);ports.forEach((v,i)=>L[v]=1+(mask>>i&1));counts[0]++;
  let max=A.map((_,x)=>rec(x,1<<x,-1,L));
  if(max.some(t=>t>6))continue;counts[1]++;
  if(max.some(t=>t<6))continue;counts[2]++;
  let bad=edges(n,(i,j)=>!A[i].includes(j)).filter(([i,j])=>Math.max(rec(i,1<<i,j,L),rec(j,1<<j,i,L))<6);
  if(bad.length)continue;counts[3]++;ok.push(L);
 }
 return {counts,ok};
}

function general(){
 let L=Array.from({length:15},()=>Array.from({length:23},()=>new Map)),trials=0;
 function put(n,E){L[n][E.length].set(canon(n,E),E);}
 put(1,[]);
 for(let n=1;n<L.length;n++)for(let m=0;m<L[n].length;m++)for(let E of L[n][m].values()){
  let A=graph(n,E),lo=A.map((a,i)=>a.length<3?i:-1).filter(i=>i>=0);
  for(let u of lo){
   trials++;let F=[...E,[u,n]];
   if(!hasP7(n+1,F)){if(n===14)throw Error('overflow');put(n+1,F);}
   for(let v of lo)if(u<v&&!A[u].includes(v)){trials++;let F=[...E,[u,v]];if(!hasP7(n,F))put(n,F);}
  }
 }
 return {trials,cases:L.flatMap((M,n)=>M.flatMap(T=>Array.from(T.values(),E=>[n,E])))};
}
function relaxed(n,E){
 let A=graph(n,E),lo=A.map((a,i)=>a.length<3?i:-1).filter(i=>i>=0), count=[0,0,0,0],ok=[];
 for(let mask=0;mask<1<<lo.length;mask++){
  let L=A.map(()=>0);lo.forEach((v,i)=>L[v]=1+(mask>>i&1));count[0]++;
  function p(v,S,avoid){let z=L[v];for(let w of A[v])if(w!==avoid&&!(S>>w&1))z=Math.max(z,p(w,S|1<<w,avoid));return z+1;}
  if(A.some((_,i)=>p(i,1<<i,-1)>6))continue;count[1]++;
  if(edges(n,(i,j)=>!A[i].includes(j)).some(([i,j])=>Math.max(p(i,1<<i,j),p(j,1<<j,i))<6))continue;count[2]++;
  let base=n,ports=[];
  for(let i=0;i<n;i++)for(let k=A[i].length;k<3;k++)ports.push(i);
  // To maximize |G| for this label menu, allocate all free ports at vertices
  // with a two-vertex prefix to pairs, and the rest to singleton low vertices.
  let pair=ports.filter(i=>L[i]===2).length, sing=ports.length-pair;
  
  let upper=n+pair+Math.floor(sing/2);
  count[3]++;ok.push({L,upper});
 }
 return {count,ok};
}

function cut(A,v){
 if(A.length<=2)return false;
 let start=v===0?1:0, seen=1<<v|1<<start, q=[start];
 for(let i=0;i<q.length;i++)for(let w of A[q[i]])if(!(seen>>w&1)){seen|=1<<w;q.push(w);}
 return q.length!==A.length-1;
}
function ending(A,v,k){
 function f(x,S,l){return l===k||A[x].some(w=>!(S>>w&1)&&f(w,S|1<<w,l+1));}
 return f(v,1<<v,1);
}
function ratio(n,E){
 let A=graph(n,E),B=A.map((a,v)=>a.length<3&&!ending(A,v,6)),C=A.map((_,v)=>cut(A,v));
 if(!B.some(x=>x)||C.some((x,i)=>x&&!B[i]))return null;
 return [n,Math.max(1,C.filter(x=>x).length),E];
}

function cells(n,E){
 let A=graph(n,E),cp=A.map(a=>3-a.length), C=A.map((_,i)=>cut(A,i)), b=cp.map(()=>0),cnt=[0,0,0,0], best=Infinity,bex=null;
 function p(x,S,tab,avoid=-1){
  let ans=tab[x];
  for(let y of A[x])if(y!==avoid&&!(S>>y&1))ans=Math.max(ans,p(y,S|1<<y,tab,avoid));
  return ans+1;
 }
 function solve(i,t){
  if(i===n){
   
   cnt[0]++;
   let z=cp.map((x,i)=>+(x>b[i])), lo=z, hi=z.map(x=>2*x);
   if(b.some((x,i)=>p(i,1<<i,lo)>(x?5:6)))return;
   cnt[1]++;
   if(b.some((x,i)=>!x&&p(i,1<<i,hi)<6))return;
   cnt[2]++;
   if(edges(n,(i,j)=>!b[i]&&!b[j]&&!A[i].includes(j)).some(([i,j])=>Math.max(p(i,1<<i,hi,j),p(j,1<<j,hi,i))<6))return;
   cnt[3]++;
   if(t<best){best=t;bex=b.slice();}
   return;
  }
  for(let k=+C[i];k<=cp[i];k++){b[i]=k;solve(i+1,t+k);}
 }
 solve(0,0);
 return {best:Number.isFinite(best)?best:null,bex,cnt};
}

function alternateCensus(){
 let L=Array.from({length:15},()=>new Map);
 L[1].set('',[]);
 let tries=0;
 function long(A){
  let b=A.map(a=>a.reduce((z,x)=>z|1<<x,0));
  const dfs=(v,S,r)=>{if(!r)return true;let w=b[v]&~S;while(w){let t=w&-w;w^=t;if(dfs(31-Math.clz32(t),S|t,r-1))return true;}return false};
  return b.some((_,i)=>dfs(i,1<<i,6));
 }
 for(let n=1;n<14;n++)for(let E of L[n].values()){
  let A=graph(n,E),lo=A.map((a,i)=>a.length<3?i:-1).filter(i=>i>=0);
  function put(S){tries++;let F=[...E,...S.map(i=>[i,n])];if(!long(graph(n+1,F)))L[n+1].set(canon(n+1,F),F);}
  for(let i=0;i<lo.length;i++){
   put([lo[i]]);
   for(let j=i+1;j<lo.length;j++){
    put([lo[i],lo[j]]);for(let k=j+1;k<lo.length;k++)put([lo[i],lo[j],lo[k]]);
   }
  }
 }
 return {tries, cases:L.flatMap((M,n)=>Array.from(M.values(),E=>[n,E]))};
}
function alternateCase(n,E){
 let A=graph(n,E),count=[0,0,0,0], best=Infinity, full=(1<<n)-1;
 let masks=Array.from({length:n},()=>[]), am=A.map(a=>a.reduce((z,j)=>z|1<<j,0));
 // Store every path by used set and starting endpoint, indexing by final endpoint.
 for(let start=0;start<n;start++){
  function rec(v,M){masks[v].push([M,start]);let Q=am[v]&~M;while(Q){let b=Q&-Q;Q^=b;rec(31-Math.clz32(b),M|b);}}
  rec(start,1<<start);
 }
 function separates(v){
  let Q=full^(1<<v);if(!Q)return false;let R=Q&-Q;
  for(let old=0;old!==R;){old=R;let X=R;while(X){let b=X&-X;X^=b;R|=am[31-Math.clz32(b)]&Q;}}
  return R!==Q;
 }
 const min=A.map((_,i)=>+separates(i)),cap=A.map(a=>3-a.length),B=cap.map(()=>0);
 const max=(i,d,k,avoid)=>masks[i].some(([m,x])=> !(m&avoid) && m.toString(2).replaceAll('0','').length+d[x]>=k);
 function run(v,t){
  if(v<n){for(let i=min[v];i<=cap[v];i++){B[v]=i;run(v+1,t+i);}return;}
  
  count[0]++;
  let a=cap.map((x,i)=>+(x>B[i])), b=a.map(x=>2*x);
  for(let i=0;i<n;i++)if(max(i,a,B[i]?6:7,0))return;count[1]++;
  for(let i=0;i<n;i++)if(!B[i]&&!max(i,b,6,0))return;count[2]++;
  for(let i=0;i<n;i++)if(!B[i])for(let j=i+1;j<n;j++)if(!B[j]&&!(am[i]>>j&1)&&!max(i,b,6,1<<j)&&!max(j,b,6,1<<i))return;
  count[3]++;best=Math.min(best,t);
 }
 run(0,0);return {count,best:Number.isFinite(best)?best:null};
}

const g=general(), a=alternateCensus(), M=new Map(g.cases.map(([n,E])=>[n+':'+canon(n,E),cells(n,E)]));
let phases=[0,0,0,0], hist={}, R=0,rt=0,zero=0,cand=[];
assert.equal(g.cases.length,99);
assert.equal(a.cases.length,99);
for(const [n,E] of a.cases){
 const x=alternateCase(n,E),y=M.get(n+':'+canon(n,E));
 assert(y);assert.equal(x.best,y.best);assert.deepEqual(x.count,y.cnt);
 hist[n]=(hist[n]??0)+1;phases=phases.map((v,i)=>v+x.count[i]);
 if(x.best===0)zero++;
 if(x.best){assert(n<=2*x.best);if(E.length===n-1)assert(3*n<=4*x.best);
  R=Math.max(R,n/x.best);if(E.length===n-1)rt=Math.max(rt,n/x.best);cand.push([n,E.length,x.best]);}
}
assert.equal(zero,0);
assert.deepEqual(phases,[258,72,38,25]);
assert.deepEqual([R,rt],[2,4/3]);
let sub=0;
for(const [n,E] of g.cases){
 let t=relaxed(n,E);
 for(const x of t.ok){assert(x.upper<=6);sub++;}
}
assert.equal(sub,15);
console.log(JSON.stringify({g:g.trials,a:a.tries,hist,phases,zero,R,rt,cand,sub}));
