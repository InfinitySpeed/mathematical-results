import assert from "node:assert/strict";
let exact=0, tuples=0, three=0, packing=0, packetChecks=0;
function quotas(N,p,L=[],f){if(p===1){f(L.concat(N));return;}for(let i=1;i<=N-p+1;i++)quotas(N-i,p-1,L.concat(i),f);}
const controls=[];
for(let N=1;N<=6;N++){
 const D=[];
 for(let c=0;c<=N;c++)for(let y0=0;y0<=N;y0++)for(let y1=0;y1<=N;y1++)for(let y2=0;y2<=N;y2++){
  let b=N-c-y0-y1-y2,x=[b+y0,b+y1,b+y2];
  if(x.some(v=>v<0))continue;
  D.push({m:[...x,y0,y1,y2,c],b:Math.max(0,-b)});
 }
 const S=Array.from({length:N+1},()=>[]);
 for(let z=0;z<=N;z++)for(let c=0;c<=z;c++)for(let u=0;u<=z;u++)for(let v=0;v<=z;v++)for(let w=0;w<=z;w++){
  let d=z-c-u-v-w,m=[d+u,d+v,d+w,u,v,w,c];
  if(m.every(a=>a>=0))S[z].push(m);
 }
 function split(m,L,i=0){if(i===L.length-1)return true;for(const z of S[L[i]])if(z.every((v,k)=>v<=m[k])&&split(m.map((v,k)=>v-z[k]),L,i+1))return true;return false;}
 for(let p=1;p<=Math.min(4,N);p++)quotas(N,p,[],L=>{
  let exists=false;const pred=L.filter(x=>x%2).length<=1;
  for(let {m,b} of D){const brute=split(m,L);assert.equal(brute,L.filter(x=>x%2).length<=N-2*b);exists ||= !brute;exact++;}
  assert.equal(!exists,pred);tuples++;
 });
 three+=D.length;
}
let seed=20261220;function next(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
for(let k=0;k<2000;k++){
 const H=2+next(16),p=2+next(7),d=1+next(H),stock=(p-1)*(H-1);
 let left=Array.from({length:next(45)},()=>1+next(H));const items=left.slice();
 let total=stock+items.reduce((x,y)=>x+y,0),q=[];
 for(let i=0;i<p-1;i++){let b=next(total+1);q.push(b);total-=b;}
 let ones=stock;
 for(let b of q){
  while(b){let i=left.findIndex(v=>v<=b);if(i<0){assert(ones>=b);ones-=b;b=0;}else b-=left.splice(i,1)[0];}
 }
 assert.equal(ones+left.reduce((x,y)=>x+y,0),total);packing++;
 // Prefix-packet independent exact validation on an arbitrary multiset.
 let a=Array.from({length:20+next(70)},()=>1+next(H)),removed=0;
 while(a.length>=d){let sum=0,M=new Map([[0,0]]),pair=null;
  for(let i=0;i<d;i++){sum+=a[i];let b=sum%d;if(M.has(b)){pair=[M.get(b),i+1];break;}M.set(b,i+1);}
  assert(pair);let z=a.splice(pair[0],pair[1]-pair[0]);let w=z.reduce((x,y)=>x+y,0);assert(w>0&&w<=d*H&&w%d===0);removed+=w;packetChecks++;
 }
}
console.log({three,tuples,exact,packing,packetChecks});