
"use strict";
const A=require("node:assert/strict");
const range=n=>Array.from({length:n},(_,i)=>i);
const pop=x=>{let k=0;while(x){x&=x-1;k++}return k;};
const mask=arr=>arr.reduce((s,x)=>s|(1<<x),0);
const sorted=x=>[...x].sort((a,b)=>a-b);
const keyof=F=>F.join("");
function literal(n,E){
 const F=range(n),words=new Map([[keyof(F),[F,0]]]),q=[[F,0]];
 for(let i=0;i<q.length;i++){
  const [f,d]=q[i];
  for(const [u,v] of E){
   const g=f.map(x=>x===u?v:x),k=keyof(g);
   if(!words.has(k)){const z=[g,d+1];words.set(k,z);q.push(z);}
  }
 }
 return words;
}
function layer(n,E){
 const out=range(n).map(()=>[]),input=range(n).map(()=>[]);
 for(const [u,v] of E){out[u].push(v);input[v].push(u);}
 const S=range(n).filter(i=>out[i].length===0),M=range(n).filter(i=>out[i].length&&input[i].length),L=range(n).filter(i=>out[i].length&&!input[i].length);
 if(M.some(i=>out[i].some(j=>out[j].length)))return null;
 return {L,M,S,out,input,n};
}
function options(G,U){
 const {L,M,S,out,n}=G,D=range(n).map(i=>[i]);
 for(const x of M)D[x]=U.has(x)?out[x].slice():[x];
 for(const x of L){const o=out[x],s=new Set([x,...o]);for(const b of o)if(U.has(b))for(const t of out[b])s.add(t);D[x]=sorted(s);}
 return D;
}
function conditional(G){
 const Z=[];
 for(let s=0;s<(1<<G.M.length);s++){const E=new Set(G.M.filter((_,i)=>s>>i&1));Z.push([E,options(G,E)]);}
 return Z;
}
function cart(D,visit){
 const f=range(D.length);function walk(i){if(i===D.length){visit(f.slice());return;}for(const x of D[i]){f[i]=x;walk(i+1);}}walk(0);
}
function optlen(G,f,U){
 const word=[],deferred=[],B=new Map([...U].map(b=>[b,new Map([[f[b],[]]])]));
 for(const s of G.L){
  if(f[s]===s)continue;
  if(G.out[s].includes(f[s]))deferred.push([s,f[s]]);
 }
 let NC=0;
 for(const t of G.S){
  const Q=G.L.filter(s=>f[s]===t&&!G.out[s].includes(t));
  const A0=[...U].filter(b=>f[b]===t);
  const P=Q.filter(s=>!A0.some(b=>G.out[s].includes(b)));
  const paid=[...U].filter(b=>f[b]!==t&&G.out[b].includes(t)&&P.some(s=>G.out[s].includes(b)));
  let choice=null;
  for(let m=0;m<1<<paid.length;m++){
   if(choice!==null&&pop(m)>=choice.length)continue;
   const C=paid.filter((_,i)=>m>>i&1);
   if(P.every(s=>C.some(b=>G.out[s].includes(b))))choice=C;
  }
  A.notEqual(choice,null);NC+=choice.length;
  for(const s of Q){const b=[...A0,...choice].find(b=>G.out[s].includes(b));A.notEqual(b,undefined);const X=B.get(b);if(!X.has(t))X.set(t,[]);X.get(t).push(s);}
 }
 for(const [b,Z] of B)for(const [t,C] of Z){for(const x of C)word.push([x,b]);word.push([b,t]);}
 word.push(...deferred);
 const want=G.L.filter(i=>i!==f[i]).length+U.size+NC;
 A.equal(word.length,want);
 const g=range(G.n);for(const [x,y] of word){A.ok(G.out[x].includes(y));for(let i=0;i<g.length;i++)if(g[i]===x)g[i]=y;}
 A.deepEqual(g,f);
 return want;
}
function explicitWitness(n,E,D){
 const out=range(n).map(()=>[]);for(const [x,y] of E)if(D>>x&1)out[x].push(y);
 const reach=range(n).map(i=>{const s=new Set([i]),q=[i];for(let j=0;j<q.length;j++)for(const v of out[q[j]])if(!s.has(v)){s.add(v);q.push(v);}return s;});
 const scc=range(n).map(i=>sorted([...reach[i]].filter(j=>reach[j].has(i)))[0]);
 const term=new Set(range(n).filter(i=>i===scc[i]));
 for(let u=0;u<n;u++)for(const v of out[u])if(scc[u]!==scc[v])term.delete(scc[u]);
 const dst=new Array(n).fill(Infinity);
 for(let u=0;u<n;u++)if(term.has(scc[u]))dst[u]=0;
 for(let a=1;a<n;a++)for(let u=0;u<n;u++)if(dst[u]===Infinity&&out[u].some(v=>dst[v]===a-1))dst[u]=a;
 A.ok(dst.every(x=>Number.isFinite(x)));
 const F=range(n),G=range(n),words=[[],[]];
 const group=(C,r)=>{const d=new Map([[r,0]]);while(d.size<C.length){let z=d.size;for(const u of C)if(!d.has(u)&&out[u].some(v=>d.has(v)))d.set(u,1+Math.min(...out[u].filter(v=>d.has(v)).map(v=>d.get(v))));A.ok(z<d.size);}return C.filter(u=>u!==r).sort((a,b)=>d.get(b)-d.get(a)).map(u=>[u,out[u].find(v=>d.has(v)&&d.get(v)===d.get(u)-1)]);};
 for(const r of term){
  const C=range(n).filter(i=>scc[i]===r);
  if(C.length===1){A.equal(D>>r&1,0);continue;}
  for(const u of C){F[u]=C[0];G[u]=C[1];}
  words[0].push(...group(C,C[0]));words[1].push(...group(C,C[1]));
 }
 for(let u=0;u<n;u++)if(dst[u]>0)G[u]=out[u].find(v=>dst[v]===dst[u]-1);
 for(const u of range(n).sort((a,b)=>dst[a]-dst[b]))if(dst[u]>0)words[1].push([u,G[u]]);
 for(let t=0;t<2;t++){const g=range(n);for(const [u,v] of words[t]){A.ok(out[u].includes(v));for(let i=0;i<n;i++)if(g[i]===u)g[i]=v;}A.deepEqual(g,t?G:F);}
 A.equal(mask(range(n).filter(x=>F[x]!==G[x])),D);
 return [F,G];
}
function verifySpectra(G,W,Z){
 const n=G.n,F=[...W.values()].map(x=>x[0]),B=1<<n;
 const P=range(n).map(()=>Array(B).fill(0));
 const C=Array(B).fill(0),T=Array(B).fill(0);
 for(const f of F){
  const Q=Array(n).fill(0);let Im=0;
  f.forEach((v,u)=>{Q[v]|=1<<u;Im|=1<<v;});for(let v=0;v<n;v++)P[v][Q[v]]++;
  T[Im]++;
 }
 for(const f of F)for(const g of F){let s=0;for(let i=0;i<n;i++)if(f[i]===g[i])s|=1<<i;C[s]++;}
 const support=mask(G.S);let fp=0,ep=0;
 for(const t of range(n))for(let w=0;w<B;w++){
  let ct=0;
  for(const [U,D] of Z)ct+=D.reduce((p,X,i)=>p*((w>>i&1)?+X.includes(t):X.length-(+X.includes(t))),1);
  A.equal(ct,P[t][w]);fp++;
 }
 for(let w=0;w<B;w++){
  let ct=0,Im=0,Im0=0;
  for(const [U,D] of Z){
   Im+=D.reduce((p,X)=>p*X.filter(x=>w>>x&1).length,1);
   for(const [V,F] of Z){
    ct+=D.reduce((p,X,i)=>{const Y=F[i],T=X.filter(x=>Y.includes(x)).length;return p*((w>>i&1)?T:X.length*Y.length-T);},1);
   }
  }
  for(let r=w;;r=(r-1)&w){Im0+=T[r];if(!r)break;}
  A.equal(Im,Im0);A.equal(ct,C[w]);A.equal(ct>0,(w&support)===support);ep++;
 }
 return [fp,ep,F.length**2];
}
function tops(n){return range(n).flatMap(u=>range(n).filter(v=>v>u).map(v=>[u,v]));}
function allUp(n){return range(n).flatMap(u=>range(n).filter(v=>v!==u).map(v=>[u,v]));}
function extremum(n,c){const m=n-c;return 2*m-Math.ceil(m/c);}
function extremalGraph(n,c){
 const m=n-c;
 if(c===1){const E=range(n-1).map(u=>[u,n-1]),f=Array(n).fill(n-1);return [E,f];}
 const b=Math.floor(m/c),R=m%c,k=b+(R>1?1:0),a=m-k;
 if(k===0){const E=range(m).map(u=>[u,m]),f=range(n).map(u=>u<m?m:u);return [E,f];}
 const E=[],f=range(n),routes=[];
 for(let j=0;j<k;j++){const v=a+j;f[v]=m;for(let t=m;t<n;t++){E.push([v,t]);if(t>m)routes.push([v,t]);}}
 for(let x=0;x<a;x++){const [v,t]=routes[x%routes.length];E.push([x,v]);f[x]=t;}
 return [E,f];
}

