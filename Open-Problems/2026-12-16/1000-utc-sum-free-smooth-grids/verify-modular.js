'use strict';
const fs=require('node:fs'), cert=JSON.parse(fs.readFileSync(process.argv[2]||'certificates.json'));let ordered=0, reversed=0, symmetric=0;
const ps=[];for(let p=2;p<=157;p++){let prime=true;for(let q=2;q*q<=p;q++)if(p%q===0){prime=false;break;}if(prime)ps.push(p);}
if(ps.length!==Object.keys(cert).length)throw Error('missing prime');
for(const p of ps){
 const str=cert[p],k=p<=2?1:p<=5?2:p<=13?3:p<=43?4:5;
 if(str.length!==p-1||!Array.from(str).every(x=>Number(x)>=0&&Number(x)<k))throw Error('partition shape');
 if(str===str.split('').reverse().join(''))symmetric++;
 for(let a=1;a<p;a++)for(let b=1;b<p;b++){let c=(a+b)%p;if(c&&str[a-1]===str[b-1]&&str[b-1]===str[c-1])throw Error('modular Schur triple');ordered++;}
 for(let i=0;i<k;i++){let S=Array.from({length:p-1},(_,x)=>x+1).filter(x=>Number(str[x-1])===i),set=new Set(S);
  for(const a of S)for(const b of S){if(set.has((p+a-b)%p))throw Error('difference failure');reversed++;}
 }
}
console.log(JSON.stringify({primes:ps.length,ordered,reversed,symmetric}));
