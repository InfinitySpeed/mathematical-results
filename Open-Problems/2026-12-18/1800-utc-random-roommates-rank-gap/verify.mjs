// Run with Node.js: node verify.mjs. Deterministic finite controls, not the asymptotic proof.
let seed=170801119;
function random(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;}
const assert=(b,m)=>{if(!b)throw Error(m);};
const graph=n=>Array.from({length:n},()=>new Set());
function link(g,u,v){g[u].add(v);g[v].add(u);}
function paths(g,u,v,L){
  function f(x,d,seen){if(x===v)return 1;if(!d)return 0;let c=0;for(const y of g[x])if(!seen.has(y)){seen.add(y);c+=f(y,d-1,seen);seen.delete(y);}return c;}
  return f(u,L,new Set([u]));
}
function clusters(g,U){
  const id=new Map();for(const u of U)if(!id.has(u)){const z=[u];id.set(u,u);for(let i=0;i<z.length;i++)for(const v of U)if(!id.has(v)&&paths(g,z[i],v,4)){id.set(v,u);z.push(v);}}return id;
}
function privateDonor(g,u,d,U){
  for(const v of U){if(v===u)continue;if(d===v||g[d].has(v))return false;for(const z of g[d])if(z!==u&&g[z].has(v))return false;}
  return true;
}
function privateIndependent(g,u,d,U){
  const banned=new Set(U.filter(v=>v!==u));let row=[d];const seen=new Set([u,d]);
  for(let k=0;k<3;k++){if(row.some(x=>banned.has(x)))return false;const z=[];for(const x of row)for(const y of g[x])if(!seen.has(y)){seen.add(y);z.push(y);}row=z;}return true;
}
function perfect(G,S){
  if(!S.length)return [];
  const [u,...rest]=S;for(const v of rest)if(G[u].has(v)){const p=perfect(G,rest.filter(w=>w!==v));if(p)return [[u,v],...p];}return null;
}
function rankCheck(r,M,t){
  const pi=Array(r.length).fill(-1);for(const [u,v] of M){assert(pi[u]===-1&&pi[v]===-1,'not disjoint');pi[u]=v;pi[v]=u;}
  assert(pi.every(x=>x>=0),'not complete');
  for(let u=0;u<r.length;u++)for(let v=u+1;v<r.length;v++)
    assert(Math.min(r[u][pi[u]]-r[u][v],r[v][pi[v]]-r[v][u])<t,'blocking pair');
}
let pathTests=0, choices=0, damage=0, stable=0, nontrivial=0, tutte=0;
for(let trial=0;trial<1500;trial++){
  const n=18,g=graph(n);
  for(let v=1;v<n;v++)if(random()<.93)link(g,v,Math.floor(random()*v));
  const U=Array.from({length:n},(_,u)=>u).filter(()=>random()<.22);
  const cl=clusters(g,U), ds=new Map();
  for(const u of U)for(const d of g[u]){
    const ok=privateDonor(g,u,d,U);assert(ok===privateIndependent(g,u,d,U),'path checker mismatch');pathTests++;
    if(ok&&!ds.has(u))ds.set(u,d);
  }
  const vals=[...ds.values()];assert(new Set(vals).size===vals.length,'overlap');
  for(const v of vals)for(const w of vals)assert(!g[v].has(w),'donor conflict');
  choices+=vals.length;
  for(let v=0;v<n;v++)if(!U.includes(v)&&!vals.includes(v)){
    const charges=U.filter(u=>g[v].has(u)||(ds.has(u)&&g[v].has(ds.get(u))));
    assert(new Set(charges.map(u=>cl.get(u))).size<=1,'mixed damage');
    const damageCount=[...g[v]].filter(x=>U.includes(x)||vals.includes(x)).length;
    assert(damageCount===charges.length,'double charge on a tree');damage++;
  }
}
for(let trial=0;trial<2400;trial++){
  const n=trial%2?14:12, H=graph(n),F=graph(n);
  const a=Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v?2:random()));
  const p=.42,P=.53;
  const ranks=a.map((row,u)=>{const r=Array(n).fill(0);row.map((x,v)=>[x,v]).filter(z=>z[1]!==u).sort((x,y)=>x[0]-y[0]).forEach((z,j)=>r[z[1]]=j+1);return r;});
  const t=Math.max(1,...a.map(row=>row.filter(x=>x<=p).length));
  const R=Math.max(...a.map(row=>row.filter(x=>x<=P).length));
  for(let u=0;u<n;u++)for(let v=0;v<u;v++){
    if(a[u][v]<=p&&a[v][u]<=p)link(H,u,v);
    if(ranks[u][v]<=R&&ranks[v][u]<=R)link(F,u,v);
  }
  const U=Array.from({length:n},(_,u)=>u).filter(u=>H[u].size<1);
  if(!U.length||U.length>3)continue;
  const out=[];let fail=false;
  for(const u of U){
    // Here we only require S to cover potential donor conflicts. Use all possible
    // rank-R conflicts directly, even when the score threshold would be looser.
    let d=-1;for(let v=0;v<n;v++)if(!U.includes(v)&&!out.some(e=>e[1]===v||F[e[1]].has(v))
       &&a[u][v]<=p&&a[v][u]<=P){d=v;break;}
    if(d<0){fail=true;break;}out.push([u,d]);
  }
  if(fail)continue;
  const rest=Array.from({length:n},(_,u)=>u).filter(u=>!out.some(e=>e.includes(u)));
  const M=perfect(H,rest);if(!M)continue;
  rankCheck(ranks,[...out,...M],t);stable++;if(!perfect(H,Array.from({length:n},(_,u)=>u)))nontrivial++;
}
{
  // Four-cycle counterexample to dropping donor privacy.
  const g=graph(4);link(g,0,1);link(g,1,2);link(g,2,3);link(g,3,0);
  assert(!privateDonor(g,0,1,[0,3])&&!privateIndependent(g,0,1,[0,3]),'private essential');
  // Fit the wrong cutoff in an exact rank profile: donors can block.
  const r=[[0,1,2,3],[2,0,1,3],[3,1,0,2],[2,3,1,0]];
  assert(Math.min(r[1][0]-r[1][2],r[2][3]-r[2][1])===1,'blocking witness');
}
function pc(x){let k=0;while(x){x&=x-1;k++;}return k;}
for(let trial=0;trial<160;trial++){
  const n=14,G=graph(n);for(let u=0;u<n;u++)for(let v=0;v<u;v++)if(random()<(.86+.10*(trial%5)/4))link(G,u,v);
  const all=(1<<n)-1,b=G.map(row=>[...row].reduce((s,v)=>s|(1<<v),0));
  let ok=true;
  for(let X=1;X<=all&&ok;X++)if(pc(X)<=2){
    let nb=0;for(let u=0;u<n;u++)if((X>>u)&1)nb|=b[u];
    if(pc(nb&~X)<2*pc(X)||(pc(X)===2&&pc(all&~(X|nb))>=2))ok=false;
  }
  if(!ok)continue;
  for(let X=0;X<=all;X++){
    let keep=all&~X,odd=0;
    while(keep){let A=keep&-keep,W=A;while(W){let z=W&-W;W^=z;const adj=b[31-Math.clz32(z)]&keep&~A;A|=adj;W|=adj;}keep&=~A;odd+=pc(A)%2;}
    assert(odd<=pc(X),'Tutte failure');
  }
  assert(perfect(G,Array.from({length:n},(_,u)=>u))!==null,'matching search');tutte++;
}
console.log(JSON.stringify({pathTests,choices,damage,stable,nontrivial,negativeWitnesses:1,tutte,subsets:tutte*(1<<14)}));