function dagTests(){
 const R=[];
 for(let n=1;n<=6;n++){
  const arcs=tops(n),cnt={n,graphs:0,maps:0,paths:0,pairEntries:0,preimageCounts:0,equalizerAndImageCounts:0};
  const peaks={};
  for(let m=0;m<1<<arcs.length;m++){
   const E=arcs.filter((_,i)=>m>>i&1),G=layer(n,E);
   if(G===null)continue;
   cnt.graphs++;
   const W=literal(n,E),Z=conditional(G);
   cnt.maps+=W.size;let n2=0,lmax=0;
   for(const [U,D] of Z)cart(D,f=>{
    const v=W.get(keyof(f));A.ok(v);A.equal(v[1],optlen(G,f,U));n2++;lmax=Math.max(lmax,v[1]);
   });
   A.equal(n2,W.size);
   const max=extremum(n,G.S.length);A.ok(lmax<=max);peaks[G.S.length]=Math.max(peaks[G.S.length]||0,lmax);
   cnt.paths+=n2;
   if(n<=5||m%211===0){
    const [F,Q,P]=verifySpectra(G,W,Z);cnt.preimageCounts+=F;cnt.equalizerAndImageCounts+=Q;cnt.pairEntries+=P;
   }
  }
  for(const [k,v] of Object.entries(peaks))A.equal(v,extremum(n,+k));
  cnt.peaks=peaks;R.push(cnt);console.log(JSON.stringify(cnt));
 }
 return R;
}
function equalizerTests(){
 const R=[];
 for(let n=1;n<=4;n++){
  const arcs=allUp(n),cnt={n,graphs:0,maps:0,subsetsChecked:0,independentPairs:0};
  for(let m=0;m<1<<arcs.length;m++){
   const E=arcs.filter((_,i)=>m>>i&1),W=literal(n,E),U=mask(E.map(e=>e[0]));cnt.graphs++;cnt.maps+=W.size;
   const C=new Set();
   for(const [f] of W.values())for(const [g] of W.values()){C.add(mask(range(n).filter(i=>f[i]!==g[i])));cnt.independentPairs++;}
   for(let p=U;;p=(p-1)&U){
    A.ok(C.has(p));for(const f of explicitWitness(n,E,p))A.ok(W.has(keyof(f)));cnt.subsetsChecked++;
    if(!p)break;
   }
   A.equal(C.size,1<<pop(U));
  }
  R.push(cnt);console.log(JSON.stringify(cnt));
 }
 let seed=1274;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)|0;return seed>>>0;}
 for(const n of [5,6,7,8,9,10,11,12]) {
  const cnt={n,randomGraphs:64,subsetsChecked:0},arcs=allUp(n);
  for(let t=0;t<64;t++){
   const E=arcs.filter(()=>rand()%100<(t+1));const U=mask(E.map(e=>e[0]));
   for(let j=0;j<20;j++){explicitWitness(n,E,rand()&U);cnt.subsetsChecked++;}
  }
  R.push(cnt);console.log(JSON.stringify(cnt));
 }
 return R;
}

