"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};


const pop=x=>{let s=0;while(x){s++;x&=x-1;}return s;};
const parity=x=>pop(x)&1;
const block=f=>Array.from({length:16},(_,i)=>+f(i>>2,i&3)<<i).reduce((a,b)=>a|b,0);
const rows=Array.from({length:4},(_,i)=>block((r,c)=>r===i)),cols=Array.from({length:4},(_,i)=>block((r,c)=>c===i));
const xor=(a,b)=>a^b;
const crosses=rows.flatMap(r=>cols.map(c=>r^c));
const span=A=>{let S=new Set([0]);for(const x of A)for(const y of [...S])S.add(x^y);return S;};
const C6=span(crosses),octads=[...C6].filter(x=>pop(x)===8),C5=span(octads);

assert(C6.size===64&&C5.size===32&&octads.length===30,'binary codes');
assert(crosses.every(x=>pop(x)===6&&!C5.has(x))&&span(crosses).size===64,'cross rank');


function perms(v){
 if(!v.length)return [[]];
 return v.flatMap((x,i)=>perms(v.filter((_,j)=>i!==j)).map(t=>[x,...t]));
}
const A=perms([0,1,2,3]), SUPPORT=Array.from({length:16},(_,i)=>
 Array.from({length:16},(_,j)=>j).filter(j=>(i>>2===j>>2)!==((i&3)===(j&3))));
function witness(m){
 for(let q=1;q<65535;q++)if((q^m^65535)>0&&(q^m^65535)<65535)return [q,q^m^65535];
 throw Error("not realized");
}
function census(){
 const seen=new Uint8Array(65536), acts=[];
 for(let a of A)for(let b of A)for(let s of [0,1])
 acts.push(Array.from({length:16},(_,i)=>1<<(s?4*b[i&3]+a[i>>2]:4*a[i>>2]+b[i&3])));
 const representatives=[];
 for(let m=0;m<65536;m++)if(!seen[m]){
  let size=0;
  for(const image of acts){
   let q=0;for(let i=0;i<16;i++)if(m&(1<<i))q|=image[i];
   if(!seen[q]){seen[q]=1;size++;}
  }
  representatives.push([m,size]);
 }
 assert(representatives.reduce((s,[,q])=>s+q,0)===65536,"orbit counts");
 return representatives;
}
function invariants(m){
 const D=Array.from({length:16},()=>new Array(16).fill(0));
 for(let S=0;S<16;S++)if(m&(1<<S))
  for(let i of SUPPORT[S])for(let j of SUPPORT[S])D[i][j]++;
 const hist=D.map((r,i)=>r[i]).sort((a,b)=>a-b);
 const I=Array.from({length:16},(_,i)=>D[i][i]);
 const joint={};
 for(let i=0;i<16;i++)for(let j=i+1;j<16;j++){
  const a=Math.min(I[i],I[j]),b=Math.max(I[i],I[j]),h=a+','+b;
  // Only aggregated moment statistics are asserted invariant, not individual entries.
  joint[h]=(joint[h]||0)+D[i][j]*D[i][j];
 }
 const trace=Array(17).fill(0n);
 let T=D.map(r=>r.map(BigInt));
 for(let n=1;n<=16;n++){
  let t=T.reduce((x,r,i)=>x+r[i],0n);
  for(let i=0;i<16;i++)for(let j=i+1;j<16;j++)t+=BigInt(2*D[i][j])**BigInt(n);
  trace[n]=t;
  if(n<16)T=T.map(r=>r.map((_,j)=>r.reduce((x,w,k)=>x+w*BigInt(D[k][j]),0n)));
 }
 // Trace through 16 is an invariant, not a complete characteristic polynomial in dimension 136.
 return [String(pop(m)),hist.join(),JSON.stringify(Object.entries(joint).sort()),trace.slice(1).join()];
}
function classify(){
 const rows=census().map(([m,orbitSize])=>({m,orbitSize,signature:invariants(m),witness:witness(m)}));
 const counts=[1,2,3,4].map(t=>new Set(rows.map(y=>y.signature.slice(0,t).join(';'))).size);
 return {rows,counts};
}

