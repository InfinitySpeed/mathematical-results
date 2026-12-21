'use strict';
// Node.js, no dependencies. Dominant residue DP and all positive square bases through six rows.
function run(){

function det(A){let a=A.map(r=>r.slice()),D=1,s=1;for(let i=0;i<a.length-1;i++){let p=i;while(p<a.length&&!a[p][i])p++;if(p===a.length)return 0;if(p!==i){[a[i],a[p]]=[a[p],a[i]];s=-s;}for(let j=i+1;j<a.length;j++)for(let k=i+1;k<a.length;k++){const v=a[j][k]*a[i][i]-a[j][i]*a[i][k];if(v%D)throw Error('Bareiss');a[j][k]=v/D;}D=a[i][i];}return s*a.at(-1).at(-1);}
function dot(a,b){return a.reduce((s,z,i)=>s+z*b[i],0);}
function approach(rows){
 const n=rows.length,A=rows.map(m=>Array.from({length:n},(_,i)=>(m>>i)&1)),ds=det(A),D=Math.abs(ds);if(!D)return null;
 const J=A.map((r,i)=>r.map((_,j)=>Math.sign(ds)*(-1)**(i+j)*det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))));
 const w=J.map(r=>r.reduce((s,z)=>s+z,0));
 if(w.some(x=>x<=0))return null;
 const gcd=(a,b)=>b?gcd(b,a%b):a;

 const d=D/w.reduce(gcd,D);
 const mod=z=>(z%D+D)%D, key=w=>w.map(mod).join(),zero=Array(n).fill(0);
 const G=[zero], idx=new Map([[key(zero),0]]);
 const gen=Array.from({length:n},(_,j)=>J.map(r=>mod(r[j])));
 for(let i=0;i<G.length;i++)for(const g of gen){const u=G[i].map((x,z)=>mod(x+g[z])),k=key(u);if(!idx.has(k)){idx.set(k,G.length);G.push(u);}}
 if(G.length!==D)throw Error('wrong group order');
 const plus=G.map(w=>G.map(v=>idx.get(key(w.map((x,j)=>x+v[j])))));
 const minus=plus.map(r=>r.indexOf(0)),klass=Array.from({length:d},(_,q)=>idx.get(key(w.map(x=>q*x))));
 const B=Array.from({length:1<<n},(_,b)=>{const a=Array.from({length:n},(_,i)=>b>>i&1),u=J.map(r=>dot(r,a));return {b,u,r:idx.get(key(u))};});
 const out=new Map(),best=[];
 for(let i=0;i<n;i++){
  const W=Array.from({length:D},(_,r)=>B.filter(x=>x.r===r).sort((a,b)=>b.u[i]-a.u[i])[0]);
  const states=Array.from({length:1<<D},()=>new Map());states[1].set(0,{cost:0,L:[]});
  for(let m=1;m<(1<<D);m+=2)for(const [r,a] of states[m]){
   if(r&&klass.includes(r)){const k=Math.floor((a.cost-1)/w[i]),kr=klass.indexOf(r);for(let q=kr;q<=k;q+=d)if(!out.has(q))out.set(q,{rows:rows.slice(),w,D,d,T:a.L,coord:i,maximum:a.cost});}
   for(let z=1;z<D;z++)if(!(m>>minus[z]&1)&&W[z]){
    let M=m;for(let e=0;e<D;e++)if(m>>e&1)M|=1<<plus[e][z];const rr=plus[r][z],c=a.cost+W[z].u[i];
    if(M===m)throw Error('nonincrease');if(c>(states[M].get(rr)?.cost??-Infinity))states[M].set(rr,{cost:c,L:a.L.concat(W[z].b)});
   }
  }
  best.push(w[i]);
 }
 return {out:[...out.values()].length,keys:[...out.keys()].sort((a,b)=>a-b),paths:[...out.entries()],D};
}