function countEval(G){
 let z=0n;for(const [U,D] of conditional(G))z+=D.reduce((p,X)=>p*BigInt(X.length),1n);return z;
}
function countCoverTests(){
 const R=[];
 for(let n=1;n<=5;n++){
  const arcs=tops(n),cnt={n,graphs:0,selectors:0,literalControls:0};
  for(let m=0;m<1<<arcs.length;m++){
   const X=arcs.filter((_,i)=>m>>i&1),q=X.length,t=n+1;
   let N=0;for(let s=0;s<1<<n;s++){
    if(X.every(([u,v])=>(s>>u&1)||(s>>v&1)))N++;
    cnt.selectors++;
   }
   const size=q*t+n+1;
   let total=0n;
   // Direct coefficient extraction via bit selectors and the stated arity-two choices.
   for(let s=0;s<1<<n;s++)total+=X.reduce((z,[u,v])=>z*BigInt(((s>>u&1)||(s>>v&1))?4:3)**BigInt(t),1n);
   const p=3n**BigInt(t),u=4n**BigInt(q*t)%p;
   let value=0n;for(let i=0n;i<=(1n<<BigInt(n));i++)if(i*u%p===total%p){value=i;break;}
   A.equal(value,BigInt(N));
   // Product-form closure computed on the actual graph with repeated sources.
   const E=[];for(let i=0;i<q*t;i++){const [x,y]=X[i%q];E.push([i,q*t+x],[i,q*t+y]);}
   for(let j=0;j<n;j++)E.push([q*t+j,size-1]);
   A.equal(countEval(layer(size,E)),total);
   if(n<=3){
    const small=q+n+1,es=[];
    for(let i=0;i<q;i++){const [x,y]=X[i];es.push([i,q+x],[i,q+y]);}
    for(let j=0;j<n;j++)es.push([q+j,small-1]);
    A.equal(BigInt(literal(small,es).size),countEval(layer(small,es)));cnt.literalControls++;
   }
   cnt.graphs++;
  }
  R.push(cnt);console.log(JSON.stringify(cnt));
 }
 return R;
}
function setCoverTests(){
 const R=[];
 for(let u=1;u<=3;u++)for(let b=1;b<=3;b++){
  const cnt={universe:u,sets:b,cases:0,rejected:0,maps:0};
  for(let q=0;q<1<<(u*b);q++){
   const N=range(u).map(i=>range(b).filter(j=>q>>(i*b+j)&1));
   if(N.some(x=>x.length===0)){cnt.rejected++;continue;}
   const n=u+b+2,m=n-2,E=[];
   for(let j=0;j<b;j++)E.push([u+j,m],[u+j,m+1]);
   for(let i=0;i<u;i++)for(const j of N[i])E.push([i,u+j]);
   const f=range(n).map(i=>i<u?m+1:i<m?m:i),W=literal(n,E);
   const d=W.get(keyof(f))[1],C=range(1<<b).filter(s=>N.every(xs=>xs.some(j=>s>>j&1)));
   A.ok(d===u+b+Math.min(...C.map(pop)));
   cnt.cases++;cnt.maps+=W.size;
  }
  R.push(cnt);console.log(JSON.stringify(cnt));
 }
 return R;
}
function layersDP(N,H){
 const T=Array.from({length:H+1},()=>Array(N+1).fill(1n)),J=Array.from({length:H+1},()=>Array(N+1).fill(0));
 for(let h=1;h<=H;h++)for(let n=1;n<=N;n++){
  let best=0n;
  for(let b=0;b<=n;b++){
   const y=BigInt(b+1)**BigInt(n-b)*T[h-1][b];
   if(y>best){best=y;J[h][n]=b;}
  }
  T[h][n]=best;
 }
 return [T,J];
}
function comp(n,h,p,v){
 if(h===0){v([...p,n]);return;}
 for(let i=0;i<=n;i++)comp(n-i,h-1,[...p,i],v);
}
function profileCount(C){let s=0,z=1n;for(let i=C.length-1;i>=0;i--){z*=BigInt(s+1)**BigInt(C[i]);s+=C[i];}return z;}
function extremeTests(){
 const N=120,H=8,[T,J]=layersDP(N,H),R=[];
 for(let h=0;h<=6;h++){
  let tests=0;for(let n=1;n<=15;n++){
   let x=0n;
   comp(n,h,[],C=>{const y=profileCount(C);if(y>x)x=y;tests++;});
   A.equal(x,T[h][n]);
  }
  const cnt={height:h,compositionChecks:tests,sample:[12,20,50,100,120].map(n=>[n,T[h][n].toString(),J[h][n]])};
  R.push(cnt);console.log(JSON.stringify(cnt));
 }
 const K={diameterCases:0,diameterWords:0};
 for(let n=1;n<=32;n++)for(let c=1;c<=n;c++){
  const [E,f]=extremalGraph(n,c),G=layer(n,E),U=new Set(G.M.filter(x=>f[x]!==x));A.equal(G.S.length,c);A.equal(optlen(G,f,U),extremum(n,c));K.diameterCases++;K.diameterWords+=extremum(n,c);
 }
 R.push(K);console.log(JSON.stringify(K));
 return R;
}

