// Run with Node.js. Independent literal grid/path checks plus small combinatorial audits.
const assert=require("node:assert/strict");
const key=a=>a.join(",");
const add=(a,b)=>a.map((x,i)=>x+b[i]);
function stencil(d) {
  const z=Array(d).fill(0);
  const E=Array.from({length:2*d},(_,i)=>z.map((_,j)=>j===i>>1?(i%2?1:-1):0));
  const map=new Map();
  function use(v){map.set(key(v),v);}
  // Literal support from the two transported identities, for all sign choices.
  const shift=(v,w)=>add(v,w);
  const star=v=>[v,...E.map(e=>shift(v,e))].forEach(use);
  star(z);
  for(const a of E.slice(0,2)) for(const b of E.slice(2,4)){
    star(a);star(b);
    for(const [v,t] of [[z,a],[z,b],[a,b.map(x=>-x)],[b,a.map(x=>-x)]]){
      const w=shift(v,t.map(x=>-x));
      use(w);
      for(const e of E) if(!e.some((x,i)=>x&&t[i])) use(shift(w,e));
    }
  }
  return {E,map};
}
let stencils=0,unions=0,budgetChecks=0,affine=0,formula=0;
for(let d=3;d<=100;d++){
 const {E,map}=stencil(d), S=[...map.values()], t=d*(36*d-48)+4*d+9;
 // The theorem uses a fixed superset of mechanically extracted supports.
 const bound=v=>{
   const tail=v.slice(2).reduce((s,x)=>s+Math.abs(x),0);
   return tail===1?Math.abs(v[0])<=1&&Math.abs(v[1])<=1:
     tail===0&&Math.abs(v[0])<=2&&Math.abs(v[1])<=2&&Math.abs(v[0])+Math.abs(v[1])<=3;
 };
 assert(S.every(bound));
 const full=[];
 for(let a=-2;a<=2;a++) for(let b=-2;b<=2;b++){
   const v=[a,b,...Array(d-2).fill(0)];
   if(bound(v))full.push(v);
   for(const e of E.slice(4)) if(bound(add(v,e)))full.push(add(v,e));
 }
 assert.equal(full.length,18*d-15);
 const h=new Set(full.map(key));
 for(let j=0;j<E.length;j++) {
   const union=full.length+full.filter(v=>!h.has(key(add(v,E[j])))).length;
   assert.equal(union,j<4?24*d-22:36*d-48);unions++;
 }
 for(const n of [t,t+1,t+100,2*t,10*t]) {
   const N=BigInt(n),D=BigInt(d),U=36n*D-48n;
   const candidates=(N-6n)**2n*(N-4n)**(D-2n);
   const capacity=U*(D*N**(D-1n)+(2n**(D-1n))*D*(N-2n));
   assert(candidates>capacity);budgetChecks++;
 }
 stencils++;
}
function grid(sizes) {
 let X=[[]];for(const n of sizes)X=X.flatMap(v=>Array.from({length:n},(_,i)=>[...v,i]));
 const loc=new Map(X.map((v,i)=>[key(v),i]));
 const A=X.map(v=>v.flatMap((_,k)=>[-1,1].map(s=>loc.get(key(v.map((x,j)=>x+(j===k?s:0))))).filter(x=>x!==undefined)));
 const P=[];
 for(let v=0;v<X.length;v++)for(const w of A[v])for(const x of A[w])if(x!==v)for(const y of A[x])if(y!==w&&y!==v)P.push([v,w,x,y]);
 return {X,A,P};
}
function star(g,c) {
 return g.A.every((z,i)=>z.every(j=>c[i]!==c[j]))&&!g.P.some(([a,b,c0,d])=>c[a]===c[c0]&&c[b]===c[d]);
}
function predicted(n,w,m){
 const cls=new Map();
 for(let i=0;i<n.length;i++){if(w[i]===0)return false;const k=Math.min(w[i],m-w[i]);cls.set(k,[...(cls.get(k)||[]),n[i]]);}
 return [...cls].every(([k,s])=>2*k===m?s.length===1&&s[0]<=3:s.length===1||s.length===2&&s.every(x=>x===2));
}
for(let d=1;d<=3;d++){
 const walk=n=>{
  if(n.length<d){for(const x of [2,3,4])walk([...n,x]);return;}
  const g=grid(n),A=n.filter(x=>x>=3).length,B=d-A,S=A+Math.ceil(B/2);
  const target=2*S+Number(!(n.includes(3)||B%2));let first=0;
  for(let m=2;m<=2*d+2;m++){
   let found=false;
   const loop=w=>{
    if(w.length<d){for(let i=0;i<m;i++)loop([...w,i]);return;}
    const valid=star(g,g.X.map(v=>v.reduce((s,x,k)=>s+x*w[k],0)%m));
    assert.equal(valid,predicted(n,w,m));found||=valid;affine++;
   };loop([]);
   if(found&&!first)first=m;
  }
  assert.equal(first,target);formula++;
 };walk([]);
}
console.log(JSON.stringify({stencils,unions,budgetChecks,affine,formula}));

function groupCheck(){
 let assignments=0,profiles=0;
 for(const mods of [[2,2],[2,2,2],[2,4],[2,3],[2,2,3],[3,3]]){
  const q=mods.reduce((a,b)=>a*b);
  const elements=grid(mods).X, neg=v=>v.map((x,j)=>(mods[j]-x)%mods[j]);
  const I=elements.filter(v=>v.some(Boolean)&&key(v)===key(neg(v))).length;
  for(let d=1;d<=3;d++){
   const walk=n=>{
    if(n.length<d){for(const x of [2,3,4])walk([...n,x]);return;}
    const g=grid(n),l3=n.filter(x=>x===3).length,l4=n.filter(x=>x>=4).length,b=n.filter(x=>x===2).length;
    const x=Math.min(l3,I), y=Math.min(b,I-x), want=l4+l3-x+Math.ceil((b-y)/2)<=(q-1-I)/2;
    let found=false;
    const choose=w=>{
     if(w.length===d){
      const c=g.X.map(v=>key(mods.map((m,j)=>v.reduce((s,x,k)=>s+x*w[k][j],0)%m)));
      found=found||star(g,c); assignments++;return;
     }
     for(const v of elements.slice(1))choose([...w,v]);
    };choose([]);assert.equal(found,want);profiles++;
   };walk([]);
  }
 }
 return {assignments,profiles};
}
console.log(JSON.stringify(groupCheck()));
