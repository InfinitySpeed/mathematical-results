function minWitness(P){
 const Q=1000000n,X=[-Q,399500000n*Q-1n];
 const R=[X,...P.map(([x,y])=>[BigInt(x)*Q,BigInt(y)*Q])], n=R.length,T=new Int8Array(n*n*n);
 let noCollinear=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
   const [x,y]=R[a],[u,v]=R[b],[w,z]=R[c],det=(u-x)*(z-y)-(v-y)*(w-x);if(!det)throw Error('collinear');let k=det>0n?1:-1;noCollinear++;
   T[(a*n+b)*n+c]=T[(b*n+c)*n+a]=T[(c*n+a)*n+b]=k;T[(b*n+a)*n+c]=T[(c*n+b)*n+a]=T[(a*n+c)*n+b]=-k;
 }
 let tested=0,W=[];
 function f(start,S){
  if(S.length===7){
   tested++;const L=[];
   // Each edge of a strictly convex polygon independently has every
   // other vertex on one side. Count both all-left and all-right together.
   for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){
    let p=0,m=0;for(let k=0;k<7;k++)if(k!==i&&k!==j){let o=T[(S[i]*n+S[j])*n+S[k]];p|=o>0;m|=o<0;if(p&&m)break;}
    if(!(p&&m))L.push([S[i],S[j]]);
   }
   if(L.length===7)W.push(S.map(x=>x-1));return;
  }
  for(let j=start;j+7-S.length<=n;j++)f(j+1,[...S,j]);
 }
 f(1,[0]);
 return {extraPoint:['-1','399499999.999999'],tested,noCollinear,convex7:W};
}
const P=[[0,400000000],[1000,900000000],[1001,900001470],[1002,900001650],[1003,900001675],[1004,900001679],[2000,1600000000],[2001,1600000180],[2002,1600000205],[2003,1600000209],[2004,1600003192],[2005,1600003217],[2006,1600003221],[2007,1600003432],[2008,1600003436],[2009,1600003457],[3000,2500000000],[3001,2500000025],[3002,2500000029],[3003,2500000240],[3004,2500000244],[3005,2500000265],[3006,2500003192],[3007,2500003196],[3008,2500003217],[3009,2500003348],[4000,3600000000],[4001,3600000004],[4002,3600000025],[4003,3600000156],[4004,3600001099],[5000,4900000000]];
const r=minWitness(P);if(r.convex7.length!==1)throw Error('sharpness');console.log(r);
