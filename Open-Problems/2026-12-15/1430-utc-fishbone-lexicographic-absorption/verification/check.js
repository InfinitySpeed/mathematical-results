console.log(JSON.stringify((function(){

const assert=(x,m)=>{if(!x)throw Error(m)};
let state=5311333;const rand=n=>(state=(Math.imul(state,1664525)+1013904223)|0,(state>>>0)%n);
const sum=a=>a.reduce((x,y)=>x+y,0);
function trial(mode){
 const n=4+rand(7), Q=Array.from({length:n},()=>Array(n).fill(false));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rand(5)<2)Q[i][j]=true;
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)Q[i][j]||=(Q[i][k]&&Q[k][j]);
 const cmp=(i,j)=>i===j||Q[i][j]||Q[j][i];
 const inf=Array.from({length:n},()=>rand(4)<2);inf[0]=true;
 const sel=[];
 for(let i=0;i<n;i++)if(inf[i]&&sel.every(j=>cmp(i,j)))sel.push(i);
 const R=[], off=[];
 for(let i=0;i<n;i++)if(!sel.includes(i))(sel.every(j=>cmp(i,j))?R:off).push(i);
 assert(R.every(i=>!inf[i]),"maximal infinite-index chain");
 const z=Array.from({length:n},()=>1+rand(7));
 const points=[];let cells=[],sp=[];
 for(const a of sel){const S=Array.from({length:1+sum(off.map(i=>z[i]))},(_,j)=>{
   const p={a,t:j,r:0},q={a,t:j,r:1};points.push(p,q);const b=[p,q];cells.push(b);sp.push(p);return b;
 });}
 const le=(x,y)=>x.a===y.a?(x.t<y.t||x.t===y.t&&x.r===y.r):Q[x.a][y.a];
 const lt=(x,y)=>x!==y&&le(x,y);
 const RC=R.flatMap(a=>Array.from({length:z[a]},(_,t)=>({a,t,r:0})));
 points.push(...RC);
 // Literal maximum-chain DP and heights in the finite residual.

 const len=[], prev=[];
 for(const [j,x] of RC.entries()){
   let best=0,p=-1;
   for(let i=0;i<j;i++)if(lt(RC[i],x)&&len[i]>best){best=len[i];p=i;}
   len.push(best+1);prev.push(p);
 }
 if(RC.length){
  const max=Math.max(...len), bins=Array.from({length:max},()=>[]);
  for(let i=0;i<RC.length;i++)bins[len[i]-1].push(RC[i]);
  let j=len.indexOf(max);while(j>=0){sp.push(RC[j]);j=prev[j];}
  cells.push(...bins);
 }
 for(const i of off)for(let t=0;t<z[i];t++){
   const p={a:i,t,r:0};points.push(p);
   const bucket=cells.find(c=>c.length===2&&sel.includes(c[0].a)&&!cmp(c[0].a,i));
   assert(bucket,"available bin");bucket.push(p);
 }
 if(mode===1)cells.reverse();
 const lens=[];
 for(const c of cells){
   assert(c.filter(x=>sp.includes(x)).length===1,"spine hits exactly once");
   for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++)assert(!le(c[i],c[j])&&!le(c[j],c[i]),"literal comparability");
   lens.push(c.length);
 }
 for(let i=0;i<sp.length;i++)for(let j=i+1;j<sp.length;j++)assert(le(sp[i],sp[j])||le(sp[j],sp[i]),"chain");
 assert(new Set(cells.flat()).size===points.length&&sum(lens)===points.length,"partition");
 return [points.length,cells.length,off.length,R.length];
}
let totals=[0,0,0,0],N=800;
for(let i=0;i<N;i++){const x=trial(i%2);totals=totals.map((v,j)=>v+x[j]);}
return {trials:N,totals};

})()));
