"use strict";
function rankDP(parts){
 let F=[0,1];
 for(const q of parts){
  const newF=[];
  for(let r=0;r<=2*(F.length-1);r++){
   let M=0;
   for(let a=0;a<F.length&&a<=r;a++){let b=Math.min(a,r-a);M=Math.max(M,F[a]+(q-1)*F[b]);}
   newF.push(M);
  }
  F=newF;
 }
 return F;
}
function upper(parts,w){
 const f=rankDP(parts),D=f.length-1,alpha=w*parts.reduce((a,b)=>a*b,1)/3;let h=0,hs=[];
 for(let s=2;s<=D;s++){const M=s+w*f[Math.floor((D-s)/2)];if(M>h){h=M;hs=[s];}else if(M==h)hs.push(s);}
 return {h,alpha,hs,F:f,parts,w};
}
const examples=[[1,[3,3,3,3],1],[2,[3,3,3,3],2],[3,[3,3,3,3],3],[4,[3,3,3,4],1],[5,[3,3,3,4],2],[6,[3,3,3,4],2],[7,[3,3,4,4],1],[8,[3,3,4,4],2],[9,[3,3,4,4],2],[10,[3,4,4,4],1],[11,[3,3,3,5],1],[12,[3,3,3,5],2],[13,[3,3,4,5],2],[14,[3,3,4,5],1],[15,[3,4,4,5],1],[16,[3,3,5,5],1],[17,[3,3,3,6],1],[18,[3,3,4,6],1],[19,[3,4,4,6],1],[20,[3,3,5,6],1],[21,[3,3,3,7],1],[22,[3,3,4,7],1],[23,[3,3,3,8],1],[24,[3,3,4,8],1],[25,[3,3,3,9],1],[26,[3,3,3,10],1],[27,[3,3,3,3,3],1],[28,[3,3,3,3,3],2],[29,[3,3,3,3,4],1],[30,[3,3,3,4,4],1],[31,[3,3,4,4,4],1],[32,[3,3,3,3,5],1],[33,[3,3,3,4,5],1],[34,[3,3,3,3,6],1],[35,[3,3,3,3,7],1],[36,[3,3,3,3,3,3],1],[37,[3,3,3,3,3,4],1]];
for(const [id,p,w] of examples){const r=upper(p,w);if(r.h>=r.alpha)throw Error('Residual exception '+id);console.log(id,r.h,r.alpha);}
