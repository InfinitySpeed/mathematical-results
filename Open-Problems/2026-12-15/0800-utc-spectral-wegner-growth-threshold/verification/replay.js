'use strict';
const assert=require("node:assert/strict");
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);for(;b;){const c=a%b;a=b;b=c}return a;}
class Q{
 constructor(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);this.a=a/g;this.b=b/g;}
 add(x){return new Q(this.a*x.b+x.a*this.b,this.b*x.b);}
 neg(){return new Q(-this.a,this.b);}
 sub(x){return this.add(x.neg());}
 mul(x){return new Q(this.a*x.a,this.b*x.b);}
 div(x){return new Q(this.a*x.b,this.b*x.a);}
 pow(n){return new Q(this.a**BigInt(n),this.b**BigInt(n));}
 s(){return this.a===0n?0:this.a>0n?1:-1;}
}
const q0=new Q(0),q1=new Q(1),q2=new Q(2),q3=new Q(3);
function create(n=0){return Array.from({length:n},()=>new Set());}
function fresh(G){G.push(new Set());return G.length-1;}
function edge(G,u,v){assert(u!==v);G[u].add(v);G[v].add(u);}
function path(G,u,v,l){
 const X=[u];
 for(let i=1;i<l;i++){const w=fresh(G);edge(G,X[X.length-1],w);X.push(w);}
 edge(G,X[X.length-1],v);X.push(v);return X;
}
function residual(G,x,z){return G.map((e,i)=>[...e].reduce((a,j)=>a.add(x[j]),q0).sub(z.mul(x[i])));}
function pairFork(d,h,q){
 const G=create(2),P=path(G,0,1,d),x=[];
 P.forEach((v,i)=>x[v]=q.pow(i).add(q.pow(d-i)));
 for(let j=0;j<2;j++)for(let r=0;r<2;r++){
   const L=fresh(G),S=path(G,j,L,h);
   for(let i=1;i<=h;i++)x[S[i]]=x[j].mul(q.pow(i));
 }
 return {G,x};
}
function pairAndUniform(){
 let pairChecks=0,uniformChecks=0,energy=0,positive=0;
 const CUBE=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
 const K4=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
 for(let a=53;a<=75;a+=2){const q=new Q(a,100),z=q.add(q1.div(q));
  for(let d=1;d<=23;d++)for(let h of [2,5,11,26]){
   const {G,x}=pairFork(d,h,q),R=residual(G,x,z),expected=q2.mul(q.pow(2)).add(q.pow(d+2)).sub(q1);
   assert(R[0].s()===expected.s()&&R[1].s()===expected.s());
   let E=q0;for(let i=0;i<G.length;i++){
    if(i>1){if(G[i].size===1)assert(R[i].s()===-1);else assert(R[i].s()===0);}
    E=E.add(x[i].mul(R[i]));
   }
   const explicit=q2.mul(x[0]).mul(expected.div(q)).sub(new Q(4).mul(x[0].pow(2)).mul(q.pow(2*h+1)));
   assert(E.sub(explicit).s()===0);if(E.s()>0)positive++;
   pairChecks++;energy++;
  }
  for(const [B,n] of [[K4,4],[CUBE,8]])for(let l=1;l<=25;l++){
   const G=create(n),x=Array(n).fill(q1);
   for(const [u,v] of B){
    const P=path(G,u,v,l);
    for(let i=1;i<l;i++)x[P[i]]=q.pow(i).add(q.pow(l-i)).div(q1.add(q.pow(l)));
   }
   const R=residual(G,x,z),expected=q2.mul(q.pow(2)).add(q2.sub(q.pow(2)).mul(q.pow(l))).sub(q1);
   for(let i=0;i<G.length;i++)assert(R[i].s()===(i<n?expected.s():0));
   uniformChecks++;
  }
 }
 return {pairChecks,uniformChecks,energy,positive};
}
let seed=231761260;
function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m;}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function dsatur(G,k){
 let a=Array(G.length).fill(-1);
 function go(p){
  if(p===a.length)return true;
  let v=-1,z=0,best=-1;
  for(let i=0;i<a.length;i++)if(a[i]<0){
   let used=0;for(const j of G[i])if(a[j]>=0)used|=1<<a[j];
   let w=0,t=used;while(t){w++;t&=t-1;}
   let key=20*w+G[i].size;
   if(key>best){best=key;v=i;z=used;}
  }
  for(let c=0;c<k;c++)if(!(z>>c&1)){a[v]=c;if(go(p+1))return true;a[v]=-1;}
  return false;
 }
 assert(go(0));return a;
}
function near(G,v,k){
 const seen=new Set([v]),Q=[v],d=[0];
 for(let i=0;i<Q.length;i++)if(d[i]<k)for(const w of G[Q[i]])if(!seen.has(w)){seen.add(w);Q.push(w);d.push(d[i]+1);}
 return Q;
}
function coreColor(k, n, pairs, len, predetermined=null){
 const I=create(3*n);for(let i=0;i<n;i++)for(let j=0;j<3;j++)for(let a=j+1;a<3;a++)edge(I,3*i+j,3*i+a);
 for(const [a,b] of pairs)edge(I,a,b);
 const categories=predetermined??dsatur(I,3);
 for(let i=0;i<I.length;i++)for(const j of I[i])assert(categories[i]!==categories[j]);
 const G=create(n),C=Array(n).fill(0);
 function slot(col,i){return col===0?i:col===1?k+i:k+1-i;}
 for(let j=0;j<pairs.length;j++){
  const [a,b]=pairs[j],l=len[j],X=path(G,Math.floor(a/3),Math.floor(b/3),l);
  for(let i=1;i<=k;i++){C[X[i]]=slot(categories[a],i);C[X[l-i]]=slot(categories[b],i);}
 }
 for(let i=0;i<G.length;i++)if(C[i]===undefined){
   const B=near(G,i,k),used=new Set(B.filter(x=>C[x]!==undefined).map(x=>C[x]));
   assert(B.length<=2*k+1);
   let c=0;while(used.has(c))c++;assert(c<=2*k);C[i]=c;
 }
 let tested=0,bad=[];
 for(let i=0;i<G.length;i++)for(const j of near(G,i,k))if(j>i){tested++;if(C[i]===C[j])bad.push([i,j]);}
 return {tested,bad,G,C};
}
function verifyCore(){
 let tested=0, cases=0, loops=0, parallels=0;
 for(let k=1;k<=12;k++)for(let t=0;t<27;t++){
   const n=2+2*rnd(8),stub=shuffle(Array.from({length:3*n},(_,i)=>i));
   let E=[],C=new Set();
   for(let j=0;j<stub.length;j+=2){
    const [a,b]=[stub[j],stub[j+1]],p=Math.floor(a/3),q=Math.floor(b/3);
    if(p===q)loops++;const k=[p,q].sort((a,b)=>a-b).join(",");if(C.has(k))parallels++;C.add(k);
    E.push([a,b]);
   }
   const L=E.map((_,j)=>2*k+2+rnd(2+(t%9))),o=coreColor(k,n,E,L);
   assert(!o.bad.length);tested+=o.tested;cases++;
 }
 // The very same incidence-coloring recipe need not work if threads have length 2k+1.
 const witness=coreColor(3,2,[[0,4],[1,5],[2,3]],[7,7,7],[0,1,2,0,1,2]);
 assert(witness.bad.length>0);
 return {cases,tested,loops,parallels,shorterRecipeConflicts:witness.bad.length};
}
function verifyCover(){
 let checks=0;
 for(let trial=0;trial<180;trial++){
  const G=create(2+rnd(6));
  for(let i=1;i<G.length;i++)edge(G,i,rnd(i));
  for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)if(rnd(4)===0)edge(G,i,j);
  const F=[[rnd(G.length),-1,0]], E=[];
  for(let i=0;i<F.length;i++){
    const [u,p,d]=F[i];if(d>=3+trial%4)continue;
    for(const v of G[u])if(v!==p){E.push([i,F.length]);F.push([v,u,d+1]);}
  }
  const weights=F.map(()=>1n+BigInt(rnd(19))), M=Array(G.length).fill(0n);
  for(let i=0;i<F.length;i++)M[F[i][0]]+=weights[i]**2n;
  const P=new Map();
  for(const [i,j] of E){
   const a=F[i][0],b=F[j][0],key=[Math.min(a,b),Math.max(a,b)].join(",");
   P.set(key,(P.get(key)??0n)+weights[i]*weights[j]);
  }
  for(const [key,val] of P){const [u,v]=key.split(",");assert(val*val<=M[u]*M[v]);checks++;}
 }
 return {cases:180,edgeChecks:checks};
}
function verifyPruning(){
 let projections=0,diameters=0,longArms=0;
 for(let tr=0;tr<180;tr++){
  const n=1+rnd(77),G=create(n);
  for(let i=1;i<n;i++)edge(G,i,rnd(i));
  for(let h=1;h<=9;h++){
   let K=new Set(Array.from({length:n},(_,i)=>i));
   for(let j=0;j<h;j++)K=new Set([...K].filter(v=>[...G[v]].filter(w=>K.has(w)).length>=2));
   for(let i=0;i<n;i++){
    if(K.size){assert(near(G,i,h).some(w=>K.has(w)));projections++;}
    else{assert(near(G,i,2*h-1).length===n);diameters++;}
   }
   for(const u of K)for(const v of G[u])if(K.has(v)){
    let Z=[[v,u,1]],yes=false;
    for(let i=0;i<Z.length;i++){
       const [p,t,d]=Z[i];if(d===h){yes=true;break;}
       for(const y of G[p])if(y!==t)Z.push([y,p,d+1]);
    }
    assert(yes);longArms++;
   }
  }
 }
 return {cases:180,projections,diameters,longArms};
}
function qRoot(kind,d){
 let lo=1/Math.sqrt(3),hi=1/Math.sqrt(2);
 if(kind==="uniform"&&d<=2)lo=0.25;
 for(let i=0;i<60;i++){
  const q=(lo+hi)/2;
  const f=2*q*q+(kind==="uniform"?(2-q*q)*q**d:q**(d+2));
  if(f>1)hi=q;else lo=q;
 }
 return (lo+hi)/2;
}
function checksRates(){
 let inverse=0,box=0;
 const at=z=>{const q=(z-Math.sqrt(z*z-4))/2, t=1-2*q*q;return [
   Math.max(1,Math.ceil(Math.log(t/(q*q))/Math.log(q))),
   Math.max(1,Math.ceil(Math.log(t/(2-q*q))/Math.log(q)))];};
 for(let a=1;a<=8;a++)for(let b=1;b<=40;b++){
  const r=3/Math.sqrt(2)+(0.0007+b*0.00013)*2**(-a);
  const [d,l]=at(r);assert(d<=l&&l<=d+4);
  assert(qRoot("double",d)+1/qRoot("double",d)<=r+1e-12);
  assert(qRoot("uniform",l)+1/qRoot("uniform",l)<=r+1e-12);
  inverse++;
 }
 for(let k=1;k<=15;k++){
  const q=qRoot("double",2*k+1);assert(q+1/q>3/Math.sqrt(2));box++;
 }
 return {inverse,box,coreCubeThreshold:qRoot("double",7)+1/qRoot("double",7)};
}
function localFinitePower(){
 const qtab={3:[69,100],4:[7,10],5:[703,1000],6:[705,1000],7:[7061,10000],8:[3533,5000]};
 const results=[];
 for(let k=3;k<=8;k++){
  const q=new Q(...qtab[k]),z=q.add(q1.div(q)),delta=q1.div(q).sub(q);
  const p=q2.mul(q.pow(2)).add(q.pow(2*k+3));
  assert(p.sub(q1).s()<0); // z strictly above the double-fork cutoff for threads of length 2k+1.
  assert(z.pow(2).sub(new Q(16,3)).s()<0);
  assert(new Q(2).div(z).sub(delta).s()>0); // two leaves on one root
  assert(q.mul(q3).sub(z).add(q.pow(2*(k-2)).div(z)).s()>0); // leaf close to core branch, worst distance k-2
  const leaf=q1.div(z),a=[];
  const rootenergy=(I,h)=>{
   const y=I.map(i=>I.reduce((s,j)=>s.add(q.pow(Math.abs(i-j))),q0));
   return I.reduce((r,_,t)=>{
    let b=q0;for(let i=0;i<h[t];i++)b=q1.div(z.sub(b));
    return r.add(b.mul(y[t].pow(2)).sub(delta.mul(y[t])));
   },q0);
  };
  assert(rootenergy([0,1],[1,1]).s()>0);
  const s=Math.floor((k-1)/2);let forks=0;
  let b=q2.div(z);
  for(let d=1;d<s;d++){
   b=q1.div(z.sub(b));
   assert(b.sub(delta).s()>0);forks++;
  }
  if(k>=5)assert(rootenergy([0,Math.max(1,k-4)],[2,2]).s()>0);
  assert(q2.mul(leaf).sub(delta).s()>0); // energy per tooth increases strictly for y>=1.
  let triples=0;
  if(k===6){assert(rootenergy([0,2,4],[1,1,1]).s()>0);triples++;}
  if(k>=7){assert(rootenergy([0,3,6],[1,1,1]).s()>0);triples++;}
  if(k===8){assert(rootenergy([0,2,6],[1,1,1]).s()>0);triples++;}
  if(k<=6||k===8){
   const b=q.pow(k===8?4:k-2);assert(q1.add(b).div(q1.sub(b)).sub(z.mul(delta)).s()>0);
  }
  if(k===7){
   const T=z.mul(delta);const w=T.sub(q1).div(T.add(q1));
   assert(w.s()>0&&q.pow(9).sub(w.pow(2)).s()>0);
  }
  results.push({k,q:qtab[k].join("/"),forks,triples,all:"pass"});
 }
 return results;
}
function checkCycleJensen(){
 let inequalities=0;
 const q=new Q(7,10);
 for(let t=2;t<=10;t++)for(let rep=0;rep<12;rep++){
  const gaps=Array.from({length:t},()=>2+rnd(7)),L=gaps.reduce((a,b)=>a+b,0);
  for(let j=1;j<t;j++){
   let x=q0;
   for(let i=0;i<t;i++){let d=0;for(let u=0;u<j;u++)d+=gaps[(i+u)%t];x=x.add(q.pow(d));}
   assert(x.pow(t).sub(new Q(t).pow(t).mul(q.pow(j*L))).s()>=0);inequalities++;
  }
 }
 return inequalities;
}
function cycleColor(L,k){
 const G=create(L);for(let i=0;i<L;i++)edge(G,i,(i+1)%L);
 const t=Math.max(1,Math.floor(L/(k+1))),d=Math.floor(L/t),r=L%t,C=[];
 for(let b=0;b<t;b++)for(let j=0;j<d+(b<r);j++)C.push(j);
 return {G,C};
}
function fullLayer(k, G, coreColors, trees){
 const first=[],depth=[],root=[];
 for(let i=0;i<G.length;i++){depth[i]=0;root[i]=i;}
 const shallow=Math.floor((k-1)/2);
 const add=(a,x)=>{const j=fresh(G);edge(G,a,j);depth[j]=depth[a]+1;root[j]=x;return j;};
 for(const [x,ht,forks] of trees){
   let p=x;
   for(let d=1;d<=ht;d++){p=add(p,x);if(d===1)first.push(p);}
   if(forks)for(let f=0;f<2;f++)add(p,x);
 }
 const n=G.length, list=Array.from({length:n},(_,i)=>near(G,i,k));
 const A=first.map(u=>list[u].filter(j=>depth[j]===1&&j!==u));assert(A.every(x=>x.length<=2));
 const ord=Array.from({length:n},(_,i)=>i).sort((a,b)=>depth[a]-depth[b]||a-b),
       index=Array(n);ord.forEach((v,i)=>index[v]=i);
 let t=2*k+1;let deepChecks=0, universalTriangle=0;
 for(const v of ord)if(depth[v]>shallow){
   const S=list[v].filter(j=>index[j]<index[v]);
   for(let i=0;i<S.length;i++)for(let j=0;j<i;j++){assert(list[S[i]].includes(S[j]));deepChecks++;}
   t=Math.max(t,S.length+1);
 }
 // Short pure core cycle special case at k=8,L=15.
 if(k===8&&coreColors.length===15&&first.length===3&&A.every(x=>x.length===2)){
   const S=Array.from({length:15},(_,i)=>i).concat(first);
   for(let i=0;i<S.length;i++)for(let j=0;j<i;j++)assert(list[S[i]].includes(S[j]));
   t=Math.max(t,S.length);universalTriangle=1;
 }
 const col=coreColors.slice(), D=first.map(u=>Array.from({length:t},(_,i)=>i).filter(i=>!list[u].some(x=>depth[x]===0&&col[x]===i)));
 assert(D.every(u=>u.length>=2));
 // Independent list-backtracking engine; the mathematical argument only uses path / nonuniform cycle lists.
 function go(j){
   if(j===first.length)return true;
   const v=first[j];
   for(const c of D[j])if(!A[j].some(w=>col[w]===c)){
      col[v]=c;if(go(j+1))return true;col[v]=undefined;
   }
   return false;
 }
 assert(go(0));
 for(const v of ord)if(depth[v]>=2){
   const bad=new Set(list[v].filter(w=>w!==v&&col[w]!==undefined).map(w=>col[w]));
   let c=0;while(bad.has(c))c++;assert(c<t);col[v]=c;
 }
 let tested=0;
 for(let a=0;a<n;a++)for(const b of list[a])if(b>a){assert(col[a]!==col[b]);tested++;}
 return {tested,deepChecks,universalTriangle,palette:t,first:first.length};
}
function checkFullLayer(){
 let cases=0,pairs=0,cliques=0,special=0;
 for(let k=3;k<=8;k++)for(let z=0;z<20;z++){
   const L=4*k+7+(z%7),sg=cycleColor(L,k),plots=[];
   // Deliberately break any cyclic chain, and keep deeper teeth sufficiently separated.
   for(let a=0;a+1<L-8;a+=k<=4?3:4){
    const j=plots.length,h=j%2===0?2+rnd(4):1;
    plots.push([a,h,!(j%4)&&h>=Math.floor((k-1)/2)]);
   }
   const o=fullLayer(k,sg.G,sg.C,plots);cases++;pairs+=o.tested;cliques+=o.deepChecks;special+=o.universalTriangle;
 }
 for(const [k,L,p] of [[7,14,[0,4,9]],[7,15,[0,5,10]],[8,15,[0,5,10]],[8,16,[0,5,10]],[8,17,[0,5,11]]]){
   const sg=cycleColor(L,k),o=fullLayer(k,sg.G,sg.C,p.map(a=>[a,1,false]));
   cases++;pairs+=o.tested;cliques+=o.deepChecks;special+=o.universalTriangle;
 }
 for(let k=3;k<=8;k++)for(let z=0;z<9;z++){
  const sg=coreColor(k,4,[[0,3],[1,6],[2,9],[4,7],[5,10],[8,11]],Array(6).fill(4*k+8));
  const plots=[];
  for(let j=0;j<sg.G.length;j++){
    if(sg.G[j].size!==2||near(sg.G,j,k-2).some(v=>sg.G[v].size>2))continue;
    if(rnd(12)>2||plots.some(([x])=>near(sg.G,j,Math.max(4,k-2)).includes(x)))continue;
    plots.push([j,2+rnd(5),true]);
  }
  const o=fullLayer(k,sg.G,sg.C,plots);cases++;pairs+=o.tested;cliques+=o.deepChecks;special+=o.universalTriangle;
 }
 return {cases,pairs,cliques,special};
}
function ldlt(A){
 A=A.map(r=>r.slice());const n=A.length,ds=[];
 for(let i=0;i<n;i++){
   const p=A[i][i];if(p.s()<=0)return null;ds.push(p);
   for(let j=i+1;j<n;j++)for(let k=i+1;k<=j;k++){
      A[j][k]=A[j][k].sub(A[j][i].mul(A[k][i]).div(p));A[k][j]=A[j][k];
   }
 }
 return ds;
}
function cycleMatrix(L,I,q){
 const z=q.add(q1.div(q)),delta=q1.div(q).sub(q);
 return I.map((a,i)=>I.map((b,j)=>{
    const d=(a-b+L)%L;
    let v=q.pow(d).add(q.pow(L-d)).div(q1.sub(q.pow(L))).neg();
    if(i===j)v=v.add(z.mul(delta));
    return v;
 }));
}
function obstructNineRecipe(){
 const q=new Q(707,1000),z=q.add(q1.div(q));
 assert(q2.mul(q.pow(2)).add(q.pow(21)).sub(q1).s()>0); // z below theta_19
 const I=[0,7,10,14],L=64,A=cycleMatrix(L,I,q),D=ldlt(A);
 assert(D&&D.length===4);
 const G=cycleColor(L,9).G, roots=[];
 for(const a of I){const b=fresh(G);edge(G,a,b);roots.push(b);}
 const val=roots.map(r=>near(G,r,9).filter(x=>x!==r&&roots.includes(x)).length);
 assert(Math.max(...val)===3);
 return {L,I,q:"707/1000",layerMaxDegree:3,ldlPivots:D.length};
}
function thresholdCombs(){
 let cases=0,ratio=Infinity;
 for(let k=64;k<=15000;k+=7){
  const h=Math.floor(Math.sqrt(k)),g=2*h+4,t=Math.floor((2*k-4*h)/g),L=t*g;
  assert(t>=3&&Math.floor(L/2)+2*h<=k);
  // q^g=1/2^(h+2); the periodic criterion compares 2^(h+2)-3 against 2^(h+2).
  const a=(1n<<BigInt(h+1))-2n,b=1n<<BigInt(h+2);
  assert(a*(b+1n)<(a+1n)*(b-1n));
  if(k>=1000)ratio=Math.min(ratio,(L+t*h)/k);cases++;
 }
 return {cases,minimumObservedRatioAfter1000:ratio};
}

assert(new Q(1,32).sub(new Q(1,25)).s()<0);
const out={rational:pairAndUniform(),cover:verifyCover(),pruning:verifyPruning(),core:verifyCore(),rates:checksRates(),finite:localFinitePower(),layer:checkFullLayer(),jensen:checkCycleJensen(),nine:obstructNineRecipe(),comb:thresholdCombs()};
console.log(JSON.stringify(out,null,2));
