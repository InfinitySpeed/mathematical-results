function verify(){
const assert=(x,s)=>{if(!x)throw Error(s);};
let varCases=0,outcomes=0,threshold=0,rectangles=0,arcs=0;
const C=(a,b)=>a*(a-1)/2;
function ciSqrt(x){let r=BigInt(Math.floor(Math.sqrt(Number(x))));while(r*r<x)r++;while(r&& (r-1n)*(r-1n)>=x)r--;return r;}
let steps=[];
for(let m=4;m<=1000;m+=2){
 const b=BigInt(m/2), z=BigInt(m), D=(z-1n)*(z-2n)/2n+2n*(b-1n)**2n,V=(b-1n)*D;
 const K=ciSqrt(V)+(b-1n)*ciSqrt(b*(b-1n)*V);
 const N=4n*(z-1n)*(z-2n)*(z-3n)*(K+D);
 assert(N<2n*z**7n,'threshold improvement');
 const R=b*(K+D), W=2n*R;
 assert(N*z===4n*(z-1n)*(z-2n)*(z-3n)*W,'reserve threshold identity');
 if(m<=16)steps.push({m,D:String(D),K:String(K),N:String(N)});
 threshold++;
}
let seed=6953;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Number(BigInt(seed)*BigInt(n)>>32n);}
for(let b=2;b<=5;b++)for(let t=0;t<20;t++){
 const V=[], T=[], m=2*b;for(let j=0;j<2;j++){
  const p=Array.from({length:m},(_,i)=>i);
  for(let i=m-1;i>0;i--){let j=rnd(i+1);[p[i],p[j]]=[p[j],p[i]];}
  const W=Array.from({length:b},()=>1+rnd(3));
  const A=Array.from({length:b},(_,s)=>Array.from({length:b},(_,i)=>[p[i],p[b+(i+s)%b]]));
  V.push(A,A.map(G=>G.map(([a,b])=>[b,a])));T.push(W,W);
 }
 const D=T.map(v=>v.reduce((a,b)=>a+b,0));
 const den=D.reduce((s,x)=>s*x,1);
 let actual=0,minimum=Infinity,expect=0;
 for(let j=0;j<T.length;j++)expect+=b*(den-(den/(D[j]*D[j]))*T[j].reduce((s,x)=>s+x*x,0));
 function walk(i,sum,w){
  if(i===V.length){const v=sum.reduce((s,x)=>s+x*x,0);actual+=v*w;minimum=Math.min(minimum,v);outcomes++;return;}
  for(let j=0;j<V[i].length;j++){
   let x=sum.slice();for(const [a,b] of V[i][j])x[Math.min(a,b)*m+Math.max(a,b)]+=a<b?1:-1;
   walk(i+1,x,w*T[i][j]);
  }}
 walk(0,Array(m*m).fill(0),1);
 assert(actual===expect&&minimum*den<=actual,'rounding variance');varCases++;
 // Independent rectangular switch basis: generate row- and column-sum-zero integer matrices.
 const X=Array.from({length:b},()=>Array(b).fill(0));
 const switchR=(i,j,c)=>{X[i][j]+=c;X[i][0]-=c;X[0][j]-=c;X[0][0]+=c;};
 for(let i=1;i<b;i++)for(let j=1;j<b;j++)switchR(i,j,rnd(25)-12);
 for(let i=1;i<b;i++)for(let j=1;j<b;j++)switchR(i,j,-X[i][j]);
 assert(X.every(x=>x.every(y=>!y)),'rectangle');rectangles++;
}
return {varCases,outcomes,threshold,rectangles,steps};
}
console.log(verify());
