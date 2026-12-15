"use strict";
const assert = require("node:assert/strict");
const gc=(a,b)=>b?gc(b,a%b):a;
function mu(n) {
  let s=1;
  for(let p=2;p*p<=n;p++) if(n%p===0) {
    n/=p;s=-s;if(n%p===0)return 0;
  }
  return n>1?-s:s;
}
const phi=n=>Array.from({length:n},(_,i)=>gc(i,n)===1).filter(Boolean).length;
function kernel(K,N,u) {
  const d=N/gc(N,u);
  if(K%d)return 0;
  return 2*mu(d)*(phi(K)/phi(d));
}
function directKernel(K,N,u) { // divisor-sum formula, not the root-order formula
  const p=u*K;
  if(p%N)return 0;
  const g=gc(K,p/N); let sum=0;
  for(let d=1;d*d<=g;d++)if(!(g%d)){
    sum+=d*mu(K/d);
    if(d*d!==g)sum+=(g/d)*mu(K/(g/d));
  }
  return 2*sum;
}
let pairs=0, kernelChecks=0, exceptional=0;
for(const [K,N] of [[6,6],[30,30],[210,210],[210,420],[210,630],[210,1050],[2310,2310]]) {
  const w=Array.from({length:N},(_,i)=>kernel(K,N,i));const F=phi(K);
  for(let i=0;i<N;i++){assert.equal(w[i],directKernel(K,N,i));kernelChecks++;}
  for(let a=0;a<N;a++)for(let b=0;b<N;b++){
    const c=(a+b)%N;const cub=u=>u!==0&&3*u%N===0;
    const good=cub(a)&&cub(b)&&cub(c);
    assert.ok(w[a]+w[b]+w[c]>=-(good?3:2)*F);
    if(good){assert.equal(w[a]+w[b]+w[c],-3*F);exceptional++;}
    pairs++;
  }
}
function checkCayley(n,vs,ws) {
  const W=ws.reduce((a,b)=>a+b,0);
  let covers=0,boxes=0,high=0;
  for(let m=1;m<(1<<n)-1;m++){
    const f=x=>(m>>>((x%n+n)%n))&1;
    let r=-1,ok=true;
    for(let x=0;x<n;x++){
      const d=vs.reduce((s,v,i)=>s+ws[i]*(f(x+v)+f(x-v)),0);
      if(f(x)){if(d!==0){ok=false;break;}}
      else if(r<0)r=d;else if(r!==d){ok=false;break;}
    }
    if(!ok||r<=0)continue;
    covers++;
    const ones=Array.from({length:n},(_,x)=>f(x)).reduce((a,b)=>a+b,0);
    assert.equal(ones*(2*W+r),n*r);
    const K=3*r-2*W;if(r===2*W||K<=0)continue;
    high++;
    for(let bits=0;bits<1<<vs.length;bits++){
      if(vs.reduce((s,_,i)=>s+ws[i]*((bits>>i)&1),0)<=W-K)continue;
      let offsets=[0];
      vs.forEach((v,i)=>{if((bits>>i)&1)offsets=offsets.flatMap(o=>[o,o+v,o+2*v]);});
      for(let x=0;x<n;x++){
        assert.equal(offsets.reduce((s,o)=>s+f(x+o),0)*(2*W+r),offsets.length*r);
        boxes++;
      }
    }
  }
  return [covers,high,boxes];
}
let cayley=0,covers=0,boxes=0,high=0;
for(let n=2;n<=12;n++){
  for(let a=1;a<n;a++)for(let b=a;b<n;b++)for(const ws of [[1,1],[1,2],[2,1],[2,3]]){
    const res=checkCayley(n,[a,b],ws);
    cayley++;covers+=res[0];high+=res[1];boxes+=res[2];
  }
}
function scaleEquality() {
 let controls=0, weighted=0;
 for(let d=1;d<=7;d++){
  const n=3**d;
  for(let sig=0;sig<1<<d;sig++) for(let c=0;c<3;c++){
   const f=x=>{
    let s=0;for(let i=0;i<d;i++){s+=(sig>>i&1?1:-1)*(x%3);x=Math.floor(x/3);}
    return (s-c)%3===0?1:0;
   };
   for(let x=0;x<n;x++){
    let w=0,Y=0;
    for(let i=0,k=1;i<d;i++,k*=3){
     const u=Math.floor(x/k)%3;
     const xp=x+(u===2?-2:1)*k, xm=x+(u===0?2:-1)*k;
     const a=f(xp)+f(xm);assert.equal(a,1-f(x));Y+=(i+2)*a;w+=i+2;controls++;
    }
    assert.equal(Y,w*(1-f(x)));weighted++;
   }
  }
 }
 return [controls,weighted];
}
const [rigidityLocal,rigidityWeighted]=scaleEquality();
function kills(m,r){
  const k=3*r-2*m; if(k<=0||r===2*m)return false;
  if(k>m)return true;
  const d=(2*m+r)/gc(2*m,r);return (3n**BigInt(m-k+1))%BigInt(d)!==0n;
}
const rows=[[7,4],[10,7],[11,3],[11,10]];
assert.deepEqual(rows.map(([m,r])=>kills(m,r)),[false,false,false,true]);
let newlyExcluded=0, oldSurvivors=0, first=[];
for(let m=2;m<=500;m++)for(let r=Math.floor(2*m/3)+1;r<m;r++){
  const d=(2*m+r)/gc(2*m,r);
  if(Array.from({length:d},(_,x)=>x+1).some(p=>d%p===0&&p*r>2*m+r&&p>1&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,x)=>x+2).every(a=>p%a!==0)))continue;
  oldSurvivors++;
  if(kills(m,r)){newlyExcluded++;if(first.length<12)first.push([m,r,d]);}
}
console.log(JSON.stringify({pairs,kernelChecks,exceptional,cayley,covers,high,boxes,rigidityLocal,rigidityWeighted,oldSurvivors,newlyExcluded,first,remainingNamed:rows.filter(([m,r])=>!kills(m,r))},null,2));
