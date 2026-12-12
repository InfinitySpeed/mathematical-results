import {readFileSync} from "node:fs";

const mod=x=>(x%6+6)%6;
const vec=(...pairs)=>Array.from({length:15},(_,j)=>mod(pairs.filter(t=>t[0]===j).reduce((a,t)=>a+t[1],0)));
const local=[[1,1,1,4],...Array.from({length:3},()=>[0,0,0,1])];
for(let j=0;j<3;j++)for(let k=0;k<5;k++)local.push(Array.from({length:4},(_,i)=>+(i===j)+(i===3&&k>=2?1:0)));
const reach=new Map();
for(let m=0;m<2**19;m++){
 let a=[0,0,0,0];
 for(let q=0;q<19;q++)if(m&(1<<q))for(let j=0;j<4;j++)a[j]+=local[q][j];
 let k=a.map(mod).join("");
 if(m&&k==="0000")throw Error("local counterexample");
 reach.set(k,(reach.get(k)??0)+1);
}
const F=[3,7,11,12,13];
const high=[vec([14,1],...F.map(i=>[i,-1]))];
for(let i=0;i<3;i++){
 for(let j=0;j<2;j++)high.push(vec([14,1],[4*i+j,-1],[4*i+j+1,1],[4*i+3,-1],...(i<2?[[12+i,3]]:[])));
 if(i<2)for(let k=0;k<2;k++)high.push(vec([14,1],[12+i,2]));
}
let candidates=0,survivors=[0,0,0,0,0],bad=0;let solutions=[];
for(let m=1;m<(1<<high.length);m++){
 let z=Array(15).fill(0);
 for(let i=0;i<high.length;i++)if(m&(1<<i))for(let j=0;j<15;j++)z[j]+=high[i][j];
 if(z[14]%6)continue;candidates++;
 if(mod(-z[12])>4)continue;survivors[0]++;
 if(mod(-z[13])>4)continue;survivors[1]++;
 let inside=true;
 for(let i=0;i<3;i++)if(!reach.has(z.slice(4*i,4*i+4).map(x=>mod(-x)).join(""))){inside=false;break;}else survivors[2+i]++;
 if(inside)bad++;
}
if(bad)throw Error(""+bad);

