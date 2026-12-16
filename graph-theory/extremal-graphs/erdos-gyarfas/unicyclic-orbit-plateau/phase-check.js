
"use strict";
const bit = n => 1 << n;
const low = j => j & -j;
function alphabet(K) {
  const H = K + (4 << Math.floor(Math.log2(K+1)));
  const U = [{h:-2,m:1,d:0,phase:0}, {h:-1,m:0,d:1,phase:-1}];
  for(let h=0;h<H;h++){
    let m=0,d=0;
    for(let i=1;i<=Math.min(K,h+1);i++){
      const j=h-i+1;
      if(j%2===0)m|=bit(i);
      if(j===0 || j/low(j)%4===1 && low(j)<=i)d|=bit(i);
    }
    U.push({h,m,d,phase:(h+1)%2});
  }
  return U.filter((a,i)=>!U.some((b,j)=>i!==j && (a.m&b.m)===b.m &&
    (a.d&b.d)===b.d && (a.m!==b.m || a.d!==b.d || j<i)));
}
function compatible(K,a,b,l){
  for(let p=2;p-1<=K;p*=2){
    for(let i=0;i+l<=p-1;i++)
      if(a.m&bit(i) && b.m&bit(p-1-i-l))return false;
    if(p>=4)for(let i=0;i+l<=p-2;i++)
      if(a.d&bit(i) && b.d&bit(p-2-i-l))return false;
  }
  return true;
}
function phaseAudit(){
  const K=7,w=6,A=alphabet(K),m=A.length;
  const C=Array.from({length:w+1},(_,l)=>A.map(a=>A.map(b=>compatible(K,a,b,l))));
  const adj=[],vals=[[]],index=new Map([["",0]]);
  for(let u=0;u<vals.length;u++){
    const a=vals[u];adj[u]=[];
    for(let b=0;b<m;b++)if(a.every((x,j)=>C[a.length-j][x][b])){
      const t=a.concat(b).slice(-w),key=t.join(",");
      if(!index.has(key)){index.set(key,vals.length);vals.push(t);}
      adj[u].push(index.get(key));
    }
  }
  let alive=vals.map((_,i)=>i);
  for(;;){
    const keep=new Set(alive),have=new Set(alive.flatMap(x=>adj[x]));
    const next=alive.filter(x=>have.has(x)&&adj[x].some(y=>keep.has(y)));
    if(next.length===alive.length)break;
    alive=next;
  }
  let bad=0;
  for(let u of alive){
    const p=new Set(vals[u].flatMap((a,i)=>A[a].phase<0?[]:[(A[a].phase+i)%2]));
    if(p.size!==1)bad++;
  }
  if(bad)throw Error("phase audit failed");
  return {alphabet:m,states:vals.length,edges:adj.reduce((z,a)=>z+a.length,0),core:alive.length,bad};
}
function shortCycles(){
  const K=15,A=alphabet(K);
  const out=[];
  for(let n of [3,5,6,7]){
    const C=Array.from({length:n},(_,l)=>A.map(a=>A.map(b=>
      compatible(K,a,b,l)&&compatible(K,a,b,n-l))));
    let nodes=0;
    const go=(W)=>{nodes++;if(W.length===n)return true;
      return A.some((_,k)=>W.every((x,i)=>C[W.length-i][x][k])&&go(W.concat(k)));
    };
    if(go([]))throw Error("short-cycle survives "+n);
    out.push([n,A.length,nodes]);
  }
  return out;
}
console.log(JSON.stringify({phase:phaseAudit(),short:shortCycles()}));