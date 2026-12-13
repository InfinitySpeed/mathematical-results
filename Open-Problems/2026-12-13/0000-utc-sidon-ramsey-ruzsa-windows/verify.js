'use strict';
function ck(x){if(!x)throw Error('assertion');}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function pow(a,n,p){let r=1;for(;n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r;}
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
function factors(n){let out=[];for(let j=2;j*j<=n;j++)if(n%j===0){out.push(j);while(n%j===0)n/=j;}if(n>1)out.push(n);return out;}
function roots(p){
 const f=factors(p-1),out=[];
 for(let h=2;h<p;h++)if(f.every(q=>pow(h,(p-1)/q,p)!==1))out.push(h);
 return out;
}
function mod(x,p){return ((x%p)+p)%p;}
function window(p,h){
 const last=new Int32Array(p).fill(-1);let x=1,l=0,best=0,t=0;
 for(let j=0;j<2*p-1;j++){
  const c=mod(j-x,p);l=Math.max(l,last[c]+1);
  if(l<p-1&&j-l+1>best){best=j-l+1;t=l;}
  last[c]=j;x=x*h%p;
 }
 return [best,t];
}
function independentWindow(p,h){
 // Enumerate all C directly and calculate the collision position
 // from C = (j-i)/(h^j-h^i), not from sliding colors.
 const inv=new Int32Array(p);inv[1]=1;
 for(let i=2;i<p;i++)inv[i]=p-Math.floor(p/i)*inv[p%i]%p;
 const first=new Int32Array(p).fill(p); let y=1;
 const P=Array.from({length:p},()=>{let z=y;y=y*h%p;return z;});
 let notSeen=p-1,checked=0;
 for(let j=1;j<p&&notSeen;j++)for(let i=0;i<j;i++){
   const C=(j-i)*inv[mod(P[j]-P[i],p)]%p;
   if(C&&first[C]===p){first[C]=j;notSeen--;}
   checked++;
 }
 return [first.slice(1).reduce((a,b)=>Math.max(a,b),0),checked];
}
function bestFor(p,ind=true){
 let m=0,hs=[],rootsTested=0,pairs=0;
 for(let h of roots(p)){
  let [n,t]=window(p,h);
  if(ind){let [r,c]=independentWindow(p,h);ck(n===r);pairs+=c;}
  rootsTested++;
  if(n>m){m=n;hs=[];}
  if(n===m)hs.push([h,t]);
 }
 return {p,m,hs,rootsTested,pairs,lb:p*(p-1)+m+1};
}
function classes(p,h,t,N){
 const A=Array.from({length:p},()=>[]);let power=pow(h,t,p);
 for(let i=0;i<N;i++){A[mod(i-power,p)].push(i+1);power=power*h%p;}
 return A;
}
function verify(A,N,sums=false){
 let seen=new Uint8Array(N+1);
 for(let c of A){
  const used=new Set();
  for(let i=0;i<c.length;i++){
    ck(c[i]>0&&c[i]<=N&&!seen[c[i]]++);
    for(let j=sums?i:i+1;j<c.length;j++){
      const d=sums?c[j]+c[i]:c[j]-c[i];ck(!used.has(d));used.add(d);
    }
  }
 }
 ck(seen.slice(1).every(x=>x===1));
}
function boundary(p,h,t,target,maxNodes=250000){
 const v=p*(p-1), A=classes(p,h,t,v),F=Array.from({length:p},()=>new Uint8Array(v+target)),extra=target-v;
 for(let j=0;j<p;j++)for(let a of A[j])for(let b of A[j])if(a>b)F[j][a-b]=1;
 const dom=Array.from({length:extra},(_,i)=>A.flatMap((C,j)=>C.every(a=>!F[j][v+i+1-a])?[j]:[]));
 const assignment=new Int32Array(extra).fill(-1);
 let nodes=0;
 function dfs(remaining){
  if(!remaining)return true;
  if(++nodes>maxNodes)return null;
  let bi=-1,B;
  for(let i=0;i<extra;i++)if(assignment[i]===-1){
    const x=v+i+1,C=[];
    for(const j of dom[i]){
     const D=A[j].map(a=>Math.abs(x-a));
     if(D.every(d=>!F[j][d])&&new Set(D).size===D.length)C.push([j,D]);
    }
    if(!C.length)return false;
    if(bi<0||C.length<B.length){bi=i;B=C;}
  }
  for(const [j,D] of B){
   assignment[bi]=j;A[j].push(v+bi+1);for(const d of D)F[j][d]=1;
   let r=dfs(remaining-1);
   if(r!==false)return r;
   for(const d of D)F[j][d]=0;A[j].pop();assignment[bi]=-1;
  }
  return false;
 }
 let r=dfs(extra);
 if(r===true){for(const x of A)x.sort((x,y)=>x-y);verify(A,target,true);}
 return {r,assignment:r===true?Array.from(assignment):null,nodes,domains:dom.map(x=>x.length)};
}

function forcedAudit(p,m){
 const q=p-1,v=p*q;
 let checks=0,probes=0,rootCount=0,exceptions=[],maxDomain=0;
 for(const h of roots(p)){
  rootCount++;
  const P=Array.from({length:q},(_,i)=>pow(h,i,p)),log=new Int32Array(p);
  for(let i=0;i<q;i++)log[P[i]]=i;
  const inv=new Int32Array(p); inv[1]=1;for(let i=2;i<p;i++)inv[i]=p-Math.floor(p/i)*inv[p%i]%p;
  const U=P.map(z=>inv[mod(z-1,p)]);
  let c=1;
  for(let t=0;t<q;t++,c=c*h%p){
   const positions=Array.from({length:p},()=>new Int32Array(q));
   for(let b=0;b<p;b++)for(let e=0;e<q;e++)positions[b][e]=e+q*mod(e-b-c*P[e],p);
   for(let i=0;i<=m;i++){
    const canonical=mod(i-c*P[i%q],p);let domains=1;
    for(let b=0;b<p;b++)if(b!==canonical){
     let blocked=false;
     for(let e=0;e<q;e++){
       let d=mod(i-e,q);if(!d)continue;
       const Y=positions[b][e],D=v+i-Y,r=mod(D,p);if(!r)continue;
       const W=log[r*U[d]%p*inv[c]%p];
       probes++;
       if(positions[b][(W+d)%q]-positions[b][W]===D){blocked=true;break;}
     }
     checks++;
     if(!blocked){if(exceptions.length<8)exceptions.push([h,t,i,b]);domains++;}
    }
    maxDomain=Math.max(maxDomain,domains);
   }
  }
 }
 return {p,m,checks,probes,rootCount,exceptions,maxDomain};
}

function literalScores(p,h,t,N){
 const A=classes(p,h,t,N), D=new Int32Array(N+1), S=new Int32Array(2*N+1), seen=new Uint8Array(N+1);
 let pairs=0;
 for(let j=0;j<A.length;j++){
  const C=A[j],mark=j+1;
  for(let i=0;i<C.length;i++){
    ck(C[i]>0&&C[i]<=N&&!seen[C[i]]++);
    for(let k=i;k<C.length;k++){
     const x=C[i]+C[k];ck(S[x]!==mark);S[x]=mark;
     if(i!==k){const y=C[k]-C[i];ck(D[y]!==mark);D[y]=mark;}
     pairs++;
    }
  }
 }
 ck(seen.slice(1).every(x=>x===1));return pairs;
}
function makeReport(){
 const R=Array.from({length:350},(_,i)=>i).filter(p=>p>=3&&prime(p)).map(p=>bestFor(p));
 const fresh=R.filter(x=>x.p>67&&x.p!==257);
 const bound=fresh.map(o=>[o.p,o.m,o.lb,o.hs[0],literalScores(o.p,...o.hs[0],o.lb-1)]);
 const audits=R.filter(x=>x.p<=79).map(({p,m})=>forcedAudit(p,m));
 for(const x of audits)if(x.p>=17)ck(x.maxDomain===1);
 const expected=[2,3,5,7,7,8,9,12,13,14,15,19,16,18,24,21,22,27];
 ck(R.filter(x=>x.p<=67).every((x,i)=>x.m===expected[i]));
 return {rows:R,bounds:bound,audits};
}

function smallBoundary(){
 const out=[];
 for(const p of [3,5,7,11,13]){
  const {m}=bestFor(p,false),v=p*(p-1);
  let largest=m,cert=null,checks=0,maxNodes=0;
  for(let n=v+m+1;;n++){
   let found=false;
   inner: for(const h of roots(p))for(let t=0;t<p-1;t++){
    const z=boundary(p,h,t,n);checks++;maxNodes=Math.max(maxNodes,z.nodes);
    ck(z.r!==null);
    if(z.r){largest=n-v;cert={h,t,n,assignment:z.assignment};found=true;break inner;}
   }
   if(!found)break;
  }
  out.push({p,m,largest,cert,checks,maxNodes});
 }
 return out;
}
function directForcedControl(){
 let trials=0;
 for(const p of [17,19]){
  const m=bestFor(p,false).m,v=p*(p-1);
  for(const h of roots(p))for(let t=0;t<p-1;t++){
   const C=classes(p,h,t,v),D=C.map(A=>new Set(A.flatMap(a=>A.filter(b=>b<a).map(b=>a-b))));
   const colors=classes(p,h,t,v+m+1);
   for(let x=v+1;x<=v+m+1;x++){
    let normal=colors.findIndex(A=>A.includes(x));
    for(let b=0;b<p;b++)if(b!==normal){ck(C[b].some(y=>D[b].has(x-y)));trials++;}
   }
  }
 }
 return trials;
}

function replay(){return {...makeReport(),small:smallBoundary(),directBoundaryPlacements:directForcedControl()};}
if(typeof require!=='undefined'&&require.main===module) console.log(JSON.stringify(replay(),null,2));
