"use strict";
// Node.js, no dependencies. Invoke from this folder: node verify.js
const fs=require("node:fs"),X=JSON.parse(fs.readFileSync(__dirname+"/witnesses.json","utf8")),L=[[1,2,2,3],[1,2,3,3],[1,2,2,4],[2,2,2,3],[1,2,2],[1,2,2,5],[1,2,3,4],[1,3,3,3],[1,1,3],[1,2,2,2]];
function primary(limit,L){
const pop=x=>{let k=0;while(x){x&=x-1;k++}return k}
function canon(G){let n=G.length,best=Infinity;
function search(c){
  while(true){let K=G.map((m,i)=>[c[i],...Array.from({length:Math.max(...c)+1},(_,j)=>G.reduce((s,_,v)=>s+((m>>v&1)&&c[v]===j),0))].map(x=>String(x).padStart(2,"0")).join(",")),U=[...new Set(K)].sort(),d=K.map(k=>U.indexOf(k)),p=new Set(c).size;c=d;if(U.length===p)break;}
  let C=Array.from({length:Math.max(...c)+1},()=>[]);c.forEach((v,i)=>C[v].push(i));let Q=C.find(v=>v.length>1);if(!Q){let r=C.flat(),k=0;for(let u=1;u<n;u++)for(let v=0;v<u;v++)k=k*2+(G[r[u]]>>r[v]&1);if(n>=11){let big=0n;for(let u=1;u<n;u++)for(let v=0;v<u;v++)big=2n*big+BigInt(G[r[u]]>>r[v]&1);if(typeof best==="number"||big<best)best=big;}else best=Math.min(best,k);return;}
  for(let i=0;i<Q.length;i++){let u=Q[i];if(Q.slice(0,i).some(w=>((G[w]^G[u])&~(1<<w|1<<u))===0))continue;let d=c.slice();d[u]=C.length;search(d);}
}
search(G.map(pop));return String(best);}
const score=G=>G.every(m=>pop(m)<=3)&&G.every((m,i)=>pop(m)<3||G.every((r,j)=>!(m>>j&1)||pop(r)<3));
function conn(G){let z=1;while(true){let k=z;G.forEach((x,i)=>{if(z>>i&1)k|=x});if(k===z)return k===(1<<G.length)-1;z=k;}}
function dist(G){let n=G.length;let d=G.map((m,i)=>G.map((_,j)=>i===j?0:m>>j&1?1:99));for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);return d}
function color(d,L){const n=d.length,M=L.map(s=>d.map(r=>r.reduce((a,x,i)=>a|(x<=s?1<<i:0),0))), C=L.map(()=>0);
function go(rem){if(!rem)return C.slice();let u=-1,B;for(let i=0;i<n;i++)if(rem>>i&1){let a=[];for(let j=0;j<L.length;j++)if(!(C[j]&M[j][i])&&!L.slice(0,j).some((x,k)=>x===L[j]&&!C[k]&&!C[j]))a.push(j);if(!a.length)return null;if(!B||a.length<B.length){B=a;u=i;}}
 for(let j of B){C[j]|=1<<u;let p=go(rem^(1<<u));C[j]^=1<<u;if(p)return p;}
 return null;}
return go((1<<n)-1);}
let layer=new Map([[0,[0]]]), out=[], witnesses=[];
for(let n=1;n<=limit;n++){
 if(n>1){let N=new Map();for(let G of layer.values())for(let m=1;m<1<<(n-1);m++){if(pop(m)>3)continue;let H=G.map((a,i)=>a|((m>>i&1)<<(n-1))).concat(m);if(!score(H))continue;let k=canon(H);if(!N.has(k))N.set(k,H)}layer=N;}
 let stats=L.map(()=>0),edges=L.map(()=>({})), cc=0;
 for(let [key,G] of layer)if(conn(G)){cc++;let d=dist(G);L.forEach((t,i)=>{if(!color(d,t)){stats[i]++;let e=G.reduce((a,b)=>a+pop(b),0)/2;edges[i][e]=(edges[i][e]??0)+1;witnesses.push({n,i,key,G,e});}});}
 out.push({n,all:layer.size,cc,stats,edges});
}
return {out,witnesses};}
function independent(limit,L){
const pop=x=>{let k=0;while(x){x&=x-1;k++}return k}
function canon(G){let n=G.length,best=Infinity;
function search(c){
  while(true){let K=G.map((m,i)=>[c[i],...Array.from({length:Math.max(...c)+1},(_,j)=>G.reduce((s,_,v)=>s+((m>>v&1)&&c[v]===j),0))].map(x=>String(x).padStart(2,"0")).join(",")),U=[...new Set(K)].sort(),d=K.map(k=>U.indexOf(k)),p=new Set(c).size;c=d;if(U.length===p)break;}
  let C=Array.from({length:Math.max(...c)+1},()=>[]);c.forEach((v,i)=>C[v].push(i));let Q=C.find(v=>v.length>1);if(!Q){let r=C.flat(),k=0;for(let u=1;u<n;u++)for(let v=0;v<u;v++)k=k*2+(G[r[u]]>>r[v]&1);if(n>=11){let big=0n;for(let u=1;u<n;u++)for(let v=0;v<u;v++)big=2n*big+BigInt(G[r[u]]>>r[v]&1);if(typeof best==="number"||big<best)best=big;}else best=Math.min(best,k);return;}
  for(let i=0;i<Q.length;i++){let u=Q[i];if(Q.slice(0,i).some(w=>((G[w]^G[u])&~(1<<w|1<<u))===0))continue;let d=c.slice();d[u]=C.length;search(d);}
}
search(G.map(pop));return String(best);}
const score=G=>G.every(m=>pop(m)<=3)&&G.every((m,i)=>pop(m)<3||G.every((r,j)=>!(m>>j&1)||pop(r)<3));
function conn(G){let z=1;while(true){let k=z;G.forEach((x,i)=>{if(z>>i&1)k|=x});if(k===z)return k===(1<<G.length)-1;z=k;}}
function dist(G){
 return G.map((r,s)=>{let d=Array(G.length).fill(99),q=[s];d[s]=0;for(let u of q)for(let v=0;v<G.length;v++)if((G[u]>>v&1)&&d[v]===99){d[v]=d[u]+1;q.push(v)}return d;});}
function color(d,L){
 let n=d.length,N=1<<n,A=[];
 let cls=L.map(s=>{let M=d.map(r=>r.reduce((a,x,i)=>a|(x<=s?1<<i:0),0));let legal=new Uint8Array(N);legal[0]=1;for(let z=1;z<N;z++){let x=z&-z,u=31-Math.clz32(x),Q=z^x;legal[z]=legal[Q]&&!(Q&M[u]);}return legal;});
 let memo=L.map(()=>new Int8Array(N));
 function go(rem,i){if(i===L.length-1)return cls[i][rem];if(memo[i][rem])return memo[i][rem]>0;
  let p=rem;while(true){if(cls[i][p]&&go(rem^p,i+1)){memo[i][rem]=1;return 1;}if(!p)break;p=(p-1)&rem;}memo[i][rem]=-1;return 0;}
 return go(N-1,0);
}

let trees=new Map([["0",[0]]]), out=[],witnesses=[];
for(let n=1;n<=limit;n++){
 if(n>1){let N=new Map();for(let G of trees.values())for(let v=0;v<G.length;v++){let H=G.map((m,i)=>m|((i===v?1:0)<<(n-1))).concat(1<<v);if(!score(H))continue;let k=canon(H);if(!N.has(k))N.set(k,H)}trees=N;}
 let Q=new Map(trees),queue=[...Q.values()];
 for(let G of queue)for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(!(G[u]>>v&1)&&pop(G[u])<3&&pop(G[v])<3){let H=G.slice();H[u]|=1<<v;H[v]|=1<<u;if(!score(H))continue;let k=canon(H);if(!Q.has(k)){Q.set(k,H);queue.push(H)}}
 const stats=L.map(()=>0),edges=L.map(()=>({}));
 for(let [key,G] of Q){let d=dist(G);L.forEach((s,i)=>{if(!color(d,s)){stats[i]++;let e=G.reduce((a,b)=>a+pop(b),0)/2;edges[i][e]=(edges[i][e]??0)+1;witnesses.push({n,i,key,G,e});}})}
 out.push({n,cc:Q.size,stats,edges,keys:[...Q.keys()].sort()});
}
return {out,witnesses};}
function checkTriangle(C){function dist(G){let n=G.length;let d=G.map((m,i)=>G.map((_,j)=>i===j?0:m>>j&1?1:99));for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);return d}
function color(d,L){const n=d.length,M=L.map(s=>d.map(r=>r.reduce((a,x,i)=>a|(x<=s?1<<i:0),0))), C=L.map(()=>0);
function go(rem){if(!rem)return C.slice();let u=-1,B;for(let i=0;i<n;i++)if(rem>>i&1){let a=[];for(let j=0;j<L.length;j++)if(!(C[j]&M[j][i])&&!L.slice(0,j).some((x,k)=>x===L[j]&&!C[k]&&!C[j]))a.push(j);if(!a.length)return null;if(!B||a.length<B.length){B=a;u=i;}}
 for(let j of B){C[j]|=1<<u;let p=go(rem^(1<<u));C[j]^=1<<u;if(p)return p;}
 return null;}
return go((1<<n)-1);}

