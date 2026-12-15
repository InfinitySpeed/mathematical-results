"use strict";
const assert = require("node:assert/strict");
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(a,n)=>((a%n)+n)%n;
const choose=(n,k)=>k<0||k>n?0:k===0?1:choose(n-1,k-1)+choose(n-1,k);
const stats={countChecks:0,masks:0,permutations:0,parameterCases:0,witnesses:0,balancedGapChecks:0,cayleyCases:0};
function witness(n,k,b) {
  const d=gcd(n,b), L=n/d, r=k%L, q=Math.floor(k/L);
  if(r===L-1 || q>=d) return null;
  const B=new Set();
  for(let j=1;j<=r;j++) B.add(mod(-j*b,n));
  for(let a=1;a<=q;a++) for(let j=0;j<L;j++) B.add(mod(a+j*b,n));
  return B;
}
function omitted(n,b,B) {
  const used=new Set([b]);
  for(let i=1;i<n;i++) if(i!==b) {
    const s=B.has(i)?(i+b)%n:i;
    if(used.has(s)) return null;
    used.add(s);
  }
  for(let j=0;j<n;j++) if(!used.has(j)) return j;
}
for(let n=2;n<=18;n++)for(let b=1;b<n;b++){
  const free=Array.from({length:n},(_,i)=>i).filter(i=>i&&i!==b);
  const hits=Array(n).fill(0);
  for(let mask=0;mask<2**free.length;mask++){
    const B=new Set(free.filter((_,i)=>mask>>i&1));++stats.masks;
    const c=omitted(n,b,B);if(c===null)continue;
    assert.equal(c,mod(-B.size*b,n));hits[B.size]++;
  }
  const L=n/gcd(n,b);
  for(let k=0;k<=n-2;k++){++stats.countChecks;assert.equal(hits[k],k%L===L-1?0:choose(n/L-1,Math.floor(k/L)));}
}
function permute(a, i, f) {
  if(i===a.length)return f(a);
  for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];permute(a,i+1,f);[a[i],a[j]]=[a[j],a[i]];}
}
for(let n=2;n<=9;n++)for(let k=0;k<=Math.floor((n-2)/2);k++){
  const hist=Array(n).fill(0);
  permute(Array.from({length:n},(_,i)=>i),0,a=>{
    ++stats.permutations; const C=new Set([(a[0]+a[1])%n]);
    for(let i=2;i<n;i++)C.add((a[i]+a[i<k+2?1:0])%n);
    if(C.size===n-1)for(let s=0;s<n;s++)if(!C.has(s))hist[s]++;
  });
  for(let c=0;c<n;c++){
    let hits=0;
    for(let b=1;b<n;b++){
      const d=gcd(n,b),L=n/d;
      if(k%L===L-1)continue;
      for(let t=0;t<n;t++) if(mod(2*t-k*b,n)===c) hits+=choose(d-1,Math.floor(k/L));
    }
    const fac=x=>x===0?1:x*fac(x-1);
    ++stats.countChecks;assert.equal(hist[c],hits*fac(k)*fac(n-2-k));
  }
  assert(hist.some(x=>x));
  assert.equal(!hist[0],n%4===0&&k===n/2-1);
  if(!hist[0])assert(hist.every((x,j)=>Boolean(x)===Boolean(j%2)));
}
for(let n=2;n<=200;n++)for(let k=0;k<=Math.floor((n-2)/2);k++){
  ++stats.parameterCases;
  const blocked=n%4===0&&k===n/2-1, b=n%2===0&&k%2===1&&!blocked?2:1;
  const w=witness(n,k,b);assert(w);assert.equal(w.size,k);
  assert(!w.has(0)&&!w.has(b));
  const missing=omitted(n,b,w);assert.equal(missing,mod(-k*b,n));
  if(!blocked){assert(n%2===1||missing%2===0);++stats.witnesses;}
  else for(let c=1;c<n;c++){++stats.balancedGapChecks;const S=witness(n,k,c);
    if(S) assert.equal(omitted(n,c,S)%2,1);
  }
}
function checkGroup(shape){
  const n=shape.reduce((a,b)=>a*b,1);if(n>16||n%2)return;
  function add(a,b){let q=1,s=0;for(const m of shape){
    s+=q*((a%m+b%m)%m);a=Math.floor(a/m);b=Math.floor(b/m);q*=m;
  }return s;}
  const two=new Set(Array.from({length:n},(_,i)=>add(i,i)));
  const k=n/2-1; let rainbow=false,zero=false, expected=false;
  for(let b=1;b<n;b++){
    let L=1;for(let t=b;t!==0;t=add(t,b))L++;
    let kb=0;for(let j=0;j<k;j++)kb=add(kb,b);
    expected ||= ((n/2)%L!==0&&two.has(kb));
    const a=Array.from({length:n},(_,i)=>i).filter(i=>i&&i!==b);
    for(let mask=0;mask<2**a.length;mask++){
      let m=mask, w=0;while(m){m&=m-1;++w;}if(w!==k)continue;
      ++stats.cayleyCases;
      const used=new Set([b]);for(let i=0;i<a.length;i++)used.add(mask>>i&1?add(a[i],b):a[i]);
      if(used.size!==n-1)continue;
      rainbow=true;
      for(let j of two)if(!used.has(j))zero=true;
    }
  }
  assert.equal(zero,expected);if(n%4===0)assert(!zero);
}
for(const s of [[2],[4],[6],[8],[10],[12],[14],[16],[2,2],[2,4],[2,6],[2,8],[4,4],[2,2,2],[2,2,4],[2,2,2,2],[3,4],[2,2,3]])checkGroup(s);
console.log(JSON.stringify(stats));
