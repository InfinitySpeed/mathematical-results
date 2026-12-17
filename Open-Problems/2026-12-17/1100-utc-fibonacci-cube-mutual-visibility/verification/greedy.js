const text=x=>console.log(JSON.stringify(x));

function host(n){
 const ok=x=>x>=0&&x<1<<n&&!(x&(x<<1));
 const V=Array.from({length:1<<n},(_,i)=>i).filter(ok);
 const A=Array.from({length:1<<n},(_,x)=>Array.from({length:n},(_,i)=>x^(1<<i)).filter(ok));
 const pc=x=>{let c=0;while(x){c++;x&=x-1;}return c;};
 const h=Array.from({length:1<<n},(_,x)=>pc(x));
 let F=new Uint8Array(1<<n), D=new Uint32Array(1<<n),tick=0;
 function visible(a,b,mode){
  if(h[a^b]<=1)return true;let t=++tick;
  if(mode===0){
   function dfs(x){
    if(x===b)return true;if(D[x]===t)return false;D[x]=t;
    for(const y of A[x])if(h[y^b]<h[x^b]&&(y===b||!F[y])&&dfs(y))return true;
    return false;
   }
   return dfs(a);
  }
  let q=[a];D[a]=t;
  for(let i=0;i<q.length;i++)for(const y of A[q[i]])if(h[y^b]<h[q[i]^b]&&D[y]!==t){
   if(y===b)return true;if(!F[y]){D[y]=t;q.push(y);}
  }
  return false;
 }
 function check(L,R,mode,cross){
  F.fill(0);for(const x of L)F[x]=1;for(const x of R)F[x]=1;
  if(cross){for(const x of L)for(const y of R)if(!visible(x,y,mode))return false;}
  else{const W=L.concat(R);for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++)if(!visible(W[i],W[j],mode))return false;}
  return true;
 }
 return {V,check};
}
const G=Array.from({length:10},(_,i)=>host(i));
function go(mode,maxN,cap){
 const UB=[1,2,2],C=new Map,log=[];
 function arrays(n,k){
  if(k<0||k>G[n].V.length||UB[n]!==undefined&&k>UB[n])return [];
  const key=[n,k].join();if(C.has(key))return C.get(key);
  let O=[],tries=0;
  if(n<=2){
   const V=G[n].V;
   for(let m=0;m<1<<V.length;m++){
    const L=V.filter((_,i)=>m>>i&1);
    if(L.length===k&&G[n].check(L,[],mode,false))O.push(L);
   }
  }else{
   const lm=mode?0:1, rm=mode?1<<(n-1):1;
   for(let i=0;i<=k;i++){
    if(i>UB[n-1]||k-i>UB[n-2])continue;
    const A=arrays(n-1,i).map(a=>a.map(v=>mode?v:v*2)),B=arrays(n-2,k-i).map(a=>a.map(v=>mode?v+rm:4*v+rm));
    tries+=A.length*B.length;
    if(tries>cap)throw Error('cap '+key+' '+tries);
    for(const a of A)for(const b of B)if(G[n].check(a,b,mode,true))O.push(a.concat(b).sort((a,b)=>a-b));
   }
  }
  C.set(key,O);log.push([n,k,tries,O.length]);return O;
 }
 let w=[];
 for(let n=3;n<=maxN;n++){
  let r,k=UB[n-1]+UB[n-2];
  try{while(!(r=arrays(n,k)).length)k--;
   UB[n]=k;w[n]=r;text({mode,n,k,count:r.length,w:r[0],tries:log.filter(a=>a[0]===n&&a[1]>=k)});
  }catch(e){text({mode,n,k,blocked:String(e),tried:log.filter(a=>a[0]===n&&a[1]>=k)});break;}
 }
 return {UB,w,log};
}

let X=123987664,G8=G[8];
const r=n=>{X=(Math.imul(X,1664525)+1013904223)>>>0;return Number(BigInt(X)*BigInt(n)>>32n);};
function perm(V){V=V.slice();for(let i=V.length-1;i>0;i--){let j=r(i+1);[V[i],V[j]]=[V[j],V[i]];}return V;}
const base=[0,9,17,18,21,34,36,37,41,42,68,69,72,74,81,82,84].map(v=>2*v);
let best=G8.V.filter(x=>x.toString(2).replaceAll('0','').length===2);
for(let i=0;i<240;i++){
 const start=i<40?base.slice():i<80?base.filter(()=>r(7)>0):i<120?best.filter(()=>r(7)>0):[];
 let z=start;
 for(const x of perm(G8.V))if(!z.includes(x)&&G8.check(z,[x],0,false))z.push(x);
 if(z.length>best.length)best=z.slice().sort((x,y)=>x-y);
}
if(!G8.check(best,[],1,false))throw Error('witness');
text({best,rank:best.length});
