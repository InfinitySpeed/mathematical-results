"use strict";
const assert=require("node:assert/strict");
let s=138313;function next(){s=(Math.imul(s,1664525)+1013904223)>>>0;return s}
function adj(n,E){let A=Array.from({length:n},()=>[]);for(let [u,v] of E){assert.notEqual(u,v);assert.ok(!A[u].includes(v));A[u].push(v);A[v].push(u)}return A}
function spectrum(A,x=-1,y=-1){let L=new Set;for(let i=0;i<A.length;i++){function dfs(v,seen,k){for(let w of A[v]){if(w===i&&k>=3){if(x<0||!(seen>>x&1)||!(seen>>y&1))L.add(k);}else if(w>i&&!(seen>>w&1))dfs(w,seen|(1<<w),k+1)}}dfs(i,1<<i,1)}return L}
function path(A,u,v,banned=-1){let S=new Set;function go(w,m,k){if(w===v){S.add(k);return}for(let x of A[w])if(!(m>>x&1)&&x!==banned)go(x,m|1<<x,k+1)}go(u,1<<u,0);return S}
const key=x=>[...x].sort((a,b)=>a-b).join(",");
const union=(x,y)=>new Set([...x,...y]);
const D=L=>new Set([...L].filter(x=>x>=4&&(x&(x-1))===0));
let bip=0, caps=0, collars=0, premise=0, triangleFull=0, contacts=0, mixed=0;
for(let h=3;h<=6;h++)for(let k=3;k<=6;k++)for(let rep=0;rep<140;rep++){
 const n=h+k, E=[];for(let u=0;u<h;u++)for(let v=h;v<n;v++)if((next()>>>24)<(16+(rep%12)*18))E.push([u,v]);
 const A=adj(n,E), base=spectrum(A), ports=[0,1,2];
 bip++;if(A.every((v,i)=>v.length>=(i<3?2:3)))premise++;
 const wedge=[[[0,1],[0,2]],[[1,0],[1,2]],[[2,0],[2,1]]];
 for(let c=0;c<3;c++){
  const left=ports.filter(x=>x!==c);
  let pref=new Set([...path(A,...left,c)].map(x=>2+x));
  assert.equal(key(D(spectrum(adj(n,[...E,...wedge[c]])))),key(D(union(base,pref))));caps++;
  if(!A[left[0]].some(x=>A[left[1]].includes(x))){
   const mp=x=>x===left[1]?left[0]:x;
   const C=E.map(([u,v])=>[mp(u),mp(v)]);C.push([left[0],c]);
   assert.equal(key(D(spectrum(adj(n,C)))),key(D(union(spectrum(A,...left),path(A,...left)))));mixed++;
  } else contacts++;
 }
 const prs=[[0,1],[0,2],[1,2]], star=new Set, triangle=new Set;
 for(const [a,b] of prs)for(const d of path(A,a,b)){star.add(d+2);triangle.add(d+4)}
 assert.equal(key(D(spectrum(adj(n+1,[...E,...ports.map(x=>[x,n])])))),key(D(union(base,star))));caps++;
 const T=[...E,[n,n+1],[n+1,n+2],[n+2,n],...ports.map(x=>[x,n+x])];
 assert.equal(key(D(spectrum(adj(n+3,T)))),key(D(union(base,triangle))));caps++;
 if (rep%7===0){
  const hex=[...E];for(let j=0;j<6;j++)hex.push([n+j,n+(j+1)%6]);for(let j=0;j<3;j++)hex.push([j,n+2*j]);
  const hx=D(spectrum(adj(n+6,hex))), tr=D(spectrum(adj(n+3,T)));
  const claw=[...E,...ports.map(x=>[x,n+x]),...ports.map(x=>[n+x,n+3])];
  assert.equal(key(D(spectrum(adj(n+4,claw)))),key(tr));
  assert.ok([...tr].every(x=>hx.has(x)));collars++;
  if(tr.size>0)triangleFull++;
 }
}
console.log(JSON.stringify({bip,caps,collars,premise,triangleFull,contacts,mixed}));
