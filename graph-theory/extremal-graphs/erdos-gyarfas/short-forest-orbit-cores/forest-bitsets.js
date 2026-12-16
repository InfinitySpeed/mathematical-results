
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
function verify(K){const lim=K===31?-1:(1<<(K+1))-1;const w=7,A=alphabet(K),V=[],key=new Map();
function phase(W){return W.reduce((v,j,i)=>A[j].phase<0?v:v|1<<((i+1+A[j].phase)&1),0);}
function ok(W,b){return W.every((j,i)=>compatible(K,A[j],A[b],W.length-i));}
function gen(W){if(W.length===w){key.set(W.join(),V.length);V.push(W);return;}for(let b=0;b<A.length;b++)if(ok(W,b))gen([...W,b]);}
gen([]);
let P=V.map(phase),H=[0,0,0,0],bad=[0,0,0,0];for(let q of P)H[q]++;
const E=V.map(W=>A.flatMap((_,b)=>ok(W,b)?[key.get([...W.slice(1),b].join())]:[]));
for(let i=0;i<V.length;i++)for(let j of E[i]){if(P[j]!==((P[i]&1)*2+(P[i]>>1)))bad[P[i]]++;}

let es=new Map;
for(let W of V){let [m,d]=W.reduce(([m,d],j,i)=>[m|A[j].m<<(i+1),d|A[j].d<<(i+1)],[0,0]);m&=lim;d&=lim;let p=phase(W);es.set([m,d,p].join(),{m,d,p});}
let S=[...es.values()];const minimal=arr=>arr.filter((x,i)=>!arr.some((y,j)=>j!==i&&x.p===y.p&&(x.m&y.m)===y.m&&(x.d&y.d)===y.d));S=minimal(S);let D=new Map;
for(let i=0;i<S.length;i++)for(let j=i;j<S.length;j++){let a=S[i],b=S[j];if(compatible(K,a,b,0)){let x={m:a.m|b.m,d:a.d|b.d,p:a.p|b.p};D.set([x.m,x.d,x.p].join(),x);}}

const pair=[...D.values()];
if(K===15){
 const out={};
 for(let L=1;L<=7;L++){
  let ct=0,adj=S.map(a=>S.map(b=>compatible(K,a,b,L)));
  function r(W){
   if(W.length===L-1){const pp=phase(W);
    const X=S.flatMap((x,i)=>W.every((j,k)=>compatible(K,x,A[j],k+1))?[i]:[]);
    const Y=S.flatMap((x,i)=>W.every((j,k)=>compatible(K,x,A[j],L-1-k))?[i]:[]);
    for(let i of X)for(let j of Y)if(adj[i][j]){
     let x=S[i].p,y=S[j].p; if(x!==((L&1)?3^y:y)||pp&&pp!==x)throw Error("phase across short path");
     ct++;
    } return;
   }
   for(let j=0;j<A.length;j++)if(ok(W,j))r([...W,j]);
  }
  r([]);out[L]=ct;
 }
 return {K,windows:V.length,ray:S.length,out};
}
function arm(L,END) {
 const ns=new Map;let cnt=0;
 function g(W){
 if(W.length===L-1){
  const pp=phase(W);
  let mm=0,dd=0;for(let i=0;i<W.length;i++)mm|=A[W[i]].m<<(i+1),dd|=A[W[i]].d<<(i+1);
  for(const z of END)if(W.every((j,k)=>compatible(K,z,A[j],L-1-k))){
    let x={m:(mm|z.m<<L)&lim,d:(dd|z.d<<L)&lim,p:pp|((L&1)?3^z.p:z.p)};if(x.p===3)continue;ns.set([x.m,x.d,x.p].join(),x);cnt++;
  }
  return;
 }
 for(let j=0;j<A.length;j++)if(ok(W,j))g([...W,j]);
 }
 g([]); return minimal([...ns.values()]);
}

const Q=S,PP=minimal(pair);
const W=Array.from({length:8},(_,j)=>j?arm(j,PP):[]);
const out={};
for(let i=1;i<=7;i++)for(let j=i;j<=7;j++){
 let n=0;
 for(const x of Q){
  const u=W[i].filter(y=>y.p===x.p&&compatible(K,x,y,0)),v=W[j].filter(y=>y.p===x.p&&compatible(K,x,y,0));
  for(const a of u)for(const b of v)if(compatible(K,a,b,0)){
   n++;if(x.p!==2||i%2||j%2)throw Error("bad two-short component");
  }
 }
 out[[i,j]]=n;
}

function tidy(A){let s=new Map(A.map(x=>[[x.m,x.d,x.p].join(),x]));return minimal([...s.values()]);}
function merge(X,Y){
 let r=[];for(let x of X)for(let y of Y)if(x.p===y.p&&compatible(K,x,y,0))r.push({m:x.m|y.m,d:x.d|y.d,p:x.p});
 return tidy(r);
}
const elementary=Array.from({length:8},(_,L)=>L?arm(L,Q):[]);
for(let L=1;L<=7;L++)if(merge(PP,elementary[L]).some(x=>x.p!==2))throw Error("phase at endpoint");
const ge=(a,b)=>a.p===b.p&&(a.m&b.m)===b.m&&(a.d&b.d)===b.d;
const close=(F,E,counts)=>{
 for(let i=0;i<32;i++){
  counts.push(F.length);
  let G=tidy(F.concat(E.flatMap(L=>merge(arm(L,F),Q))));
  if(G.every(x=>F.some(y=>ge(x,y))))return F;F=G;
 }throw Error("no closure");
};
let even=[],odd=[];
let F=close(PP.filter(x=>x.p===2),[2,4,6],even);
let G=close(tidy([1,3,5,7].flatMap(L=>merge(arm(L,F),Q))),[1,2,3,4,5,6,7],odd);
if(merge(G,Q).length)throw Error("odd short chain closes");
return {K,windows:V.length,ray:Q.length,pair:PP.length,limbs:W.map(x=>x.length),out,even,odd,closing:0};

}
const result=[verify(15),verify(31)];

console.log(JSON.stringify(result));