function census(n,W,maxD){
 const M=Array.from({length:1<<n},(_,b)=>Array.from({length:n},(_,i)=>(b>>i)&1));
 const got=new Map(),cnt=Array(maxD+1).fill(0),co=[], [g0,g1]=[0,0];let tuples=0,basisTests=0;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 function process(w){if(w.reduce(gcd,0)!==1)return;tuples++;
   const B=Array.from({length:maxD+1},()=>[]);
   for(let z=1;z<M.length;z++){const d=dot(w,M[z]);if(d<=maxD)B[d].push(z);}
   for(let d=2;d<=maxD;d++)if(B[d].length>=n&&w.reduce(gcd,d)===1){
    const L=B[d],S=[];function go(i){if(S.length===n){basisTests++;const Dt=Math.abs(det(S.map(a=>M[a])));if(!Dt)return;if(Dt%d)throw Error('d does not divide determinant');cnt[d]++;
      const p=approach(S);if(!p)throw Error('unexpected rejected basis');
      for(const [k,v] of p.paths){const prev=got.get(k);if(!prev||v.D<prev.D)got.set(k,v);}return;}
     for(let q=i;q<=L.length-(n-S.length);q++){S.push(L[q]);go(q+1);S.pop();}
    }go(0);
   }
 }
 function tuplesGo(min){if(co.length===n){process(co);return;}for(let z=min;z<=W;z++){co.push(z);tuplesGo(z);co.pop();}}
 tuplesGo(1);return {n,tuples,basisTests,cnt,hits:[...got].sort((a,b)=>a[0]-b[0])};
}
return [census(3,1,2),census(4,2,3),census(5,3,5),census(6,5,9)];
}
function runSeven(){

function det(A){let a=A.map(r=>r.slice()),D=1,s=1;for(let i=0;i<a.length-1;i++){let p=i;while(p<a.length&&!a[p][i])p++;if(p===a.length)return 0;if(p!==i){[a[i],a[p]]=[a[p],a[i]];s=-s;}for(let j=i+1;j<a.length;j++)for(let k=i+1;k<a.length;k++){const v=a[j][k]*a[i][i]-a[j][i]*a[i][k];if(v%D)throw Error('Bareiss');a[j][k]=v/D;}D=a[i][i];}return s*a.at(-1).at(-1);}
function dot(a,b){return a.reduce((s,z,i)=>s+z*b[i],0);}
function approach(rows){
 const n=rows.length,A=rows.map(m=>Array.from({length:n},(_,i)=>(m>>i)&1)),ds=det(A),D=Math.abs(ds);if(!D)return null;
 const J=A.map((r,i)=>r.map((_,j)=>Math.sign(ds)*(-1)**(i+j)*det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))));
 const w=J.map(r=>r.reduce((s,z)=>s+z,0));
 if(w.some(x=>x<=0))return null;
 const gcd=(a,b)=>b?gcd(b,a%b):a;

 const d=D/w.reduce(gcd,D);
 const mod=z=>(z%D+D)%D, key=w=>w.map(mod).join(),zero=Array(n).fill(0);
 const G=[zero], idx=new Map([[key(zero),0]]);
 const gen=Array.from({length:n},(_,j)=>J.map(r=>mod(r[j])));
 for(let i=0;i<G.length;i++)for(const g of gen){const u=G[i].map((x,z)=>mod(x+g[z])),k=key(u);if(!idx.has(k)){idx.set(k,G.length);G.push(u);}}
 if(G.length!==D)throw Error('wrong group order');
 const plus=G.map(w=>G.map(v=>idx.get(key(w.map((x,j)=>x+v[j])))));
 const minus=plus.map(r=>r.indexOf(0)),klass=Array.from({length:d},(_,q)=>idx.get(key(w.map(x=>q*x))));
 const B=Array.from({length:1<<n},(_,b)=>{const a=Array.from({length:n},(_,i)=>b>>i&1),u=J.map(r=>dot(r,a));return {b,u,r:idx.get(key(u))};});
 const out=new Map(),best=[];
 for(let i=0;i<n;i++){
  const W=Array.from({length:D},(_,r)=>B.filter(x=>x.r===r).sort((a,b)=>b.u[i]-a.u[i])[0]);
  const states=new Array(1<<D);states[1]=new Map([[0,{cost:0,L:[]}]]);
  for(let m=1;m<(1<<D);m+=2)if(states[m])for(const [r,a] of states[m]){
   if(r&&klass.includes(r)){const k=Math.floor((a.cost-1)/w[i]),kr=klass.indexOf(r);for(let q=kr;q<=k;q+=d)if(!out.has(q))out.set(q,{rows:rows.slice(),w,D,d,T:a.L,coord:i,maximum:a.cost});}
   for(let z=1;z<D;z++)if(!(m>>minus[z]&1)&&W[z]){
    let M=m;for(let e=0;e<D;e++)if(m>>e&1)M|=1<<plus[e][z];const rr=plus[r][z],c=a.cost+W[z].u[i];
    if(M===m)throw Error('nonincrease');if(!states[M])states[M]=new Map();if(c>(states[M].get(rr)?.cost??-Infinity))states[M].set(rr,{cost:c,L:a.L.concat(W[z].b)});
   }
  }
  best.push(w[i]);
 }
 return {out:[...out.values()].length,keys:[...out.keys()].sort((a,b)=>a-b),paths:[...out.entries()],D};
}


const R=[[7,27,43,51,75,125,126],[7,59,91,107,115,125,126],[7,11,51,83,99,125,126],[7,27,43,75,115,125,126],[7,11,61,93,109,115,126],[7,27,61,93,107,115,126],[7,29,43,75,109,115,126],[7,11,29,62,94,109,115],[7,30,45,51,75,110,117]];
return R.map(approach);
}
const result=run();const r=runSeven();
const seven=[...new Set(r.flatMap(x=>x.keys))].sort((a,b)=>a-b);
if(result.at(-1).basisTests!==96801||result.at(-1).hits.length!==41||seven.length!==188)throw Error('wrong census totals');
console.log(JSON.stringify({six:result.map(x=>({...x,hits:x.hits.map(y=>y[0])})),seven},null,2));
