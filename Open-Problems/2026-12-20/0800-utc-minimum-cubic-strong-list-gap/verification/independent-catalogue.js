
const pop=x=>{x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0F0F0F0F)*0x01010101)>>>24};
const edge=A=>A.flatMap((x,i)=>A.flatMap((_,j)=>i<j&&x>>j&1?[[i,j]]:[]));
const graph=(n,E)=>{const a=Array(n).fill(0);for(const [u,v] of E){a[u]|=1<<v;a[v]|=1<<u;}return a;};
const adj=(A,u,v)=>A[u]>>v&1;
function features(A){
 const n=A.length, g=A.map((m,i)=>{
  let w=Array(n).fill(0),f=[];w[i]=1;
  for(let k=1;k<=7;k++){w=w.map((_,j)=>A.reduce((s,t,l)=>s+(t>>j&1?w[l]:0),0));if(k>=3)f.push(w[i]);}
  return f.join(",");
 });
 let a=g;for(let i=0;i<2;i++)a=A.map((m,u)=>a[u]+":"+A.flatMap((_,v)=>m>>v&1?[a[v]]:[]).sort().join("/"));
 return a;
}
function iso(A,B,F,G){
 let n=A.length,ref=A.map((_,i)=>B.flatMap((_,j)=>F[i]===G[j]?[j]:[]));
 if(ref.some(z=>!z.length))return false;
 const a=A.map(()=>-1);
 function rec(mask,used){
  if(mask+1===1<<n)return true;let best=-1,vals=[];
  for(let i=0;i<n;i++)if(!(mask>>i&1)){
   let v=ref[i].filter(j=>!(used>>j&1)&&a.every((b,k)=>b<0||adj(A,i,k)===adj(B,j,b)));
   if(!v.length)return false;
   if(best<0||v.length<vals.length){best=i;vals=v;if(vals.length===1)break;}
  }
  for(const j of vals){a[best]=j;if(rec(mask|1<<best,used|1<<j))return true;a[best]=-1;}return false;
 }
 return rec(0,0);
}
function catalog(maxN){
 const C={4:[graph(4,[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]])]},report=[];
 for(let n=6;n<=maxN;n+=2){
  let buckets=new Map(),adds=[0,0,0,0],attempt=[0,0,0,0],reps=[];
  const keep=(E,t)=>{
   attempt[t]++;const A=graph(n,E);if(A.some(m=>pop(m)!==3))throw Error("cubic");
   const F=features(A),key=F.slice().sort().join("|");const H=buckets.get(key)??[];
   if(H.some(([B,G])=>iso(A,B,F,G)))return;
   H.push([A,F]);buckets.set(key,H);reps.push(A);adds[t]++;
  };
  const x=n-2,y=n-1;
  for(const A of C[n-2]){
   const E=edge(A);
   for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){
    const [u,v]=E[i],[w,z]=E[j];
    keep(E.filter((_,k)=>k!==i&&k!==j).concat([[u,x],[v,x],[w,y],[z,y],[x,y]]),0);
   }
   for(let j=0;j<n-2;j++){
    const z=A.flatMap((_,i)=>adj(A,j,i)?[i]:[]);
    keep(E.filter(e=>!e.includes(j)).concat([[j,z[0]],[x,z[1]],[y,z[2]],[j,x],[x,y],[y,j]]),1);
   }
  }
  for(const A of C[n-4]??[]){
   const E=edge(A),a=n-4,b=n-3,c=n-2,d=n-1;
   E.forEach(([u,v],j)=>keep(E.filter((_,i)=>i!==j).concat([[a,b],[a,c],[a,d],[b,c],[b,d],[c,u],[d,v]]),2));
  }
  for(let a=4;a<=(n-2)/2;a+=2){const b=n-2-a;
   for(const A of C[a]??[])for(const B of C[b]??[]){
    const E=edge(A),F=edge(B).map(e=>e.map(u=>u+a));
    E.forEach(([u,v],i)=>F.forEach(([w,z],j)=>keep(E.filter((_,k)=>i!==k).concat(F.filter((_,k)=>j!==k),[[u,x],[v,x],[w,y],[z,y],[x,y]]),3)));
   }
  }
  C[n]=reps;report.push([n,reps.length,attempt,adds]);
 }
 return {C,report};
}
function conflict(A,rev=false){
 const E=edge(A),n=E.length;
 if(!rev)return {E,H:E.map(([a,b])=>E.reduce((s,[x,y],j)=>s+((a===x&&b===y)?0:([x,y].some(u=>u===a||u===b||adj(A,a,u)||adj(A,b,u))?1<<j:0)),0))};
 const L=E.map(e=>E.reduce((s,f,j)=>s+(e!==f&&e.some(x=>f.includes(x))?1<<j:0),0));
 return {E,H:L.map((m,i)=>L.reduce((s,q,j)=>m>>j&1?s|q:s,m)&~(1<<i))};
}
function matchings(H,k,all=true){
 const out=[];function go(v,m,d){if(!d){out.push(m);return;}while(v){const x=v&-v;v^=x;if(pop(v)<d-1&&d>1)break;const i=31-Math.clz32(x);go(v&~H[i],m|x,d-1);if(!all&&out.length)return;}}
 go((1<<H.length)-1,0,k);return out;
}
function dSat(H,k){
 const C=H.map(()=>-1), n=H.length;let nodes=0;
 function go(used,nc){
  nodes++;if(used+1===1<<n)return true;
  let p=-1,mask=0,best=-1;
  for(let i=0;i<n;i++)if(!(used>>i&1)){
   let a=0;for(let j=0;j<n;j++)if(C[j]>=0&&H[i]>>j&1)a|=1<<C[j];
   let h=pop(a)*32+pop(H[i]);if(h>best){best=h;p=i;mask=a;}
  }
  for(let z=0;z<Math.min(nc+1,k);z++)if(!(mask>>z&1)){C[p]=z;if(go(used|1<<p,Math.max(z+1,nc)))return true;C[p]=-1;}
  return false;
 }
 return {ok:go(0,0),C,nodes};
}
function check(H,k,rev=false){
 const n=H.length, lim=1<<n, M=[];
 const maxSize=Array.from({length:5},(_,i)=>i+1).filter(d=>matchings(H,d,false).length>0).at(-1);
 for(let i=1;i<=maxSize;i++)M.push(...matchings(H,i));
 const L=H.map((_,i)=>M.filter(m=>m>>i&1).sort((a,b)=>rev?pop(a)-pop(b):pop(b)-pop(a)));
 let nodes=0,res=[];
 function go(m,c){
   nodes++;if(!m)return true;if(!c||pop(m)>c*maxSize)return false;
   let b=m,opts=null;
   while(b){const z=b&-b,i=31-Math.clz32(z);b^=z;
    const o=L[i].filter(q=>(q&m)===q&&pop(m^q)<=(c-1)*maxSize);
    if(!o.length)return false;if(opts===null||o.length<opts.length)opts=o;
   }
   for(const q of opts)if(go(m^q,c-1)){res.push(q);return true;}
   return false;
 }
 return {ok:go(lim-1,k),nodes,res,maxSize,counts:[1,2,3,4].map(i=>M.filter(m=>pop(m)===i).length)};
}

