
const idx=(x,n)=>(x%n+n)%n, size=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
const has=(x,i)=>(x>>i)&1, both=(x,y)=>(x&y)!==0;
function base(n,r){return Array.from({length:n},(_,i)=>Array.from({length:r},(_,j)=>1<<idx(i+j+1,n)).reduce((x,y)=>x|y,0));}
function maxIn(A,O){let M=A;for(let i=0;i<O.length;i++)if(has(A,i))M|=O[i];return ((1<<O.length)-1)^M;}
function rot(A,n,k){return ((A<<k)|(A>>(n-k)))&((1<<n)-1);}
function one(O,A,B){let n=O.length;return [...O.map((x,i)=>x|(has(B,i)<<n)),A];}
function two(O,A,B,C,D,arrow){let n=O.length;return [...O.map((x,i)=>x|(has(B,i)<<n)|(has(D,i)<<(n+1))),A|(arrow===1?1<<(n+1):0),C|(arrow===2?1<<n:0)];}
function three(O){for(let i=0;i<O.length;i++)for(let j=i+1;j<O.length;j++)if(!both(O[i],O[j]))for(let k=j+1;k<O.length;k++)if(!both(O[k],O[i]|O[j]))return [i,j,k];return null;}
function hasTriangles(O){for(let i=0;i<O.length;i++)for(let j=0;j<O.length;j++)if(has(O[i],j)){if(has(O[j],i))throw Error("digon");
 for(let k=0;k<O.length;k++)if(has(O[j],k)&&has(O[k],i))return true;
 }return false;}
function lp(O) {
const n=O.length,v=n+1,m=n+1,t=v+m;
const M=Array.from({length:m+1},()=>new Float64Array(t+1));
let basis=[];
for(let i=0;i<n;i++){for(let j=0;j<n;j++)if(has(O[i],j))M[i][j]=-1;M[i][n]=1;M[i][v+i]=1;basis.push(v+i);}
for(let j=0;j<n;j++)M[n][j]=1;
M[n][t]=1;M[n][v+n]=1;basis.push(v+n);
M[m][n]=-1;
let turns=0;
for(;turns<3000;turns++){
 const piv=M[m].findIndex((x,j)=>j<t&&x<-1e-8);
 if(piv<0)break;
 let k=-1,ratio=Infinity;
 for(let i=0;i<m;i++)if(M[i][piv]>1e-8){
   let r=M[i][t]/M[i][piv];if(r<ratio-1e-8||(Math.abs(r-ratio)<1e-8&&basis[i]<basis[k])){ratio=r;k=i;}
 }
 if(k<0)throw Error("unbounded");
 basis[k]=piv;let r=M[k][piv];for(let j=0;j<=t;j++)M[k][j]/=r;
 for(let i=0;i<=m;i++)if(i!==k){let c=M[i][piv];if(Math.abs(c)>1e-13)for(let j=0;j<=t;j++)M[i][j]-=c*M[k][j];}
}
if(turns>=3000)throw Error("too many turns");
let primal=Array(n).fill(0);
for(let i=0;i<m;i++)if(basis[i]<n)primal[basis[i]]=M[i][t];
return {value:M[m][t],primal,dual:Array.from(M[m].slice(v,v+n)),turns};
}
function rational(x){for(let j=1;j<=30000;j++)if(Math.abs(x*j-Math.round(x*j))<1e-6)return [Math.round(x*j),j];throw Error("rational not found "+x);}
function cert(O,R){
 let p=(R.value<1e-10?R.primal.map((x,i)=>+(i===0)):R.primal).map(rational),q=R.dual.map(rational),val=rational(R.value);
 function gcd(a,b){return b?gcd(b,a%b):a;}
 function scale(p){const L=p.reduce((a,[_,v])=>a*BigInt(v)/gcd(a,BigInt(v)),1n);return [p.map(([u,v])=>BigInt(u)*L/BigInt(v)),L];}
 const [P,L]=scale(p),[Q,U]=scale(q),[a,b]=val.map(BigInt);
 const sum=(x)=>x.reduce((s,u)=>s+u,0n);
 if(sum(P)!==L||sum(Q)!==U||[...P,...Q].some(x=>x<0n))throw Error("mix normalization");
 for(let i=0;i<O.length;i++){
  const h=sum(P.filter((_,k)=>has(O[i],k))),g=sum(Q.filter((_,k)=>has(O[k],i)));
  if(h*b<a*L||g*b>a*U)throw Error("uncertified");
 }
 return {p,q,val};
}
function oneCensus(r){
 const n=3*r+1,O=base(n,r),count={nonempty:0,canonical:0,uniform:0,gap:0,gapIndependent:0,strictCores:0,largest:0};let best;
 for(let A=0;A<(1<<n);A++){
  if(A)count.nonempty++;
  let B=maxIn(A,O);
  if(!A||size(B)<=r)count.uniform++;
  else {
   const gaps=[];let I=Array.from({length:n},(_,i)=>i).filter(i=>has(A,i));
   for(let j=0;j<I.length;j++)gaps.push([idx(I[(j+1)%I.length]-I[j],n)||n,I[j]]);
   let cand=gaps.filter(([g])=>g>r), w=cand.length>=2?cand.slice(0,2).map(([_,i])=>i):[cand[0][1],idx(cand[0][1]+r,n)];
   if(w.some(i=>has(B,i)||both(O[i],A))||both(O[w[0]],O[w[1]]))throw Error("bad gap");count.gap++;
   if(!O.some((x,i)=>!has(B,i)&&!both(x,A)&&O.some((y,j)=>j>i&&!has(B,j)&&!both(y,A|x))))throw Error("no pair");count.gapIndependent++;
  }
  if(Array.from({length:n-1},(_,i)=>rot(A,n,i+1)).some(U=>U<A))continue;
  count.canonical++;
  const G=one(O,A,B);if(hasTriangles(G))throw Error("bad graph");
  const f=lp(G);const c=cert(G,f);
  if(f.value>r/n+1e-9)count.strictCores++;
  if(f.value>count.largest+1e-9){count.largest=f.value;best={A,B,...c};}
 }
 return {r,count,best};
}

