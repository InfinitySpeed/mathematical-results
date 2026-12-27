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
 return {UB,w,log,arrays};
}

const WITNESS=[0,9,18,21,34,36,37,41,42,68,69,72,74,81,82,84,133,136,138,144,145,148,161,162,164,168];

function fullBFS(n,L){
 const V=Array.from({length:1<<n},(_,i)=>i).filter(x=>!(x&(x<<1)));
 const adj=new Map(V.map(v=>[v,V.filter(w=>v!==w&&((v^w)&((v^w)-1))===0)]));
 let checks=0;
 function dist(a,b,F){const W=new Map([[a,0]]),Q=[a];for(let i=0;i<Q.length;i++){
    const x=Q[i];if(x===b)return W.get(x);
    for(const y of adj.get(x))if(!W.has(y)&&!F.has(y)){W.set(y,W.get(x)+1);Q.push(y);}
 }return Infinity;}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
  const a=L[i],b=L[j],F=new Set(L.filter((_,t)=>t!==i&&t!==j));
  if(dist(a,b,new Set)!==dist(a,b,F))throw Error('literal BFS');checks++;
 }
 return checks;
}
const a=go(0,7,300000),b=go(1,7,300000);
function canon(z){return z.map(l=>l.join()).sort().join(';');}
const W=a.arrays(7,17),U=b.arrays(7,17);
if(a.UB[7]!==17||b.UB[7]!==17||W.length!==2||canon(W)!==canon(U)||a.arrays(8,28).length||b.arrays(8,28).length)throw Error('agreement');
const Y=WITNESS;
if(Y.length!==26||new Set(Y).size!==26)throw Error('size');
text({optima:W,checks:[...W.map(w=>fullBFS(7,w)),fullBFS(8,Y)]});