function bad333(pal){
 const K=1<<pal, V=Array.from({length:K},(_,a)=>a).filter(a=>pop(a)===3);
 const stats={triples:0,types:0,seconds:0,unions:0,coverCalls:0,pairsPossible:0,bad:0,pot:{}};
 const F=[];for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++)for(let l=j;l<V.length;l++)F.push([V[i],V[j],V[l]]);
 stats.triples=F.length;
 const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 function type(a){
  const c=Array(8).fill(0);
  for(let i=0;i<pal;i++)c[a.reduce((s,v,j)=>s+(v>>i&1)*(1<<j),0)]++;
  return perms.map(p=>c.map((_,s)=>c[p.reduce((u,v,j)=>u+((s>>j&1)<<v),0)]).join("")).sort()[0];
 }
 const A=[...new Map(F.map(a=>[type(a),a])).values()];stats.types=A.length;
 const opt=F.map(L=>Array.from({length:K},(_,m)=>m).filter(m=>L.every(x=>x&m)&&!Array.from({length:pal},(_,i)=>i).some(i=>(m>>i&1)&&L.every(x=>x&(m^1<<i)))));
 const ind=new Map(F.map((a,i)=>[a.join(),i]));
 const subs=Array.from({length:K},(_,m)=>V.filter(x=>(x&m)===x));
 const bad=[];
 for(const a of A){
  const T=opt[ind.get(a.join())], swaps=[];
  const X=Array.from({length:pal},(_,i)=>a.reduce((s,q,j)=>s+((q>>i&1)<<j),0));
  for(let i=0;i<pal;i++)for(let j=i+1;j<pal;j++)if(X[i]===X[j])swaps.push([i,j]);
  const tbl=swaps.map(([i,j])=>Array.from({length:K},(_,q)=>q^((q>>i^q>>j)&1)*(1<<i|1<<j)));
  for(let ib=0;ib<F.length;ib++){
   const b=F[ib], num=q=>q[0]*K*K+q[1]*K+q[2], kn=num(b);
   if(tbl.some(t=>num(b.map(q=>t[q]).sort((a,b)=>a-b))<kn))continue;
   stats.seconds++;
   const U=new Set();let impossible=false;
   for(const u of T)for(const v of opt[ib])if(!(u&v)){
    const x=u|v;if(pop(x)<3){impossible=true;break;}U.add(x);
   }
   if(impossible)continue;
   stats.pairsPossible++;
   const z=[...U].sort((a,b)=>pop(a)-pop(b)), mins=[];
   for(const u of z)if(!mins.some(v=>(u&v)===v))mins.push(u);
   stats.unions+=mins.length;
   let results=new Set();const chosen=[];
   function verify(c){
    const t=c.slice().sort((a,b)=>a-b),key=t.join();if(results.has(key))return;results.add(key);
    if(!mins.every(m=>t.some(q=>(q&m)===q)))throw Error("bad assignment set cover");
    const L=a.concat(b,t);bad.push(L);
    const s=pop(L.reduce((a,b)=>a|b));stats.pot[s]=(stats.pot[s]??0)+1;stats.bad++;
   }
   function pad(k,d){if(!d){verify(chosen);return;}for(let i=k;i<V.length;i++){chosen.push(V[i]);pad(i,d-1);chosen.pop();}}
   function go(M){
    stats.coverCalls++;
    if(!M.length){pad(0,3-chosen.length);return;}
    if(chosen.length===3)return;
    const c=M.reduce((u,v)=>subs[u].length<=subs[v].length?u:v);
    for(const x of subs[c]){chosen.push(x);go(M.filter(q=>(q&x)!==x));chosen.pop();}
   }
   go(mins);
  }
 }
 return {stats,bad};
}