function weightedGreedy(G,n,r){
 let U=(1<<n)-1,Q=Array(G.length).fill(0);
 for(let x=n;x<G.length;x++){
  const A=G[x]&((1<<n)-1);
  let B=0,R=0;
  for(let i=0;i<n;i++)if(has(G[i],x)){B|=1<<i;if((A&~G[i])===0)R|=1<<i;}
  let rem=size(U&B)-r;
  for(let j=0;j<n&&rem>0;j++)if(has(R&U,j)){U^=1<<j;Q[x]++;rem--;}
  if(rem>0)return null;
 }
 for(let i=0;i<n;i++)Q[i]=has(U,i);
 if(Q.reduce((u,v)=>u+v)!==n)throw Error("wrong mass");
 let max=0;
 for(let j=0;j<G.length;j++){
  const v=Q.reduce((s,x,i)=>s+x*has(G[i],j),0);max=Math.max(max,v);
 }
 return {max,Q};
}
function exhaustiveTwo(r, doArcs){
 const n=3*r+1,O=base(n,r),end=1<<n;let count={total:0,triangles:0,GreedyFail:0,notTight:0,above:0,without3:0};
 let best,w;
 for(let A=0;A<end;A++)for(let C=0;C<end;C++){
  let B=maxIn(A,O),D=maxIn(C,O);
  const s=doArcs?[[B,D&~A,2],[B&~C,D,1]]:[[B,D,0]];
  for(const [b,d,arrow] of s){
   let G=two(O,A,b,C,d,arrow),g=weightedGreedy(G,n,r); count.total++;
   if(hasTriangles(G))throw Error("created triangle");
   if(!g||g.max>r){count.GreedyFail++;w??={A,B:b,C,D:d,arrow,G,greedy:g};}
   if(!three(G))count.without3++;
   let f=lp(G);const c=cert(G,f);
   if(f.value>r/n+1e-8){count.above++;if(!best||f.value>best.value+1e-8)best={A,B:b,C,D:d,arrow,value:f.value,...c,G};}
   if(f.value<r/n-1e-8)count.notTight++;
  }
 }
 return {r,doArcs,count,best,w};
}
function otherN(n,r){
 const O=base(n,r);let covers=0,above=0,best=null,cache=new Set;
 for(let A=0;A<1<<n;A++){
  if(Array.from({length:n-1},(_,i)=>rot(A,n,i+1)).some(U=>U<A))continue;
  const B=maxIn(A,O),G=one(O,A,B),g=weightedGreedy(G,n,r);
  if(!g||g.max>r)covers++;
  const f=lp(G),c=cert(G,f);
  if(f.value>r/n+1e-8){above++;if(!best||f.value>best.value+1e-8)best={A,B,G,value:f.value,...c};}
 }
 return {n,r,covers,above,best};
}
function gapRule(r){
 const n=3*r+1,O=base(n,r);let count=0;
 for(let A=0;A<1<<n;A++){
  const B=maxIn(A,O);
  if(!A||size(B)<=r)continue;
  let R=0;
  for(let u=0;u<n;u++)if(has(B,u)&&(A&~O[u])===0)R|=1<<u;
  if(size(B&~R)!==r)throw Error("reservoir cardinality");
  count++;
 }
 return count;
}
function shortestCycle(O){
 let best=O.length+1;
 for(let a=0;a<O.length;a++){
  let dist=Array(O.length).fill(-1),Q=[a];dist[a]=0;
  for(let i=0;i<Q.length;i++){
   const k=Q[i];if(dist[k]+1>=best)continue;
   for(let b=0;b<O.length;b++)if(has(O[k],b)){
    if(b===a){best=dist[k]+1;break}
    if(dist[b]<0){dist[b]=dist[k]+1;Q.push(b);}
   }
  }
 }
 return best;
}
function build(n,r,k,X){
 const O=base(n,r), E=base(n,(k-2)*r),G=O.slice();for(const [a,b] of X)G.push(a);
 for(let j=0;j<X.length;j++)for(let i=0;i<n;i++)if(has(X[j][1],i))G[i]|=1<<(n+j);
 return G;
}
function subcertificate(G,n,r){
 let d=Array(G.length).fill(0),c=0;
 function step(i,s){
  if(s===n){c++;return true;}
  if(i>=G.length||s+G.length-i<n)return false;
  if(step(i+1,s))return true;
  let a=G[i],bad=false;
  for(let j=0;j<G.length;j++)if(has(a,j)&&++d[j]>r)bad=true;
  const ok=!bad&&step(i+1,s+1);
  for(let j=0;j<G.length;j++)if(has(a,j))d[j]--;
  return ok;
 }
 return step(0,0);
}
function robust(){
 let z=912287,rand=(n)=>{z=(Math.imul(z,1664525)+1013904223)|0;return (z>>>10)%n;};
 const tally={};
 for(let k=3;k<=7;k++)for(let r=1;r<=4&&k*r+1<=24;r++){
  const n=k*r+1,rows=base(n,r),expanded=base(n,(k-2)*r),samples=96;
  let retained=0,beyond=0,nones=0,stuck=0,outsideGeneric=0;
  for(let b=0;b<samples;b++){
   let X=[];for(let i=0;i<2+rand(4);i++){
    let u=rand(n),m=1+rand(r+2),A=0;
    for(let j=0;j<m;j++)if(rand(4))A|=1<<idx(u+j,n);let B=maxIn(A,expanded);
    for(let j=0;j<n;j++)if(rand(6)===0)B&=~(1<<j);
    X.push([A,B]);
   }
   const G=build(n,r,k,X);
   if(shortestCycle(G)<=k){ // Multiple independent exceptions can still create short cycles for k>=4.
    beyond++;continue;
   }
   const a=weightedGreedy(G,n,r);if(!a||a.max>r)throw Error("reservoir failed");
   if(!subcertificate(G,n,r))outsideGeneric++;
   if(!three(G))nones++;
   retained++;
  }
  tally[[k,r]]={samples,retained,excludedByShortCycles:beyond,no3:nones,noUnitSubset:outsideGeneric};
 }
 return tally;
}
function parallelArcs(){
 let z=5123114,rand=(n)=>{z=(Math.imul(z,1664525)+1013904223)|0;return (z>>>9)%n;};
 let out=[];
 for(let r=1;r<=5;r++){
  let n=3*r+1,O=base(n,r),N=400;
  let greater=0,gFail=0,missing=0,best=null,fail=null;
  for(let i=0;i<N;i++){
   let arr=[];
   for(let j=0;j<2;j++){let lo=rand(n),m=1+rand(r+4),x=1<<lo;for(let k=1;k<m;k++)if(rand(3))x|=1<<idx(lo+k,n);arr.push(x);}
   const [A,C]=arr, B=maxIn(A,O)&~C,D=maxIn(C,O),G=two(O,A,B,C,D,1);
   if(hasTriangles(G))throw Error("triangle");
   const q=weightedGreedy(G,n,r);
   if(!q||q.max>r){gFail++;fail??={A,B,C,D,G,q};}
   const f=lp(G);let c=cert(G,f);
   if(!subcertificate(G,n,r))missing++;
   if(f.value>r/n+1e-8){greater++;if(!best||f.value>best.value+1e-8)best={G,A,B,C,D,value:f.value,...c};}
  }
  out.push({r,N,greater,missing,gFail,best,fail});
 }
 return out;
}
function cyclicClasses(){
 const out=[];
 for(let r=1;r<=5;r++){
  const n=3*r+1,O=base(n,r);let sets=0,notUnit=0,viol=0,w=null;
  function gcd(a,b){return b?gcd(b,a%b):a;}
  const can=new Set();for(let x=1;x<n;x++)if(gcd(x,n)===1){let u=0;for(let i=1;i<=r;i++)u|=1<<(x*i%n);can.add(u);}
  for(let U=0;U<1<<n;U+=2)if(size(U)===r){
   let G=Array.from({length:n},(_,i)=>rot(U,n,i));
   if(shortestCycle(G)<4)continue;
   sets++;
   if(!can.has(U)){notUnit++;for(let A=1;A<1<<n;A++){
    let B=maxIn(A,G);if(size(B)<=r)continue;
    let R=0;for(let j=0;j<n;j++)if(has(B,j)&&(A&~G[j])===0)R|=1<<j;
    if(size(B&~R)>r){viol++;w??={U,A,B,R};}
   }}
  }
  out.push({r,n,sets,notUnit,viol,w});
 }
 return out;
}
function noThreeWitness(){
 for(let r=1;r<=3;r++){
  const n=3*r+1,O=base(n,r),end=1<<n;
  for(let A=1;A<end;A++)for(let C=1;C<end;C++){
   const B=maxIn(A,O),D=maxIn(C,O),G=two(O,A,B,C,D,0);
   if(!three(G))return {r,A,B,C,D,G,cert:cert(G,lp(G))};
  }
 }
}


