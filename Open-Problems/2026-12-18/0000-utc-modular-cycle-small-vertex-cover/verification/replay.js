"use strict";
const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
function cycle(h,N) {
 const p=[0];
 function ord(used){
  if(p.length===h){
   let a=[0];
   for(let j=0;j<h;j++){
    const m=(1<<p[j])|(1<<p[(j+1)%h]), b=new Set();
    for(const z of a)for(let i=0;i<N.length;i++) if(!(z>>i&1)&&(N[i]&m)===m)b.add(z|1<<i);
    a=[...b]; if(!a.length)return false;
   }
   return true;
  }
  for(let i=1;i<h;i++)if(!(used>>i&1)){p.push(i);if(ord(used|1<<i))return true;p.pop()}
  return false;
 }
 return ord(1);
}
function profile(k,n) {
 const h=k+1,F=(1<<h)-1,b=n-h,res=[0,0,0,0];
 for(let u=1;u<=Math.min(b,k);u++){
  const S=Array.from({length:F-1},(_,i)=>i+1).sort((a,b)=>pop(b)-pop(a)||a-b);
  const c=Array(u).fill(F);
  function visit(j,d){
   if(c.length===b){
    const type=u===1&&c.slice(1).every(y=>y===c[1]&&pop(y)===k)?2:n===2*k+2&&u===k&&pop(c.at(-1))===1?3:1;
    if(cycle(h,c)!==(type===1))throw Error(JSON.stringify({k,n,c,type}));
    res[0]++;res[type]++;return;
   }
   for(let i=j;i<S.length;i++){
    const q=S[i],cost=k-pop(q);if(cost>d)break;
    c.push(q);visit(i,d-cost);c.pop();
   }
  }
  visit(0,u-1);
 }
 return res;
}
const a=[];
for(let n=8;n<=13;n++)a.push([3,n,...profile(3,n)]);
for(let n=10;n<=12;n++)a.push([4,n,...profile(4,n)]);
a.push([5,12,...profile(5,12)]);
console.log(JSON.stringify(a));
