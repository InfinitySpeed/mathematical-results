
'use strict';
const assert=require('node:assert/strict');
function choose(n,k,fn){
 const a=[];function go(s){if(a.length===k){fn(a);return;}
 for(let i=s;i<=n-(k-a.length);i++){a.push(i);go(i+1);a.pop();}}
 go(0);
}
function decode(s) {
 const n=s.charCodeAt(0)-63, E=[];
 let j=0;for(let v=1;v<n;v++)for(let u=0;u<v;u++,j++)
 if(((s.charCodeAt(1+Math.floor(j/6))-63)>>(5-j%6))&1)E.push([u,v]);
 return [n,E];
}
function combine(L){let n=0,E=[];for(const [m,F] of L){for(const [u,v] of F)E.push([n+u,n+v]);n+=m;}return [n,E];}
function adjacent(n,E) {
 let A=Array.from({length:n},()=>new Uint8Array(n));
 for(const [u,v] of E)A[u][v]=A[v][u]=1;return A;
}
function literal(G){
 const [n,E]=G,A=adjacent(n,E),B=[],witness=[];
 for(let k=0;k<=4;k++){
  let ct=0;
  choose(n,k,W=>{
   let white=new Set(W);
   for(let r=0;r<k;r++){
    let pick=-1;
    for(let i=0;i<n;i++)if(!white.has(i)){
     let hit=-1;
     for(const j of white)if(!A[i][j]){
      if(hit>=0){hit=-2;break;}hit=j;
     }
     if(hit>=0){pick=hit;break;}
    }
    if(pick===-1)return;
    white.delete(pick);
   }
   ct++;
  });B.push(ct);
 }
 return B;
}
function inventory(G) {
 const [n,E]=G,A=adjacent(n,E),twin=adjacent(n,[]);
 let b=0,e=0,c=0,d=0,t=0;
 choose(n,2,([i,j])=>{
  if(A[i].every((x,v)=>v===i||v===j||x===A[j][v]))twin[i][j]=twin[j][i]=1,b++;
  else if(A[i].some((x,v)=>x&&A[j][v]))e++;
 });
 const good=new Set();
 const key=x=>x.slice().sort((a,b)=>a-b).join();
 choose(n,3,X=>{
  for(let i=0;i<n;i++)if(!X.includes(i)){
   const r=X.filter(j=>A[i][j]);if(r.length===2&&!twin[r[0]][r[1]]){
    good.add(key(X));c++;break;
   }
  }
 });
 const rows=A.map(a=>[...a.keys()].filter(j=>a[j]));
 const centers=rows.map((r,i)=>r.length===3&&good.has(key(r))?i:-1).filter(i=>i>=0);
 t=centers.length;
 assert.equal(new Set(centers.map(i=>key(rows[i]))).size,t);
 choose(n,4,X=>{if(centers.some(i=>!X.includes(i)&&rows[i].every(j=>X.includes(j))))d++;});
 return {b,e,c,d,t};
}
function compCount(L){
 const n=L.reduce((s,[x])=>s+x,0), q=L.filter(([x])=>x===1).length;
 assert(n>=5);
 let b=q*(q-1)/2,c=0,d=0;
 for(const G of L){const x=inventory(G),h=n-G[0];b+=x.b;c+=x.c+h*x.e;d+=x.d+h*x.t;}
 return [1,n,n*(n-1)/2-b,c,d];
}
const paw=[6,[[0,1],[1,2],[2,3],[3,0],[0,4],[1,5]]],p3=[3,[[0,1],[1,2]]],k2=[2,[[0,1]]],k1=[1,[]];
const G=[paw,...Array(9).fill(p3),k2]; // 6+27+2 = 35; nine twin pairs from P3, one from K2.
const winning=literal(combine(G));assert.deepEqual(winning,[1,35,585,190,62]);assert.deepEqual(compCount(G),winning);
const other=[paw,...Array(8).fill(p3),k2,k2,k1];
assert.deepEqual(literal(combine(other)),winning);
const old=[paw,...Array(14).fill(k2),k1];assert.deepEqual(literal(combine(old)),[1,35,581,190,62]);
assert.equal(585*62-190**2,170);
const lex=[k1,k2,p3,paw,decode("G?zTb_"),[4,[[0,1],[1,2],[2,3],[3,0]]],[4,[[0,1],[0,2],[0,3]]],decode("D?{")];
let controls=0,subsets=0,s=421199013;
function rng(n){s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)%n}
for(let j=0;j<288;j++){
 let L=[lex[3]];
 for(let i=0;i<1+j%4;i++)L.push(lex[rng(lex.length)]);
 const gl=combine(L), predicted=compCount(L);
 assert.deepEqual(predicted,literal(gl));controls++;
 let b=1,x=1;for(let k=1;k<=4;k++)b=b*(gl[0]-k+1)/k,x+=b;
 subsets+=x;
}
console.log({winning,controls,subsets,margin:170});

let small=0;
for(let n=1;n<=4;n++){
 const pairs=[];choose(n,2,p=>pairs.push(p.slice()));
 for(let m=0;m<(1<<pairs.length);m++){
   const B=literal([n,pairs.filter((_,i)=>m>>i&1)]);
   for(let j=1;j<4;j++)assert(B[j]*B[j]>=B[j-1]*B[j+1]);
   small++;
 }
}
const filler=[];
for(let n=2;n<=4;n++)filler.push([n,n*(n-1)/2]); // cliques K2, K3, K4
for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)if(a+b>2)filler.push([a+b,a*(a-1)/2+b*(b-1)/2]);
const dp=[0];for(let q=1;q<=200;q++)dp[q]=Math.min(Infinity,...filler.filter(([n])=>n<=q).map(([n,k])=>dp[q-n]+k));
for(let q=0;q<=200;q++)assert.equal(Math.min(...dp.slice(0,q+1).map((b,j)=>b+(q-j)*(q-j-1)/2)),Math.floor((q+1)/3));
console.log({small,fillers:201});
