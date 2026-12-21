const pop=x=>{let a=0;while(x){a++;x&=x-1;}return a;};
function exact(g){
 const n=g.length,N=1<<n,ends=new Uint16Array(N),order=new Uint8Array(N).fill(127);
 const p=Array.from({length:n+1},()=>new Uint8Array(N).fill(127));order[0]=0;for(const z of p)z[0]=0;
 for(let j=0;j<n;j++)ends[1<<j]=1<<j;
 for(let S=1;S<N;S++){
   for(let j=0;j<n;j++)if(ends[S]>>j&1)for(let next=g[j]&~S;next;next&=next-1){const b=next&-next;ends[S|b]|=b;}
   const b=S&-S;
   for(let t=S;t;t=(t-1)&S)if((t&b)&&ends[t]){const u=S^t;order[S]=Math.min(order[S],order[u]+1);const ell=pop(t);for(let s=1;s<=n;s++)p[s][S]=Math.min(p[s][S],p[s][u]+Math.min(s,ell));}
 }
 const lambda=Array(n+1).fill(0);for(let S=0;S<N;S++)lambda[order[S]]=Math.max(lambda[order[S]],pop(S));for(let k=1;k<=n;k++)lambda[k]=Math.max(lambda[k],lambda[k-1]);
 return {lambda, pi:p.slice(1).map(z=>z[N-1]),ends};
}
function literal(g){
 const n=g.length,N=1<<n,has=new Uint8Array(N);has[0]=1;
 function paths(S,j){has[S]=1;for(let i=0;i<n;i++)if(!(S>>i&1)&&(g[j]>>i&1))paths(S|1<<i,i);}
 for(let j=0;j<n;j++)paths(1<<j,j);
 const min=Array(n).fill(Infinity), max=Array(n+1).fill(0);
 function partitions(rem,P){if(!rem){for(let s=1;s<=n;s++)min[s-1]=Math.min(min[s-1],P.reduce((v,t)=>v+Math.min(s,t),0));const a=P.slice().sort((x,y)=>y-x);let z=0;for(let k=1;k<=n;k++){z+=a[k-1]??0;max[k]=Math.max(max[k],z);}return;}
 let bit=rem&-rem;for(let z=rem;z;z=(z-1)&rem)if((z&bit)&&has[z])partitions(rem^z,P.concat(pop(z)));
 }
 partitions(N-1,[]);return {has,min,max};
}
function add(A,u,v){if(u===v)throw Error('loop');A[u]|=1<<v;}
function gen(q){
 let S=51032;const rnd=n=>((S=(Math.imul(S,1664525)+1013904223)|0)>>>8)%n;
 const stats={q,literal:0,bidirectional:0,directed:0,twoBlocks:0,portCases:0,badAcyclic:0,arbitraryBackward:0};
 for(let t=0;t<q;t++){
  const n=5+rnd(4),G=Array(n).fill(0), modes=[],blocks=[];
  const two=(t%4===0&&n>=7), k=two?2:1;
  let idx=0;
  for(let i=0;i<k;i++){const L=(i===1||two)?3:3+rnd(Math.min(4,n-3));const B=Array.from({length:L},(_,j)=>idx++);blocks.push(B);modes.push(rnd(2));}
  const interior=new Set(blocks.flatMap(B=>B.slice(1,-1))), owner=Array(n).fill(-1);blocks.forEach((B,j)=>B.forEach(v=>owner[v]=j));
  const usable=(u,v)=>{if(owner[u]>=0&&owner[u]===owner[v])return !modes[owner[u]]||u<v;
   if(interior.has(u)||interior.has(v))return false;
   return true;};
  for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(u!==v&&usable(u,v)&&rnd(100)<30)add(G,u,v);
  blocks.forEach((B,j)=>B.slice(1).forEach((v,i)=>{add(G,B[i],v);if(!modes[j])add(G,v,B[i]);}));
  const H=G.slice();
  blocks.forEach((B,j)=>{if(modes[j])stats.directed++;else stats.bidirectional++;for(const u of B)for(const v of B)if(u!==v&&(!modes[j]||u<v)&&rnd(100)<80)add(H,u,v);});
  const A=exact(G),D=exact(H);
  if(A.lambda.join()!==D.lambda.join()||A.pi.join()!==D.pi.join())throw Error('block profile');
  if(two)stats.twoBlocks++;
  if(t<160){for(const [g,r] of [[G,A],[H,D]]){const z=literal(g);if(z.min.join()!==r.pi.join()||z.max.join()!==r.lambda.join()||z.has.some((v,i)=>i&&Boolean(v)!==Boolean(r.ends[i])))throw Error('literal replay');stats.literal++;}}
  if(t<700&&blocks.length===1){const b=blocks[0][1],x=n-1;if(!blocks[0].includes(x)){const g=G.slice();add(g,x,b);add(g,b,x);const h=g.map((v,i)=>v|(H[i]&~G[i]));const p=exact(g),a=exact(h);stats.portCases++;if(p.lambda.join()!==a.lambda.join()||p.pi.join()!==a.pi.join())stats.badAcyclic++;}}
 }
 return stats;
}

