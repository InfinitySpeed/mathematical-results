// Run with node verify.js; no dependencies.
function assert(b,msg){if(!b)throw Error(msg)}
function dist(n,E,keep=()=>true){
 const d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
 E.forEach(([a,b,l],i)=>{if(keep(i)) d[a][b]=d[b][a]=Math.min(d[a][b],l)});
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)
   d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
 return d;
}
function brute(n,E,P){
 const d=dist(n,E); let best=Infinity;
 for(let m=0;m<2**E.length;m++){
   let c=0; for(let i=0;i<E.length;i++) if(m>>i&1)c+=E[i][3];
   if(c>=best)continue;
   let h=dist(n,E,i=>!!(m>>i&1));
   if(P.every(([i,j])=>d[i][j]===h[i][j]))best=c;
 }
 return best;
}
function mincut(W,A,F){
 const N=W.length,s=N,t=N+1,M=1+W.reduce((a,b)=>a+Math.abs(b),0);
 const C=Array.from({length:N+2},()=>Array(N+2).fill(0));
 W.forEach((v,i)=>{if(v>0)C[i][t]+=v;else C[s][i]-=v});
 A.forEach(([i,j])=>{C[i][j]+=M});
 F.forEach(([i,v])=>{if(v)C[s][i]+=M;else C[i][t]+=M});
 let flow=0;
 for(;;){
   const par=Array(N+2).fill(-1),q=[s];par[s]=s;
   for(let k=0;k<q.length&&par[t]<0;k++)for(let j=0;j<N+2;j++)
      if(par[j]<0&&C[q[k]][j]>0){par[j]=q[k];q.push(j)}
   if(par[t]<0)return flow>=M?null:new Set(q);
   let z=Infinity; for(let j=t;j!==s;j=par[j])z=Math.min(z,C[par[j]][j]);
   for(let j=t;j!==s;j=par[j]){C[par[j]][j]-=z;C[j][par[j]]+=z}
   flow+=z;if(flow>=M)return null;
 }
}
function hubs(n,E,P){
 const d=dist(n,E); P=P.filter(([i,j])=>i!==j&&Number.isFinite(d[i][j]));
 const id=Array.from({length:n},()=>[-1,-1]); let hub=-1;
 E.forEach(([i,j],k)=>{if(i===0&&j===1)hub=k;else id[j][i]=k});
 const L=(i,b)=>id[i][b]<0?Infinity:E[id[i][b]][2];
 const D=d[0][1], active=new Set(P.flat().filter(i=>i>1));
 let branches=[[]];if(Number.isFinite(D)){
   if(hub>=0&&E[hub][2]===D)branches.push([hub]);
   for(let i=2;i<n;i++)if(L(i,0)+L(i,1)===D)branches.push(id[i]);
 }
 const W=Array(2*(n-2)).fill(0);
 for(let i=2;i<n;i++){
   const j=2*(i-2);
   if(id[i][0]>=0)W[j]=E[id[i][0]][3];
   if(id[i][1]>=0)W[j+1]=-E[id[i][1]][3];
 }
 let best=Infinity, witness=[];
 for(const T of branches){
   const delta=T.length?D:Infinity;
   const A=[],F=[];
   const edge=(i,b,on)=>F.push([2*(i-2)+b,b?1-on:on]);
   for(let i=2;i<n;i++){
     if(id[i][0]<0)edge(i,0,0);
     if(id[i][1]<0)edge(i,1,0);
     if(active.has(i))A.push([2*(i-2)+1,2*(i-2)]);
     for(let b=0;b<2;b++)if(id[i][b]>=0&&T.includes(id[i][b]))edge(i,b,1)
   }
   let ok=true;
   for(let [i,j] of P){
     if(i>j)[i,j]=[j,i];
     if(j<2){if(!T.length)ok=false;continue}
     if(i<2){
       const g=[0,1].filter(b=>L(j,b)+(b===i?0:delta)===d[i][j]);
       if(!g.length)ok=false;else if(g.length===1)edge(j,g[0],1);
       continue;
     }
     let R=[];
     for(let a=0;a<2;a++)for(let b=0;b<2;b++)
       if(L(i,a)+(a===b?0:delta)+L(j,b)===d[i][j])R.push([a,b]);
     if(!R.length){ok=false;continue}
     if(new Set(R.map(r=>r[0])).size===1)edge(i,R[0][0],1);
     if(new Set(R.map(r=>r[1])).size===1)edge(j,R[0][1],1);
     if(new Set(R.map(r=>r[0])).size===2&&new Set(R.map(r=>r[1])).size===2){
       assert(R.some(r=>r[0]===r[1]),"opposite-only relation");
       assert(R.some(r=>r[0]===0&&r[1]===0)&&R.some(r=>r[0]===1&&r[1]===1),"missing diagonal");
       if(!R.some(r=>r[0]===0&&r[1]===1))A.push([2*(i-2)+1,2*(j-2)]);
       if(!R.some(r=>r[0]===1&&r[1]===0))A.push([2*(j-2)+1,2*(i-2)]);
     }
   }
   if(!ok)continue;
   const S=mincut(W,A,F);if(!S)continue;
   const K = new Set(T);
   for(let i=2;i<n;i++)for(let b=0;b<2;b++){
     if(id[i][b]>=0&&(S.has(2*(i-2)+b)!==!!b))K.add(id[i][b]);
   }
   const h=dist(n,E,k=>K.has(k)), c=[...K].reduce((z,k)=>z+E[k][3],0);
   assert(P.every(([i,j])=>h[i][j]===d[i][j]),"invalid cut witness");
   if(c<best){best=c;witness=[...K]}
 }
 return {best,witness};
}
function cyc(E,P){
 const n=E.length, F=new Set(), ties=[];
 for(const [a,b] of P){
   if(a===b)continue;
   const S=new Set();for(let i=a;i!==b;i=(i+1)%n)S.add(i);
   const p=[...S].reduce((r,i)=>r+E[i][2],0),q=E.reduce((r,e)=>r+e[2],0)-p;
   if(p===q)ties.push(S);
   else for(let i=0;i<n;i++)if(S.has(i)===(p<q))F.add(i);
 }
 const M=new Map();let total=0;
 E.forEach((e,i)=>{total+=e[3];if(!F.has(i)){
   const sig=ties.map(s=>s.has(i)?1:0).join("");
   M.set(sig,(M.get(sig)||0)+e[3])
 }});
 return total-Math.max(0,...M.values());
}
let state=0x5c37cb82;
function next(n){state^=state<<13;state^=state>>>17;state^=state<<5;return (state>>>0)%n}
function run(){
 let truth=0,instances=0,cycles=0,ext=0,relations=new Set();
 // Fully enumerate exact four-value length matrices, then availability and states.
 for(let a=0;a<5;a++)for(let b=0;b<5;b++)
 for(let c=0;c<5;c++)for(let d=0;d<5;d++)for(let D=0;D<5;D++){
   const v=[a+c,a+d+D,b+c+D,b+d]; const m=Math.min(...v);
   let bits=v.reduce((r,x,i)=>r|(x===m?1<<i:0),0);relations.add(bits);
   for(let u=1;u<=3;u++)for(let w=1;w<=3;w++){
     const actual=v.some((x,i)=>x===m&&(u>>(i>>1)&1)&&(w>>(i&1)&1));
     let possibleA=bits&3,possibleB=bits&12,possibleC=bits&5,possibleD=bits&10;
     let expect=true;
     if(!possibleA)expect&&=!!(u&2);
     if(!possibleB)expect&&=!!(u&1);
     if(!possibleC)expect&&=!!(w&2);
     if(!possibleD)expect&&=!!(w&1);
     if(possibleA&&possibleB&&possibleC&&possibleD){
       expect&&=!!(bits&2)||u!==1||w!==2;
       expect&&=!!(bits&4)||u!==2||w!==1;
     }
     assert(actual===expect,"relation");truth++;
   }
 }
 // Exhaustive unweighted hosts on five vertices (fixed cover) and distinct two-demand lists.
 for(let h=0;h<128;h++){
   const U=[[0,1],[0,2],[1,2],[0,3],[1,3],[0,4],[1,4]];
   const E=U.flatMap(([i,j],k)=>h>>k&1?[[i,j,1,1]]:[]);
   const Q=Array.from({length:5},(_,i)=>Array.from({length:5-i-1},(_,x)=>[i,i+1+x])).flat();
   for(let x=0;x<Q.length;x++)for(let y=x;y<Q.length;y++){
     const P=[Q[x],Q[y]];assert(hubs(5,E,P).best===brute(5,E,P),"unweighted host");instances++;
   }
 }
 // Vary graph, edge lengths (including zero), costs, and density of demands.
 for(let t=0;t<1200;t++){
   let n=3+next(4),E=[],P=[];
   if(next(2))E.push([0,1,next(5),next(8)]);
   for(let j=2;j<n;j++)for(let u=0;u<2;u++)if(next(5))E.push([u,j,next(5),next(8)]);
   let p=1+next(5);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(next(6)<p)P.push([i,j]);
   assert(hubs(n,E,P).best===brute(n,E,P),"weighted host");instances++;
 }
 for(let t=0;t<500;t++){
   const n=3+next(6), E=Array.from({length:n},(_,i)=>[i,(i+1)%n,next(6),next(8)]),P=[];
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(next(4)===0)P.push([i,j]);
   assert(cyc(E,P)===brute(n,E,P),"cycle");cycles++;
 }
 // Check projected-demand decomposition across an articulation.
 for(let t=0;t<180;t++){
   const A=[[0,1,next(4),next(5)],[0,2,next(4),next(5)],[1,2,next(4),next(5)]];
   const B=[[0,3,next(4),next(5)],[3,4,next(4),next(5)],[4,5,next(4),next(5)],[5,0,next(4),next(5)]];
   let P=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(next(4)===0)P.push([i,j]);
   const pa=P.map(([i,j])=>[i>=3?0:i,j>=3?0:j]);
   const map=i=>i<=2?0:i-2;
   const pb=P.map(([i,j])=>[map(i),map(j)]);
   const EB=B.map(([i,j,l,c])=>[map(i),map(j),l,c]);
   assert(brute(6,A.concat(B),P)===hubs(3,A,pa).best+cyc(EB,pb),"block projection");ext++;
 }
 return {truth,relations:[...relations].sort((a,b)=>a-b),instances,cycles,ext};
}
if(typeof process!=="undefined")console.log(run());
