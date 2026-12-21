// Run in a JavaScript engine with console.log.
console.log((()=>{
const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
let counts=[0,0,0,0],literal=0;
function test(k,E){
 const n=k+E.length,K=(1<<k)-1;
 let tau=k;
 for(let a=1;a<=K;a++)if(pc(a)<tau&&E.every(x=>x&a))tau=pc(a);
 const dp=Array(K+1).fill(-1000);dp[0]=0;
 let f=0;for(let i=0;i<k;i++)f=Math.max(f,E.filter(e=>e>>i&1).length);
 for(const e of E)for(let a=0;a<=K;a++)if(!(a&e))dp[a|e]=Math.max(dp[a|e],1+dp[a]);
 const nu=Math.max(...dp),L=k*(1+Math.log(f));
 if(tau>nu*Math.ceil(Math.sqrt(L)))throw Error("upper");
 for(let r=1;r<=k+1;r++)if(tau>nu*(r-1)+L/r+1e-8)throw Error("profile upper");
 if(E.length>7)return;
 const C=Array.from({length:n},(_,i)=>i<k?K:E[i-k]|(1<<i));
 for(let j=0;j<E.length;j++)for(let i=0;i<k;i++)if(E[j]>>i&1)C[i]|=1<<(j+k);
 let gamma=n,rho=0,d=0;
 for(const c of C)d=Math.max(d,pc(c)-1);
 for(let a=1;a<1<<n;a++){
  let union=0,p=true;
  for(let i=0;i<n;i++)if(a>>i&1){if(union&C[i])p=false;union|=C[i];}
  if(union===(1<<n)-1)gamma=Math.min(gamma,pc(a));if(p)rho=Math.max(rho,pc(a));
 }
 if(gamma!==tau||rho!==nu||d!==k-1+f)throw Error("translation");
 literal++;
}
for(let k=1;k<=4;k++)for(let F=1;F<1<<((1<<k)-1);F++){
 let E=[];for(let x=1;x<1<<k;x++)if(F>>(x-1)&1)E.push(x);
 test(k,E);counts[0]++;
}
let seed=1800;let rng=()=>((seed=Math.imul(seed,1664525)+1013904223)|0)>>>0;
for(let k=2;k<=7;k++)for(let i=0;i<80;i++){
 let E=Array.from({length:1+(rng()>>>24)%7},()=>1+(rng()>>>20)%((1<<k)-1));test(k,E);counts[1]++;
}
for(let k=3;k<=13;k++){
 const r=1+(k>>1),E=[];for(let e=1;e<(1<<k);e++)if(pc(e)===r)E.push(e);
 let t=k;for(let x=1;x<(1<<k);x++)if(pc(x)<t&&E.every(e=>x&e))t=pc(x);
 if(t!==k-r+1)throw Error("uniform");counts[2]++;
}
for(let n of [24,48,96,192]){
 const E=Array.from({length:n},()=>new Set(Array.from({length:Math.ceil(Math.sqrt(n))},()=> (rng()>>>8)%n)));
 const bad=[];for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(![...E[i]].some(x=>E[j].has(x)))bad.push([i,j]);
 const remove=new Set(bad.map(([i])=>i));let keep=E.filter((_,i)=>!remove.has(i));
 for(let i=0;i<keep.length;i++)for(let j=0;j<i;j++)if(![...keep[j]].some(x=>keep[i].has(x)))throw Error("deletion");
 for(let x=0;x<n;x++){const before=E.filter(e=>!e.has(x)).length,after=keep.filter(e=>!e.has(x)).length;if(after<before-remove.size)throw Error("robustness");counts[3]++;}
}
return {counts,literal};
})());
