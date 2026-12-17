'use strict';

function make(w){
 const L=Array.from({length:3**w},(_,id)=>Array.from({length:w},(_,i)=>Math.floor(id/3**i)%3)).filter(a=>!a.some((x,i)=>!x&&!a[(i+1)%w])).map(a=>({a,w:a.reduce((s,x)=>s+x,0),z:a.reduce((s,x,i)=>s|(!x?1<<i:0),0),t:a.reduce((s,x,i)=>s|(x===2?1<<i:0),0)}));
 const rot=x=>((x<<1)|(x>>(w-1)))&((1<<w)-1);
 const rr=x=>(x>>1)|((x&1)<<(w-1));
 const S=[],ix=new Map,P=L.map(()=>[]);
 for(const [a,A] of L.entries())for(const [b,B] of L.entries())if(!(A.z&B.z)){ix.set(a*L.length+b,S.length);S.push([a,b]);P[a].push(b);}
 const E=S.map(([a,b])=>P[b].filter(c=>!(L[b].z&~(L[a].t|L[c].t|rot(L[b].t)|rr(L[b].t)))).map(c=>[ix.get(b*L.length+c),2*L[b].w-5]));
 const di=new Int16Array(S.length);let iter=0;
 for(;iter<=S.length;iter++){let change=false;for(let i=0;i<S.length;i++)for(let [j,z] of E[i])if(di[i]+z<di[j]){di[j]=di[i]+z;change=true;}if(!change)break;}
 if(iter>S.length)throw Error('negative cycle');
 for(let i=0;i<S.length;i++)for(let e of E[i]){e[1]+=di[i]-di[e[0]];if(e[1]<0)throw Error('potential');}
 const rotcol=(a,k,sgn)=>a.map((_,i)=>a[(k+sgn*i+w)%w]).join(''), M=new Map(L.map((x,i)=>[x.a.join(''),i]));
 const starts=S.map(([a,b],i)=>i).filter(i=>{let [a,b]=S[i];for(let k=0;k<w;k++)for(let s of [1,-1]){let j=ix.get(M.get(rotcol(L[a].a,k,s))*L.length+M.get(rotcol(L[b].a,k,s)));if(j<i)return false;}return true;});
 return {L,S,E,di,iter,starts};
}
function sweep(G,K,N){
 const {L,S,E,di,iter,starts}=G,P=G.S.length;
 let C=Array(N+1).fill(Infinity), W=[],trans=[0,0],maxSpread=0,total=0;
 for(const s of starts){
  let Q=[s*(K+1)],que=[],marks=new Int32Array(P*(K+1)),prev=new Map([[0,Q]]);
  for(let n=1;n<=N;n++){
   que=[];for(let p of Q){let i=Math.floor(p/(K+1)),r=p%(K+1);for(let [j,v] of E[i])if(v+r<=K){let y=j*(K+1)+v+r;if(marks[y]!==n){marks[y]=n;que.push(y);}}}
   let q=Infinity;for(let r=0;r<=K;r++)if(marks[s*(K+1)+r]===n){q=r;break;}if(q<C[n])C[n]=q,W[n]=s;
   const old=prev.get(n-4);
   if(old&&old.length===que.length&&old.every(y=>marks[y]===n)){
    trans[0]++;trans[1]=Math.max(trans[1],n);
    for(let k=n+1;k<=N;k++){let q=C[k];for(let t of prev.get(n-3+(k-n-1)%4)??que)if(Math.floor(t/(K+1))===s&&t%(K+1)<q){q=t%(K+1);W[k]=s;}C[k]=q;}
    break;
   }
   prev.set(n,que);Q=que;
  }
 }
 return {C,W,trans};
}

