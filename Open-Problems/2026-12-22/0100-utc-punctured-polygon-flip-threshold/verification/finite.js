
const pop=x=>{let k=0;for(;x;x&=x-1n)k++;return k};
function rays(n,w){
 let U=[0],L=[];for(let i=1;i<n;i++)(w>>(i-1)&1?L:U).push(i);
 if(!L.length||L[0]>U.at(-1))return null;
 return U.map(i=>[i,0]).concat(L.map(i=>[i,1]));
}
function geom(A){
 const n=A.length, ori=(a,b,c)=>{
  if(a===n)return rad(b,c);if(b===n)return -rad(a,c);if(c===n)return rad(a,b);
  return ((b-a+n)%n<(c-a+n)%n)?1:-1;
 };
 function rad(i,j){
  let [x,a]=A[i],[y,b]=A[j];return Math.sign(y-x)*(a===b?1:-1);
 }
 const cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&ori(a,b,c)*ori(a,b,d)<0&&ori(c,d,a)*ori(c,d,b)<0;
 return {ori,cross};
}
function cycKey(A){
 const n=A.length,{ori}=geom(A);let K=null;
 for(let j=0;j<n;j++)for(let d of [1,-1]){
  const p=Array.from({length:n},(_,i)=>(j+d*i+n)%n);
  let u='';for(let i=0;i<n;i++)for(let k=i+1;k<n;k++)u+=+(ori(n,p[i],p[k])*d>0);
  if(K===null||u<K)K=u;
 }
 return K;
}
function graph(A){
 const n=A.length,{cross}=geom(A),edges=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<=n;j++)if(j!==i+1||j===n)if(i!==0||j!==n-1)edges.push([i,j]);
 const bits=edges.map((_,i)=>1n<<BigInt(i));
 const inds=new Map(bits.map((eg,i)=>[eg,i]));
 const com=edges.map(([a,b],i)=>edges.reduce((s,[c,d],j)=>s+((i!==j&&!cross(a,b,c,d))?bits[j]:0n),0n));
 const G=[];
 function attach(P,t,k){
  if(k===0){G.push(t);return;}
  for(;P;){const b=P&-P;P^=b;if(pop(P)<k-1)break;
   attach(P&com[inds.get(b)],t|b,k-1);
  }
 }
 attach((1n<<BigInt(bits.length))-1n,0n,n);
 const H=Array.from(G,()=>[]),T=new Map();
 for(let i=0;i<G.length;i++)for(let s=G[i];s;s&=s-1n){
  const u=G[i]^(s&-s);let v=T.get(u);
  if(!v){v=[];T.set(u,v);}for(let j of v){H[i].push(j);H[j].push(i);}v.push(i);
 }
 return {G,H,bits,edges};
}
function scan(A,all=true){
 const {G,H,bits,edges}=graph(A),t=G.length;
 let counts={strong:0,weak:0,source:0,pairs:0,strongArcs:0,weakArcs:0},sw=null,ww=null,SA=0n,WA=0n;
 const d=new Int16Array(t), can=new Array(t),must=new Array(t),q=new Int32Array(t);
 for(let s=0;s<t;s++){
  d.fill(-1);d[s]=0;q[0]=s;can[s]=must[s]=G[s];let end=1;
  for(let i=0;i<end;i++){let x=q[i];
   for(let y of H[x]){if(d[y]<0){d[y]=d[x]+1;q[end++]=y;can[y]=G[y]&can[x];must[y]=G[y]&must[x];}
   else if(d[y]===d[x]+1){can[y]|=G[y]&can[x];must[y]&=must[x];}}
  }
  if(end!==t)throw Error('disconnected');
  counts.source++;
  for(let x=s+1;x<t;x++){
   counts.pairs++;
   let U=G[s]&G[x],strong=U&~must[x],weak=U&~can[x];
   if(weak&~strong)throw Error('ordering');SA|=strong;WA|=weak;
   if(strong){counts.strong+=pop(strong);if(!sw)sw=[s,x,bits.indexOf(strong&-strong),d[x],G[s].toString(),G[x].toString()];}
   if(weak){counts.weak+=pop(weak);if(!ww)ww=[s,x,bits.indexOf(weak&-weak),d[x],G[s].toString(),G[x].toString()];}
  }
 }
 counts.strongArcs=pop(SA);counts.weakArcs=pop(WA);
 return {t,adj:H.reduce((r,a)=>r+a.length,0)/2,counts,sw,ww,edges};
}
function census(lo,hi,limit=1e9){
 const rows=[];
 for(let n=lo;n<=hi;n++){
  let valid=0,seen=new Set(), t=0,adj=0,sp=0,wp=0,sw=null,ww=null,types=[];
  let sum={strong:0,weak:0,source:0,pairs:0,strongArcs:0,weakArcs:0};
  for(let w=0;w<(1<<(n-1));w++){
   const A=rays(n,w);if(!A)continue;valid++;const k=cycKey(A);if(seen.has(k))continue;
   if(seen.size>=limit)break;seen.add(k);
   const v=scan(A);t+=v.t;adj+=v.adj;
   for(let s in sum)sum[s]+=v.counts[s];
   if(v.sw){sp++;if(!sw)sw={w,A,info:v.sw,arc:v.edges[v.sw[2]]};}
   if(v.ww){wp++;if(!ww)ww={w,A,info:v.ww,arc:v.edges[v.ww[2]]};}
   types.push({w,t:v.t,sa:v.counts.strongArcs,wa:v.counts.weakArcs});
  }
  rows.push({n,valid,classes:seen.size,t,adj,sp,wp,sw,ww,sum,types});
 }
 return rows;
}

