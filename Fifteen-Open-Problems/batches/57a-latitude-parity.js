"use strict";

const pop=x=>{let s=0;while(x){s++;x&=x-1;}return s;};
const parity=x=>pop(x)&1;
const block=f=>Array.from({length:16},(_,i)=>+f(i>>2,i&3)<<i).reduce((a,b)=>a|b,0);
const rows=Array.from({length:4},(_,i)=>block((r,c)=>r===i)),cols=Array.from({length:4},(_,i)=>block((r,c)=>c===i));
const xor=(a,b)=>a^b;
const crosses=rows.flatMap(r=>cols.map(c=>r^c));
const span=A=>{let S=new Set([0]);for(const x of A)for(const y of [...S])S.add(x^y);return S;};
const C6=span(crosses),octads=[...C6].filter(x=>pop(x)===8),C5=span(octads);
const assert=(x,s)=>{if(!x)throw Error(s);};
assert(C6.size===64&&C5.size===32&&octads.length===30,'binary codes');
assert(crosses.every(x=>pop(x)===6&&!C5.has(x))&&span(crosses).size===64,'cross rank');
const K=[[],[]], types=new Map();
for(let x=0;x<65536;x++)if(octads.every(a=>!parity(a&x))){
  const p=crosses.reduce((z,a,i)=>z|(parity(a&x)<<i),0);types.set(p,(types.get(p)??0)+1);
  assert(p===0||p===65535,'nonuniform admissible signs');
  K[+(p!==0)].push(x);
}
assert(K[0].length===1024&&K[1].length===1024,'sizes');
let minAcross=99;for(const x of K[1])minAcross=Math.min(minAcross,pop(x));
assert(minAcross===4,'separation');
const shift=K[1][0],ks=new Set(K[1]);assert(K[0].every(x=>ks.has(x^shift)),'translate');
for(let i=0;i<16;i++)for(let j=i+1;j<16;j++)assert(pop(crosses[i]&crosses[j])<=2,'cross overlap');
for(const c of crosses)for(const e of octads)assert(pop(c&e)<=4,'octad overlap');
for(const [B,k,r,l] of [[crosses,6,6,2],[octads,8,15,7]])for(let x=0;x<16;x++){
 assert(B.filter(a=>a>>x&1).length===r,'replication');for(let y=x+1;y<16;y++)assert(B.filter(a=>(a>>x&1)&&(a>>y&1)).length===l,'pair count');
}
const mixed=65534n,sat=mixed*mixed,one=4n*mixed,both=4n;
assert(sat+one+both===2n**32n,'count total masks');
console.log(JSON.stringify({profiles:[...types],minAcross,shift,saturated:String(sat),extendOne:String(one),extendBoth:String(both)}));

function gcd(a,b){return b?gcd(b,a%b):a;}
function rational(a,b){const g=gcd(Math.abs(a),b);return a/g+'/'+b/g;}
function bound(q,cap,mulN,mulD,T,a,b,K){
  const u=T-a, ans=[],m=Math.min(q,Math.floor(u/K));
  function rec(N,D){return [mulD*a*a*D+mulN*N,mulD*b*b*D];}
  ans.push(rec(m*K*K+(u-m*K)**2,1));
  for(let j=0;j<cap;j++){const v=u-j*K,z=cap-j;if(v>=0&&v<=z*K)ans.push(rec(j*K*K*z*z+(q-j)*v*v,z*z));}
  return ans;
}
function maximum(A){return A.reduce((m,x)=>m[0]*x[1]>=m[1]*x[0]?m:x);}
const Eq=[[2,1],[12,5],[29,10],[3,1],[31,10],[4,1]].map(([a,b])=>
  maximum(bound(7,5,15,7,12*b,a,b,Math.min(a,6*b-a))));
const Ec=Eq.map(([a,b])=>rational(a,b));
assert(Ec.join()==='64/1,7632/125,10993/175,468/7,1594/25,272/5','equatorial endpoint');
const Ct=[[1,4],[1,3],[1,2]].map(([a,b])=>maximum(bound(5,3,3,1,b,a,b,Math.min(a,b-a))));
assert(Ct.map(([a,b])=>rational(a,b)).join()==='1/1,23/27,1/1','cross endpoint');
for(const a of [29,31])for(const z of [16,20]){
 const t=120-2*z,Q=7200-2*z*z;
 assert(3*Q>3*a*a+5*(t-a)**2,'overlap branch 0');
 assert(Q>4*a*a+3*(t-2*a)**2,'overlap branch 1');
}
assert(7*44*44*100+9*225<64*225*100,'overlap branch 2');
console.log(JSON.stringify({Eq:Ec,Cross:Ct.map(([a,b])=>rational(a,b))}));