function literal(G,w,scale,shift){
 const {L,S,E,di}=G,N=L.length,H=new Map(S.map(([a,b],i)=>[a*N+b,i]));
 let arcs=0,comparisons=0;
 for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++){
  const A=L[a].a,B=L[b].a,C=L[c].a,i=H.get(a*N+b),j=H.get(b*N+c);
  const allow=B.every((x,k)=>x!==0||(A[k]!==0&&C[k]!==0&&[A[k],C[k],B[(k+w-1)%w],B[(k+1)%w]].includes(2)));
  const e= i!==undefined&&j!==undefined?E[i].find(t=>t[0]===j):undefined;
  if((i!==undefined&&j!==undefined&&allow)!==(e!==undefined))throw Error('literal triple');
  if(e){if(e[1]!==scale*L[b].w-shift+di[i]-di[j])throw Error('wrong cost');arcs++;}
  comparisons++;
 }
 return [arcs,comparisons];
}
function literalWitness(C,w,cost){
 const n=C.length;
 for(let j=0;j<n;j++)for(let i=0;i<w;i++){
  const a=[C[(j+n-1)%n][i],C[(j+1)%n][i],C[j][(i+w-1)%w],C[j][(i+1)%w]];
  if(!C[j][i]&&(!a.includes(2)||a.includes(0)))throw Error('bad witness');
 }
 if(C.flat().reduce((s,x)=>s+x,0)!==cost)throw Error('weight');
}
function get(G,s,n,k){
 const rec=(v,n,k,M)=>{
  if(n===0)return !k&&v===s?[]:null;
  const key=[v,n,k].join();if(M.has(key))return null;
  for(const [j,z] of G.E[v])if(z<=k){let p=rec(j,n-1,k-z,M);if(p)return [G.L[G.S[v][1]].a,...p];}
  M.add(key);return null;
 };
 return rec(s,n,k,new Set);
}
function equalCount(a,b,c){
 const M=a*c, norm=(u,v)=>{
  const k=Math.floor(v/c);u-=b*k;v-=c*k;
  return ((u%a+a)%a)+v*a;
 };
 const opt=Array.from({length:M},(_,i)=>{let u=i%a,v=Math.floor(i/a);return [[0,0],[1,0],[0,1],[1,1]].map(([x,y])=>norm(u-x,v-y));});
 if(opt.some(x=>new Set(x).size<4))return null;
 const bits=opt.map(a=>a.reduce((s,j)=>s|1n<<BigInt(j),0n)),F=(1n<<BigInt(M))-1n;
 const can=Array.from({length:M},(_,i)=>bits.filter(b=>b&(1n<<BigInt(i))));
 let visited=0;
 function bt(u){if(u===F)return 1;visited++;
  let i=0;while(u&(1n<<BigInt(i)))i++;
  return can[i].reduce((s,v)=>s+((v&u)?0:bt(u|v)),0);
 }
 const count=M%4?0:bt(0n);
 const gcd=(a,b)=>b?gcd(b,a%b):a,d=gcd(a,b);
 const R=!(a%2||b%2||(c*a/d)%2),C=!(c%2||a%2);
 const formula=(R?2**(1+d/2):0)+(C?2**(1+c/2):0)-(R&&C?4:0);
 if(count!==formula)throw Error(['equalCount',a,b,c,count,formula]);return {count,R,C,visited};
}

const assert=(ok)=>{if(!ok)throw Error('assert');};
const text=x=>console.log(JSON.stringify(x));
const G=make(4),r=sweep(G,5,50),C=[0,3,2,5];
assert(G.L.length===56&&G.S.length===2592&&G.iter===2&&G.starts.length===436);
assert(r.trans.join()=== '436,12');
for(let n=3;n<=50;n++){
 assert(r.C[n]===C[n%4]); literalWitness(get(G,r.W[n],n,C[n%4]),4,(5*n+C[n%4])/2);
}
const li=literal(G,4,2,5);assert(li.join()==='117490,175616');
let ctl=0,yes=0,rowOnly=0,colOnly=0,both=0,nodes=0;
for(let a=1;a<=10;a++)for(let c=1;a*c<=64&&c<=12;c++)for(let b=0;b<a;b++){
 const z=equalCount(a,b,c);if(z){ctl++;yes+=z.count>0;nodes+=z.visited;if(z.R&&z.C)both++;else if(z.R)rowOnly++;else if(z.C)colOnly++;}
}
assert([ctl,yes,rowOnly,colOnly,both,nodes].join()==='452,146,18,64,64,39801');
text({literal:li,trans:r.trans,witnesses:48,skew:{ctl,yes,rowOnly,colOnly,both,nodes}});