function homogeneous(A){
 return A.map(([i,s])=>[(s?-1:1)*(1-i*i),(s?-1:1)*2*i,1+i*i]).concat([[0,0,1]]);
}
function det(P,Q,R){return P[0]*(Q[1]*R[2]-Q[2]*R[1])-P[1]*(Q[0]*R[2]-Q[2]*R[0])+P[2]*(Q[0]*R[1]-Q[1]*R[0]);}
function pockets(A){
 const n=A.length,C=homogeneous(A),edges=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<=n;j++)if((j!==i+1||j===n)&&(i!==0||j!==n-1))edges.push([i,j]);
 const bt=(x,y)=>{const a=Math.min(x,y),b=Math.max(x,y);let i=edges.findIndex(z=>z[0]===a&&z[1]===b);return i<0?0n:1n<<BigInt(i);};
 const cache=new Map();
 function shell(i,nstep){
  if(nstep===1)return [0n];
  let h=i+':'+nstep;if(cache.has(h))return cache.get(h);
  let u=(i+nstep)%n,R=[];
  for(let k=1;k<nstep;k++)for(let L of shell(i,k))for(let Q of shell((i+k)%n,nstep-k))R.push(L|Q|bt(i,u));
  cache.set(h,R);return R;
 }
 let X=[],link=0;
 for(let b=1;b<(1<<n);b++){
  const S=A.map((_,i)=>i).filter(i=>b>>i&1);
  if(S.length<3||!S.every((x,j)=>det(C[n],C[x],C[S[(j+1)%S.length]])>0))continue;
  link++;
  let W=[S.reduce((m,i)=>m|bt(i,n),0n)];
  S.forEach((v,j)=>{const step=(S[(j+1)%S.length]-v+n)%n;W=W.flatMap(w=>shell(v,step).map(q=>w|q));});
  X.push(...W);
 }
 if(new Set(X).size!==X.length)throw Error('pocket duplicate');
 const {ori}=geom(A);let dets=0;
 for(let a=0;a<=n;a++)for(let b=a+1;b<=n;b++)for(let c=b+1;c<=n;c++){if(Math.sign(det(C[a],C[b],C[c]))!==ori(a,b,c))throw Error('det');dets++;}
 return {X,link,dets,C};
}
function twoLayer(H,G,s,t,e,retain=false){
 const n=G.length,initial=s,dist=new Int16Array(retain?n:2*n).fill(-1),Q=[initial],par=new Int32Array(dist.length).fill(-1);dist[initial]=0;
 for(let i=0;i<Q.length;i++){
  const x=Q[i],h=x>=n,v=x%n;
  if((retain&&v===t)||(!retain&&v===t&&h)){
   let a=x,W=[];for(;a>=0;a=par[a])W.push(a%n);
   return {d:dist[x],path:W.reverse()};
  }
  for(const u of H[v]){
   if(retain&&!(G[u]&e))continue;
   const k=u+((!retain&&(h||!(G[u]&e)))?n:0);
   if(dist[k]<0){dist[k]=dist[x]+1;par[k]=x;Q.push(k);}
  }
 }
 return null;
}
function noLayer(H,s,t){const D=new Int16Array(H.length).fill(-1);D[s]=0;let Q=[s];for(let i=0;i<Q.length;i++){let x=Q[i];if(x===t)return D[x];for(let y of H[x])if(D[y]<0){D[y]=D[x]+1;Q.push(y);}}return -1;}
function alt(lo,hi,maxpair=100){
 let totals={types:0,triangulations:0,links:0,determinants:0,allPairArc:0,sampledPairArc:0};
 for(let n=lo;n<=hi;n++){const S=new Set();
  for(let w=0;w<1<<(n-1);w++){let A=rays(n,w);if(!A)continue;let k=cycKey(A);if(S.has(k))continue;S.add(k);
   const p=pockets(A),{G,H,bits}=graph(A),X=new Set(p.X);
   if(X.size!==G.length||G.some(t=>!X.has(t)))throw Error('graph set differs');
   totals.types++;totals.triangulations+=X.size;totals.links+=p.link;totals.determinants+=p.dets;
   const all=n<=7;
   let remainder=maxpair;
   for(let s=0;s<G.length;s++)for(let t=s+1;t<G.length;t++){
    if(!all&&(remainder<=0||(53*s+179*t+w)%127))continue;
    for(let b=G[s]&G[t];b;b&=b-1n){
     const d=noLayer(H,s,t),e=b&-b,u=twoLayer(H,G,s,t,e,true),v=twoLayer(H,G,s,t,e);
     if(!u||d!==u.d||(v&&d>=v.d))throw Error('unexpected escape '+[n,w,s,t,e,d,JSON.stringify(u),JSON.stringify(v)]);
     if(all)totals.allPairArc++;else{totals.sampledPairArc++;remainder--;}
    }
   }
  }
 }
 return totals;
}

