
'use strict';
const S=10n**36n, single=x=>[BigInt(x)*S,BigInt(x)*S];
function floor(a,b){if(b<=0n)throw Error('denominator');return a>=0n?a/b:-((-a+b-1n)/b);}
const ceil=(a,b)=>-floor(-a,b),rat=(a,b)=>[floor(BigInt(a)*S,BigInt(b)),ceil(BigInt(a)*S,BigInt(b))];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
function mul(a,b){const p=a.flatMap(x=>b.map(y=>x*y));let l=p.reduce((a,b)=>a<b?a:b),h=p.reduce((a,b)=>a>b?a:b);return [floor(l,S),ceil(h,S)];}
const times=(k,a)=>mul(single(k),a),scale=(a,b,x)=>mul(rat(a,b),x),sq=x=>mul(x,x);
function ln12(a,b,mode){
 let z=rat(a-b,a+b),v=sq(z),w=z,T=single(0),j=0,N=mode?52:45;
 for(;j<N;j++){T=add(T,scale(1,2*j+1,w));w=mul(w,v);}
 // z ≤ 1/3 and 2 / (1 − z²) ≤ 9/4; this upper tail also ignores the denominator 2N+1.
 return add(times(2,T),[0n,scale(9,4,w)[1]]);
}
function ln(a,b,mode){
 a=BigInt(a);b=BigInt(b);if(a<=0n||b<=0n)throw Error('log nonpositive');
 let k=0;
 // An independently reduced path in mode 1 starts by inversion.
 if(mode&&a<b)return neg(ln(b,a,mode));
 while(a<b)a*=2n,k--;while(a>2n*b)b*=2n,k++;
 return add(ln12(a,b,mode),times(k,ln12(2n,1n,mode)));
}
function verify(mode){
 let r=15,t=r-1,R=r*r,v=R-t,N=12*r,zero=single(0),a1=rat(1,r);
 let gamma=scale(1,v*v,sub(rat(v,t),ln(R,t,mode)));
 let alpha=add(sub(rat(1,r),rat(1,2*t)),scale(2*r-1,2,gamma));
 let b=add(rat(1,t),times(2*t,gamma)),F=sub(scale(r,2,b),scale(2*R-r,2,gamma));
 let ell=scale(1,v,add(ln(r,1,mode),scale(v-1,2,ln(t,1,mode))));
 if(gamma[0]<=0n||alpha[0]<=0n)throw Error('constants');
 for(let k of [1,2])if(sub(sub(ell,times(r-k,alpha)),ln(k,1,mode))[0]<=0n)throw Error('peel');
 let C=times(R*R,gamma), beta=sub(rat(1,2*t),scale(2*R+t,2,gamma)),F1=sub(F,times(r,alpha));
 const H=rat(1,N+1),tail=[0n,H[1]]; if(ln(r,N+1,mode)[1]>=-S)throw Error('tail monotonicity');
 const anchor=(x,j)=>{
  if(j>=3&&j<=6)return rat([273852,229336,195473,165215][j-3],1000000);
  let u=sub(x,a1);return sub(sub(x,scale(2,3,sq(u))),scale(3,2,mul(u,sq(u))));
 };
 function entry(d){let x=d?rat(1,d):tail;return {x,p:anchor(x,d),lg:d?mul(x,ln(r,d,mode)):[mul(H,ln(r,N+1,mode))[0],0n]};}
 const E=Array.from({length:N+1},(_,d)=>d===0||d>=3?entry(d):null);
 function cert({x,p,lg},{x:y,p:q,lg:lh}){
  let xy=mul(x,y);
  let correction=scale(1,2,mul(xy,sq(sub(x,y))));
  if(mode===0){
   let A=add(add(times(2,alpha),mul(F1,add(x,y))),add(lg,lh));
   let B=sub(times(2,mul(xy,add(p,q))),add(mul(x,sq(p)),mul(y,sq(q))));
   B=sub(B,scale(1,2,mul(xy,add(sq(x),sq(y)))));
   return add(sub(A,times(R,mul(b,xy))),mul(C,add(B,correction)));
  }
  // Weighted tangent formula. Multiplication by x is done before any reciprocal tail is used.
  function tangent(x,y,p,g){
   let q=add(alpha,mul(x,F1));
   q=add(q,mul(beta,sub(y,x)));
   q=sub(q,scale(R,2,mul(b,mul(x,y))));
   q=add(q,g);
   let z=mul(x,sub(sub(times(2,mul(p,y)),sq(p)),scale(1,2,mul(sq(x),y))));
   return add(q,mul(C,z));
  }
  return add(add(tangent(x,y,p,lg),tangent(y,x,q,lh)),mul(C,correction));
 }
 let point=single(9)[0],box=point,nPoints=0,nBoxes=0,worst=[];
 function step(d,c){
  let z=cert(E[d],E[c]);
  if(z[0]<=0n)throw Error('failed '+d+','+c+' '+z);
  if(d&&c){if(z[0]<point)point=z[0],worst=[d,c];nPoints++;}
  else{if(z[0]<box)box=z[0];nBoxes++;}
 }
 if(mode){for(let d=N;d>=3;d--)for(let c=N;c>=d;c--)if(d!==r||c!==r)step(d,c);}
 else for(let d=3;d<=N;d++)for(let c=d;c<=N;c++)if(d!==r||c!==r)step(d,c);
 for(let d=3;d<=N;d++)step(d,0);step(0,0);
 return {point:String(point),box:String(box),nPoints,nBoxes,worst};
}

