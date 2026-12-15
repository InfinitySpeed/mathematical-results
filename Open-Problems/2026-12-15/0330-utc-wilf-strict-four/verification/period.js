"use strict";

function m5relax(C){let M=C+4,best=Infinity,wit;
for(let i=1;i<5;i++)for(let j=i;j<5;j++){
 const t=(i+j)%5;if(!t)continue;
 const G=r=>M-(M-r+5)%5;
 let maxim;
 if(i===j){let half=Math.floor(M/2);half-=(half-i+5)%5;maxim=3*half+[1,2,3,4].filter(r=>r!==i&&r!==t).reduce((s,r)=>s+G(r),0);}
 else maxim=2*G(t)+G(10-i-j-t);
 const w=3*C+8-4*maxim/5;
 if(w<best){best=w;wit=[i,j]}
}
return [best,wit];}
const table=Array.from({length:10},(_,i)=>m5relax(i+6)[0]);
if(JSON.stringify(table)!==JSON.stringify([6,5,4,3,2,5,4,3,2,5]))throw Error('wrong residue table');
if(table.some((x,i)=>x<2*Math.floor(Math.ceil((i+6)/5)/2)))throw Error('weak lower bound');
console.log(table);