const assert=(x,msg="assert")=>{if(!x)throw Error(msg);};
function determinant(M){
 const A=M.map(a=>a.map(BigInt));let d=1n,sign=1n;
 for(let k=0;k<14;k++){
  const p=A.findIndex((a,i)=>i>=k&&a[k]!==0n);
  assert(p>=0);
  if(p!==k){[A[p],A[k]]=[A[k],A[p]];sign=-sign;}
  for(let i=k+1;i<15;i++)for(let j=k+1;j<15;j++){
   let x=A[i][j]*A[k][k]-A[i][k]*A[k][j];assert(x%d===0n);
   A[i][j]=x/d;
  }
  d=A[k][k];
  for(let i=k+1;i<15;i++)A[i][k]=0n;
 }
 return sign*A[14][14];
}
function key(v){return JSON.stringify(v.slice().sort((a,b)=>a[0]-b[0]));}
function validate(g){
 const {n,m,ty,E,part,w,coords,G,M,rooted,extras,q}=g;
 assert(n===part.length&&m===E.length&&m>5*n&&q===coords.length&&extras<=2);
 const det=determinant(M);assert(det%2n!==0n&&det%3n!==0n);
 const W=[], tMask=new Set();
 for(const x of coords){
  assert(new Set(x).size===15);
  for(let i=0;i<15;i++){
   const j=x[i];
   if(rooted&&i===12){assert(j===0);continue;}
   assert(!tMask.has(j)&&j!==w);
   tMask.add(j);
  }
 }
 if(rooted){assert(M[12].every((x,j)=>x===+(j===12))&&q<=5);tMask.add(0);}
 tMask.add(w);
 const deg=Array(n).fill(0), uniq=new Set();
 for(const e of E){let [a,b]=e;
  assert(a!==b&&a>=0&&b>=0&&a<n&&b<n);
  const k=[a,b].sort((a,b)=>a-b).join(",");
  assert(ty==="multi"||!uniq.has(k));uniq.add(k);
  if(ty==="bip")assert(part[a]!==part[b]);
  deg[a]++;deg[b]++;
 }
 const blocks=new Map();const insideSeen=new Set();let p=0;
 for(const {at,end,inside,input,group} of G){
  assert(p===at&&at<end&&end<=m);p=end;
  for(let v of inside){assert(!insideSeen.has(v)&&!tMask.has(v)&&deg[v]===6);insideSeen.add(v);}
  const IV=new Set(inside),neighbors=new Map(inside.map(v=>[v,[]])), support=new Map();
  for(let i=at;i<end;i++){
   let [a,b]=E[i];assert([a,b].every(v=>IV.has(v)||tMask.has(v)));
   if(IV.has(a)&&IV.has(b)){neighbors.get(a).push(b);neighbors.get(b).push(a);}
   if(inside.length)assert(IV.has(a)||IV.has(b));
   for(let v of [a,b])if(tMask.has(v))support.set(v,(support.get(v)??0)+1);
  }
  if(inside.length){
   const todo=[inside[0]],reach=new Set(todo);
   for(let v of todo)for(let y of neighbors.get(v))if(!reach.has(y)){reach.add(y);todo.push(y);}
   assert(reach.size===IV.size);
  }else assert(end-at===1);
  if(group!=="aux")support.delete(w);
  const signed=[...support].map(([v,d])=>[v,d%6]).filter(([,d])=>d);
  assert(key(signed)===key(input),"word mismatch");
  (blocks.get(group)??(blocks.set(group,[]),blocks.get(group))).push(key(input));
 }
 assert(insideSeen.size+tMask.size===n&&p===m);
 const reference=[];
 for(let i=0;i<3;i++) for(let a of local)reference.push(vec(...a.map((x,j)=>[4*i+j,x])));
 for(let i of [12,13])for(let j=0;j<4;j++)reference.push(vec([i,1]));
 reference.push(...high);
 assert(reference.length===76);
 for(let j=0;j<q;j++){
  const expect=[];
  for(const a of reference){
   if(rooted&&a[12]===1&&a.reduce((s,x)=>s+x,0)===1)continue;
   const z=coords[j].flatMap((t,i)=>{
    const y=mod(a.reduce((s,a,k)=>s+a*M[k][i],0));
    return y?[[t,y]]:[];
   });
   expect.push(key(z));
  }
  assert(JSON.stringify(expect.sort())===JSON.stringify(blocks.get(j).sort()));
 }
 const rootTerms=blocks.get("starter")??[];
 assert(rootTerms.length===(rooted?5-q:0)&&rootTerms.every(x=>x===key([[0,1]])));
 const reserved=blocks.get("aux")??[];
 assert(reserved.length===extras&&reserved.every(x=>x===key([[w,4]])));
 // In every activated rooted copy the surviving root residue is exactly one:
 // otherwise zero or 2..5 can be cancelled by zero to four of the deleted F1 terms.
 // Hence after all ordinary coordinate rows vanish, every ordinary occurrence
 // is absent: <=5 nonzero contributions at the common root, all equal one.
 // For separate copies all original 15-coordinate rows vanish and seed zero-freeness applies.
 // Each independent auxiliary contribution is four, and their count is <=2.
 return {ty,n,m,excess:m-5*n,det:String(det),gadgets:G.length};
}

const data=JSON.parse(readFileSync(process.argv[2]??0,"utf8"));
const cert=JSON.parse(readFileSync(new URL("./certificate.json",import.meta.url),"utf8"));
assert(JSON.stringify(Object.keys(data))===JSON.stringify(Object.keys(cert.cases)));
assert(survivors.at(-1)===0&&reach.size===1289&&candidates===462);
const all=[];
for(const [name,g] of Object.entries(data)){
 const w=cert.cases[name];
 assert(w.n===g.n&&w.m===g.m&&w.ty===g.ty&&w.rooted===g.rooted&&w.extras===g.extras&&JSON.stringify(w.M)===JSON.stringify(g.M));
 all.push(validate(g));
}
assert(JSON.stringify(all)===JSON.stringify(cert.verified));
console.log(JSON.stringify({literal_local_subsets:2**19,distinct_local_sums:reach.size,outer_subsets_with_u_cancel:candidates,stage_survivors:survivors,graphs:all},null,2));
