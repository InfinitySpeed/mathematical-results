const assert = require("node:assert/strict");
const d=10000n;
const v=[[999,1000,2000],[7000,7999,8000],[4000,8000,9000]];
const sep=[9997,9998,9999];
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function crosses(mask,width){
  let reach=mask&7,old,notBottom=0,notTop=0;
  for(let col=0;col<width;col++){notBottom|=3<<(3*col);notTop|=6<<(3*col);}
  do{
    old=reach;
    reach|=mask&((reach<<3)|(reach>>3)|((reach&notBottom)<<1)|((reach&notTop)>>1));
  }while(old!==reach);
  return !!(reach&(7<<(3*(width-1))));
}
function weight(probs,mask){
  let w=1n;
  for(let i=0;i<probs.length;i++){const p=BigInt(probs[i]);w*=mask>>i&1?p:d-p;}
  return w;
}
const blockMasks=Array.from({length:512},(_,i)=>i).filter(i=>crosses(i,3));
const weights=(cols)=>blockMasks.map(m=>weight(cols.flat(),m));
const sum=(values)=>values.reduce((a,b)=>a+b,0n);
const config=(p,q,r)=>[p,q,r].map((s,i)=>s.map(j=>v[i][j]));
const aligned=perms.map(p=>config(p,p,p));
const alignedWeights=aligned.map(weights);
let A=0n,P=0n,best;
for(const w of alignedWeights)if(sum(w)>A)A=sum(w);
for(const p of perms)for(const q of perms)for(const r of perms){
  const c=config(p,q,r),n=sum(weights(c));
  if(n>P){P=n;best=c;}
}
assert.equal(A,264704795137216n*10n**21n);
assert.equal(P,265312142314816n*10n**21n);
const Q=sep.map(BigInt).reduce((a,b)=>a*b,1n);
assert(P*Q*1000n>A*d**3n*1001n);
const compatible=Array.from({length:8},(_,m)=>blockMasks.map((l,i)=>blockMasks.flatMap((r,j)=>
  crosses(l|(m<<9)|(r<<12),7)?[j]:[])));
function twoBlocks(L,R,separator){
  let total=0n;
  for(let m=1;m<8;m++){
    const sw=weight(separator,m);
    if(!sw)continue;
    let subtotal=0n;
    for(let i=0;i<L.length;i++)for(const j of compatible[m][i])subtotal+=L[i]*R[j];
    total+=sw*subtotal;
  }
  return total;
}
// At an all-open separator even two independently oriented blocks factor exactly.
for(const L of alignedWeights)for(const R of alignedWeights)
  assert.equal(twoBlocks(L,R,[10000,10000,10000]),d**3n*sum(L)*sum(R));
let A2=0n;
for(const L of alignedWeights)for(const R of alignedWeights)for(const p of perms){
  const n=twoBlocks(L,R,p.map(i=>sep[i]));
  if(n>A2)A2=n;
}
const W=weights(best),P2=twoBlocks(W,W,sep);
assert(P2>A2);
assert(P2*Q*(100000n**2n)>A2*d**3n*(100199n**2n));
assert(A2<=A*A*d**3n);
assert(P2>=P*P*Q);
console.log(JSON.stringify({blockLayouts:216,separatorOpenNumerator:String(Q),
  twoBlockAlignedLayouts:216,fullSeparatorFactorizationChecks:36,
  blockWitness:best,singleIndependent:String(P),singleAligned:String(A),
  twoBlockWitness:String(P2),twoBlockAligned:String(A2)}));
