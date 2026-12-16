
const range=n=>Array.from({length:n},(_,i)=>i);
const assert=(x,m)=>{if(!x)throw Error(m)};
const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k};
function domgraph(a,b,tails,anchors){
 const n=a+b+tails.reduce((s,t)=>s+t.r,0),A=range(n).map(()=>range(n).map(()=>0));
 function add(i,j){A[i][j]=A[j][i]=1}
 for(let i=0;i<a;i++)for(let j=a;j<a+b;j++)add(i,j);
 let o=a+b;
 for(let h=0;h<tails.length;h++){let t=tails[h];for(let [x,y] of t.E)add(o+x,o+y);add(o,anchors[h]);o+=t.r;}
 return A;
}
function degree(A){return A.map(row=>row.reduce((x,y)=>x+y,0))}
function complement(A){return A.map((r,i)=>r.map((v,j)=>i===j?0:1-v))}
function literalPSD(M){
 let Q=M.map(r=>r.map(BigInt)),d=1n,n=M.length;
 for(let i=0;i<n;i++){let p=Q[i][i];if(p<0n)return false;
  if(!p){if(Q[i].slice(i+1).some(x=>x!==0n))return false;continue;}
  for(let j=i+1;j<n;j++)for(let k=j;k<n;k++){let s=Q[j][k]*p-Q[j][i]*Q[i][k];assert(s%d===0n,"nonintegral");Q[j][k]=Q[k][j]=s/d}
  d=p;
 }
 return true;
}
function gapAtLeast(A,p,q){
 const d=degree(A),V=d.reduce((x,y)=>x+y,0);
 return literalPSD(A.map((r,i)=>r.map((e,j)=>q*V*((i===j?d[i]:0)-e)-p*((i===j?d[i]*V:0)-d[i]*d[j]))));
}
function analyze(A,a,b,tails,anchors){
 let n=A.length,D=degree(A),sub=0,T=0,maxS=0,rmax=0,rcore=a+b,m=Math.min(a,b),off=rcore;
 tails.forEach(({r,E})=>{
   const adj=range(r).map(()=>[]);for(let [x,y] of E)adj[x].push(y),adj[y].push(x);
   const dist=range(r).map(()=>0),Q=[0];dist[0]=1;
   for(let i=0;i<Q.length;i++)for(let x of adj[Q[i]])if(!dist[x]){dist[x]=dist[Q[i]]+1;Q.push(x);}
   assert(Q.length===r,"disconnected tail");
   let S=0,h=Math.max(...dist);for(let i=0;i<r;i++){S+=dist[i]*D[off+i];T+=D[off+i];}
   assert(S<=h*(r-h)**2+5*r*r,"layer bound");
   maxS=Math.max(S,maxS);off+=r;rmax=Math.max(rmax,r);
 });
 assert(gapAtLeast(A,m,m*(maxS+1)+T+tails.length),"G lower");
 const r=n-rcore;
 const q=10000, x=r/(a-1+r),y=r/(b-1+r),p=a/rcore,K=x*y+x*(1-p)+y*p,B=1+x+y,U=2*K/(B+Math.sqrt(B*B-4*K));
 const lower=U*(1-2*tails.length/(m-1))/(1+(r-1)/rcore);
 if(lower>0)assert(gapAtLeast(complement(A),Math.floor(lower*q)-1,q),"bar G lower");
 return [maxS,T];
}
let tiny=0,split=0;
for(let r=1;r<=5;r++){
 const e=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)e.push([i,j]);
 for(let s=0;s<1<<e.length;s++){
  if(pc(s)<r-1)continue;
  const E=e.filter((_,i)=>s>>i&1);
  let M=1;for(let t=0;t<r;t++)for(let [v,w] of E)if(M>>v&1||M>>w&1)M|=1<<v|1<<w;
  if(M!=(1<<r)-1)continue;
  for(let [a,b] of [[4,4],[4,7],[6,5]]){
    const ts=[{r,E}],anch=[a];analyze(domgraph(a,b,ts,anch),a,b,ts,anch);tiny++;
  }
 }
}
for(let z=0;z<80;z++){
 let a=7+z%4,b=7+z%5,k=1+(z%3),ts=range(k).map(i=>{let r=1+(z+2*i)%5;return {r,E:range(r-1).map(j=>[j,j+1])}}), anch=range(k).map(i=>(z+3*i)%(a+b));
 analyze(domgraph(a,b,ts,anch),a,b,ts,anch);split++;
}
function broom(m,r,metric){
 const n=2*m+r;
 const R=(r,m)=>{const s=Math.round(2*r/3),l=r-s,path=range(l).map(i=>(i+1)/(l+1));
  let e=1/(l+1),d=s*(s-1)+1+2*path.reduce((b,x)=>b+x*x,0),
  weighted=s*(s-1)+1+2*path.reduce((b,x)=>b+x,0),V=2*m*m+s*(s-1)+2*l+2;
  const G=e/(d-weighted*weighted/V);
  const F=(2*m*r-1)/(2*m*(m-1+r)-1-1/(n*(n-1)-V));
  return [G,F,metric(G,F)*n**.75];
 };
 return R(r,m);
}
const constants=range(5).map(i=>{
 const m=10**(3+i),n=2*m, rs=Math.round((81*n/8)**.25),rm=Math.round((27*n/8)**.25);
 return [n,broom(m,rs,(x,y)=>x+y),broom(m,rm,Math.max)];
});
console.log(JSON.stringify({tiny,split,constants}));
