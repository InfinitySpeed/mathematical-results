
const N=2048;
function check(O){const S=new Set();for(let i=0;i<O.length;i++)for(let j=0;j<i;j++){const v=O[i]^O[j];if(S.has(v))return false;S.add(v)}return true}
function mul(a,b,d,poly){let v=0;for(;b;b>>=1){if(b&1)v^=a;a<<=1;if(a>>d)a^=poly;}return v}
function pow(a,j,d,f){let x=1;for(;j;j>>=1){if(j&1)x=mul(x,a,d,f);a=mul(a,a,d,f)}return x}
const p7=x=>mul(x&7,2,3,11)|(mul((x>>3)&7,5,3,11)<<3)|(mul((x>>6)&7,5,3,11)<<6)|(x&1536);
const g=Array.from({length:1023},(_,x)=>x+1).find(x=>x!==1&&pow(x,11,10,1033)===1);
const p11=x=>mul(x&1023,g,10,1033)|(x&1024);

const p5=x=>mul(x&15,8,4,19)|(mul((x>>4)&15,8,4,19)<<4)|(x&1792);

function search(p,map,anchors,cap,n=N){
 const ids=new Uint16Array(n), O=[];
 for(let i=0;i<n;i++)if(!ids[i]){let A=[],x=i;do{if(ids[x])throw Error("wrong cycle");ids[x]=O.length+1;A.push(x);x=map(x)}while(x!==i);if(A.length!==1&&A.length!==p)throw Error("wrong size");O.push(A);}
 const bit=O.map((_,i)=>1n<<BigInt(i+1));
 const of=x=>bit[ids[x]-1];
 function intra(A){let m=0n;for(let i=1;i<=(A.length-1)/2;i++){let b=of(A[0]^A[i]);if(m&b)return -1n;m|=b;}return m;}
 function inter(A,B){if(A.length>B.length)[A,B]=[B,A];if(A.length===1)return of(A[0]^B[0]);let m=0n;for(let x of B){let v=x^A[0], b=of(v);if(map(v)===v||(m&b))return -1n;m|=b;}return m;}
 const S=O.map(intra), R=anchors.map(x=>ids[x]-1), C=[];
 let root=0n,sz=0;
 for(let i=0;i<R.length;i++){
   let x=S[R[i]];if(x<0n||(root&x))throw Error("bad anchor");
   for(let j=0;j<i;j++){let y=inter(O[R[j]],O[R[i]]);if(y<0n||(x&y)||(root&y))throw Error("anchor collision");x|=y;}
   root|=x;sz+=O[R[i]].length;
 }
 for(let i=0;i<O.length;i++)if(!R.includes(i)&&S[i]>=0n){
  let x=S[i],valid=!(root&x);
  for(let j of R){let y=inter(O[j],O[i]);if(y<0n||(x&y)||(root&y)){valid=false;break;}x|=y;}
  if(valid)C.push({i,m:x,w:O[i].length});
 }
 C.sort((a,b)=>a.w-b.w);
 const P=C.map(({i,m},a)=>C.map(({i:j,m:q},b)=>{let y=a!==b&&!(m&q)?inter(O[i],O[j]):-1n;return (y>=0n&&!(y&(root|m|q)))?y:-1n;}));
 const line=O.map(A=>{if(p!==5||A.length===1)return -1;let a=A[0]&15,b=(A[0]>>4)&15;return a===0?16:mul(b,pow(a,14,4,19),4,19);});
 const info={p,total:O.length,eligible:C.length,nodes:0,max:0,witness:[],capped:false};
 function dfs(used,L,A,num){
  info.nodes++;if(num>info.max){info.max=num;info.witness=[...R,...A.map(({c})=>C[c].i)].flatMap(i=>O[i])}
  if(p===5){const W=new Set(L.filter(v=>C[v.c].w===5).map(v=>line[C[v.c].i]));if(num+W.size*5+Math.min(4,L.filter(v=>C[v.c].w===1).length)<=info.max)return;}
  if(info.nodes>=cap){info.capped=true;return}
  // color classes in the viable-pair graph
  const Q=[];for(let o of L){let Q0=Q.find(V=>V.every(v=>P[o.c][v.c]<0n||(P[o.c][v.c]&(used|o.m|v.m))||(o.m&v.m)));if(!Q0){Q0=[];Q.push(Q0)}Q0.push(o)}
  if(num+Q.reduce((s,V)=>s+C[V.at(-1).c].w,0)<=info.max)return;
  for(let j=L.length-1;j>=0;j--){
   const o=L[j],M=used|o.m,B=[];
   let bound=num+C[o.c].w;
   for(let k=0;k<j;k++){const v=L[k],y=P[o.c][v.c];if(y<0n||(v.m&M)||(y&(M|v.m)))continue;bound+=C[v.c].w;B.push({c:v.c,m:y|v.m})}
   if(bound>info.max)dfs(M,B,[...A,o],num+C[o.c].w);
   if(info.capped)return;
  }
 }
 dfs(root,C.map(({m},c)=>({c,m})),[],sz);
 if(!check(info.witness))throw Error("invalid constructed witness");
 return info;
}


