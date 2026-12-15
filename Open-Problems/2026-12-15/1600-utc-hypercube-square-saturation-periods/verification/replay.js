'use strict';
const replay=()=>{

const out=[];let tests=0,ones=0,replay=0,edgeTests=0,faceTests=0;
for(let a=0;a<=2;a++)for(let b=0;b<=a;b++)for(let c=0;c<=b;c++)for(let z=0;z<=4;z++){
 if(!b)continue;const sizes=[z,a,b,c],dir=sizes.flatMap((m,k)=>Array(m).fill(k)),d=dir.length,groups=Array.from({length:4},()=>[]);
 for(let i=0;i<d;i++)groups[dir[i]].push(i);
 const vars=[];for(let s=0;s<4;s++)for(let k=0;k<4;k++)if(s<(s^k)||!k)if(sizes[k])vars.push([s,k]);
 const bits=Array(4).fill(0),hit={};
 const check=()=>{
  const keys=Array.from({length:4},()=>0);
  for(let s=0;s<4;s++)for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){
   const h=(bits[s]>>i&1)+(bits[s^dir[j]]>>i&1)+(bits[s]>>j&1)+(bits[s^dir[i]]>>j&1);
   if(h===4)return;if(h!==3)continue;
   if(!(bits[s]>>i&1))keys[s]|=1<<i;
   if(!(bits[s^dir[j]]>>i&1))keys[s^dir[j]]|=1<<i;
   if(!(bits[s]>>j&1))keys[s]|=1<<j;
   if(!(bits[s^dir[i]]>>j&1))keys[s^dir[i]]|=1<<j;
  }
  if(bits.some((v,i)=>(v|keys[i])!==(1<<d)-1))return;
  const n=bits.reduce((s,n)=>s+n.toString(2).replaceAll('0','').length,0);
  (hit[n]??={num:0,example:bits.slice()}).num++;
  ones++;
  const synd=Array.from({length:1<<d},(_,x)=>dir.reduce((s,k,j)=>s^(x>>j&1?k:0),0));
  const mask=synd.map(s=>bits[s]);
  const has=(x,i)=>(mask[x]>>i&1)!==0;
  let m=0;
  for(let x=0;x<mask.length;x++)for(let i=0;i<d;i++)if(!(x>>i&1)){
    edgeTests++;if(has(x,i)!==has(x^(1<<i),i))throw Error('asymmetry');
    const y=x^(1<<i);if(has(x,i)){m++;continue;}
    if(!dir.some((_,j)=>j!==i&&has(x,j)&&has(y,j)&&has(x^(1<<j),i)))throw Error('nonedge');
  }
  for(let x=0;x<mask.length;x++)for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)if(!(x>>i&1)&&!(x>>j&1)){
    faceTests++;if(has(x,i)&&has(x,j)&&has(x^(1<<j),i)&&has(x^(1<<i),j))throw Error('face');
  }
  if(m*8!==n*(1<<d))throw Error('density');replay++;
 };
 function go(i){if(i===vars.length){tests++;check();return;}const [s,k]=vars[i],t=s^k;go(i+1);for(const j of groups[k]){bits[s]|=1<<j;bits[t]|=1<<j;go(i+1);bits[s]&=~(1<<j);bits[t]&=~(1<<j);}}
 go(0);out.push({a,b,c,z,hit});
}
return {tests,ones,replay,edgeTests,faceTests,out};
};
const r=replay();
if(r.tests!==1364726||r.ones!==518||r.replay!==518||r.edgeTests!==383304||r.faceTests!==702176)throw Error('replay totals');
console.log(JSON.stringify(r,null,2));