function preFormula(n,h){
 if(h===0 || n===1) return BigInt(n);
 const k=Math.min(h,n-1);
 return 3n*(1n<<BigInt(n-1))-(1n<<BigInt(n-k+1))+BigInt(n-2*k+1);
}
function profilePre(C,nonemptyWord){
 const n=C.reduce((a,b)=>a+b,0),j=C.findLastIndex(i=>i>0);let q=0,r=0n,u=0;
 for(let i=0;i<j;i++){r+=BigInt(C[i])*((1n<<BigInt(q+1))-1n);q+=C[i];}
 r+=BigInt(C[j])*(1n<<BigInt(q));
 if(!nonemptyWord)return r;
 const y=C.filter(i=>i>0);
 if(y.length<=1)return 0n;
 if(y.length>=3)return r;
 if(y[0]===1)u++;if(y[1]===1)u++;
 return r-BigInt(u);
}
function clueExtrema(){
 for(let h=0;h<=6;h++){
  let N=0;for(let n=1;n<=13;n++){
   let M=0n,S=0n;
   comp(n,h,[],C=>{const m=profilePre(C,false),s=profilePre(C,true);if(m>M)M=m;if(s>S)S=s;N++;});
   A.equal(M,preFormula(n,h));
   const b=h===0||n===1?0n:n===2?1n:h===1?M-1n:M;
   A.equal(S,b);
  }
  console.log(JSON.stringify({height:h,preimageExtremalProfiles:N}));
 }
 for(let n=1;n<=5;n++){
  let cases=0,labels=0;
  const E0=tops(n);
  for(let m=0;m<1<<E0.length;m++){
   const E=E0.filter((_,i)=>m>>i&1),W=literal(n,E);
   const id=keyof(range(n));
   if(E.length===0)continue;
   for(let t=0;t<n;t++){
    const S=new Set([...W.values()].map(([f])=>mask(range(n).filter(i=>f[i]===t))));
    const T=new Set([...W].filter(([s])=>s!==id).map(([s,[f]])=>mask(range(n).filter(i=>f[i]===t))));
    A.equal(S.size-T.size,+E.every(e=>e.includes(t)));labels++;
   }
   cases++;
  }
  console.log(JSON.stringify({n,nonemptyWordFibreGraphs:cases,targets:labels}));
 }
}
function semigroupEqualizers(){
 for(let n=1;n<=4;n++){
  const arcs=allUp(n);let graphs=0,pairs=0,tables=0;
  for(let m=0;m<1<<arcs.length;m++){
   const E=arcs.filter((_,i)=>m>>i&1),W=literal(n,E),F=[...W.values()].filter(([_,d])=>d>0).map(([f])=>f),C=new Set();
   for(const f of F)for(const g of F)C.add(mask(range(n).filter(i=>f[i]!==g[i])));
   const U=mask(E.map(e=>e[0]));const underlying=new Set(E.map(e=>sorted(e).join(',')));
   let T;
   if(E.length===0)T=new Set();
   else if(underlying.size===1)T=E.length===1?new Set([0]):new Set([0,mask(E[0])]);
   else T=new Set(range(1<<n).filter(p=>(p&U)===p));
   A.deepEqual(C,T);graphs++;pairs+=F.length**2;tables+=T.size;
  }
  console.log(JSON.stringify({n,semigroupGraphs:graphs,orderedPairs:pairs,attainedEqualizers:tables}));
 }
}

