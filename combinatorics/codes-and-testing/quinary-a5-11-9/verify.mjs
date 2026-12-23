import fs from 'node:fs';
import assert from 'node:assert/strict';
const W=fs.readFileSync(new URL('./A5-11-9-size27.txt',import.meta.url),'utf8').trimEnd().split('\n');
assert.equal(W.length,27);
for(const s of W)assert.match(s,/^[0-4]{11}$/);
const A=W.map(s=>[...s].reduce((x,d,i)=>x|BigInt(d)<<BigInt(3*i),0n));assert.equal(new Set(A).size,27);
const per=new Array(12).fill(0);
for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){
 const x=A[i]^A[j];let d=0;
 for(let k=0;k<11;k++)if((x>>BigInt(3*k)&7n)!==0n)d++;
 per[d]++;
}
assert.deepEqual(per,[0,0,0,0,0,0,0,0,0,310,40,1]);console.log('Verified independently: 27 words, 310 pairs at distance 9, 40 at distance 10, one at distance 11.');
