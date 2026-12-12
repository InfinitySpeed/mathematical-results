
function auxCanon(D,lim=23,soft=12000,degree=4){
 let buckets={};
 function canon(A){
  const n=A.length, versus=A.map((m,i)=>Array.from({length:n},(_,j)=>j).filter(j=>m>>j&1));
  const n0=Array.from({length:n},(_,i)=>i);
  function ord(P){
   for(;;){
    let C=Array(n);P.forEach((g,i)=>g.forEach(v=>C[v]=i));
    const Q=[];
    for(const g of P){
     const groups=new Map();
     for(const v of g){
      const h=P.map(()=>0);for(const w of versus[v])h[C[w]]++;
      const k=h.join('.');if(!groups.has(k))groups.set(k,[]);groups.get(k).push(v);
     }
     Q.push(...[...groups.keys()].sort().map(k=>groups.get(k)));
    }
    if(P.length===Q.length)return Q;P=Q;
   }
  }
  let best=null, perm=null;
  function branch(X){
   const P=ord(X);
   let g=P.findIndex(u=>u.length>1);
   if(g<0){
    let z=P.flat(), key=z.map(x=>z.map(v=>A[x]>>v&1).join('')).join('');
    if(best===null||key<best){best=key;perm=z;}
    return;
   }
   for(const v of P[g])branch([...P.slice(0,g),[v],P[g].filter(x=>x!==v),...P.slice(g+1)]);
  }
  // Strong early symmetry break by degree, followed by exact individualization.
  let deg=new Map();for(let i=0;i<n;i++){let d=versus[i].length;if(!deg.has(d))deg.set(d,[]);deg.get(d).push(i);}
  branch([...deg.keys()].sort((a,b)=>a-b).map(k=>deg.get(k)));
  return {key:best,B:perm.map(x=>perm.reduce((s,v,j)=>s|((A[x]>>v&1)<<j),0))};
 }
 let curr=[{A:[2,1],d:0}];if(D>=1)curr.push({A:[0,0],d:1});
 let stats=[],profile={};
 for(let n=2;curr.length&&n<=lim;n++){
  profile[n]=curr.filter(({A})=>A.every(m=>m.toString(2).replaceAll('0','').length<=4)).length;
  stats.push([n,curr.length,Array.from({length:D+1},(_,i)=>curr.filter(x=>x.d===i).length)]);
  if(n>=11) buckets[n]=curr.map(x=>[x.d,x.A]);
  let next=new Map();
  for(const {A,d} of curr){
   const test=(W,j,k)=>{
    if(W.some(i=>A[i].toString(2).replaceAll("0","").length>=degree))return;
    const C=A.slice();let M=0;
    for(const i of W){C[i]|=1<<n;M|=1<<i;}
    C.push(M);const {key,B}=canon(C);
    if(!next.has(key))next.set(key,{A:B,d:d+2-W.length});
   };
   if(d+2<=D)test([]);
   if(d+1<=D)for(let j=0;j<n;j++)test([j]);
   for(let j=0;j<n;j++)for(let k=j+1;k<n;k++){
     if(A[j]&A[k])continue;
     if(n>=7){
      function path(u,vis,l){
         if(l===0)return u===k;
         if(u===k)return false;
         for(let m=A[u]&~vis;m;m&=m-1){let bit=m&-m,v=31-Math.clz32(bit);if(path(v,vis|bit,l-1))return true;}
         return false;
      }
      if(path(j,1<<j,6)||(n>=15&&path(j,1<<j,14)))continue;
     }
     test([j,k]);if(next.size>=soft)return {stats,profile,buckets,cap:true,at:n+1};
   }
  }
  curr=[...next.values()];
 }
 return {stats,profile,buckets,nonempty:curr.length,cap:false,w:curr[0]??null};
}
 console.log(JSON.stringify(auxCanon(Number(process.argv[2]),Number(process.argv[3]),Number(process.argv[4]))));

