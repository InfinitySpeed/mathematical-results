import assert from "node:assert/strict";

const R=(C)=>{let T=[0,1];for(const a of C) {let Q=new Set();for(const t of T){Q.add(a+t);if(t<=a)Q.add(a-t);}T=[...Q].sort((a,b)=>a-b);}return T;};
const W=(T)=>2*T.length-+(T[0]===0);
function classify(C) {
 const A=C.filter(a=>a>0);
 if(!A.length)return 3;
 let L=A[0]-1,i=1;
 while(i<A.length&&A[i]<Math.max(L,1)){L+=A[i++];}
 if(i===A.length)return L===0?5:6;
 let b=A[i++], S;
 if(L===0&&b===1) S=[0,1,2,3];
 else if(L>0&&b===L) S=[0,2*L,2*L+1,2*L+2];
 else if(i===A.length&&((L===0&&b===2)||(L>0&&b===L+1)))return 9;
 else return 10;
 let t=0;
 while(i<A.length&&A[i]<(t||S[1]))t+=A[i++];
 if(i===A.length)return t===0?7:8;
 return i+1===A.length&&A[i]===(t||S[1])?9:10;
}
const unfold=e=>[...e.slice(0,-1)].reverse().map(x=>x/2);
function ext(e,d){let out=[d];for(const a of e)out.push(Math.abs(out.at(-1)-a));return out;}
function full(S){let a=S.slice();while(a.length>1){a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));if(a[0]!==1)return false;}return true;}

function small(C){
 const a=C.filter(x=>x>0).join(",");
 return {"":3,"1":5,"1,1":7,"1,2":9,"1,1,1":9}[a]??10;
}
let arbitrary=0;
for(let n=0;n<=7;n++)for(let x=0;x<5**n;x++){
 const C=Array.from({length:n},(_,i)=>Math.floor(x/5**i)%5);
 const T=R(C),a=C.at(-1),pre=R(C.slice(0,-1));
 assert.equal(classify(C),Math.min(10,W(T)));
 if(n){assert.equal(T.length-pre.length,pre.filter(t=>1<=t&&t<=a).length);assert(W(T)>=W(pre));}
 arbitrary++;
}
let frontier=[[1]], nodes=0, hist={};
for(let n=2;n<=10;n++){
 let next=[];hist[n]={};for(const e of frontier){
  const C=unfold(e),T=R(C),w=W(T);
  assert(C.every(x=>Number.isSafeInteger(x)&&x>=0));
  assert.equal(C.find(x=>x>0)??0,n===2?0:1);
  assert.equal(Math.min(w,10),small(C));
  assert.equal(small(C),classify(C));
  if(w<=9){
   assert.deepEqual(T,Array.from({length:T.length},(_,i)=>i));
   hist[n][w]=(hist[n][w]??0)+1;
  }
  ++nodes;
  if(n<10)for(let d of T)if(d)next.push(ext(e,2*d));
 }
 frontier=next;
}
let T=[{S:[2,3],e:[1]}], tests=0, independentPrefixes=0;
for(let n=2;n<=8;n++){
 let N=[];
 for(const {S,e} of T){
  independentPrefixes++;
  let good=[];const a=e.reduce((x,y)=>x+y,1);
  for(let d=-a;d<=a;d++){tests++;if(full([...S,S.at(-1)+d]))good.push(d);}
  let Rref=[...new Set(R(unfold(e)).flatMap(x=>[-2*x,2*x]))].sort((a,b)=>a-b);
  assert.deepEqual(good,Rref);
  if(n<8)for(const d of good)if(d>0)N.push({S:[...S,S.at(-1)+d],e:ext(e,d)});
 }
 T=N;
}
assert.equal(W(R([2])),6);  // first positive need not be 1 for arbitrary centers
assert.equal(W(R([1,3])),10);  // even width is possible outside near-minimum
assert.equal(independentPrefixes,2003);
assert.equal(tests,124779);
assert.equal(nodes,587224);
assert.equal(arbitrary,97656);
console.log(JSON.stringify({arbitrary,nodes,independentPrefixes,tests,hist},null,2));