function cloneChecks(lo,hi){
 let count={types:0,vertices:0,flips:0,sections:0};
 for(let n=lo;n<=hi;n++){const S=new Set();
  for(let w=0;w<1<<(n-1);w++){let A=rays(n,w);if(!A)continue;let k=cycKey(A);if(S.has(k))continue;S.add(k);
   const K=graph(A), A2=[[0,0],[1,0],...A.slice(1).map(([z,p])=>[2*z,p])], L=graph(A2);
   const bits=E=>new Map(E.map((a,i)=>[a.join(),1n<<BigInt(i)]));
   const b0=bits(K.edges), b1=bits(L.edges), F=new Set(K.G);
   const map0=i=>i<=1?0:i-1;
   let proj=L.G.map(h=>L.edges.reduce((s,[u,v],i)=>{if(!(h>>BigInt(i)&1n))return s;return s|(b0.get([map0(u),map0(v)].join())||0n);},0n));
   for(let z of proj)if(!F.has(z))throw Error('not a triangulation');
   for(let i=0;i<L.H.length;i++)for(let j of L.H[i])if(i<j){
    const c=pop(proj[i]^proj[j]);if(c!==0&&c!==2)throw Error('flip not preserved');count.flips++;
   }
   const M=new Map(L.G.map((z,i)=>[z,i]));
   for(let z of K.G){
    let quad=b1.get('0,2');
    K.edges.forEach(([u,v],i)=>{if(z>>BigInt(i)&1n)quad|=b1.get([u?u+1:0,v?v+1:0].join());});
    if(!M.has(quad)||proj[M.get(quad)]!==z)throw Error('section');
    count.sections++;
   }
   count.types++;count.vertices+=L.G.length;
  }
 }
 return count;
}
function transition(A){
 const n=A.length, x=[];
 for(let j=0;j<n;j++){let i=A.findIndex(([z])=>z===j);x[j]=1-A[i][1];x[n+j]=A[i][1];}
 return x.slice(0,n).map((b,j)=>b^x[j+1]);
}
function bracelet(bits){
 const n=bits.length,b=bits.join('')+bits.join(''),r=[...bits].reverse().join(''),c=r+r;
 let k=b.slice(0,n);for(let i=0;i<n;i++){let x=b.slice(i,i+n),y=c.slice(i,i+n);if(x<k)k=x;if(y<k)k=y;}return k;
}
function phi(n){let out=0;for(let a=1;a<=n;a++){let x=a,y=n;while(y){[x,y]=[y,x%y];}if(x===1)out++;}return out;}
function burnside(n){
 let m=n%2?n*2**((n-1)/2):(n/2)*2**(n/2);
 for(let d=1;d<=n;d++)if(!(n%d)&&(n/d)%2)m+=phi(n/d)*2**(d-1);
 if(m%(2*n))throw Error('nonintegral');
 return m/(2*n)-1;
}
function countBracelets(){
 let controls=[];
 for(let n=3;n<=13;n++){
  let C=new Map(),W=new Set();let raw=0;
  for(let w=0;w<1<<(n-1);w++){let a=rays(n,w);if(!a)continue;raw++;
   let k=cycKey(a), l=bracelet(transition(a));if(C.has(k)&&C.get(k)!==l)throw Error('ambiguous');
   C.set(k,l);
  }
  for(let w=0;w<1<<n;w++){
   let x=Array.from({length:n},(_,i)=>w>>i&1),k=x.reduce((s,j)=>s+j,0);if(k>=3&&k%2)W.add(bracelet(x));
  }
  if(C.size!==W.size||new Set(C.values()).size!==C.size||!Array.from(C.values()).every(x=>W.has(x))||W.size!==burnside(n)||raw!==2**(n-1)-n)throw Error('bad orbit');
  controls.push({n,raw,types:W.size});
 }
 return controls;
}
const modes={small:()=>census(3,8),nine:()=>census(9,9),alt:()=>alt(3,8,80),alt9:()=>alt(9,9,40),clone:()=>cloneChecks(3,8),bracelet:()=>countBracelets()};
const mode=process.argv[2]||'small';console.log(JSON.stringify(modes[mode](),null,2));