function weighted(N,E){
 const F=range(N),C=new Map([[keyof(F),[F,0]]]),Q=[keyof(F)];
 while(Q.length){
  let j=0;for(let i=1;i<Q.length;i++)if(C.get(Q[i])[1]<C.get(Q[j])[1])j=i;
  const [F,d]=C.get(Q[j]);Q[j]=Q.at(-1);Q.pop();
  for(const [a,b,c] of E){
   const H=F.map(u=>u===a?b:u),k=keyof(H),t=d+c;
   if(!C.has(k)||C.get(k)[1]>t){C.set(k,[H,t]);if(!Q.includes(k))Q.push(k);}
  }
 }
 return C;
}
function weightedFormula(G,E,f){
 const W=new Map(E.map(([u,v,c])=>[u+":"+v,c]));
 const w=(u,v)=>W.get(u+":"+v)??Infinity;
 const U=G.M.filter(x=>f[x]!==x);
 let opt=U.reduce((q,x)=>q+w(x,f[x]),0);
 for(const x of G.L)if(G.M.includes(f[x]))opt+=w(x,f[x]);
 for(const t of G.S){
  const A=G.L.filter(x=>f[x]===t),B=U.filter(x=>Number.isFinite(w(x,t)));let best=Infinity;
  for(let m=0;m<1<<B.length;m++){
   const C=B.filter((_,i)=>m>>i&1),fee=C.reduce((q,x)=>q+(f[x]===t?0:w(x,t)),0);
   const v=A.reduce((q,x)=>q+Math.min(w(x,t),...C.map(c=>w(x,c))),fee);
   best=Math.min(best,v);
  }
  opt+=best;
 }
 return opt;
}
function weightedTests(){
 let seed=7834;function r(){return seed=(Math.imul(seed,1664525)+1013904223)|0;}
 for(const n of [3,4,5,6]){
  let graphs=0,maps=0,zeros=0;
  let S=tops(n);
  for(let i=0;i<1024;i++){
   const E=S.filter((_,j)=>(i>>(j%10)&1)&&((r()>>>0)%3!==0));
   const G=layer(n,E);if(!G)continue;
   const C=E.map(e=>[...e,(r()>>>0)%8]);const W=weighted(n,C);
   for(const [f,d] of W.values())A.equal(d,weightedFormula(G,C,f));
   zeros+=C.filter(e=>e[2]===0).length;graphs++;maps+=W.size;
  }
  console.log(JSON.stringify({n,weightedGraphs:graphs,weightedMaps:maps,zeroCostArcs:zeros}));
 }
}