function auditLocal(){
 let checks=0,zeros=0,rectangles=0,seed=795293;
 const rand=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>6)%m;};
 function one(n,r,K,edgesToRemove){
  const A=Array.from({length:n},(_,i)=>new Set(K.map(z=>(i+z)%n)));
  for(let [i,j] of edgesToRemove)A[i].delete(j);
  const C=Array.from({length:n},()=>new Set());
  A.forEach((L,i)=>L.forEach(j=>C[j].add(i)));
  const D=A.map(x=>x.size),F=C.map(x=>x.size),mark=new Set,rs=new Set;
  let b=0,u=0;
  let G=Array.from({length:n},()=>new Int16Array(n));
  for(let i=0;i<n;i++)for(let j of A[i]){
   if(D[i]!==r||F[j]!==r){b++;mark.add(i);mark.add(n+j);}
   for(let k of C[j])G[i][k]++;
  }
  for(let i=0;i<n;i++)for(let k=i+1;k<n;k++)if(D[i]===r&&D[k]===r&&G[i][k]>=2){
   let X=[...A[i]].filter(j=>A[k].has(j)&&F[j]===r);
   if(X.length>=2){u+=X.length*(X.length-1)/2;rs.add(i);rs.add(k);X.forEach(j=>rs.add(n+j));}
  }
  for(let x of rs)mark.add(x);
  let Q=new Set(mark);
  for(let z=0;z<4;z++)for(let x of [...Q]){
   if(x<n)for(let y of A[x])Q.add(n+y);else for(let y of C[x-n])Q.add(y);
  }
  let L=1+r+r*r+r**3+r**4,v=r*r-r+1;
  if([...Q].filter(i=>i<n).length>L*(2*b+4*u))throw Error('unclean count');
  for(let i=0;i<n;i++)if(!Q.has(i)){
   const T=[...G[i]].map((x,j)=>x-(i===j?r-1:0));
   if(T.some(x=>x!==0&&x!==1)||T.reduce((a,b)=>a+b,0)!==v)throw Error('local degree');
   let P=Int32Array.from(T,x=>-v*x);
   T.forEach((x,j)=>{if(x)G[j].forEach((w,k)=>P[k]+=w-(j===k?r-1:0));});
   if(!P.some(Boolean)){
    const U=T.flatMap((x,j)=>x?[j]:[]),V=new Set(U.flatMap(j=>[...A[j]]));
    if(U.length!==v||V.size!==v||[...V].some(j=>[...C[j]].some(x=>!U.includes(x))))throw Error('not isolated');
    if(U.some(j=>U.some(k=>G[j][k]!== (j===k?r:1))))throw Error('not a plane');
    zeros++;
   }
   checks++;
  }
  rectangles+=u;
 }
 one(7,3,[0,1,3],[]);
 for(let i=0;i<80;i++){
  const r=[3,4,5,15][i%4],n=r*r+3+rand(45),K=new Set;
  while(K.size<r)K.add(rand(n));let A=[...K],L=[];
  if(i%3)for(let j=0;j<2;j++){let v=rand(n);L.push([v,(v+A[rand(r)])%n]);}
  one(n,r,A,L);
 }
 return {checks,zeros,rectangles};
}
const res=[verify(0),verify(1)];
const R=225n,r=15n,L=1n+r+r*r+r**3n+r**4n;
if(res.some(u=>BigInt(u.point)<rat(3,100000)[1]||BigInt(u.box)<rat(3,100000)[1]||BigInt(u.point)<=rat(1,6n*R**4n)[1]*4n*L))throw Error('uniform margin edge');
const G=scale(1,211*211,sub(rat(211,14),ln(225,14,0)));
if(G[0]<=rat(1,6n*R**4n)[1]*2n*L)throw Error('uniform margin rectangles');
for(let k of [1,2])if(sub(sub(scale(1,211,add(ln(15,1,0),times(105,ln(14,1,0)))),times(15-k,add(sub(rat(1,15),rat(1,28)),scale(29,2,G)))),ln(k,1,0))[0]<=rat(1,6n*R**4n)[1])throw Error('uniform peeling');
const local=auditLocal();

if(res.some(x=>x.nPoints!==15930||x.nBoxes!==179))throw Error('count');
console.log(JSON.stringify({res,local}));
