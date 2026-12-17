"use strict";
const assert=(x,msg="assertion")=>{if(!x)throw Error(msg)};
const K=(m,n)=>({n:m+n,e:Array.from({length:m*n},(_,i)=>[Math.floor(i/n),m+i%n])});
const P=(m,k)=>({n:2*m,e:Array.from({length:m},(_,i)=>[[i,(i+1)%m],[i,i+m],[i+m,m+(i+k)%m]]).flat()});
const mk=(g,i)=>({n:g.n,e:g.e.filter((_,j)=>i!==j),ports:g.e[i]});
const A=mk(K(3,3),0), B=mk(P(4,1),0), C=mk(P(5,2),1), D=mk(P(6,1),1);
const N=(n,E)=>{const a=Array.from({length:n},()=>[]);for(const [u,v] of E){a[u].push(v);a[v].push(u)}return a};
const count=x=>{let n=0;while(x){x&=x-1;n++}return n};
const tab1=g=>Array.from({length:16},(_,s)=>{
 const [u,v]=g.ports, [[l,r],[a,b]]=[[s>>3&1,s>>2&1],[s>>1&1,s&1]];
 const adj=N(g.n,g.e); let best=[99,0];
 for(let m=0;m<1<<g.n;m++) {
  if((m>>u&1)!==a||(m>>v&1)!==b||count(m)>=best[0])continue;
  if(adj.every((row,i)=>row.reduce((p,j)=>p+(m>>j&1),i===u?l:i===v?r:0)>=1+(m>>i&1)))best=[count(m),m];
 }return best;});
const tab2=g=>{const ans=Array(16).fill(99),[u,v]=g.ports;
 for(let m=0;m<1<<g.n;m++){
  const S=Array.from({length:g.n},(_,i)=>m>>i&1),T=S.map(x=>1+x);
  for(const [i,j] of g.e){T[i]-=S[j];T[j]-=S[i]}
  if(T.some((d,i)=>d>(i===u||i===v?1:0)))continue;
  for(let i=0;i<4;i++)if(T[u]<=(i>>1)&&T[v]<=(i&1)){const j=4*i+2*S[u]+S[v];ans[j]=Math.min(ans[j],S.reduce((a,b)=>a+b));}
 }return ans;};
let signatures=0; const table=new Map();
for(const g of [A,B,C,D,...[[5,2],[6,1],[7,2],[8,2],[9,2],[7,3],[8,3]].flatMap(([m,k])=>[0,1,2].map(j=>mk(P(m,k),j)))]) {
 const T=tab1(g), U=tab2(g);assert(T.every(([x],i)=>x===U[i]));signatures+=16;
 assert(T[0][0]+T[1][0]+T[2][0]<=2*g.n);table.set(g,T);
}
assert(table.get(A).map(x=>x[0]).join()==="4,4,4,6,4,4,4,5,4,4,4,5,4,4,4,4");
let random=191680001;const rng=n=>{random=(Math.imul(random,1664525)+1013904223)>>>0;return random%n};
const check=(g,chains)=>{
 const adj=N(g.n,g.e), inc=Array.from({length:g.n},()=>[]);
 const blocks=[]; const E=[]; let nv=g.n, bound3=0, baseline=0;
g.e.forEach(([u,v],i)=>{
 let last=u;const chain=chains[i];
 for(let j=0;j<chain.length;j++){
  const h=chain[j],base=nv;nv+=h.n;const T=table.get(h);
  for(const [x,y] of h.e)E.push([base+x,base+y]);const [x,y]=h.ports;
  E.push([last,base+x]);last=base+y;
  if(j===0)inc[u].push([blocks.length,2,T[2][0]-T[0][0]]);
  if(j===chain.length-1)inc[v].push([blocks.length,1,T[1][0]-T[0][0]]);
  bound3+=3*T[0][0];baseline+=T[0][0];blocks.push({T,base,h});
 }E.push([last,v]);});
 bound3+=inc.flat().reduce((s,z)=>s+z[2],0);
 let best=99, chosen=null;const tags=Array(blocks.length).fill(0);
 function visit(i,cost){if(cost>=best)return;if(i===g.n){best=cost;chosen=tags.slice();return;}for(const [b,s,w] of inc[i])if(!tags[b]){tags[b]=s;visit(i+1,cost+w);tags[b]=0}}
 visit(0,0);assert(chosen&&3*(baseline+best)<=bound3);
 const S=Array(nv).fill(0);
 blocks.forEach(({T,base,h},i)=>{const mask=T[chosen[i]][1];for(let j=0;j<h.n;j++)S[base+j]=mask>>j&1});
 const G=N(nv,E);assert(G.every((row,i)=>new Set(row).size===3&&row.length===3&&row.every(u=>!G[u].some(v=>row.includes(v)))&&row.reduce((p,j)=>p+S[j],0)>=1+S[i]));
 assert(S.reduce((a,b)=>a+b)===best+baseline && 3*(best+baseline)<=2*nv);
 return [baseline+best,nv];
};
let graphs=0;const k4={n:4,e:[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]};
for(const g of [k4,K(3,3),P(4,1),P(5,2),P(6,1)]){
 const pure=check(g,g.e.map(()=>[A]));assert(pure[0]===4*g.e.length);graphs++;
 for(let i=0;i<128;i++){check(g,g.e.map(()=>Array.from({length:1+rng(4)},()=>[A,B,C,D][rng(4)])));graphs++;}
}
for(let m=4;m<=60;m++){
 const g=P(m,1);const t=mk(g,0),[u,v]=t.ports;
 for(const j of [null,u,v]){
  const mask=Array.from({length:2*m},(_,i)=>i>=m);
  if(j!==null){mask[j]=true;mask[(j+(j===u?m-1:1))%m]=true;}
  assert(N(t.n,t.e).every((row,i)=>row.filter(x=>mask[x]).length>=1+Number(mask[i])));
 }
}
console.log({signature_cells:signatures,constructed_graphs:graphs,shore_witnesses:171});