function masks(G){
let n=G.length,B=G.map(()=>0);for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(G[u]>>v&1){
let seen=1<<u,k=-1;while(seen!==k&&!(seen>>v&1)){k=seen;for(let i=0;i<n;i++)if(k>>i&1)seen|=G[i]&~(i===u?1<<v:i===v?1<<u:0);}
if(seen>>v&1){B[u]|=1<<v;B[v]|=1<<u;}
}
let W=[],seen=0;for(let i=0;i<n;i++)if(B[i]&&!(seen>>i&1)){
let st=[i];seen|=1<<i;for(let u of st)for(let v=0;v<n;v++)if((B[u]>>v&1)&&!(seen>>v&1)){seen|=1<<v;st.push(v);}
if(st.length!==3)return null;
let ports=st.filter(u=>G[u]!==B[u]);if(ports.length>1)return null;W.push(st.find(u=>G[u]===B[u]));
}return W;}
let hits=0,tests=0,tripreps=0;
for(let G of C){let W=masks(G);if(!W||!W.length)continue;hits++;let d=dist(G);
 for(let c=2;c<=8;c++)for(let e=c;e<=9;e++){let q=false;
  for(let m=0;m<1<<W.length;m++)if(W.every((u,i)=>W.every((v,j)=>i>=j||(m>>i&1)!==(m>>j&1)||d[u][v]>(m>>i&1?e:c))))q=true;
  if(q!==!!color(d,[1,1,c,e]))throw Error("triangle port control");tests++;}
}
return {hits,tests};}
let P=primary(14,L),Q=independent(14,L);
for(let i=0;i<14;i++)for(let k of ["cc","stats","edges"])if(JSON.stringify(P.out[i][k])!==JSON.stringify(Q.out[i][k]))throw Error("census "+i+" "+k);
const a=new Set(P.witnesses.map(z=>z.n+":"+z.i+":"+z.key));if(Q.witnesses.some(z=>!a.has(z.n+":"+z.i+":"+z.key))||Q.witnesses.length!==a.size)throw Error("graph identity mismatch");
console.log("Cases:",P.out.reduce((x,o)=>x+o.cc,0),"Obstructions:",a.size);
const catalogueSource=primary.toString().replace("let layer=new Map","let catalog=[];let layer=new Map").replace("cc++;let d=dist(G);","cc++;catalog.push(G);let d=dist(G);").replace("return {out,witnesses};","return {out,witnesses,catalog};");
const catalog=eval("("+catalogueSource+")")(12,[]).catalog;
console.log("Triangle-port checks:",checkTriangle(catalog.concat([X.spider])));
const alt=independent.toString();const here=alt.slice(alt.indexOf("function dist"),alt.indexOf("let trees"));
const literal=Function("G","L",here+"return !!color(dist(G),L);");
function graph(n,E){let G=Array(n).fill(0);for(let [a,b] of E){G[a]|=1<<b;G[b]|=1<<a;}return G;}
for(let o of X.cases)if(literal(graph(o.n,o.edges),L[o.i]))throw Error("witness colored");
if(literal(graph(15,X.A15),[1,2,3,3])||literal(X.spider,[1,1,6,6]))throw Error("extendible/spider witness colored");
for(let [r,S] of [[6,[1,20,20,20]],[7,[1,2,20,20]],[9,[1,2,2,20]]])if(!catalog.filter(G=>G.length<=r).every(G=>literal(G,S)))throw Error("singleton cap "+S);
function bip(G,X){let cl=G.map(()=>0);for(let i=0;i<G.length;i++)if(!(X>>i&1)&&!cl[i]){cl[i]=1;let q=[i];for(let u of q)for(let v=0;v<G.length;v++)if(!(X>>v&1)&&(G[u]>>v&1)){if(cl[v]===cl[u])return false;if(!cl[v]){cl[v]=-cl[u];q.push(v);}}}return true;}
let q=0;for(let G of catalog){let n=G.length,ok=false;for(let i=0;i<n&&!ok;i++)for(let j=i;j<n&&!ok;j++){q++;ok=bip(G,(1<<i)|(1<<j));}if(!ok)throw Error("odd cycle transversal");}console.log("Transversal checks:",q);