function fullControl(){
 const x=gen(1600);
 if(x.q!==1600||x.literal!==320||x.twoBlocks!==220||x.portCases!==611||x.badAcyclic!==20)throw Error('directed-backbone counts');
 const result={backbone:x,positiveControls:0,literalReplays:0,weightsChecked:0,otherOrder:0,onePort:0,noPorts:0,many:{}};
 let S=982315;const rnd=n=>((S=(Math.imul(S,1664525)+1013904223)|0)>>>8)%n;
 function compare(G,H,literalCheck,weights){
  const A=exact(G),B=exact(H);if(A.lambda.join()!==B.lambda.join()||A.pi.join()!==B.pi.join())throw Error('completion');
  result.positiveControls++;
  if(literalCheck)for(const [g,r] of [[G,A],[H,B]]){const z=literal(g);if(z.min.join()!==r.pi.join()||z.max.join()!==r.lambda.join())throw Error('literal replay');result.literalReplays++;}
  if(weights){
   function weighted(R,W){const n=R.length,N=1<<n, M=Array(N).fill(Infinity),arr=Array(n+1).fill(0);M[0]=0;
    for(let s=1;s<N;s++){const b=s&-s;for(let t=s;t;t=(t-1)&s)if(t&b&&R[t])M[s]=Math.min(M[s],M[s^t]+1);const sum=W.reduce((v,w,i)=>v+(s>>i&1?w:0),0);arr[M[s]]=Math.max(arr[M[s]],sum);}
    for(let k=1;k<=n;k++)arr[k]=Math.max(arr[k-1],arr[k]);return arr;
   }
   if(weighted(A.ends,weights).join()!==weighted(B.ends,weights).join())throw Error('weighted');
   result.weightsChecked++;
  }
 }
 for(let t=0;t<2200;t++){
  const n=6+rnd(3),m=3+rnd(n-3),G=Array(n).fill(0),T=t%5===0?1:t%7===0?0:2,port=T===0?[]:T===1?[0]:[0,m-1];
  for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(u!==v&&!(u<m&&v>=m&&!port.includes(u))&&!(v<m&&u>=m&&!port.includes(v))&&rnd(100)<30)add(G,u,v);
  for(let v=0;v<m-1;v++)add(G,v,v+1);
  if(T){const P=Array.from({length:m-2},(_,q)=>q+1);for(let i=P.length-1;i>0;i--){const j=rnd(i+1);[P[i],P[j]]=[P[j],P[i]];}if(P.length>1&&P.join()!==P.slice().sort((a,b)=>b-a).join())result.otherOrder++;const R=[m-1,...P,0];for(let i=1;i<m;i++)add(G,R[i-1],R[i]);}
  const H=G.map((r,j)=>j<m?(r|(((1<<m)-1)^(1<<j))):r);
  compare(G,H,t<80);
  result.onePort+=T===1;result.noPorts+=T===0;
 }
 if(result.onePort!==440||result.noPorts!==252||result.otherOrder!==1091)throw Error('two-port fixture counts');
 S=1462321;
 for(let t=0;t<1200;t++){
  const n=7+rnd(2),ports=3+rnd(2),m=ports+2+rnd(n-ports-2),g=Array(n).fill(0),T=Array.from({length:ports},(_,i)=>i),I=Array.from({length:m-ports},(_,i)=>i+ports);
  for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(u!==v&&!(u>=ports&&u<m&&v>=m)&&!(v>=ports&&v<m&&u>=m)&&rnd(100)<27)add(g,u,v);
  for(const p of T){for(const q of T)if(p!==q)add(g,p,q);add(g,p,I[0]);add(g,I.at(-1),p);}
  for(let j=1;j<I.length;j++)add(g,I[j-1],I[j]);
  const h=g.map((r,j)=>j<m?r|(((1<<m)-1)^(1<<j)):r);
  result.many[ports]=(result.many[ports]??0)+1;
  let w;if(t<340){const c=rnd(7);w=Array.from({length:n},(_,i)=>i<m?c:rnd(13));}
  compare(g,h,t<160,w);
 }
 if(result.many[3]!==563||result.many[4]!==637||result.weightsChecked!==340)throw Error('many-port counts');
 for(const [edges,flag] of [[[[0,1],[1,2],[3,1],[1,4],[4,0]],0],[[[0,1],[1,2],[3,1],[1,4]],1]]){
  const G=Array(5).fill(0);for(const [u,v] of edges)add(G,u,v);const H=G.slice();add(H,0,2);
  const a=literal(G),b=literal(H);
  if(flag===0?(a.min[3]!==5||b.min[3]!==4):(a.max[2]!==4||b.max[2]!==5))throw Error('counterexample');
 }
 for(let s=1;s<=3;s++){const G=Array(4*s+1).fill(0);for(let j=0;j<4;j++)for(let k=1;k<s;k++)add(G,j*s+k-1,j*s+k);
  add(G,s-1,4*s);add(G,2*s-1,4*s);add(G,4*s,2*s);add(G,4*s,3*s);
  const H=G.slice();add(H,s-1,2*s);
  if(exact(G).pi[s-1]!==3*s||exact(H).pi[s-1]!==2*s)throw Error('sharp bound');
 }
 return result;
}

console.log(JSON.stringify(fullControl(),null,2));
