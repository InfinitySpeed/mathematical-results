// Node >= 16. No dependencies.
const assert = require('node:assert/strict');
const seed = [0,1,2,4,5,9,12,14,48,49,51,52,58,60,63];
const V = Array.from({length:32},(_,x)=>x<16 ? x : x+32);
const bool = (x,y)=> (x&y)===x;
function find(A, lengths=[2,2,2,1]){
 const E=[], S=[];
 for(const x of A){if(x!==0&&x!==63)S.push([x]);for(const y of A)if(x!==y&&bool(x,y))E.push([x,y]);}
 const separated=(c,d)=>!bool(c[0],d[d.length-1])&&!bool(d[0],c[c.length-1]);
 function walk(D,i){if(i===lengths.length)return D;
  for(const C of lengths[i]===1?S:E)if(D.every(B=>separated(B,C))){const W=walk([...D,C],i+1);if(W)return W;}return null;
 }
 return walk([],0);
}
const H=[...seed];for(const x of V)if(!H.includes(x)&&!find([...H,x]))H.push(x);
H.sort((a,b)=>a-b);
assert.equal(find(H),null);
const cert={};for(let x=0;x<64;x++)if(!H.includes(x)){
 const W=find([...H,x]);assert(W);assert(W.flat().includes(x));cert[x]=W;
}
// Independent oracle: select seven vertices, then inspect all 21 pairs.
// An induced comparability graph of three edges and an isolated vertex
// is equivalent to an induced 3C2+C1, without using chain endpoints.
function literal(F){const A=F.filter(x=>x!==0&&x!==63);
 const comparable=(x,y)=>((x|y)===x)||((x|y)===y);
 const t=[];
 function dfs(s){
  if(t.length===7){
   const deg=Array(7).fill(0);
   for(let i=0;i<7;i++)for(let j=0;j<i;j++)if(comparable(t[i],t[j])){
    if(++deg[i]>1||++deg[j]>1)return false;
   }
   return deg.filter(d=>d===0).length===1;
  }
  for(let i=s;i<=A.length-7+t.length;i++){t.push(A[i]);if(dfs(i+1))return true;t.pop();}return false;
 }
 return dfs(0);
}
assert.equal(literal(H),false);
for(let x=0;x<64;x++)if(!H.includes(x))assert(literal([...H,x]),x);
const checks=[];
for(let n=5;n<=10;n++){
 const all=(1<<n)-1,B=all^15;
 const L=H.map(x=>(x&15)|((x&48)?B:0));
 assert.equal(new Set(L).size,H.length);
 for(const X of Array.from({length:all+1},(_,x)=>x).filter(x=>!L.includes(x))){
  const R=X&B, map=(X&15)|(R===0?0:R===B?48:16);
  const w=cert[map].map(C=>C.map(a=>a===map?X:(a&15)|((a&48)?B:0)));
  assert.equal(new Set(w.flat()).size,7);
  for(const C of w)for(let i=1;i<C.length;i++)assert(C[i-1]!==C[i]&&bool(C[i-1],C[i]));
  for(let i=0;i<w.length;i++)for(let j=0;j<i;j++)for(const a of w[i])for(const b of w[j])assert(!bool(a,b)&&!bool(b,a));
 }
 checks.push([n,all+1-L.length]);
}
console.log(JSON.stringify({H,cert,checks}));
