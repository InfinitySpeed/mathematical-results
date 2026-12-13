const {rotation}=require("./core.js");

function exactGenus(G,order,cap=800000){
 const N=G.N,n=N.length,V=new Uint8Array(n),cut=[],rev=[];
 let f=new Map([["",[0,""]]]),rows=[];
 function orientedBoundary(){
  const B=[];
  for(let v=0;v<n;v++)if(V[v])for(const u of N[v])if(!V[u])B.push(u*n+v);
  return B;
 }
 function swap(x){return (x%n)*n+Math.floor(x/n);}
 for(const v of order){
  const old=orientedBoundary(),k=old.length;
  V[v]=1;const next=orientedBoundary(),l=next.length,d=N[v].length;
  const ports=N[v].map(u=>u*n+v),domain=old.concat(ports),m=k+d;
  if(m>=31)throw Error("mask overflow");
  const P=new Map(domain.map((x,i)=>[x,i])),E=new Map(next.map((x,i)=>[swap(x),~i]));
  const translate=x=>P.has(x)?P.get(x):E.has(x)?E.get(x):(()=>{throw Error("missing "+x)})();
  const K=old.map(x=>translate(swap(x))),A=N[v].map(u=>translate(v*n+u));
  const starts=next.map(x=>P.get(x)),S=new Int32Array(m),path=new Uint8Array(l),g=new Map();let best=0;
  for(const [v,[inside,w]] of f){
   for(let i=0;i<k;i++)S[i]=K[v.charCodeAt(i)];
   for(let r=0;r<(d===3?2:1);r++){
    for(let i=0;i<d;i++)S[k+i]=A[(i+(r?d-1:1))%d];
    let used=0,C=inside;
    for(let i=0;i<l;i++){
     let j=starts[i];while(j>=0){if((used>>>j)&1)throw Error("not path");used|=1<<j;j=S[j];}
     path[i]=~j;
    }
    for(let i=0;i<m;i++)if(!((used>>>i)&1)){
     C++;let j=i;do{if(j<0||((used>>>j)&1))throw Error("not cycle");used|=1<<j;j=S[j];}while(j!==i);
    }
    const b=String.fromCharCode(...path);let old=g.get(b);
    if(!old||C>old[0])g.set(b,[C,w+r]);
    if(C>best)best=C;
   }
  }
  f=g;
  rows.push({v,l,n:f.size,best});
  if(f.size>cap)return {unknown:true,rows};
 }
 const e=G.N.reduce((a,x)=>a+x.length,0)/2,last=f.get(""),bits=[];
 for(let i=0;i<order.length;i++)bits[order[i]]=Number(last[1][i]);
 const R=rotation(G).lengths(bits);if(R.c!==last[0])throw Error("rotation mismatch");
 return {unknown:false,rows,bits,faces:last[0],lengths:R.F,genus:(2-n+e-last[0])/2};
}
function independentDistribution(G,seq){
 const n=G.N.length,V=new Set();
 const edges=[];for(let a=0;a<n;a++)for(const b of G.N[a])if(a<b)edges.push([a,b]);
 const code=(x,y)=>x*n+y,flip=c=>code(c%n,Math.floor(c/n));
 const crossing=()=>edges.filter(([a,b])=>V.has(a)!==V.has(b)).map(([a,b])=>V.has(a)?code(b,a):code(a,b)).sort((x,y)=>x-y);
 let D=new Map([["",[1n]]]),trace=[];
 for(const x of seq){
  const A=crossing(),N=G.N[x];V.add(x);const B=crossing();
  const Y=new Map(B.map((b,i)=>[flip(b),i]));const E=new Map();let max=0;
  for(const [key,P] of D){
   const old=new Map(A.map((g,i)=>[g,flip(A[key.charCodeAt(i)])]));
   for(const delta of N.length===3?[1,-1]:[1]){
    const M=new Map(old);
    for(let i=0;i<N.length;i++){M.set(code(N[i],x),code(x,N[(i+delta+N.length)%N.length]));}
    const used=new Set(),term=[];
    for(let dart of B){
     while(M.has(dart)){
      if(used.has(dart))throw Error("bad path");used.add(dart);dart=M.get(dart);
     }
     if(!Y.has(dart))throw Error("wrong terminal");term.push(Y.get(dart));
    }
    let closed=0;
    for(let dart of M.keys())if(!used.has(dart)){
     closed++;
     while(!used.has(dart)){if(!M.has(dart))throw Error("unexpected fork");used.add(dart);dart=M.get(dart);}
    }
    const state=String.fromCharCode(...term),Q=E.get(state)||[];
    for(let i=0;i<P.length;i++)if(P[i])Q[i+closed]=(Q[i+closed]||0n)+P[i];
    E.set(state,Q);max=Math.max(max,Q.length-1);
   }
  }
  D=E;trace.push([x,B.length,D.size,max]);
 }
 const fam=D.get("");
 const total=fam.reduce((s,x)=>s+x,0n),oct=fam.map(x=>String(x));
 return {trace,total:String(total),faces:fam.length-1,distribution:oct};
}
function allBest(G,order,cap=800000){
 const N=G.N,n=N.length,V=new Uint8Array(n),cut=[],rev=[];
 let f=new Map([["",[0,[]]]]),rows=[],layers=[f];
 function orientedBoundary(){
  const B=[];
  for(let v=0;v<n;v++)if(V[v])for(const u of N[v])if(!V[u])B.push(u*n+v);
  return B;
 }
 function swap(x){return (x%n)*n+Math.floor(x/n);}
 for(const v of order){
  const old=orientedBoundary(),k=old.length;
  V[v]=1;const next=orientedBoundary(),l=next.length,d=N[v].length;
  const ports=N[v].map(u=>u*n+v),domain=old.concat(ports),m=k+d;
  if(m>=31)throw Error("mask overflow");
  const P=new Map(domain.map((x,i)=>[x,i])),E=new Map(next.map((x,i)=>[swap(x),~i]));
  const translate=x=>P.has(x)?P.get(x):E.has(x)?E.get(x):(()=>{throw Error("missing "+x)})();
  const K=old.map(x=>translate(swap(x))),A=N[v].map(u=>translate(v*n+u));
  const starts=next.map(x=>P.get(x)),S=new Int32Array(m),path=new Uint8Array(l),g=new Map();let best=0;
  for(const [v,[inside,w]] of f){
   for(let i=0;i<k;i++)S[i]=K[v.charCodeAt(i)];
   for(let r=0;r<(d===3?2:1);r++){
    for(let i=0;i<d;i++)S[k+i]=A[(i+(r?d-1:1))%d];
    let used=0,C=inside;
    for(let i=0;i<l;i++){
     let j=starts[i];while(j>=0){if((used>>>j)&1)throw Error("not path");used|=1<<j;j=S[j];}
     path[i]=~j;
    }
    for(let i=0;i<m;i++)if(!((used>>>i)&1)){
     C++;let j=i;do{if(j<0||((used>>>j)&1))throw Error("not cycle");used|=1<<j;j=S[j];}while(j!==i);
    }
    const b=String.fromCharCode(...path);let old=g.get(b);
    if(!old||C>old[0])g.set(b,[C,[[v,r]]]);else if(C===old[0])old[1].push([v,r]);
    if(C>best)best=C;
   }
  }
  f=g;layers.push(f);
  rows.push({v,l,n:f.size,best});
  if(f.size>cap)return {unknown:true,rows};
 }

 const set=new Set();
 function back(i,key,bit){
  if(i===0){set.add(bit.toString());return;}
  for(const [p,r] of layers[i].get(key)[1])back(i-1,p,bit+(BigInt(r)<<BigInt(order[i-1])));
 }
 back(n,"",0n);
 return set;
}
function automorphisms(G){
 const N=G.N,n=N.length;
 const d=N.map((_,v)=>{const dist=new Int16Array(n);dist.fill(-1);dist[v]=0;const Q=[v];for(let j=0;j<Q.length;j++)for(const u of N[Q[j]])if(dist[u]<0){dist[u]=dist[Q[j]]+1;Q.push(u);}return dist;});
 const sig=d.map(x=>[...x].sort((a,b)=>a-b).join(","));
 const M=new Int16Array(n);M.fill(-1);const used=new Uint8Array(n),out=[];let trials=0;
 function dfs(t){
  trials++;
  if(t===n){out.push([...M]);return;}
  let cand=null,v0=-1;
  for(let v=0;v<n;v++)if(M[v]<0){
   const P=[];for(let x=0;x<n;x++)if(!used[x]&&sig[x]===sig[v]){
    let same=true;for(let u=0;u<n;u++)if(M[u]>=0&&d[u][v]!==d[M[u]][x]){same=false;break;}
    if(same)P.push(x);
   }
   if(!P.length)return;
   if(cand===null||P.length<cand.length){cand=P;v0=v;if(P.length===1)break;}
  }
  for(const x of cand){M[v0]=x;used[x]=1;dfs(t+1);used[x]=0;M[v0]=-1;}
 }
 dfs(0);return {autom:out,trials};
}
function optimumOrbits(G,order){
 const s=allBest(G,order),A=automorphisms(G),k=G.N.length,full=(1n<<BigInt(k))-1n,seen=new Set(),seenMirror=new Set();
 const maps=A.autom.map(p=>{
  let flip=0n;
  for(let i=0;i<k;i++){
   const Q=G.N[i].map(j=>G.N[p[i]].indexOf(p[j]));
   let parity=0;for(let j=0;j<Q.length;j++)for(let u=0;u<j;u++)if(Q[u]>Q[j])parity^=1;
   if(parity)flip|=1n<<BigInt(p[i]);
  }
  return {p:p.map(BigInt),flip};
 });
 const hist={},histMirror={};
 for(const v of s){
  if(seen.has(v)&&seenMirror.has(v))continue;
  const x=BigInt(v),images=new Set(),Mimages=new Set();
  for(const {p,flip} of maps){
   let y=flip;
   for(let i=0;i<k;i++)if((x>>BigInt(i))&1n)y^=1n<<p[i];
   const q=y.toString(),z=(full^y).toString();
   if(!s.has(q)||!s.has(z))throw Error("action leaves optimal set");
   images.add(q);Mimages.add(q);Mimages.add(z);
  }
  if(!seen.has(v)){hist[images.size]=(hist[images.size]||0)+1;for(const q of images)seen.add(q);}
  if(!seenMirror.has(v)){histMirror[Mimages.size]=(histMirror[Mimages.size]||0)+1;for(const q of Mimages)seenMirror.add(q);}
 }
 return {rotations:s.size,autos:A.autom.length,trials:A.trials,hist,histMirror};
}
module.exports={exactGenus,independentDistribution,optimumOrbits};
