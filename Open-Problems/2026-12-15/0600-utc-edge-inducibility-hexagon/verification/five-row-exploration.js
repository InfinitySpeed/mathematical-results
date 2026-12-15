
const pc=n=>{let s=0;while(n){n&=n-1;s++;}return s};
const comp=(a,b)=>(a&b)!==0&&(a&~b)!==0&&(b&~a)!==0;
function maximal(B){
 const M=[];
 function visit(C,P,X){
  if(!P.length&&!X.length){M.push(C);return;}
  while(P.length){
   const x=P.shift();visit([...C,x],P.filter(y=>comp(x,y)),X.filter(y=>comp(x,y)));X.push(x);
  }
 }
 visit([],B.slice(),[]);return M;
}
function permutations(a){
 if(!a.length)return [[]];
 return a.flatMap((x,i)=>permutations(a.filter((_,k)=>k!==i)).map(y=>[x,...y]));
}
const P=permutations([0,1,2,3,4]);
function canonical(A){
 let best='';
 for(const p of P){
  const rep=A.map(a=>p.reduce((t,v,i)=>t+((a>>v&1)<<i),0)).sort((a,b)=>a-b).map(x=>x.toString(32)).join('');
  if(!best||rep<best)best=rep;
 }
 return best;
}
const B=Array.from({length:31},(_,i)=>i+1).filter(a=>pc(a)>=2&&pc(a)<5);
const blocks=maximal(B);
const R=[...new Set(blocks.map(canonical))].sort();
function triples(n){
 const T=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)T.push([i,j,k]);
 return T;
}
let seed=123410177;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return ((seed>>>8)+0.5)/16777216;}
const sweepOrder=(n)=>{
 const p=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)p.push([i,j]);
 for(let i=p.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[p[i],p[j]]=[p[j],p[i]];}return p;
};
function solve(key){
 const A=[...key].map(x=>parseInt(x,32)),n=5,m=A.length,E=[];
 const adj=(i,j)=>(A[j]>>i)&1;
 for(const I of triples(n))for(const J of triples(m)){
  if(I.every(i=>J.reduce((s,j)=>s+adj(i,j),0)===2)&&J.every(j=>I.reduce((s,i)=>s+adj(i,j),0)===2))E.push([I,J]);
 }
 const rate=(x,y)=>E.reduce((s,[I,J])=>s+x[I[0]]*x[I[1]]*x[I[2]]*y[J[0]]*y[J[1]]*y[J[2]],0);
 const edge=(x,y)=>x.reduce((s,t,i)=>s+t*y.reduce((z,v,j)=>z+v*adj(i,j),0),0);
 function sweep(x,y,side){
  const rateSide=side?(u,v)=>rate(v,u):rate;
  const d=x.map((_,i)=>y.reduce((r,t,j)=>r+t*(side?adj(j,i):adj(i,j)),0));
  for(const [i,j] of sweepOrder(x.length)){
   if(d[i]<1e-14||d[j]<1e-14)continue;
   const q=d[i]*x[i]+d[j]*x[j];
   if(q<1e-14)continue;
   const at=f=>{x[i]=q*f/d[i];x[j]=q*(1-f)/d[j];return rateSide(x,y);};
   const a=at(0),b=at(.5),c=at(1),C=2*(a+c-2*b),B=c-a-C;
   let f=a>=c?0:1;
   if(C < -1e-16){const q=-B/(2*C);if(q>=0&&q<=1)f=q;}
   at(f);
  }
 }
 let best=0;
 for(let k=0;k<32;k++){
  const x=Array.from({length:n},()=>.05+rand()),y=Array.from({length:m},()=>.05+rand());
  const q=edge(x,y);for(let i=0;i<n;i++)x[i]/=q;
  let before=rate(x,y);
  for(let j=0;j<90;j++){
   sweep(x,y,false);sweep(y,x,true);
   const v=rate(x,y);
   if(v<before-1e-11||Math.abs(edge(x,y)-1)>1e-10)throw Error('coordinate update');
   if(v-before<1e-13)break;before=v;
  }
  best=Math.max(best,216*rate(x,y));
 }
 return [key,E.length,best];
}
const best=R.map(solve);
console.log(JSON.stringify({labeled:blocks.length,orbits:R.length,starts:32*R.length,best}));
