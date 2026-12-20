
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

function seven(H){
 const n=H.length, {C}=dSat(H,6), L=Array.from({length:6},(_,i)=>C.flatMap((c,j)=>c===i?[j]:[])), U=H.map((m,i)=>((1<<n)-1)^m^1<<i);
 const p=Array.from({length:n},(_,i)=>i), f=x=>p[x]===x?x:p[x]=f(p[x]);
 let cross=0, three=0;
 for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){
  let edges=[];for(const i of L[a])for(const j of L[b])if(U[i]>>j&1){const x=f(i),y=f(j);p[x]=y;cross++;edges.push([i,j]);}
  for(const [i,j] of edges)for(const [u,v] of edges)for(const [x,y] of edges)
   if(i!==u&&i!==x&&u!==x&&j!==v&&j!==y&&v!==y)three++;
 }
 const eqConflict=L.some(L=>new Set(L.map(f)).size<L.length);
 return {eqConflict,three:three/6,cross,C};
}

function atInduced(H,S,k,rev=false){
 const h=S.length, P=[1];for(let i=0;i<h;i++)P.push(P[i]*k);const E=[];
 for(let i=0;i<h;i++)for(let j=i+1;j<h;j++)if(H[S[i]]>>S[j]&1)E.push([i,j]);
 if(E.length>h*(k-1))return {no:"degree",m:E.length,max:h*(k-1)};
 if(rev)E.reverse();
 let A=new Map([[0,1]]),n=0;
 for(const [u,v] of E){
  const B=new Map();for(const [a,b] of A){n++;
   if(Math.floor(a/P[u])%k<k-1)B.set(a+P[u],((B.get(a+P[u])??0)+b)%65521);
   if(Math.floor(a/P[v])%k<k-1)B.set(a+P[v],((B.get(a+P[v])??0)-b)%65521);
  }
  for(const [a,b] of B)if(!b)B.delete(a);A=B;
  if(!A.size)return {no:"vanished",n,m:E.length};
 }
 const [key,c]=A.entries().next().value;
 return {key,c,sequence:S.map((_,i)=>Math.floor(key/P[i])%k),n,m:E.length};
}
function combinations(k,n){
 const out=[];function go(a,t){if(a.length===k){out.push(a);return;}for(let i=t;i<=n-k+a.length;i++)go(a.concat(i),i+1);}go([],0);return out;
}
function coreAT(H,k,rev=false,partition){
 const {C}=dSat(H,6), L=Array.from({length:6},(_,i)=>(partition??C).flatMap((t,j)=>t===i?[j]:[]));
 const cs=combinations(k,6).map(P=>{const s=P.flatMap(i=>L[i]);if(rev)s.reverse();return {P,s,m:s.reduce((a,j)=>a+s.reduce((b,z)=>b+(H[j]>>z&1),0),0)/2};}).sort((a,b)=>a.m-b.m);
 let nodes=0,tries=0;
 for(const {P,s,m} of cs){tries++;const t=atInduced(H,s,k,rev);nodes+=t.n??0;if(!t.no)return {P,s,t,nodes,tries};}
 return {nodes,tries,none:true,minimum:cs[0].m};
}

const G=catalog(14);if(G.report.map(x=>x[1]).join()!=='2,5,19,85,509')throw Error('census');
const targets=[],proofs=[];
for(const n of [10,12,14])for(const [i,A] of G.C[n].entries()){
 const {H}=conflict(A),J=conflict(A,true).H;
 if(H.some((x,j)=>x!==J[j]))throw Error('conflict');
 const a=dSat(H,6),b=check(J,6,true);if(a.ok!==b.ok)throw Error('colour');
 if(!a.ok)continue;
 const chi=dSat(H,5).ok?5:6;
 targets.push({n,i,chi});
 if(n!==12||chi!==6)continue;
 const t=seven(H),L=Array.from({length:6},(_,i)=>t.C.flatMap((c,j)=>c===i?[j]:[]));
 if(L.some(a=>a.length!==3)||!t.eqConflict)throw Error('seven certificate');
 let vis=0,yes=false;
 for(let j=0;j<H.length;j++)if(!(vis>>j&1)){let q=[j], seen=new Set([t.C[j]]);vis|=1<<j;for(const u of q)for(let k=0;k<H.length;k++)if(!(vis>>k&1)&&t.C[k]!==t.C[u]&&!(H[u]>>k&1)){if(seen.has(t.C[k]))yes=true;seen.add(t.C[k]);vis|=1<<k;q.push(k);}}
 if(!yes)throw Error('seven replay');
 const a3=coreAT(H,3), b3=coreAT(H,3,true),a4=coreAT(H,4);
 if(Boolean(a3.none)!==Boolean(b3.none))throw Error('AT replay');
 proofs.push({i,a3,b3,a4});
}
if(proofs.length!==33||proofs.filter(x=>!x.a3.none).length!==30||proofs.filter(x=>!x.a4.none).length!==26)throw Error('certificate count');
console.log(JSON.stringify({census:G.report,targets,proofs},null,2));
