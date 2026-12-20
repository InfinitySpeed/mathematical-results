"use strict";
let seed=1239744;const R=z=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%z;}; const p=x=>x.reduce((a,b)=>a*b,1); let matches=0,all=0,test=0;
for(let u=0;u<800;u++){
 const d=1+R(4);const parts=Array.from({length:d},()=>Array.from({length:2+R(2)},()=>1+R(3))); const ns=parts.map(x=>x.reduce((a,b)=>a+b,0)),n=p(ns); if(n>2000)continue;
 const labels=parts.map(x=>x.flatMap((k,i)=>Array(k).fill(i))), H=parts.map((x,i)=>2*Math.max(...x)>ns[i]?i:-1).filter(i=>i>=0); if(!H.length)continue;
 const heavy=new Set(H), mask=(1<<H.length)-1, high=parts.map(x=>x.indexOf(Math.max(...x)));let blocks=Array.from({length:mask+1},()=>new Map()), scale=1;const place=ns.map(k=>{const t=scale;scale*=k;return t});
 for(let id=0;id<n;id++){const V=ns.map((k,i)=>Math.floor(id/place[i])%k),s=H.reduce((a,i,j)=>a|(labels[i][V[i]]===high[i]?1<<j:0),0),l=V.reduce((a,v,i)=>a+(heavy.has(i)?0:v*place[i]),0);if(!blocks[s].has(l))blocks[s].set(l,[]);blocks[s].get(l).push(id);}
 const seen=new Set(),take=[];
 for(let s=0;s<=mask;s++){
   const t=mask^s;if(s>t)continue;
   const cnt=x=>blocks[x].values().next().value.length;
   const [m,M]=cnt(s)<=cnt(t)?[s,t]:[t,s];take.push(M);
   for(const [a,vs] of blocks[m]){
    let b=0;for(let i=0;i<d;i++)if(!heavy.has(i)) b+=((Math.floor(a/place[i])%ns[i]+Math.floor(ns[i]/2))%ns[i])*place[i];
    const ws=blocks[M].get(b);
    for(let i=0;i<vs.length;i++){const x=vs[i],y=ws[i];if(seen.has(x)||seen.has(y)||x===y||ns.some((k,j)=>labels[j][Math.floor(x/place[j])%k]==labels[j][Math.floor(y/place[j])%k]))throw Error("bad explicit match");seen.add(x);seen.add(y);matches++;}
   }
 }
 const count=take.reduce((z,x)=>z+[...blocks[x].values()].reduce((v,a)=>v+a.length,0),0);
 if(count!==n-seen.size/2||take.some(x=>take.some(y=>!(x&y))))throw Error("bad union");
 all+=n;test++;
}console.log(JSON.stringify({test,all,matches}));