function choose(n,k){if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n+1-i)/BigInt(i);return z;}
function rankPoly(C){
 const n=C.reduce((x,y)=>x+y,0);let D=[1n];
 for(const a of C.slice().reverse()){
  const R=Array(D.length+a).fill(0n);
  for(let m=0;m<D.length;m++)for(let k=0;k<=a;k++)R[m+k]+=D[m]*choose(a,k)*BigInt(m+1)**BigInt(k)*BigInt(m)**BigInt(a-k);
  D=R;
 }
 let X=Array(n+1).fill(0n);
 for(let j=0;j<=n;j++){let v=D[j];for(let r=0;r<j;r++)v-=X[r]*choose(n-r,j-r);A.ok(v>=0n);X[j]=v;}
 return X;
}
function equalizerPoly(D,M,useS=false){
 let P=[1n];for(let d of D){const Q=Array(P.length+1).fill(0n);for(let i=0;i<P.length;i++){Q[i]+=BigInt(d-1)*P[i];Q[i+1]+=P[i];}P=Q;}
 let W=P.map(x=>x*(useS?M-2n:M));if(useS)W[W.length-1]+=1n;
 return W;
}
function saturatedTests(){
 for(let n=1;n<=7;n++){
  let maps=0,rc=0,ec=0,pairs=0;
  for(let q=0;q<1<<(n-1);q++){
   const L=Array(n).fill(0);
   for(let i=1;i<n;i++)L[i]=L[i-1]+((q>>(i-1))&1);
   const C=range(L.at(-1)+1).map(z=>L.filter(w=>w===z).length);
   const E=tops(n).filter(([u,v])=>L[u]<L[v]),W=literal(n,E);
   const R=Array(n+1).fill(0n);
   for(const [f] of W.values())R[new Set(f).size]++;
   A.deepEqual(R,rankPoly(C));rc++;maps+=W.size;
   if(n<=5){
    const U=range(n).map(u=>1+L.filter(v=>v>L[u]).length),M=BigInt(W.size),Y=Array(n+1).fill(0n),X=Array(n+1).fill(0n);
    for(const [f,x] of W.values())for(const [g,y] of W.values()){
     const k=range(n).filter(i=>f[i]===g[i]).length;Y[k]++;if(x>0&&y>0)X[k]++;
    }
    A.deepEqual(Y,equalizerPoly(U,M));A.deepEqual(X,equalizerPoly(U,M,true));ec+=2;pairs+=W.size**2;
   }
  }
  console.log(JSON.stringify({n,saturatedRankProfiles:rc,saturatedEqualizerProfiles:ec,maps,pairs}));
 }
 A.ok(!literal(4,[[0,1],[1,2],[2,3]]).has("3233"));
 console.log(JSON.stringify({section:"HEIGHT3_COUNTEREXAMPLE_PASS"}));
}
const crypto=require("node:crypto");
function rawDigest(){
 for(let n=1;n<=6;n++){
  const arcs=tops(n),fd=crypto.createHash("sha256");let graph=0,maps=0;
  for(let k=0;k<1<<arcs.length;k++){
   const E=arcs.filter((_,i)=>k>>i&1);
   if(layer(n,E)===null)continue;
   const W=literal(n,E);graph++;maps+=W.size;
   for(const f of [...W.keys()].sort())fd.update(k+":"+f+":"+W.get(f)[1]+"\n");
  }
  console.log(JSON.stringify({n,graphs:graph,maps,raw_length_sha256:fd.digest("hex")}));
 }
}

function main(){
 console.log(JSON.stringify({section:"HEIGHT_TWO"}));dagTests();
 console.log(JSON.stringify({section:"EQUALIZER_SUPPORT"}));equalizerTests();semigroupEqualizers();
 console.log(JSON.stringify({section:"REDUCTIONS"}));setCoverTests();countCoverTests();
 console.log(JSON.stringify({section:"EXTREMA"}));extremeTests();clueExtrema();
 console.log(JSON.stringify({section:"WEIGHTED"}));weightedTests();
 console.log(JSON.stringify({section:"SATURATED"}));saturatedTests();
 console.log(JSON.stringify({section:"RIGHT_DIGEST"}));rawDigest();
}
main();
