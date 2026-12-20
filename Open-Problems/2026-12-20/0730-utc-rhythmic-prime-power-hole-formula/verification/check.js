
function digitMax(B,T){
 B=B.map(BigInt);T=T.map(BigInt);
 const C=[1n],P=[1n];let budget=0n,R=0n,usedCapacity=0n;
 for(let i=0;i<B.length;i++)P.push(P[i]*B[i]);
 for(let i=0;i<B.length;i++)usedCapacity+=T[i]*(P.at(-1)/P[i+1]);
 if(usedCapacity>=P.at(-1))return P.at(-1);
 for(let i=0;i<B.length;i++)C.push(B[i]*C[i]-T[i]);
 for(let i=B.length-1;i>=0;i--){
  budget+=T[i];
  const d=budget/C[i]<B[i]?budget/C[i]:B[i]-1n;
  R+=P[i]*d;budget-=d*C[i];
 }
 return R;
}
function feasible(B,T,r){
 B=B.map(BigInt);T=T.map(BigInt);r=BigInt(r);
 let K=B.reduce((s,b)=>s*b,1n),hi=0n,m=1n,p=1n;
 if(r<0n||r>K)return false;if(!r)return true;
 for(let i=0;i<B.length;i++){
  hi+=(r/p%B[i])*m;
  p*=B[i];m*=B[i];
  if(T[i]>=m)return true;
  m-=T[i];hi=hi>T[i]?hi-T[i]:0n;
 }
 return r<K&&hi===0n;
}
function maxBinary(B,T){
 let lo=0n,hi=B.reduce((s,b)=>s*BigInt(b),1n)+1n;
 while(hi-lo>1n){const k=(hi+lo)>>1n;if(feasible(B,T,k))lo=k;else hi=k;}
 return lo;
}
function literal(B,T){
 const K=B.reduce((s,b)=>s*b,1);const P=[1];for(const d of B)P.push(d*P.at(-1));
 const all=(1n<<BigInt(K))-1n;
 const levels=P.slice(1).map(q=>Array.from({length:q},(_,r)=>{let b=0n;for(let i=r;i<K;i+=q)b|=1n<<BigInt(i);return b;}));
 let best=0,unions=0;
 function go(i,mask){
  if(i===B.length-1){
   unions++;let holes=0;
   for(let j=0;j<K;j++){if(!(mask>>BigInt(j)&1n))holes++;if(holes>T[i])break;if(j+1>best)best=j+1;}
   return;
  }
  function subset(next,k,v){if(!k){go(i+1,v);return;}for(let j=next;j<=levels[i].length-k;j++)subset(j+1,k-1,v|levels[i][j]);}
  subset(0,Math.min(T[i],levels[i].length),mask);
 }
 go(0,0n);
 return [BigInt(best),unions];
}
function treeDP(B,T,r){
 const P=[1];for(const d of B)P.push(d*P.at(-1));
 const n=B.length,Z=Array(n).fill(0);
 function viable(u){return u.every((x,j)=>x<=T[j]);}
 function visit(depth,x){
  if(x>=r)return [Z];if(depth===n){const z=Z.slice();z[n-1]=1;return viable(z)?[z]:[];}
  let S=[Z];
  for(let j=0;j<B[depth];j++){
   const A=visit(depth+1,x+j*P[depth]),N=new Map();
   for(const u of S)for(const v of A){const w=u.map((q,i)=>q+v[i]);if(viable(w))N.set(w.join(),w);}
   S=[...N.values()];if(!S.length)break;
  }
  if(depth){const z=Z.slice();z[depth-1]=1;if(viable(z))S.push(z);}
  return S;
 }
 return visit(0,0).length!==0;
}
function recVectors(B,cb){
 const t=[];function go(i){if(i===B.length){cb(t.slice());return;}for(let z=0;z<B[i];z++){t.push(z);go(i+1);t.pop();}}go(0);
}
function heights(n,p,a){
 let z=BigInt(n), P=BigInt(p), out=[];
 for(let i=0;i<a;i++){z/=P;const count=i===a-1?z:z-z/P;out.push((-count%P+P)%P);}
 return out;
}
const assert=(x,s)=>{if(!x)throw Error(s)};
let direct=0,unions=0,testedR=0,profiles=0,arithmetic=0;
const patterns=[[2],[3],[5],[7],[2,2],[2,2,2],[2,2,2,2],[2,2,2,2,2],[3,3],[3,3,3],[5,5],[7,7],[2,3,2],[3,2,3],[2,2,3,2],[2,4,3]];
for(const B of patterns)recVectors(B,t=>{const [r,n]=literal(B,t),y=digitMax(B,t);assert(r===y&&y===maxBinary(B,t),"literal mismatch "+B+" / "+t);direct++;unions+=n;});
let seed=1650249;const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n);
for(let z=0;z<300;z++){
 const B=Array.from({length:2+rand(3)},()=>2+rand(3)),K=B.reduce((s,a)=>s*a,1);
 const T=B.map(x=>rand(2*x+1)),x=Number(digitMax(B,T));profiles++;
 for(let r=0;r<=K;r++){const yes=treeDP(B,T,r);assert(yes===(r<=x),"tree mismatch "+B+" / "+T+" / "+r);testedR++;}
}
let large=0,maxBits=0;
for(let z=0;z<500;z++){
 const B=Array.from({length:20+rand(230)},()=>BigInt(2+rand(10000000))), K=B.reduce((s,b)=>s*b,1n);
 const T=B.map(x=>BigInt(rand(Number(x))));
 const r=digitMax(B,T);
 assert(feasible(B,T,r)&&(r===K||!feasible(B,T,r+1n)),"large frontier");maxBits=Math.max(maxBits,K.toString(2).length);large++;
}
for(const [p,a] of [[2,1],[2,2],[2,3],[2,4],[3,1],[3,2],[5,1],[5,2],[7,1]]){
 let p1=p**a;
 for(let n=0;n<p*p1;n++){
  let t=heights(n,p,a);const s=t.reduce((u,x)=>u+x,0n);
  const x=BigInt(p1)*s-digitMax(Array(a).fill(p),t);const y=heights(n+p*p1,p,a);
  assert(t.every((u,i)=>u===y[i]),"period");
  assert((x===0n)===(n<p),"zero set");
  if(a===1)assert(x===BigInt(p-1)*s,"prime formula");
  if(p===2&&a===2)assert(x===[0n,0n,3n,3n,5n,5n,3n,3n][n],"example k4");
  arithmetic++;
 }
}
const log={direct,unions,testedR,profiles,large,maxBits,arithmetic};

