// Run with Node.js. No dependencies.
function check(x,message){if(!x)throw Error(message);}
function group(ds){
  const n=ds.reduce((a,b)=>a*b,1);
  const elements=Array.from({length:n},(_,i)=>i);
  const digits=elements.map(y=>ds.map(d=>{const z=y%d;y=Math.floor(y/d);return z;}));
  const add=digits.map(a=>digits.map(b=>ds.reduceRight((s,d,i)=>s*d+(a[i]+b[i])%d,0)));
  const neg=add.map(row=>row.indexOf(0));
  const times=(x,k)=>{let y=0;while(k-->0)y=add[y][x];return y;};
  return {n,elements,add,neg,times};
}
function literal(G,D,R,t){
  const counts=Array(G.n+1).fill(0);
  const scan=(i,p,k)=>{
    if(i===D.length){if(p===R)counts[k]++;return;}
    const x=D[i],s0=1<<x,s1=1<<G.add[x][t];
    if((R&s0)&&!(p&s0))scan(i+1,p|s0,k);
    if((R&s1)&&!(p&s1))scan(i+1,p|s1,k+1);
  };
  scan(0,0,0);return counts;
}
function cycleMethod(G,D,R,t){
  const dn=new Set(D),seen=new Set();let counts=[1];
  for(const start of G.elements)if(!seen.has(start)){
    const C=[];let y=start;
    do{seen.add(y);C.push(y);y=G.add[y][t];}while(y!==start);
    const ways=[];
    for(const seed of [0,1]){
      let m=seed,ones=0,ok=true;
      for(const x of C){
        m+=+dn.has(x)-((R>>x)&1);
        if(m<0||m>+dn.has(x)){ok=false;break;}
        ones+=m;
      }
      if(ok&&m===seed)ways.push(ones);
    }
    const next=Array(G.n+1).fill(0);
    for(const s of ways) for(let j=0;j<counts.length;j++) if(counts[j])next[j+s]+=counts[j];
    counts=next;
  }
  return counts;
}
const configs=[[2],[3],[4],[5],[6],[7],[8],[9],[10],[11],[12],[13],[14],[2,2],[2,2,2],[2,4],[3,3],[2,6],[2,2,3]];
const small=configs.filter(ds=>ds.reduce((a,b)=>a*b,1)<=7);
let coreTests=0, spectra=0, arbitrary=0, balancedFail=0,cosetCounter=null,deltaCounter=null;
const bitcount=m=>{let count=0; for(;m;m&=m-1)count++;return count;};
for(const ds of small){
 const G=group(ds),{n,elements,add}=G, masks=1<<n;
 for(const t of elements.slice(1))for(let P=0;P<masks;P++)for(let R=0;R<masks;R++){
   if(bitcount(P)!==bitcount(R))continue;
   const D=elements.filter(x=>P&(1<<x)),E=elements.filter(x=>R&(1<<x));
   const a=literal(G,D,R,t),b=cycleMethod(G,D,R,t);
   check(a.every((v,i)=>v===b[i]),'arbitrary recurrence mismatch');arbitrary++;
   let delta=0;for(const x of E)delta=add[delta][x];for(const x of D)delta=add[delta][G.neg[x]];
   if(delta===0&&D.length&&!a[0]&&!deltaCounter)deltaCounter={ds,t,D,E,ell:0};
   const cosets=elements.map(x=>Math.min(...elements.map(j=>add[x][G.times(t,j)])));
   if(!cosetCounter&&D.length>=2&&elements.every(y=>D.filter(x=>cosets[x]===y).length===E.filter(x=>cosets[x]===y).length)){
     for(let l=0;l<=D.length;l++)if(G.times(t,l)===delta&&!a[l]){cosetCounter={ds,t,D,E,ell:l};break;}
   }
 }
}
for(const ds of configs){
 const G=group(ds),{n,elements,add,times,neg}=G;
 for(const split of [false,true]){
   if(split&&n<3)continue;
   const spine=split?3:2, lCount=n-spine+1;
   const omitted=Array.from({length:lCount},()=>new Set());
   for(const t of elements.slice(1)){
     const d=elements.slice(1).find(j=>times(t,j)===0)??n;
     const H=Array.from({length:d},(_,j)=>times(t,j));
     for(const b of split?elements.filter(x=>x&&x!==t):[-1]){
       const D=elements.filter(x=>x&&x!==t&&x!==b);
       const core=split?[b,add[b][t]]:[t];
       const forbidden=core.reduce((p,x)=>p|1<<x,0);
       for(const color of elements){
         if(core.includes(color))continue;
         const R=((1<<n)-1) & ~(forbidden|1<<color);
         const a=literal(G,D,R,t), z=cycleMethod(G,D,R,t);
         check(a.every((v,i)=>v===z[i]),'core recurrence mismatch');
         for(let l=0;l<lCount;l++){
           const rem=l%d,q=Math.floor(l/d),good=split?
              (rem<=d-3&&b===H[d-1-rem]&&color===t):
              (rem<=d-2&&color===neg[times(t,rem)]);
           let expected=0;
           if(good){expected=1;for(let i=1;i<=q;i++)expected=expected*(n/d-i)/i;}
           check(a[l]===Math.round(expected),'short-spine formula mismatch');coreTests++;
           if(a[l]) for(const u of elements)omitted[l].add(add[color][add[u][u]]);
         }
       }
     }
   }
   for(let l=0;l<lCount;l++){
     const m=omitted[l]; spectra++;
     if(ds.length!==1)continue;
     const target=n%2?elements:elements.filter(c=>split
       ? c%2||(l%(n/2)<=n/2-3)
       : (c%2===l%2)||(l%2===1&&l!==n/2-1));
     check(target.length===m.size&&target.every(x=>m.has(x)),'cyclic spectrum mismatch');
     if(!m.has(0))balancedFail++;
   }
 }
}
let length3Tests=0, cyclicZeroBarriers=0, jcDisagreements=[];
function choose(n,k){if(k<0||k>n||n<0)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n+1-i)/i;return Math.round(a);}
for(const ds of configs.filter(ds=>ds.reduce((a,b)=>a*b,1)<=12)){
 const G=group(ds),{n,elements,add,times,neg}=G;
 if(n<4)continue;
 const observed=Array.from({length:n-3},()=>new Set());
 for(const t of elements.slice(1)){
   const d=elements.slice(1).find(j=>times(t,j)===0)??n;
   const H=new Set(Array.from({length:d},(_,j)=>times(t,j)));
   const ncos=n/d;
   const external=elements.filter(x=>!H.has(add[x][x])).length/d;
   const table=Array.from({length:n-3},()=>Array(n).fill(0));
   for(const b of elements.filter(x=>x&&x!==t))for(const y of elements.filter(x=>x&&x!==t&&x!==b)){
     const core=[b,add[b][y],add[y][t]];
     if(new Set(core).size!==3)continue;
     const D=elements.filter(x=>x&&x!==t&&x!==b&&x!==y);
     const used=core.reduce((p,x)=>p|1<<x,0);
     for(const c of elements)if(!(used&(1<<c))){
       const R=((1<<n)-1)&~(used|(1<<c));
       const a=literal(G,D,R,t);
       for(let l=0;l<a.length&&l<table.length;l++)table[l][c]+=a[l];
     }
   }
   for(let l=0;l<=n-4;l++){
     const r=(l+1)%d,q=Math.floor((l+1)/d),c0=neg[times(t,r)];
     const ext=d*external*choose(ncos-3,q-1);
     const inside=Math.max(0,Math.min(d-r-2,r))*choose(ncos-1,q);
     for(const c of elements){
       const expected=r===d-1?0:c===t?ext:c===c0?ext+inside:0;
       check(table[l][c]===expected,JSON.stringify({ds,t,l,c,expected,actual:table[l][c]}));
       length3Tests++;
       if(expected)for(const a of elements)observed[l].add(add[c][add[a][a]]);
     }
   }
 }
 const exponent=Math.max(...elements.slice(1).map(t=>elements.slice(1).find(j=>times(t,j)===0)??n));
 for(let l=0;l<=n-4;l++){
   if(ds.length===1&&!observed[l].has(0))cyclicZeroBarriers++;
   const k=n-4-l,prime=exponent>1&&Array.from({length:Math.max(0,exponent-2)},(_,i)=>i+2).every(p=>exponent%p);
   const quoted=k%exponent!==((exponent-2)%exponent)&&(!prime||k!==exponent-3&&l!==exponent-3);
   if(quoted!==!!observed[l].size)jcDisagreements.push({ds,k,l,exponent,quoted,observed:[...observed[l]]});
 }
}
console.log(JSON.stringify({length3Tests,cyclicZeroBarriers,jcDisagreements,arbitrary,coreTests,spectra,balancedFail,deltaCounter,cosetCounter}));
