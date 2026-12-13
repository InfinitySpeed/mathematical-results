import {readFileSync} from "node:fs";

const assert=(x,msg="assert")=>{if(!x)throw Error(msg);};
const mod=x=>(x%6+6)%6, range=n=>Array.from({length:n},(_,i)=>i);
const vec=(...p)=>{let a=range(15).fill(0);for(let [x,y] of p)a[x]=mod(a[x]+y);return a;};
const I=range(15).map(i=>vec([i,1])), ids=[3,7,11], F=[12,13], u=14;
function seed(){
 const A=[], H=[vec([u,1],...[...ids,...F].map(i=>[i,-1]))];
 for(let i=0;i<3;i++){
  const t=4*i,f=t+3;
  A.push(vec([t,1],[t+1,1],[t+2,1],[f,4]),...range(3).map(()=>I[f]));
  for(let j=t;j<t+3;j++){A.push(I[j],I[j]);for(let k=0;k<3;k++)A.push(vec([j,1],[f,1]));}
  for(let j=t;j<t+2;j++)H.push(vec([u,1],[j,-1],[j+1,1],[f,-1],...(i<2?[[12+i,3]]:[])));
  if(i<2)H.push(vec([u,1],[12+i,2]),vec([u,1],[12+i,2]));
 }
 for(let x of F)A.push(...range(4).map(()=>I[x]));
 return {A,H,S:[...A,...H]};
}
const {A,H,S}=seed();
const tr=(a,M)=>{let z=range(15).fill(0);for(let i=0;i<15;i++)if(a[i])for(let j=0;j<15;j++)z[j]+=a[i]*M[i][j];return z.map(mod);};
function rank(M,p){
 M=M.map(a=>a.map(x=>x%p));let r=0;
 for(let j=0;j<15;j++){
  let b=M.findIndex((a,k)=>k>=r&&a[j]);if(b<0)continue;
  [M[r],M[b]]=[M[b],M[r]];
  let z=M[r][j]===1?1:2; M[r]=M[r].map(x=>x*z%p);
  for(let k=r+1;k<15;k++){z=M[k][j];if(z)M[k]=M[k].map((x,j)=>(x+(p-z)*M[r][j])%p);}
  r++;
 }
 return r;
}
function multi(a) {const w=a.reduce((s,x)=>s+x,0);return w===1||(w===2&&Math.max(...a)===1)?0:Math.max(1,Math.floor((w+1)/4));}
function spec(a,t,nt){
 const W=a.reduce((s,x)=>s+x,0), mx=Math.max(...a);
 for(let i=t==="bip"?0:1;i<100;i++){
  let s=t==="bip"?6*i+1:i, b=t==="bip"?5*i+1:s, d=t==="bip"?24*i+6:4*s+2;
  if(d<W||mx>b)continue;let aux=(d-W)%6, m=(d-W-aux)/6;
  if(aux>b)continue;
  if(a.reduce((s,x)=>s+Math.floor((b-x)/6),0)+(nt-a.length)*Math.floor(b/6)>=m)return [s,b,d,aux,m];
 }
 throw Error("no construction");
}
const bound=(Q,t,nt)=>Q.reduce((s,a)=>s+(t==="multi"?multi(a):spec(a,t,nt)[0]),0);
function search(){
 let st=19302612;
 const rand=n=>{st^=st<<13;st^=st>>>17;st^=st<<5;return (st>>>0)%n};
 function uniform(L,w){L=L.slice();for(let i=0;i<w;i++){let j=i+rand(L.length-i);[L[i],L[j]]=[L[j],L[i]];}return L.slice(0,w);}
 let winner={}, ledger=[];
 for(let rooted of [false,true]){
 const all=range(15), free=all.filter(x=>!ids.includes(x)&&(!rooted||x!==12));
 for(let ep of ['555','556','566','666','455','445','444','355','557'])
 for(let ff of [4,5,6])for(let uw of [2,5])for(let ov of [false,true]){
  let upper={}, good=0;
  for(let i=0;i<48;i++){
   let M=I.slice();
   for(let j of free){
    let w=j===14?uw:F.includes(j)?ff:Number(ep[Math.floor(j/4)]);
    const O=(ov&&j<12)?all.filter(x=>x!==ids[Math.floor(j/4)]&&(!rooted||x!==12)):free;
    M[j]=vec(...uniform(O,w).map(x=>[x,1]));
   }
   if(rank(M,2)!==15||rank(M,3)!==15)continue;good++;
   let Q=S.filter(x=>!rooted||x[12]!==1||x.some((y,j)=>j!==12&&y)).map(a=>tr(a,M));
   for(let ty of rooted?["simple"]:["simple","bip"]){
    let c=bound(Q,ty,rooted?57:90), key=ty+(rooted?"-rooted":"");
    if(upper[ty]===undefined||c<upper[ty])upper[ty]=c;
    if(!winner[key]||c<winner[key].c)winner[key]={c,M,ep,ff,uw,ov};
   }
  }
  ledger.push({rooted,ep,ff,uw,ov,good,upper});
 }
 }
 let m0=null,mhist={};
 for(let a=0;a<6**5;a++){
   let d=[...ids,...F].map((j,i)=>[j,(a/6**i|0)%6]);let M=I.slice();M[u]=vec([u,1],...d);
   let c=bound(H.map(x=>tr(x,M)),"multi",60)+bound(A,"multi",60);
   mhist[c]=(mhist[c]??0)+1;
   if(!m0||c<m0.c)m0={c,M,d};
 }
 winner.multi=m0;
 return {winner,ledger,mhist};
}

