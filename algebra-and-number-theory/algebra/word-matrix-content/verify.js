'use strict';
function solve(a,t,M,cap=30000){
const h=Array.from({length:a},(_,i)=>(a-i)*t),N=h.reduce((x,y)=>x+y),idx=new Map(),edges=[],states=[],sgn=BigInt(((t*a*(a-1)/2)%2)?-1:1);
const fact=[1n];for(let i=1;i<=N;i++)fact[i]=fact[i-1]*BigInt(i);
function add(A){let k=A.join();if(!idx.has(k)){if(states.length>=cap)throw Error('cap');idx.set(k,states.length);states.push(A.slice());}return idx.get(k)}
const D=h.flatMap((v,i)=>h.map((_,j)=>i===j?v:0));add(D);
function gen(A){let B=Array(a*a).fill(0),C=Array(a).fill(t),E=[];
for(let i=0;i<a;i++)for(let j=1;j<a;j++)B[i*a+j-1]=A[i*a+j];
function row(i,w){if(i===a){E.push([add(B),sgn*w]);return;}
function col(j,l,z){if(j===a){if(!l)row(i+1,z);return;}
for(let k=Math.max(0,l-C.slice(j+1).reduce((x,y)=>x+y,0));k<=Math.min(l,C[j]);k++){B[i*a+j]+=k;C[j]-=k;col(j+1,l-k,z/fact[k]);C[j]+=k;B[i*a+j]-=k;}}
col(0,A[i*a],w*fact[A[i*a]]);}
row(0,1n);return E;}
for(let i=0;i<states.length;i++)edges.push(gen(states[i]));
const gcd=(x,y)=>y===0n?(x<0n?-x:x):gcd(y,x%y);
let x=states.map((_,i)=>i===0?1n:0n),out=[],dif=[];
for(let m=0;m<=M;m++){let y=edges.map(E=>E.reduce((v,[j,k])=>v+k*x[j],0n)); const d=y.map((v,i)=>v-x[i]);let g=d.reduce(gcd,0n);out.push(String(g));dif.push(d);x=y;}
return {out,edges,states,dif};}
function direct(a,mx){
const h=Array.from({length:a},(_,i)=>a-i),W=[],lookup=new Map(),cnt=h.slice(),N=h.reduce((x,y)=>x+y);
function words(w){if(w.length===N){lookup.set(w.join(''),W.length);W.push(w);return;}for(let j=0;j<a;j++)if(cnt[j]){cnt[j]--;words([...w,j]);cnt[j]++;}} words([]);
const edges=W.map(w=>{const y=w.map(x=>Math.max(0,x-1)),z=w.flatMap((x,i)=>x===0?[i]:[]),e=[];
function dfs(i,used){if(i===a){e.push(lookup.get(y.join('')));return;}for(let j=0;j<a;j++)if(!(used>>j&1)){y[z[i]]=j;dfs(i+1,used|1<<j);}}dfs(0,0);if(e.some(x=>x===undefined))throw Error('direct edge');return e;});
const sign=BigInt(a*(a-1)/2%2?-1:1);
const gcd=(x,y)=>y===0n?(x<0n?-x:x):gcd(y,x%y);
let x=W.map((_,i)=>BigInt(i===0)),out=[];
for(let m=0;m<=mx;m++){let y=edges.map(E=>sign*E.reduce((v,j)=>v+x[j],0n));out.push(String(y.reduce((v,r,i)=>gcd(v,r-x[i]),0n)));x=y;}
const orbits=new Set(W.map(w=>{const A=Array(a*a).fill(0);w.forEach((v,i)=>A[W[0][i]*a+v]++);return A.join();}));return {out,n:W.length,orbits:orbits.size};}
function certify(a,L){
const b=a-2,expectedN={3:12,4:261}[a];
const {dif,states}=solve(a,1,b+L+expectedN-1);
const n=states.length;if(n!==expectedN)throw Error('dimension');
const u=dif.slice(b).map((d,i)=>d.map(x=>{const p=2n**BigInt(i);if(x%p)throw Error('nonintegral');return Number((x/p%4n+4n)%4n);}));
for(let i=0;i<n;i++)if(u[i].some((x,j)=>x!==u[i+L][j]))throw Error('period seed');
for(let i=0;i<L;i++){const m=i+b,raised=a===3?m%4===0:m%24<=1;
const v=u[i];if(v.every(x=>x===0)||v.every(x=>x%2===0)!==raised)throw Error('valuation pattern');}
return {a,L,n,periodVectorChecks:n,periodResidueChecks:L};}
for(const [a,L,mx] of [[3,8,56],[4,48,55]]){
const c=certify(a,L),d=direct(a,mx),s=solve(a,1,mx);
if(d.orbits!==c.n)throw Error('missing orbits');
if(d.out.some((x,i)=>x!==s.out[i]))throw Error('direct mismatch');
console.log(JSON.stringify({...c,directWords:d.n,directTimes:d.out.length}));
}