function replay333(pal){
 const N=1<<pal,q=N-1,V=Array.from({length:N},(_,i)=>i).filter(i=>pop(i)===3), F=[];
 for(const a of V)for(const b of V)if(b>=a)for(const c of V)if(c>=b)F.push([a,b,c]);
 const A=[];
 let index=new Map(F.map((a,i)=>[a.join(),i]));
 // Types from Venn cells, not by classifying all palette labelings.
 const x=[];
 function gen(j,rem,s){
  if(j===8){
   if(rem.some(Boolean)||s>pal)return;
   let a=[0,0,0],c=0;
   for(let z=1;z<8;z++)for(let y=0;y<x[z];y++,c++)for(let i=0;i<3;i++)if(z>>i&1)a[i]|=1<<c;
   a.sort((a,b)=>a-b);A.push(a);return;
  }
  for(let t=0;t<=Math.min(pal-s,...rem.filter((_,i)=>j>>i&1));t++){x[j]=t;gen(j+1,rem.map((z,i)=>z-(j>>i&1?t:0)),s+t);}
 }
 gen(1,[3,3,3],0);
 const parts=[...new Map(A.map(x=>[x.join(),x])).values()];
 const hits=F.map(L=>Array.from({length:N},(_,m)=>m).filter(m=>L.every(x=>x&m)));
 const fail=Array.from({length:N},(_,u)=>F.flatMap((t,i)=>t.some(v=>(u&v)===v)?[i]:[]));
 const bad=new Set(),counts={seconds:0,tests:0,pot:{},rawTypes:parts.length};
 for(const a of parts){
  const c=a.map((_,i)=>i),xs=Array.from({length:pal},(_,i)=>a.reduce((s,v,j)=>s+((v>>i&1)<<j),0));
  const groups=[...new Set(xs)].map(t=>xs.flatMap((v,i)=>v===t?[i]:[]));const perms=[];
  for(const g of groups)for(let l=0;l<g.length;l++)for(let r=l+1;r<g.length;r++)perms.push([g[l],g[r]]);
  const norm=t=>t[0]*N*N+t[1]*N+t[2];
  const trans=(m,u,v)=>m^((m>>u^m>>v)&1)*(1<<u|1<<v);
  const aHit=hits[index.get(a.join())];
  for(let k=0;k<F.length;k++){
   const b=F[k];if(perms.some(([u,v])=>norm(b.map(m=>trans(m,u,v)).sort((a,b)=>a-b))<norm(b)))continue;
   counts.seconds++;
   let U=new Set(),small=q,bail=false;
   for(const A of aHit){
    // Enumerate disjoint allowed allocations for the second part by submasks.
    for(let B=q^A;;B=(B-1)&(q^A)){
     if(b.every(x=>x&B)){
      const u=A|B;if(pop(u)<3){bail=true;break;}
      U.add(u);if(fail[u].length<fail[small].length)small=u;
     }
     if(!B)break;
    }
    if(bail)break;
   }
   if(bail)continue;
   const us=[...U].sort((a,b)=>pop(a)-pop(b)), mins=[];
   for(const u of us)if(!mins.some(v=>(u&v)===v))mins.push(u);
   for(const i of fail[small]){
    const f=F[i];counts.tests++;
    if(!mins.every(u=>f.some(x=>(x&u)===x)))continue;
    const L=a.concat(b,f),sum=pop(L.reduce((a,b)=>a|b));counts.pot[sum]=(counts.pot[sum]??0)+1;bad.add(L.join());
   }
  }
 }
 return{counts,bad:[...bad].map(s=>s.split(",").map(Number))};
}