function literal(p,map,anchors,target){
 const visited=new Uint8Array(N),O=[];
 for(let i=0;i<N;i++)if(!visited[i]){let B=[],v=i;do{if(visited[v])throw Error("cycle");visited[v]=1;B.push(v);v=map(v)}while(v!==i);if(B.length!==1&&B.length!==p)throw Error("size");O.push(B);}
 const R=O.filter(o=>anchors.some(i=>o.includes(i))),A=R.flat();
 if(!check(A)||R.length!==anchors.length)throw Error("anchor");
 const C=O.filter(o=>!R.includes(o)&&check([...A,...o])).sort((a,b)=>a.length-b.length);
 const K=C.map(a=>C.map(b=>a!==b&&check([...A,...a,...b])));
 const have=new Uint8Array(N);for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)have[A[i]^A[j]]=1;
 let nodes=0;
 function dfs(V){
  nodes++;if(A.length>=target)return true;
  let m=V.filter(x=>C[x].length===p).length,f=V.length-m;
  if(A.length+p*m+f<target)return false;
  const R=[];
  for(const x of V){const o=C[x],dd=[];let ok=true;
    for(let k=0;k<o.length&&ok;k++){
      for(let y of A){const u=o[k]^y;if(have[u]){ok=false;break;}have[u]=1;dd.push(u);}
      for(let j=0;j<k&&ok;j++){const u=o[k]^o[j];if(have[u]){ok=false;break;}have[u]=1;dd.push(u);}
    }
    for(let u of dd)have[u]=0;
    if(ok)R.push([x,dd]);
  }
  let sum=R.reduce((a,[x])=>a+C[x].length,0);
  for(let j=R.length-1;j>=0;j--){
   if(A.length+sum<target)break;
   const [x,D]=R[j];sum-=C[x].length;for(let u of D)have[u]=1;A.push(...C[x]);
   if(dfs(R.slice(0,j).map(([z])=>z).filter(y=>K[x][y])))return true;
   A.length-=C[x].length;for(let u of D)have[u]=0;
  }
  return false;
 }
 return {p,target,eligible:C.length,nodesBefore:0,found:dfs(C.map((_,i)=>i)),nodes};
}

function gold(){
 const d=5,p=37, tr=x=>{let s=0;for(let i=0;i<5;i++){s^=x;x=mul(x,x,d,p)}return s;};
 const E=[];
 for(let x=1;x<32;x++)if(!tr(x)){
   let z=pow(x,28,d,p),r=1<<25;for(let i=0;i<5;i++)if(x>>i&1)for(let j=0;j<5;j++)if(tr(mul(z,1<<j,d,p)))r|=1<<(5*i+j);
   E.push(r);
 }
 const piv=[];for(let b=0;b<25;b++){let j=E.findIndex((r,i)=>i>=piv.length&&(r>>b&1));if(j<0)continue;[E[piv.length],E[j]]=[E[j],E[piv.length]];for(let k=0;k<E.length;k++)if(k!==piv.length&&(E[k]>>b&1))E[k]^=E[piv.length];piv.push(b);}
 let mask=0;for(let i=0;i<piv.length;i++)mask|=(E[i]>>25&1)<<piv[i];
 const lin=x=>{let z=0;for(let i=0;i<5;i++)if(x>>i&1)z^=mask>>(5*i)&31;return z};
 const S=Array.from({length:64},(_,i)=>i).filter(i=>i<32||tr(i&31)===0).map(i=>i|((pow(i&31,3,d,p)^(i<32?0:lin(i&31)))<<6));
 const F=Array.from({length:64},(_,i)=>i|((pow(i&31,3,d,p)^(i<32?0:lin(i&31)))<<6)|((i<32?0:tr(i&31))<<11));
 if(!check(S)||!check(F)||S.length!==48)throw Error("bad slice");
 return {mask,piv,S,F};
}

