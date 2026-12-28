"use strict";
function dist(A,B,r,k){
 const start=[A,0,k===3?0:null,0,B,k===3?0:null].filter(x=>x!==null),goal=[0,A,k===3?0:null,B,0,k===3?0:null].filter(x=>x!==null),key=s=>s.join(",");
 let q=[start],ds=new Map([[key(start),0]]),g=key(goal);
 for(let h=0;h<q.length;h++){let x=q[h],v=ds.get(key(x));if(key(x)===g)return {d:v,nodes:h+1};
 for(let shore=0;shore<2;shore++)for(let c=0;c<k;c++)if(x[shore*k+c])for(let d=0;d<k;d++)if(c!==d){let y=x.slice();y[shore*k+c]--;y[shore*k+d]++;if(y[d]>0&&y[k+d]>0&&y[d]+y[k+d]>=r)continue;let z=key(y);if(!ds.has(z)){ds.set(z,v+1);q.push(y);}}}
 return {d:null,nodes:q.length};}
let cases=0,nodes=0,twoCases=0,twoNodes=0,big=[];
for(let n=3;n<=16;n++)for(let a=1;a<=Math.floor(n/2);a++)for(let r=2;r<=n;r++){let b=n-a,s=Math.min(a,Math.max(0,n-2*r+3)),z=dist(a,b,r,3);if(z.d!==n+s)throw Error(JSON.stringify({n,a,b,r,z,s}));cases++;nodes+=z.nodes;let w=dist(a,b,r,2);if(w.d!==(s===0?n:null))throw Error("binary distance");twoCases++;twoNodes+=w.nodes;}
for(let [a,b,r] of [[12,13,3],[15,15,4],[10,15,10],[12,14,15],[15,20,12]]){let z=dist(a,b,r,3);if(z.d!==a+b+Math.min(a,Math.max(0,a+b-2*r+3)))throw Error("large");big.push({a,b,r,...z});}
console.log(JSON.stringify({cases,nodes,twoCases,twoNodes,big}));