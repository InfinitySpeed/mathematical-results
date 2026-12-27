import fs from "node:fs";
import assert from "node:assert/strict";
const E=JSON.parse(fs.readFileSync(new URL("engines.json",import.meta.url),"utf8"));
const R=JSON.parse(fs.readFileSync(new URL("results.json",import.meta.url),"utf8"));
const P=new Function(E.plucker+"\nreturn make(8)")();
const Q=new Function(E.rref+"\nreturn independent(8)")();
const same=(a,b)=>assert.deepEqual(a,b);
function bfs(engine,isP){
 let pool=[isP?Int16Array.of(1):[]],stats=[],cube=[];
 for(let rank=0;rank<=6;rank++){
  let hist={},maxE={},min=Infinity;
  for(let v of pool){
   let {rsize,mid}=isP?engine.profile(v,rank):engine.profile(v);
   let e=8-mid,key=rsize+","+e;hist[key]=(hist[key]||0)+1;
   maxE[rsize]=Math.max(maxE[rsize]||0,e);min=Math.min(min,rsize);
   if(isP&&rsize===19&&e===8)cube.push(engine.key(v));
  }
  stats.push({r:rank,count:pool.length,min,hist,maxE});
  if(rank===6)break;
  let seen=new Set,next=[];
  for(let v of pool)for(let row of engine.rows){
   let w=isP?engine.grow(v,rank,row.z):engine.grow(v,row);
   if(!w)continue;
   let key=engine.key(w);if(seen.has(key))continue;
   seen.add(key);
   if(isP?engine.pos(w,rank+1):engine.pos(w))next.push(w);
  }
  pool=next;
 }
 return {stats,cube};
}
let p=bfs(P,true),q=bfs(Q,false);
same(p.stats,R.plucker.stats);same(q.stats,R.rref);same(p.stats,q.stats);
same(p.cube.sort(),R.cube.map(x=>x.p.join(",")).sort());
for(let x of R.cube) {
 let v=Int16Array.of(1),rank=0;
 for(let t of x.relations) {
  let row=P.rows.find(a=>[a.i,a.j,a.k,a.l].join(",")===t.join(","));
  let w=P.grow(v,rank,row.z);if(w){v=w;rank++;}
 }
 same(Array.from(v),x.p);same(rank,4);same(P.profile(v,rank),{rsize:19,mid:0});
}
const D=new Function(E.diameter+"\nreturn diamCensus(8,34)")();
const I=new Function(E.independentDiameter+"\nreturn diamIndependent(8,34)")();
same(D,R.diameter);same(I,R.independentDiameter);same(D.count,5379616);same(I.sets,D.count);
const M={};for(let t of p.stats)for(let [r,e] of Object.entries(t.maxE))M[r]=Math.max(M[r]||0,e);
let pairs=0;for(let [r,e] of Object.entries(M))for(let j=2;j<=e;j++){pairs++;let k=r+","+j;assert(D.W[k]);same(D.W[k].max,I.out[k].max);same(D.W[k].count,I.out[k].count);}
same(pairs,89);same(Object.keys(D.W).length,89);same(Object.keys(I.out).length,89);
for(let [k,W] of Object.entries(D.W)){let a=W.a;let sum=new Set,restricted=new Set;for(let i=0;i<8;i++)for(let j=i;j<8;j++){sum.add(a[i]+a[j]);if(i!==j)restricted.add(a[i]+a[j]);}same(k,restricted.size+","+(sum.size-restricted.size));}
console.log("PASS: 74,993 feasible flats, both exact engines; 89 pairs; 2 x 5,379,616 integer sets; both cube templates.");