let swaps=0, extrema=0,budgetChecks=0,examples=[];
for(const [p,a] of [[2,6],[2,8],[3,4],[3,5],[5,4],[7,3]]){
 const k=BigInt(p)**BigInt(a), B=Array(a).fill(p), values=new Map();
 recVectors(B,t=>{
   let T=t.reduce((s,v)=>s+v,0),R=digitMax(B,t);
   const v=values.get(T)??[R,R];values.set(T,[R<v[0]?R:v[0],R>v[1]?R:v[1]]);
   for(let i=0;i<a;i++)for(let j=i+1;j<a;j++)if(t[i]<p-1&&t[j]){
     const z=t.slice();z[i]++;z[j]--;
     assert(digitMax(B,z)>=R,"moving coarser");swaps++;
   }
   extrema++;
 });
 for(const [T,[low,high]] of values){
   const q=Math.floor(T/(p-1)),u=T%(p-1),greedy=Array.from({length:a},(_,i)=>i<q?p-1:i===q?u:0);
   assert(high===BigInt(u+1)*BigInt(p)**BigInt(q)-1n,"max fixed budget");
   assert(low===digitMax(B,greedy.reverse()),"min fixed budget");budgetChecks++;
 }
}
const G=[3,3,3], x=digitMax(G,[2,0,1]),y=digitMax(G,[0,1,2]);
assert(x!==y,"total alone");
const Z=[2,2,2,2,2,2];
let s3=new Set();recVectors(Z,t=>{if(t.reduce((u,x)=>u+x,0)===3)s3.add(String(digitMax(Z,t)));});
assert([...s3].sort().join()==="3,5,7","non-contiguous fixed budget");
for(const [p,a,n] of [[3,5,777],[2,6,104],[5,4,1201],[7,3,988]]){
 const K=BigInt(p)**BigInt(a),t=heights(n,p,a),T=t.reduce((s,x)=>s+x,0n),R=digitMax(Array(a).fill(p),t);
 examples.push([p,a,n,t.map(Number),Number(T),Number(R),Number(K*T-R)]);
}
Object.assign(log,{swaps,extrema,budgetChecks,examples});

console.log(JSON.stringify(log));