function sharpCheck(){
 let cases=0;
 for(let k=3;k<=8;k++)for(let r=1;r<=5;r++)for(let m=1;m<=5&&k*r+1+m<30;m++){
  const n=k*r+1,O=base(n,r),A=O[0],B=maxIn(A,base(n,(k-2)*r)),G=build(n,r,k,Array(m).fill([A,B]));
  const P=G.map((_,i)=>i===0||i>=n?1:m+1);
  if(shortestCycle(G)!==k+1)throw Error("sharp girth mismatch");
  const min=Math.min(...G.map(a=>P.reduce((s,p,i)=>s+p*has(a,i),0)));
  if(min!==r*(m+1))throw Error("sharp density mismatch");cases++;
 }
 return cases;
}

const result = {
 sharp:sharpCheck(),
 one:[1,2,3,4,5].map(oneCensus),
 two:[1,2].flatMap(r=>[false,true].map(t=>exhaustiveTwo(r,t))),
 larger:[[5,1],[6,1],[8,2],[9,2],[11,3],[12,3]].map(([n,r])=>otherN(n,r)),
 gap:[1,2,3,4,5].map(gapRule),
 higherGirth:robust(),
 arcControls:parallelArcs(),
 cyclic:cyclicClasses()
};
console.log(JSON.stringify(result,null,2));
