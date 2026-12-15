
const assert=(x,m)=>{if(!x)throw Error(m)};
const N=40000;
const weight=(n,B)=>{let c=0;for(let p=2;p*p<=n;++p)while(n%p===0){n/=p;c+=+(p===2||p>=B)}return c+(n>1&&n>=B||n===2?1:0)};
const isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
let checks=0, windows=0, strides=0, small=0, rows=[];
for(const B of [3,5,7,11,17,31,61,101,503,40001]){
const f=new Uint16Array(N+1);
for(let p=2;p<=N;p++)if((p===2||p>=B)&&isPrime(p)){
for(let a=p;a<=N;a*=p)for(let t=a;t<=N;t+=a)f[t]++;
}
for(let n=1;n<=N;n++){assert(f[n]===weight(n,B),"weights");checks++}
const smooth=[];
for(let n=1;n+2<=N;n+=2)if(f[n]===0&&f[n+2]===0)smooth.push([n,f[n+1]]);
const firstByK=[];
for(let k=2;k<=17;k++){
let hit=null, firstPredict=null;
const M=2n*BigInt(B)**BigInt(k-1);
for(let n=1;n+2<=N;n++){
const actual=f[n]%k===0&&f[n+1]%k===0&&f[n+2]%k===0;
if(actual&&hit===null)hit=n;
if(BigInt(n+2)<M){
  if(n%2===0){assert(!actual,"even start");if(n%4===2)assert(f[n]>0&&f[n]<k,"even left blocker");else assert(f[n+2]>0&&f[n+2]<k,"even right blocker")}
  else {
    const direct=f[n]===0&&f[n+2]===0&&weight(n+1,B)%k===0;
    assert(direct===actual,"odd reduction");
    if(direct&&firstPredict===null)firstPredict=n;
  }
  windows++;
}
}
const derived=smooth.find(([n,w])=>BigInt(n+2)<M&&w%k===0)?.[0]??null;
assert(firstPredict===derived,"list reduction");
if(B===5){assert(derived===null,"B5 only odd pair has weight 1");assert(hit===null||BigInt(hit)>=M-2n,"B5 bound");small++}
if(B===40001&&2**k+1<=N)assert(hit===2**k-1,"valuation-only obstruction");
if([3,5,7,9,15].includes(k))firstByK.push([k,hit]);
}
for(const d of [1,3,5,7,9,13,21,35,55].filter(d=>d<B))for(const k of [3,5,7,9,15]){
  const M=2n*BigInt(B)**BigInt(k-1);
  for(let n=1;n+2*d<=N&&BigInt(n+2*d)<M;n++){
    const run=[n,n+d,n+2*d].every(t=>f[t]%k===0);
    if(n%2===0)assert(!run,"odd stride even-start obstruction");
    else assert(run===(f[n]===0&&f[n+2*d]===0&&weight(n+d,B)%k===0),"odd stride reduction");
    strides++;
  }
}
rows.push({B,pairs:smooth.length,first:firstByK});
}
console.log(JSON.stringify({checks,windows,strides,small,rows}));