const V=Array.from({length:16},()=>Array(16).fill(-1)),tri=[],where=[],edge=[],pins=new Set;
for(let a=0;a<16;a++)for(let i=0;i<16;i++)if(!(crosses[a]>>i&1)){
 const c=crosses[a],L=octads.filter(e=>pop(e&c)===4&&e>>i&1).map(e=>c&~e);
 let reach=1<<(31-Math.clz32(c));for(let j=0;j<6;j++)for(const p of L)if(p&reach)reach|=p;
 assert(pop(reach)===3&&L.length===6&&L.every(p=>pop(p&reach)!==1),"two triangles");
 V[a][i]=tri.length;tri.push(reach);where.push([a,i]);
}
function map(a,b,i){
 const j=crosses[a]&crosses[b],u=V[a][i],m=tri[u],rev=(m&j)!==j;
 const t=(rev?crosses[a]^m:m)&~j;
 assert(pop(t)===1,"solitary mate");return [31-Math.clz32(t),u,+rev];
}
for(let a=0;a<16;a++)for(let b=a+1;b<16;b++){
 const x=crosses[a]&~crosses[b],y=crosses[b]&~crosses[a];
 for(let i=0;i<16;i++)if(y>>i&1){
  const [j,u,p]=map(a,b,i),[i2,v,q]=map(b,a,j);
  if(i===i2)edge.push([u,v,p,q]);else pins.add(u);
 }
 for(let j=0;j<16;j++)if(x>>j&1){
  const [i,v]=map(b,a,j),[j2]=map(a,b,i);if(j!==j2)pins.add(v);
 }
}
function groups(E,nn=160){
 const adj=Array.from({length:nn},()=>[]);
 for(let z=0;z<E.length;z++){const [u,v]=E[z];adj[u].push([v,z]);adj[v].push([u,z]);}
 let seen=new Set,G=[];
 for(let i=0;i<nn;i++)if(!seen.has(i)){
  let t=[i];seen.add(i);
  for(let j=0;j<t.length;j++)for(const [v] of adj[t[j]])if(!seen.has(v)){seen.add(v);t.push(v);}
  G.push(t);
 }
 return {adj,G};
}
const crossG=groups(edge);

const E=[],P=new Set;
for(let lat=0;lat<2;lat++){
 for(const [u,v,p,q] of edge){
  E.push([u+160*lat,v+160*lat,(p?1n<<BigInt(where[u][0]+16*lat):0n)^(q?1n<<BigInt(where[v][0]+16*lat):0n)^1n<<32n]);
 }
}
for(let e of octads){
 const lists=[];
 for(let a=0;a<16;a++)if(pop(e&crosses[a])===4)for(let lat=0;lat<2;lat++){
  const map=new Map(),J=e&crosses[a],K=e&~crosses[a];
  for(let i=0;i<16;i++)if(K>>i&1){
   const u=V[a][i],A=tri[u],rev=(A&J)!==A,B=rev?A^crosses[a]:A;
   assert((B&J)===B&&pop(B)===3,"unique contained triangle");
   let T=B|1<<i, W=T^e, flip=T>W,key=Math.min(T,W);
   assert(!map.has(key),"unique Fourier terms");
   map.set(key,[u+160*lat,(rev?1n<<BigInt(a+16*lat):0n) ^ (Boolean(lat)^flip?1n<<32n:0n)]);
  }
  lists.push(map);
 }
 let base=lists[0];
 for(const m of lists.slice(1))for(const j of new Set([...base.keys(),...m.keys()])){
   const a=base.get(j),b=m.get(j);
   if(a&&b)E.push([a[0],b[0],a[1]^b[1]]);
   else P.add((a??b)[0]);
 }
}
const GG=groups(E,320);
function rowSystem(rows){
 const piv=new Map;
 for(let a of rows){
  for(let i=0;i<32&&a;i++)if(a>>BigInt(i)&1n){
   if(piv.has(i))a^=piv.get(i);
   else{piv.set(i,a);a=0n;break;}
  }
  if(a) return {bad:true,r:piv.size,rows:[...piv.values()]};
 }
 return {bad:false,r:piv.size,rows:[...piv.values()]};
}
const comps=[];
for(const g of GG.G){
 const lab=new Map([[g[0],0n]]), rows=[],Q=[g[0]];
 for(let i=0;i<Q.length;i++){
  const u=Q[i], l=lab.get(u);
  for(const [v,z] of GG.adj[u]){
   const w=l^E[z][2];
   if(lab.has(v))rows.push(w^lab.get(v));
   else{Q.push(v);lab.set(v,w);}
  }
 }
 comps.push({size:g.length,pins:g.filter(x=>P.has(x)).length,...rowSystem(rows)});
}