function permutation(a){return a.length===1?[a]:a.flatMap((v,i)=>permutation(a.filter((_,k)=>k!==i)).map(p=>[v,...p]));}
function normalized(L){
 const all=Array.from({length:8},(_,i)=>i).filter(i=>L.some(x=>x>>i&1));return L.map(m=>all.reduce((a,x,i)=>a+(m>>x&1?1<<i:0),0));
}
function collapse(DB){
 const us=new Map(), PS=permutation([0,1,2]), cache=Array.from({length:9},(_,i)=>i?permutation(Array.from({length:i},(_,p)=>p)):[]);
 for(const l of DB.bad){
  const b=normalized(l),p=pop(b.reduce((a,b)=>a|b));let key=null;
  for(const z of cache[p]){
   const o=b.map(m=>z.reduce((s,j,i)=>s|((m>>i&1)<<j),0));
   const a=[o.slice(0,3),o.slice(3,6),o.slice(6)].map(w=>w.sort((a,b)=>a-b).join()).sort().join("|");if(key===null||a<key)key=a;
  }
  us.set(key,b);
 }
 const W=new Map(),pot={};for(const b of us.values()){
  const m=pop(b.reduce((a,b)=>a|b));pot[m]=(pot[m]??0)+1;
  const a=[b.slice(0,3),b.slice(3,6),b.slice(6)];
  for(const v of PS)for(const x of PS)for(const y of PS)for(const z of PS){const l=x.map(i=>a[v[0]][i]).concat(y.map(i=>a[v[1]][i]),z.map(i=>a[v[2]][i]));W.set(l.join(),l);}
 }
 return {us,W,pot};
}

const A=collapse(bad333(8)), B=collapse(replay333(8));
if(A.us.size!==B.us.size||[...A.us.keys()].some(k=>!B.us.has(k))||A.us.size!==60)throw Error('catalogue orbits');
console.log(JSON.stringify({orbits:B.pot}));