function build(ty,M,rooted,extras){
 let q=6-extras;
 assert(!rooted||q<=5);
 const r=rooted?1+14*q:15*q, w=r, term=range(r);
 let E=[],G=[],part=range(r+1).fill(0);
 function newv(side=1){part.push(side);return part.length-1;}
 function edge(a,b){assert(a!==b);E.push([a,b]);}
 let coords=range(q).map(j=>range(15).map(i=>rooted?(i===12?0:1+14*j+(i<12?i:i-1)):15*j+i));
 function link(a,add){
  const ds=add.slice(), n=ds.length, loads=range(n).fill(0), proposed=[];
  for(let [terminal,count] of a){
   const smallest=range(n).sort((a,b)=>loads[a]-loads[b]||a-b).slice(0,count);
   assert(count<=n);for(let j of smallest){proposed.push([terminal,j]);loads[j]++;}
  }
  let permutation=range(n).sort((a,b)=>loads[a]-loads[b]||a-b);
  let desired=range(n).sort((a,b)=>ds[a][1]-ds[b][1]||a-b);
  let r=range(n);
  for(let i=0;i<n;i++){assert(loads[permutation[i]]===ds[desired[i]][1]);r[permutation[i]]=ds[desired[i]][0];}
  for(let [j,i] of proposed)edge(j,r[i]);
 }
 function path(s){
  const inside=range(s).map(()=>newv());
  for(let i=1;i<s;i++)edge(inside[i-1],inside[i]);
  return inside.map((x,j)=>[x,s===1?6:(j===0||j===s-1?5:4)]);
 }
 function btree(s){
  const sideA=range((s-1)/6).map(()=>newv(0)), ready=[];
  if(!sideA.length)return {inside:[newv(1)],rows:[[part.length-1,6]]};
  for(let j=1;j<sideA.length;j++){
    const v=newv(1);edge(v,sideA[j-1]);edge(v,sideA[j]);ready.push([v,4]);
  }
  for(let [j,x] of sideA.entries())for(let k=0;k<6-+(j>0)-+(j+1<sideA.length);k++){
    const v=newv(1);edge(v,x);ready.push([v,5]);
  }
  return {inside:[...sideA,...ready.map(([x])=>x)],rows:ready};
 }
 function occurrence(v,group,type=ty){
  const at=E.length, input=v.map(([j,x])=>[j,x]), inside0=part.length;
  const weight=v.reduce((s,[j,x])=>s+x,0), xx=v.map(([j,x])=>x);
  if(type==="multi"){
   const s=multi(xx);
   if(!s){const z=v.map(([j])=>j);while(z.length<2)z.push(w);edge(...z);}
   else{
    const rows=path(s);
    const ext=v.flatMap(([j,x])=>range(x).map(()=>j));while(ext.length<4*s+2)ext.push(w);
    let at=0;for(let [z,d] of rows)for(let k=0;k<d;k++)edge(z,ext[at++]);
    assert(at===ext.length);
   }
  } else {
   const [s,b,d,aux,m]=spec(xx,type,r);
   const vmap=new Map(v), map=new Map();
   let remaining=m;
   for(let j of term){const got=vmap.get(j)??0, add=Math.min(remaining,Math.floor((b-got)/6));map.set(j,got+6*add);remaining-=add;}
   assert(!remaining);
   const rows=type==="simple"?path(s):btree(s).rows;
   link([...map,[w,aux]].filter(([,n])=>n),rows);
  }
  G.push({at,end:E.length,inside:Array.from({length:part.length-inside0},(_,i)=>inside0+i),input,group});
 }
 if(rooted)for(let i=0;i<5-q;i++)occurrence([[0,1]],"starter","multi");
 for(let j=0;j<q;j++)for(let a of S){
  if(rooted&&a[12]===1&&a.reduce((s,x)=>s+x,0)===1)continue;
  const b=tr(a,M),v=coords[j].flatMap((t,i)=>b[i]?[[t,b[i]]]:[]);
  occurrence(v,j);
 }
 for(let i=0;i<extras;i++){
  const at=E.length,inside0=part.length;
  if(ty==="multi"){
   const rows=path(2);
   for(let [x,d] of rows)for(let k=0;k<d;k++)edge(x,w);
  } else if(ty==="simple"){
   const rows=path(8);link([...range(5).map(j=>[j,6]),[w,4]],rows);
  } else throw Error("not allowed in bipartite graph");
  G.push({at,end:E.length,inside:Array.from({length:part.length-inside0},(_,i)=>inside0+i),input:[[w,4]],group:"aux"});
 }
 return {ty,M,rooted,extras,q,n:part.length,m:E.length,w,coords,E,G,part};
}

if(process.argv.includes("--search")){console.log(JSON.stringify(search()));}
else{
 const data=JSON.parse(readFileSync(new URL("./certificate.json",import.meta.url),"utf8"));
 const out={};
 for(const [name,x] of Object.entries(data.cases)){
  const g=build(x.ty,x.M,x.rooted,x.extras);
  assert(g.n===x.n&&g.m===x.m);
  out[name]=g;
 }
 console.log(JSON.stringify(out));
}