function triples(S){
 const B=Array.from({length:2048},()=>[]);
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)for(let k=j+1;k<S.length;k++)B[S[i]^S[j]^S[k]].push([i,j,k]);
 const D={};for(let x=0;x<2048;x++)if(!S.includes(x)){let k=B[x].length;D[k]=(D[k]||0)+1;}
 return {B,D};
}


const count=x=>{let s=0;for(;x;x&=x-1)s++;return s;}
function repair(S,r){
 const {B,D}=triples(S), X=B.flatMap((b,i)=>!S.includes(i)&&b.length<=r?[i]:[]);
 const P=Array(2048).fill(null);for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)P[S[i]^S[j]]=[i,j];
 function hit(x,y,z=-1){
  const A=B[x].filter(t=>!t.includes(z)),C=B[y].filter(t=>!t.includes(z)), R=C.map(()=>-1);
  function aug(i,V){for(let j=0;j<C.length;j++)if(!V[j]&&C[j].some(k=>A[i].includes(k))){V[j]=1;if(R[j]<0||aug(R[j],V)){R[j]=i;return true;}}return false;}
  let m=0;for(let i=0;i<A.length;i++)m+=aug(i,Array(R.length).fill(0));
  return A.length+C.length-m+Number(z>=0);
 }
 const G=X.map(x=>X.map(y=>{if(x===y)return false;const L=P[x^y];return (L?Math.min(...L.map(z=>hit(x,y,z))):hit(x,y))<=r}));
 let comps=0,iter=0;const compsizes=[];
 const visited=new Set();
 for(let i=0;i<X.length;i++)if(!visited.has(i)){let Q=[i];visited.add(i);for(let j=0;j<Q.length;j++)for(let k=0;k<X.length;k++)if(!visited.has(k)&&G[Q[j]][k]){Q.push(k);visited.add(k);}comps++;compsizes.push(Q.length);}
 const nodesLimit=500000;
 let max=0, exhausted=true;
 function dfs(V,k){if(++iter>=nodesLimit){exhausted=false;return;}if(k>max)max=k; if(k+V.length<=max)return;
  // greedy coloring gives a valid but not necessarily optimal upper bound
  const C=[];for(let v of V){let Q=C.find(q=>q.every(u=>!G[u][v]));if(!Q){Q=[];C.push(Q)}Q.push(v)}
  let W=C.flat();
  for(let c=C.length-1;c>=0;c--){
    if(k+c+1<=max)return;
    for(let i=C[c].length-1;i>=0;i--){
      const v=W.pop();dfs(W.filter(u=>G[v][u]),k+1);if(!exhausted)return;
    }
  }
 }
 dfs(X.map((_,i)=>i),0);
 return {r,distribution:D, n:X.length,edges:G.reduce((u,V)=>u+V.filter(Boolean).length,0)/2,comps,compsizes,max,exhausted,iter};
}

function repairB(S,r,cut=r){
 const B=Array.from({length:2048},()=>[]), ix=new Map(S.map((v,i)=>[v,i]));
 // Independent literal count: for each outside point, solve for the last point.
 for(let x=0;x<2048;x++)if(!ix.has(x))for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){let k=ix.get(x^S[i]^S[j]);if(k>j)B[x].push((1n<<BigInt(i))|(1n<<BigInt(j))|(1n<<BigInt(k)));}
 const bits=S.map((_,i)=>1n<<BigInt(i)), pair=new Map();
 for(let i=0;i<S.length;i++)for(let j=0;j<i;j++)pair.set(S[i]^S[j],[bits[i],bits[j]]);
 const X=B.flatMap((b,i)=>!ix.has(i)&&b.length<=cut?[i]:[]);
 function viable(x,y,z=0n){
  const A=B[x].filter(q=>!(q&z)), C=B[y].filter(q=>!(q&z));
  const min=A.length+C.length+Number(!!z)-r;if(min<=0)return true;if(min>Math.min(A.length,C.length))return false;
  const M=A.map(a=>C.reduce((u,b,i)=>u|((a&b)?1<<i:0),0));
  const memo=new Set();
  function f(i,W,k){
   if(k===0)return true;if(A.length-i<k)return false;
   let key=(i<<16)|(W<<4)|k;
   if(memo.has(key))return false;memo.add(key);
   for(let z=M[i]&~W;z;z&=z-1){const b=z&-z;if(f(i+1,W|b,k-1))return true;}
   return f(i+1,W,k);
  }
  return f(0,0,min);
 }
 const adj=X.map((x,i)=>X.map((y,j)=>j!==i&&(pair.get(x^y)||[0n]).some(z=>viable(x,y,z))));
 let nodes=0;
 const threshold=r+1;
 function rec(L,k){
  nodes++;if(k===threshold)return true;
  if(L.length+k<threshold)return false;
  const Q=[];for(let i of L){let C=Q.find(W=>W.every(j=>!adj[i][j]));if(!C){C=[];Q.push(C)}C.push(i);}
  const P=Q.flat();
  for(let q=Q.length-1;q>=0;q--){
   if(q+1+k<threshold)return false;
   for(let v of Q[q]){let x=P.pop();if(rec(P.filter(y=>adj[x][y]),k+1))return true;}
  }
  return false;
 }
 let exists=rec(X.map((_,j)=>j),0);return {r,n:X.length,edges:adj.reduce((x,L)=>x+L.filter(Boolean).length,0)/2,exists,nodes};
}


