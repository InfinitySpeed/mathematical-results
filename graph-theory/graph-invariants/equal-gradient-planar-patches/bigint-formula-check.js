
"use strict";
const assert=(x,s)=>{if(!x)throw Error(s)};
function check(m){
 // Independent adjacency generation, named vertices and BigInt harmonic coordinate pairs.
 let names=["A","B","C"],E=[["A","B"],["A","C"],["B","C"]];
 for(let i=1;i<=m;i++){
 let l="L"+i,c="M"+i,r="R"+i;names.push(l,c,r);E.push([l,c],[c,r]);
 for(let p of ["L","M","R"])E.push([i===1?"A":p+(i-1),p+i]);
 }
 names.push("X","Y");E.push(["L"+m,"B"],["R"+m,"C"],["M"+m,"X"],["M"+m,"Y"],["X","Y"],["X","B"],["Y","C"]);
 let f=[0n,1n];for(let i=2;i<=m+1;i++)f.push(3n*f[i-1]-f[i-2]);
 const D=4n*f[m+1],P=new Map([["A",[0n,0n]],["B",[BigInt(m+1)*D,D]],["C",[BigInt(m+1)*D,-D]]]);
 for(let i=1;i<=m;i++){let a=BigInt(i)*D,b=4n*f[i];P.set("L"+i,[a,b]);P.set("M"+i,[a,0n]);P.set("R"+i,[a,-b])}
 P.set("X",[BigInt(2*m+1)*D/2n,D/4n]);P.set("Y",[BigInt(2*m+1)*D/2n,-D/4n]);
 let harmonicChecks=0,adj=new Map(names.map(x=>[x,[]]));for(let [a,b] of E){adj.get(a).push(b);adj.get(b).push(a)}
 for(let i of names.slice(3))for(let j=0;j<2;j++){
 let s=adj.get(i).reduce((x,y)=>x+P.get(y)[j],0n);
 assert(s===BigInt(adj.get(i).length)*P.get(i)[j],"nonharmonic "+i);harmonicChecks++;
 }
 // This two-parameter basis plus constants spans all boundary assignments.
 // The differences are exact over the common denominator D; sign normalization gives absolute gradients.
 let grads=new Map(),oriented=[];
 for(let [a,b] of E){
 let d=P.get(b).map((x,i)=>x-P.get(a)[i]);assert(d.some(x=>x!==0n),"universally zero edge");
 if(d.find(x=>x!==0n)<0n)d=d.map(x=>-x);
 let key=d.join(",");if(!grads.has(key))grads.set(key,[]);grads.get(key).push(a+"→"+b);oriented.push(key)
 }
 let counts=[...grads.values()].map(v=>v.length),mx=Math.max(...counts);
 assert(mx===Math.max(m,2),"bad max multiplicity");
 assert(grads.get(D+",0").length===m,"axis size");
 let doubleClasses=0;
 for(let [k,v] of grads){if(v.length===2)doubleClasses++;if(v.length>1&&k!==D+",0")assert(v.length===2&&k.startsWith("0,"),"unexpected repetition")}
 assert(doubleClasses===m+(m===2?1:0),"horizontal multiplicity");
 return {m,V:names.length,E:E.length,harmonicChecks,gradClasses:counts.length,repeatedClasses:counts.filter(v=>v>1).length,maxMultiplicity:mx,universalAxisMultiplicity:m}
}
let cases=[],harmonicChecks=0,edges=0,totalGradClasses=0;
for(let m=1;m<=200;m++){let z=check(m);cases.push(z);harmonicChecks+=z.harmonicChecks;edges+=z.E;totalGradClasses+=z.gradClasses}
globalThis.result={cases:cases.length,harmonicChecks,edges,totalGradClasses,first:cases.slice(0,5),last:cases.at(-1)};
