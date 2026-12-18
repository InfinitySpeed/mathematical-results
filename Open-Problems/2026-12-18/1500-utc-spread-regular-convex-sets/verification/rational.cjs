"use strict";
// Independent rational-digit checks, representing all rows in units of q^J.
// Uses adjacent gaps and enumerated masks; no functions shared with verify.cjs.
function insist(t){if(!t)throw new Error("rational replay failed")}
let blocks=0,gaps=0,diffs=0;
for(const [p,q] of [[17n,5n],[7n,2n],[15n,4n],[39n,10n],[4n,1n]]){
 for(let j=1;j<=8;j++){
  const pow=Array.from({length:j},(_,i)=>(p-q)*p**BigInt(i)*q**BigInt(j-i-1));
  const rows=Array.from({length:1<<j},(_,mask)=>pow.reduce((s,x,i)=>s+((mask>>i)&1?x:0n),0n));
  for(let z=1;z<rows.length;z++){
   insist(rows[z]-rows[z-1]>=q**BigInt(j));
   gaps++;
  }
  for(let h=1;h<=j;h++){
   const qj=q**BigInt(j), length=q**BigInt(j-h)*p**BigInt(h)-qj;
   for(let a=0;a<rows.length;a+=1<<h){
    const b=a+(1<<h)-1, m=a+(1<<(h-1));
    insist(rows[b]-rows[a]===length);
    const gap=rows[m]-rows[m-1];
    insist(gap*q**BigInt(h)>=(p-2n*q)*p**BigInt(h-1)*q**BigInt(j));
    blocks++;
   }
   let maximum=0n;
   for(let a=0;a<1<<h;a++)for(let b=0;b<1<<h;b++){
    const gap=rows[b]-rows[a], digit=pow.slice(0,h).reduce((sum,x,i)=>sum+BigInt(((b>>i)&1)-((a>>i)&1))*x,0n);
    insist(gap===digit);if(gap>maximum)maximum=gap;diffs++;
   }
   insist(maximum===length);
  }
 }
}
console.log(JSON.stringify({blocks,gaps,diffs}));
