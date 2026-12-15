
function comb(n,k,fn,a=[],off=0){if(!k){fn(a);return;}for(let i=off;i<=n-k;i++)comb(n,k-1,fn,[...a,i],i+1);}
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k};
const rc=(A,x,y)=>{let n=0;comb(x.length,3,I=>{
 const d=[0,0,0];
 for(let j=0;j<y.length;j++){
  const z=I.map(i=>A[i][j]);if(z[0]+z[1]+z[2]===2)d[z.indexOf(0)]+=y[j];
 }
 n+=I.reduce((t,i)=>t*x[i],1)*d[0]*d[1]*d[2];
});return n};
function literal(A,x,y){
 const R=x.flatMap((w,i)=>Array(w).fill(i)),C=y.flatMap((w,i)=>Array(w).fill(i));
 let n=0;
 comb(R.length,3,I=>comb(C.length,3,J=>{
  for(const a of I)if(J.reduce((d,b)=>d+A[R[a]][C[b]],0)!==2)return;
  for(const b of J)if(I.reduce((d,a)=>d+A[R[a]][C[b]],0)!==2)return;
  n++;
 }));return n;
}
const edges=(A,x,y)=>x.reduce((t,w,i)=>t+y.reduce((s,v,j)=>s+w*v*A[i][j],0),0);
const as=(b,h,w)=>Array.from({length:h},(_,i)=>Array.from({length:w},(_,j)=>(b>>(i*w+j))&1));
let full=0,eq=0,fullIndependent=0;
for(let b=0;b<1<<16;b++){
 const A=as(b,4,4),x=[1,1,1,1],y=x;
 const n=rc(A,x,y),m=edges(A,x,y);
 if(216*n>m**3)throw Error('finite upper failed');
 if(216*n===m**3&&n>0)eq++;
 if(n!==literal(A,x,y))throw Error('literal mismatch');
 full++;fullIndependent++;
}
function comps(m){
 const B=[];for(let i=0;i<1<<m;i++)if(pop(i)>=2&&pop(i)<m)B.push(i);return B;
}
function maximal(B){
 const M=[];
 function visit(C,P,X){
  if(!P.length&&!X.length){M.push(C);return;}
  while(P.length){
   const x=P.shift(),ok=y=>(x&y)!==0&&(x&~y)!==0&&(y&~x)!==0;
   visit([...C,x],P.filter(ok),X.filter(ok));X.push(x);
  }
 }
 visit([],B.slice(),[]);return M;
}
const cliques=[];
for(let h=3;h<=6;h++){
 const B=comps(h),M=maximal(B);
 const types={};
 for(const c of M){const p=c.map(pop).sort().join('');types[p]=(types[p]??0)+1;}
 cliques.push({h,b:B.length,n:M.length,types,max:Math.max(...M.map(x=>x.length))});
}
let seed=932874521;
function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>10)%n;}
let weighted=0,eqW=0,fiveProbes=0,max5=0,control=[];
for(let k=0;k<7300;k++){
 const h=k<7000?4:5,w=3+rng(5);
 const A=Array.from({length:h},()=>Array.from({length:w},()=>rng(2)));
 const x=Array.from({length:h},()=>1+rng(6)),y=Array.from({length:w},()=>1+rng(6));
 const n=rc(A,x,y),m=edges(A,x,y);
 if(!m)continue;
 if(h===4){
  weighted++;
  if(216*n>m**3)throw Error('weighted upper failed');
  if(216*n===m**3&&n>0)eqW++;
  if(k<80){
   const z=x.map(a=>1+a%2),u=y.map(a=>1+a%2);
   if(literal(A,z,u)!==rc(A,z,u))throw Error('weighted literal mismatch');
   control.push(k);
  }
 }else{
   fiveProbes++;
   max5=Math.max(max5,216*n/m**3);
 }
}
console.log(JSON.stringify({full,fullIndependent,eq,weighted,eqW,weightedLiteral:control.length,fiveProbes,max5,cliques:cliques.map(({types,...r})=>({...r,types:r.h<=5?types:Object.keys(types).length}))},null,2));
