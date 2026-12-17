
'use strict';
const assert=require('node:assert/strict');
function injections(n,k) {
  const out=[], x=[];
  function go(used) {
    if(x.length===k){out.push(x.slice());return;}
    for(let i=0;i<n;++i)if(!(used>>i&1)){
      x.push(i);go(used|1<<i);x.pop();
    }
  }
  go(0);return out;
}
function make(sizes, links) {
  const g=[],off=[];
  for(const n of sizes) {
    const s=g.length;off.push(s);
    for(let i=0;i<n;i++)g.push([s+(i+1)%n,s+(i+n-1)%n]);
  }
  for(const [c,a,d,b] of links)for(let i=0;i<a.length;i++){
    const u=off[c]+a[i],v=off[d]+b[i];g[u].push(v);g[v].push(u);
  }
  return g;
}
function has(g,L) {
  function go(v,s,m,d) {
    if(d===L)return g[v].includes(s);
    for(const w of g[v])if(w>s&&!(m>>w&1)&&go(w,s,m|1<<w,d+1))return true;
    return false;
  }
  for(let s=0;s+L<=g.length;s++)if(go(s,s,1<<s,1))return true;
  return false;
}
function sig(g) {
  return [4,8,16].reduce((s,L)=>s+(L<=g.length&&has(g,L)?1<<L:0),0);
}
function options(p,q,k,onlyClean) {
  const out=[];
  const aa=injections(p,k).filter(a=>a.every((x,j)=>j===0||x>a[j-1]));
  for(const a of aa)for(const b of injections(q,k)){
    const n=sig(make([p,q],[[0,a,1,b]]));
    if(!onlyClean||!n)out.push([a,b,a.reduce((s,x)=>s|1<<x,0),n]);
  }
  return out;
}
const pairExpected=[[5,5,2,0],[5,7,4,0],[7,7,4,0]];
for(const [p,q,k,want] of pairExpected) {
  const C=options(p,q,k,false);
  assert.equal(C.filter(x=>!x[3]).length,want);
  console.log('pair',p,q,k,C.length);
}
const cases=[
  [5,7,7,3,2,{65536:4900,65792:1960}],
  [5,7,7,2,2,{0:7840,256:1960,65536:3920}],
  [7,5,5,3,3,{256:4200,65536:1400,65792:4200}],
  [7,5,7,3,3,{65536:1960,65792:3920}],
  [7,7,7,3,3,{65536:2744}],
  [7,5,5,3,2,{0:10500,256:2800,65536:2100,65792:1400}],
  [7,5,7,3,2,{0:1960,65536:15680,65792:5880}],
  [7,7,5,3,2,{0:1960,65536:7840,65792:1960}],
  [7,7,7,3,2,{65536:13720,65792:2744}]
];
for(const [m,p,q,k,l,want] of cases){
  const A=options(m,p,k,true),B=options(m,q,l,true);
  const c={};
  for(const [a,b,x] of A)for(const [d,e,y] of B)if(!(x&y)){
    const n=sig(make([m,p,q],[[0,a,1,b],[0,d,2,e]]));c[n]=(c[n]??0)+1;
  }
  assert.deepEqual(c,want);console.log('star',m,p,q,k,l,c);
}