function masks(S,r){
 const {B}=triples(S), X=B.flatMap((b,i)=>!S.includes(i)&&b.length<=r?[i]:[]);
 const C=new Map();
 function add(m){C.set(m,(C.get(m)||0)+1);}
 for(let x of X){
   const b=B[x], seen=new Set();
   function go(i,m){
     if(i===b.length){
       if(r===i)seen.add(m);
       else if(r===i+1){for(let j=0;j<S.length;j++)if(Math.floor(m/2**j)%2===0)seen.add(m+2**j);}
       else throw Error("not configured for this radius");
       return;
     }
     for(const j of b[i])go(i+1,m+2**j);
   }
   go(0,0);for(let m of seen)add(m);
 }
 const hist={};let mx=0;
 for(let f of C.values()){hist[f]=(hist[f]||0)+1;mx=Math.max(mx,f);}
 return {r,configs:C.size,hist,max:mx};
}
function p5Portfolio(){
 const ans=[];
 const least=x=>Math.min(...Array.from({length:5},(_,i)=>mul(x,pow(8,i,4,19),4,19)));
 const reps=Array.from({length:15},(_,i)=>i+1).filter(x=>least(x)===x);
 for(let j of [0,1])for(let t of (j?[0,1,2]:[0,1]))for(let a of reps)for(let b of reps){
  const R=[1,16+256*j,a+16*b+256*t]; let W=[]; for(let x of R){for(let i=0;i<5;i++){W.push(x);x=p5(x);}}
  if(!check(W))continue;
  const r=search(5,p5,R,120000);ans.push({R,...r});
 }
 if(ans.length!==33||ans.filter(x=>x.capped).length!==30||ans.filter(x=>x.R.every(y=>y<256)).some(x=>x.capped||x.max!==42))throw Error("unexpected portfolio");
 return ans;
}

const q=[search(11,p11,[1],200000),search(7,p7,[9,65],200000),search(7,p7,[9,577],200000)];
const L=[literal(11,p11,[1],46),literal(7,p7,[9,65],45),literal(7,p7,[9,577],45)];
if(q.some((x,i)=>x.capped||x.max!==[45,44,44][i])||L.some(x=>x.found))throw Error("prime bounds");
console.log(JSON.stringify({primeQuotient:q,primeLiteral:L}));
const K=gold();
const g1=[5,6,7].map(r=>repair(K.S,r)),g2=[5,6,7,8].map(r=>repairB(K.S,r));
if(g1.some((x,i)=>!x.exhausted||x.max!==[2,4,6][i]||x.edges!==g2[i].edges)||g2.some((x,i)=>x.exists!==(i===3)))throw Error("repair graphs");
const masks56=[5,6].map(r=>masks(K.S,r));if(masks56[0].configs!==23248||masks56[1].configs!==859304||masks56[0].max!==2||masks56[1].max!==3)throw Error("direct masks");
console.log(JSON.stringify({seed:K.S,repair:g1.map(({r,n,edges,max,iter})=>({r,n,edges,max,iter})),independent:g2,independentRestrictedRadius8:repairB(K.S,8,7),masks56}));
if(typeof process!=="undefined"&&process.argv.includes("p5"))console.log(JSON.stringify(p5Portfolio()));