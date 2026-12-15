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


function witnesses(J){
 for(let j=1;j<=J;j++)for(let odd of [false,true]){
   const [a,b,d]=odd?[5*j+4,10*j+6,10*j+7]:[5*j+1,10*j+3,10*j+4];
   const C=10*j+(odd?4:0),U=C+4,reach=new Uint8Array(U+1),gens=[5,a,b,d];
   reach[0]=1;let gaps=0,last=0;
   for(let i=1;i<=U;i++){
      const sum=gens.some(g=>g<i&&reach[i-g]);
      if(sum&&gens.includes(i))throw Error('nonminimal generator');
      reach[i]=sum||gens.includes(i)?1:0;
      if(!reach[i]){last=i;gaps++;}
   }
   if(last+1!==C||4*(C-gaps)-C!==2*j)throw Error('mismatch');
 }
 return 2*J;
}
console.log('witness checks:',witnesses(2000));
