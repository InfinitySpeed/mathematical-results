console.log(JSON.stringify((function(){

const assert=(x,m)=>{if(!x)throw Error(m)};
const ports=[0,1,5,6], powers=x=>x>=4&&(x&(x-1))===0;
function cycles(G){
 const A=[];
 for(let s=0;s<G.length;s++){
 function walk(P,b){
  const u=P.at(-1);
  if(P.length>=3&&G[u].includes(s)&&P[1]<u)A.push(P.slice());
  for(const v of G[u])if(v>s&&!(b>>v&1))walk(P.concat(v),b|1<<v);
 }
 walk([s],1<<s);
 }return A;
}
function graph(n,E){const G=Array.from({length:n},()=>[]);for(const [x,y] of E){G[x].push(y);G[y].push(x);}return G}
const E=[];
for(let i=0;i<5;i++)for(let j=5;j<10;j++)if(!(i<2&&j<7))E.push([i,j]);
let seed=3498432;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0);
function inspect(F,pair){
 const proj=Array.from({length:10},(_,i)=>i);
 proj[pair[0]]=0;proj[pair[1]]=1;
 const H=Array.from({length:10},()=>[]);
 for(let i=0;i<10;i++)for(const j of F[i])if(i<j){
  const x=proj[i],y=proj[j];assert(x!==y&&!H[x].includes(y),"simple quotient");H[x].push(y);H[y].push(x);
 }
 const liftStarts=H.map((r,x)=>r.map(y=>{const z=[];
  for(let i=0;i<10;i++)if(proj[i]===x)for(const j of F[i])if(proj[j]===y)z.push(i);
  assert(z.length===1,"unique edge");return z[0];
 }));
 const seen=new Set(),hits=new Map();
 for(const C of cycles(H)){
  let k=0;for(let i=0;i<C.length;i++){
   const p=C[(i+C.length-1)%C.length],x=C[i],n=C[(i+1)%C.length];
   if(liftStarts[x][H[x].indexOf(p)]!==liftStarts[x][H[x].indexOf(n)])k++;
  }
  assert(k%2===C.length%2,"switch parity");
  if(k===2)hits.set(C.length,(hits.get(C.length)??0)+1);
  seen.add(C.length);
 }
 function paths(a,b){
  const R=[];
  function walk(v,mask,n){
   if(v===b){R.push([mask,n]);return;}
   for(const u of F[v])if(!(mask>>u&1)&&(!ports.includes(u)||u===b))walk(u,mask|1<<u,n+1);
  }
  walk(a,1<<a,0);return R;
 }
 const g=new Map();
 for(const M of [[[0,1],[pair[0],pair[1]]],[[0,pair[1]],[1,pair[0]]]]){
   const A=paths(...M[0]),B=paths(...M[1]);
   for(const [x,a] of A)for(const [y,b] of B)if(!(x&y)){
    const r=a+b;g.set(r,(g.get(r)??0)+1);
   }
 }
 assert(JSON.stringify([...g].sort())===JSON.stringify([...hits].sort()),"literal disjoint paths");
 return {ghost:[...hits.keys()],count:[...hits.values()].reduce((a,b)=>a+b,0),even:[...seen].filter(x=>x%2===0)};
}
let controls=0,ghosts=0,validDeg=0,oneMatch=0,extraEvenOnly=0,first=null;
for(let t=0;t<2700;t++){
 const choices=t<512?E.filter(([x,y],j)=>((t>>(j%9))&1)===1):E.filter(()=>rand()%100<42+t%30);
 const F=graph(10,choices);const good=ports.every(i=>F[i].length===2)&&F.every((a,i)=>ports.includes(i)||a.length>=3);if(good)validDeg++;
 const r=[[5,6],[6,5]].map(p=>inspect(F,p));
 for(const x of r){controls++;ghosts+=x.count;}
 const ok=r.map(x=>!x.ghost.some(powers));
 if(ok[0]!==ok[1])oneMatch++;
 if(r.some((x,i)=>ok[i]&&x.ghost.length)){extraEvenOnly++;if(!first&&good)first={t,E:choices, r};}
}
return {controls,ghosts,validDeg,oneMatch,extraEvenOnly,first};

})()));
