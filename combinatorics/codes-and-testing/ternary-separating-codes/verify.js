const assert = require("node:assert/strict");
const R=[2034,1691,1639,1204,1390,1192,850];
const Z=[1000,1000,1193,1000,1192,1150,1342];
const patt=[[[[1,1,1],527,0],[[3,3,3],205,193],[[5,5,7],268,192]],[[[2,2,3],771,0],[[6,6,7],229,150]],[[[4,4,7],266,0],[[4,5,6],734,0]]];
const letters=m=>[0,1,2].filter(a=>m&(1<<a));
let local=0, results=[];
assert.equal(R.reduce((a,b)=>a+b),10000);
patt.forEach((ps,a)=>{
 let q=Array(7).fill(0), d=[];
 for(let [ds,p,z] of ps){
   ds.forEach(m=>{assert(letters(m).includes(a));q[m-1]+=p});
   assert.equal(Math.min(...letters(ds.reduce((x,y)=>x&y))),a);
   for(let x of letters(ds[0]))for(let y of letters(ds[1]))for(let w of letters(ds[2])){
     local++; const sorted=[x,y,w].sort((u,v)=>u-v);
     const sep=sorted[0]===sorted[1]&&sorted[1]<sorted[2];
     const v=z?1-[x,y,w].filter(t=>t>a).length:1;
     if(sep) assert.equal(v,0);
     if(x===a&&y===a&&w===a) assert.equal(v,1);
   }
   if(z)d.push([p,z]);
 }
 assert.equal(q.reduce((a,b)=>a+b),3000);
 // Compare exp(3000*S_a) to (25872/10000)^3000 by clearing denominators.
 let L=10000n**3000n, H=25872n**3000n;
 q.forEach((v,i)=>{if(v){L*=BigInt(v*Z[i])**BigInt(v);H*=BigInt(300*R[i])**BigInt(v)}});
 for(let [p,z] of d){L*=1000n**BigInt(p);H*=BigInt(z)**BigInt(p)}
 assert(L<H);
 const approx=Math.exp(q.reduce((s,v,i)=>s+(v?v*Math.log(v*Z[i]/(300*R[i])):0),0)/3000-d.reduce((s,[p,z])=>s+p*Math.log(z/1000),0)/3000);
 results.push({a,q,d,approx,exact:L<H});
});
console.log(JSON.stringify({local,results},null,2));