let eqchecked=0;
for(const e of octads)for(let i=0;i<16;i++)if(!(e>>i&1)){
 const split=octads.filter(f=>pop(f&e)===4&&f>>i&1).map(f=>e&~f);
 assert(split.length===14,"14 partner octads");
 let even=false;
 for(let T=e;;T=(T-1)&e){if(split.every(j=>pop(j&T)%2))even=true;if(!T)break;}
 assert(!even,"no equator horizontal character");eqchecked++;
 // Alternate certificate: solve for an odd RHS, independently of character enumeration.
 const B=Array(17).fill(0);let inconsistent=false;
 for(let a of split){
  a|=65536;
  for(let j=0;j<16&&a;j++)if(a>>j&1){if(B[j])a^=B[j];else{B[j]=a;a=0;}}
  if(a===65536)inconsistent=true;
 }
 assert(inconsistent,"equator odd affine system inconsistent");
}
assert(eqchecked===240,"equator case count");
for(const e of octads){
 assert(crosses.filter(x=>pop(x&e)===4).length===8,"cross-octad partner counts");
 for(let i=0;i<16;i++)if(e>>i&1)assert(crosses.filter(x=>pop(x&e)===4&&x>>i&1).length===4,"octad stress");
 for(let i=0;i<16;i++)if(e>>i&1)assert(octads.filter(f=>pop(f&e)===4&&f>>i&1).length===14,"horizontal equator stress");
}
for(const c of crosses)for(let i=0;i<16;i++)if(c>>i&1)
 assert(octads.filter(e=>pop(e&c)===4&&e>>i&1).length===10,"cross stress");
for(let i=0;i<16;i++){
 const Q=crosses.filter(x=>x>>i&1),T=new Set([Q[0]]);
 for(let j=0;j<Q.length;j++)for(const a of Q)if(!T.has(a)&&[...T].some(b=>pop(a&b)===2))T.add(a);
 assert(T.size===6,"consistent root linear parts");
}
assert(edge.length===480&&pins.size===0&&E.length===2760&&P.size===0,"edge totals");
assert(comps.length===10&&comps.every(x=>x.size===32&&x.bad),"all beta components refuted");
const targets=new Set();
for(const g0 of GG.G){
 const D=new Map();
 for(const a0 of g0)for(const [b,z] of GG.adj[a0])if(a0<b){
  const k=a0+","+b;if(!D.has(k))D.set(k,new Set);D.get(k).add(E[z][2]);}
 let bad=0;
 for(const d of D.values())for(const x of d)if(d.has(x^(1n<<32n)))bad++;
 assert(bad>0,"independent direct two-edge contradiction");
 targets.add(bad);
}
const M=classify();
assert(M.rows.length===192&&M.counts.join()==="17,63,69,69","moment census");
for(const a of M.rows){
 const [p,q]=a.witness;assert(p>0&&p<65535&&q>0&&q<65535&&((p^q^65535)===a.m),"both mixed");
}
console.log(JSON.stringify({equatorCases:eqchecked,parameters:32,crossEdges:edge.length,allEdges:E.length,components:comps.length,directOppositeEdgeCounts:[...targets].sort((a,b)=>a-b),matchMaskOrbits:M.rows.length,distinguishable:M.counts}));

const sup=Array.from({length:16},(_,i)=>i);
const incidence=(W,n)=>sup.map(i=>W.filter(w=>w>>i&1).length*(n-2));
assert(incidence(octads,8).every(x=>x===90),"extension octad certificate");
assert(incidence(crosses,6).every(x=>x===24)&&crosses.length*6*2===192,"extension latitude certificate");
for(let i=0;i<16;i++)for(let j=i+1;j<16;j++)assert(octads.some(e=>(e>>i&1)&&(e>>j&1)),"extension pairs");
console.log("extension: opposite signs of height velocity forced by 90 and 24,192");
