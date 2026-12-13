'use strict';
const assert=require('node:assert/strict');
function gcd(a,b){return b?gcd(b,a%b):(a<0n?-a:a)}
class F {
 constructor(n,d=1){n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero');const g=gcd(n,d)*(d<0n?-1n:1n);this.n=n/g;this.d=d/g}
 add(b){return new F(this.n*b.d+this.d*b.n,this.d*b.d)}
 sub(b){return this.add(new F(-b.n,b.d))}
 mul(b){return new F(this.n*b.n,this.d*b.d)}
 div(b){return new F(this.n*b.d,this.d*b.n)}
 ge(b){return this.sub(b).n>=0n}
 eq(b){return this.sub(b).n===0n}
 toString(){return this.n+'/'+this.d}
}
const f=(n,d=1)=>new F(n,d),z=f(0),o=f(1),sum=a=>a.reduce((x,y)=>x.add(y),z);
function H(n){return sum(Array.from({length:n},(_,i)=>f(1,i+1)))}
// t is the side last visited; mask includes its current vertex. Invisible repeated
// coupon draws are eliminated algebraically in the coupled two-side recurrence.
function solve(a,b){
  const A=(1<<a.length)-1,B=(1<<b.length)-1;
  const masses=(v,V)=>Array.from({length:V+1},(_,x)=>v.reduce((s,t,i)=>s+((x>>i&1)?t:0),0));
  const M=masses(a,A),N=masses(b,B),E=[],J=[],U=M[A],V=N[B];
  const ka=(x,i)=>f(a[i],U), kb=(y,j)=>f(b[j],V),ix=(x,y)=>(B+1)*x+y;
  for(let x=A;x>=0;x--)for(let y=B;y>=0;y--){
    const k=ix(x,y);
    if(x===A&&y===B){E[k]=J[k]=z;continue}
    const aa=f(M[x],U),bb=f(N[y],V);
    let r=o,s=o;
    for(let i=0;i<a.length;i++) if(!(x>>i&1))s=s.add(ka(x,i).mul(E[ix(x|(1<<i),y)]));
    for(let j=0;j<b.length;j++) if(!(y>>j&1))r=r.add(kb(y,j).mul(J[ix(x,y|(1<<j))]));
    E[k]=r.add(bb.mul(s)).div(o.sub(aa.mul(bb)));
    J[k]=s.add(aa.mul(r)).div(o.sub(aa.mul(bb)));
  }
  const starts=a.map((_,i)=>E[ix(1<<i,0)]).concat(b.map((_,i)=>J[ix(0,1<<i)]));
  const stationary=sum(starts.map((e,i)=>e.mul(i<a.length?f(a[i],2*U):f(b[i-a.length],2*V))));
  return {starts,stationary};
}
function uniform(m,n){
  const E=[],J=[],ix=(x,y)=>(n+1)*x+y;
  for(let x=m;x>=0;x--)for(let y=n;y>=0;y--){
    const k=ix(x,y);
    if(x===m&&y===n){E[k]=J[k]=z;continue}
    const aa=f(x,m),bb=f(y,n),r=y<n?o.add(o.sub(bb).mul(J[ix(x,y+1)])):o,s=x<m?o.add(o.sub(aa).mul(E[ix(x+1,y)])):o;
    E[k]=r.add(bb.mul(s)).div(o.sub(aa.mul(bb)));
    J[k]=s.add(aa.mul(r)).div(o.sub(aa.mul(bb)));
  }
  return E[ix(1,0)].add(J[ix(0,1)]).div(f(2));
}
// Independently accumulate first-discovery transition probabilities and verify
// the ordered-pair and last-side identities. This never uses cover recurrence.
function identity(m,n){
 let R=z,Q=z,last=z, V=[o.div(f(2)),o.div(f(2))];
 const xform=(P,x,y,s)=>{
   const a=f(x,m),b=f(y,n),den=o.sub(a.mul(b));
   return s===0?[P.mul(b).mul(o.sub(a)).div(den),P.mul(o.sub(b)).div(den)]:
                [P.mul(o.sub(a)).div(den),P.mul(a).mul(o.sub(b)).div(den)];
 };
 let A=new Map([['1,0,0',V[0]],['0,1,1',V[1]]]);
 for(let j=1;j<=m+n;j++){
  const B=new Map;
  for(const [key,w] of A){
   const [x,y,t]=key.split(',').map(Number),k=m+n-j;
   if(!k){if(t)last=last.add(w);continue}
   if(t)R=R.add(w.mul(f(n-y,k*(k+1))));
   else Q=Q.add(w.mul(f(m-x,k*(k+1))));
   const [a,b]=xform(w,x,y,t);
   for(const [u,v,s,P] of [[x+1,y,0,a],[x,y+1,1,b]])if(P.n){
      const k=[u,v,s].join(',');B.set(k,(B.get(k)||z).add(P));
   }
  }
  A=B;
 }
 const N=m+n,d=n-m;
 const avg=f(2*(m*m+n*n),N).sub(f(3,2));
 const fin=f(2*m).sub(f(3,2)).add(last.mul(f(2*d)));
 return {R,Q,last,E:avg.add(fin).div(f(2)).add(f(N-1).mul(H(N).sub(o))).add(R.add(Q)).add(f(d).mul(R.sub(Q)))};
}
let round1=0,round2=0,round3=0;
for(let n=1;n<=12;n++)for(let m=1;m<=n;m++){
 const N=m+n,e=uniform(m,n),p=identity(m,n);
 assert(e.eq(p.E));assert(p.R.ge(p.Q));assert(p.last.ge(f(1,2)));assert(e.ge(f(N-1).mul(H(N-1))));round1++;
 if(n<=5){assert(e.eq(solve(Array(m).fill(1),Array(n).fill(1)).stationary));round2++}
 if(n<=3)console.log(m,n,String(e));
}
for(let n=2;n<=5;n++)for(let m=1;m<=n;m++) for(let k=2;k<=4;k++){
 const a=Array(m).fill(1),b=Array(n).fill(1);b[n-1]=k;
 const prev=solve(a,b),u=uniform(m,n);
 assert(prev.stationary.sub(u).n>0n);
 if(n>=3)assert(prev.starts.every(v=>v.mul(f(2)).ge(u)));
 round3++;
}
console.log({round1,round2,round3});

// Direct rational first-step calculation with arbitrary nonuniform holding.
// For a fixed covered-set mask, its next-step equations after removing holds
// collapse to two aggregated same-mask weighted sums. Then reconstruct each start.
function held(a,b,s){
 const v=a.concat(b), d=v.map((w,i)=>w*(i<a.length?b.reduce((x,y)=>x+y):a.reduce((x,y)=>x+y)));
 const k=a.length,N=v.length,M=(1<<N)-1, res=[];
 const Q=v.map((_,i)=>v.map((w,j)=>(i<k)===(j<k)?z:f(w,(i<k?b:a).reduce((x,y)=>x+y))));
 res[M]=v.map(()=>z);
 for(let mask=M-1;mask>0;mask--){
  const inside=v.flatMap((_,i)=>mask>>i&1?[i]:[]);
  const A=inside.filter(i=>i<k),B=inside.filter(i=>i>=k);
  const pa=A.map(i=>f(v[i],a.reduce((x,y)=>x+y))),pb=B.map(i=>f(v[i],b.reduce((x,y)=>x+y)));
  const alpha=sum(pa), beta=sum(pb),rhs=v.map((_,i)=>inside.includes(i)?f(d[i]+s[i],d[i]).add(sum(v.map((_,j)=>mask>>j&1?z:Q[i][j].mul(res[mask|(1<<j)][j])))):z);
  const ra=sum(A.map((i,l)=>rhs[i].mul(pa[l]))), rb=sum(B.map((i,l)=>rhs[i].mul(pb[l]))),den=o.sub(alpha.mul(beta));
  const X=ra.add(alpha.mul(rb)).div(den),Y=rb.add(beta.mul(ra)).div(den);
  res[mask]=v.map((_,i)=>rhs[i].add(i<k?Y:X));
 }
 return sum(v.map((_,i)=>res[1<<i][i].mul(f(d[i]+s[i],d.reduce((acc,w,j)=>acc+w+s[j],0)))));
}
let round4=0;
for(let n=1;n<=4;n++)for(let m=1;m<=n;m++)for(let k=1;k<=4;k++){
 const a=Array(m).fill(1),b=Array(n).fill(1);b[n-1]=k;
 assert(held(a,b,Array(m+n).fill(0)).eq(solve(a,b).stationary));
 for(const [index,s] of [[0,1],[m+n-1,4],[m,8]]){
  const loops=Array(m+n).fill(0);loops[index]=s;
  assert(held(a,b,loops).sub(uniform(m,n)).n>0n);round4++;
 }
}
console.log({round4});
