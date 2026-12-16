
"use strict";
const bit = n => 1 << n;
const low = j => j & -j;
function alphabet(K) {
  const H = K + (4 << Math.floor(Math.log2(K+1)));
  const U = [{h:-2,m:1,d:0,phase:0}, {h:-1,m:0,d:1,phase:-1}];
  for(let h=0;h<H;h++){
    let m=0,d=0;
    for(let i=1;i<=Math.min(K,h+1);i++){
      const j=h-i+1;
      if(j%2===0)m|=bit(i);
      if(j===0 || j/low(j)%4===1 && low(j)<=i)d|=bit(i);
    }
    U.push({h,m,d,phase:(h+1)%2});
  }
  return U.filter((a,i)=>!U.some((b,j)=>i!==j && (a.m&b.m)===b.m &&
    (a.d&b.d)===b.d && (a.m!==b.m || a.d!==b.d || j<i)));
}
function compatible(K,a,b,l){
  for(let p=2;p-1<=K;p*=2){
    for(let i=0;i+l<=p-1;i++)
      if(a.m&bit(i) && b.m&bit(p-1-i-l))return false;
    if(p>=4)for(let i=0;i+l<=p-2;i++)
      if(a.d&bit(i) && b.d&bit(p-2-i-l))return false;
  }
  return true;
}
function bases(K){
const A=alphabet(K), out={};for(let n of [3,5,6]){
 let S=[],common=[null,null],sig=new Map(), types=new Set();
 function go(W){
  if(W.length===n-1){if(n===6&&W.some((x,i)=>x.phase>=0&&(x.phase+i+1)%2!==1))throw Error('wrong six phase');let V=[new Set,new Set];for(let j=0;j<W.length;j++)for(let d=0;d<2;d++)for(let h=0;h<=K;h++)if(W[j][d?"d":"m"]&(1<<h))for(let l of [j+1,n-j-1])if(h+l<=K)V[d].add(h+l);
  let u=V.map(B=>[...B].sort((a,b)=>a-b));for(let i=0;i<2;i++)common[i]=common[i]===null?u[i]:common[i].filter(x=>V[i].has(x));sig.set(JSON.stringify(u),u); S.push(W.map(x=>x.h));return;}
  for(let a of A)if(W.every((b,i)=>compatible(K,a,b,W.length-i)&&compatible(K,a,b,n-W.length+i)))go([...W,a]);
 }go([]);out[n]={count:S.length,common, sig:[...sig.values()],S};}return out;
}
function general(P){
const K=7,w=6,A=alphabet(K),m=A.length;
function port(W){return W.map(x=>x.reduce((a,d)=>d<=K?a|1<<d:a,0));}
const vals=[],ids=new Map;
const ok=(a,x)=>a.every((b,i)=>compatible(K,A[b],A[x],a.length-i));
function gen(a){if(a.length===w){ids.set(a.join(','),vals.length);vals.push(a);return;}for(let b=0;b<m;b++)if(ok(a,b))gen(a.concat(b));}
gen([]);
const forward=vals.map(a=>A.flatMap((_,b)=>ok(a,b)?[ids.get(a.slice(1).concat(b).join(','))]:[]));
const ps=P.map(G=>[...new Map(G.map(W=>{let [m,d]=port(W);return [m+':'+d,{m,d}];})).values()]);
let out=[];
for(let a=0;a<ps.length;a++)for(let b=a;b<ps.length;b++){
let ns=0,large=0,short=Array(7).fill(0);
for(let Y of ps[b]){
 const goal=vals.map(a=>a.every((b,j)=>compatible(K,Y,A[b],w-j)));
 for(let X of ps[a]){
 ns++;
 const starts=vals.map((a,i)=>a.every((b,j)=>compatible(K,X,A[b],j+1))?i:-1).filter(i=>i>=0);
 const seen=new Set(starts),q=starts.slice();for(let i=0;i<q.length;i++)for(let j of forward[q[i]])if(!seen.has(j)){seen.add(j);q.push(j);}
 if(q.some(j=>goal[j]))large++;
 for(let L=0;L<7;L++)if(compatible(K,X,Y,L)){
  function go(a){if(a.length>=L-1)return true;for(let b=0;b<m;b++)if(ok(a,b)&&compatible(K,X,A[b],a.length+1)&&compatible(K,Y,A[b],L-a.length-1)&&go(a.concat(b)))return true;return false;}
  if(go([]))short[L]++;
 }
 }
}
out.push([a,b,ns,large,short]);}
return out;
}
function bridge(){
const K=7,w=6,A=alphabet(K),m=A.length, M=[1,3,5];
function end(i,x){return !M.some(d=>[1,3,7].some(p=>p>=d+i&&(x.m&(1<<(p-i-d)))));}
const vals=[],ids=new Map;
const ok=(a,x)=>a.every((b,i)=>compatible(K,A[b],A[x],a.length-i));
function gen(a){if(a.length===w){ids.set(a.join(','),vals.length);vals.push(a);return;}for(let b=0;b<m;b++)if(ok(a,b))gen(a.concat(b));}
gen([]);
const forward=vals.map(a=>A.flatMap((_,b)=>ok(a,b)?[ids.get(a.slice(1).concat(b).join(','))]:[]));
const starts=vals.map((a,i)=>a.every((b,j)=>end(j+1,A[b]))?i:-1).filter(i=>i>=0);
const goal=vals.map(a=>a.every((b,j)=>end(w-j,A[b])));
const phase=vals.map(a=>a.reduce((s,b,j)=>A[b].phase<0?s:s|(1<<((j+A[b].phase+1)&1)),0));
let seen=new Set(),queue=starts.map(i=>4*i+(phase[i]===2?0:2));queue.forEach(x=>seen.add(x));let H=[0,0,0,0];
for(let i=0;i<queue.length;i++){let b=queue[i];if(goal[b>>2])H[b&3]++;for(let j of forward[b>>2]){let parity=(b&1)^1,p=4*j+parity+((b&2)||phase[j]!==1<<(1^parity)?2:0);if(!seen.has(p)){seen.add(p);queue.push(p);}}}
let small=[];for(let L=1;L<=w;L++){let n=0,bad=0;function s(a){if(a.length===L-1){n++;if(a.some((b,i)=>A[b].phase>=0&&((A[b].phase+i+1)&1)!==1))bad++;return;}for(let b=0;b<m;b++)if(end(a.length+1,A[b])&&end(L-a.length-1,A[b])&&ok(a,b))s(a.concat(b));}s([]);small.push([L,n,bad]);}
return {states:vals.length,start:starts.length,targets:goal.filter(Boolean).length,H,small};}
const B=bases(15);
if([1,3,5].some(d=>!B[6].common[0].includes(d)))throw Error("missing M distance");
const gates=general([B[3].sig,B[5].sig,B[6].sig,[[[1,3,5],[]]]]);
const odd=gates.filter(([a])=>a<2);
if(odd.some(([, , ,n,S])=>n||S.some(Boolean)))throw Error(JSON.stringify(odd));
const r=bridge();
if(r.H.toString()!=="0,1450,0,0"||r.small.some(([L,n,bad])=>L%2===0&&bad))throw Error(JSON.stringify(r));
console.log(JSON.stringify({base:[3,5,6].map(n=>B[n].count),odd,bridge:r}));
