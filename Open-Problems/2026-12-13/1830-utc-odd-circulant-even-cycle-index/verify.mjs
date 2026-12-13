import { readFileSync } from 'node:fs';

const assert=(x,m)=>{if(!x)throw Error(m)};
const S=[1,2,3,5], R=(i,n)=>((i%n)+n)%n;
const letters=t=>t.match(/../g);
function verify(n,ss,A,K){
 const M=Array.from({length:K},()=>Array.from({length:n},()=>[]));let keys=new Set();
 for(let i=0;i<n;i++)for(let j=0;j<ss.length;j++){let v=R(i+ss[j],n),a=A[i][j];assert(Number.isInteger(a)&&a>=0&&a<2*K,'label');let k=a>>1;let e=[i,v].sort((a,b)=>a-b).join();assert(!keys.has(e),'repeat edge');keys.add(e);M[k][i].push([v,a]);M[k][v].push([i,a]);}
 for(let k=0;k<K;k++){
 const seen=new Set;for(let i=0;i<n;i++){let L=M[k][i];assert(L.length===0||(L.length===2&&(L[0][1]^L[1][1])===1),'local');if(!L.length||seen.has(i))continue;
 let a=i,prev=-1,m=0;do {assert(!seen.has(a),'repeat vertex');seen.add(a);let q=M[k][a].find(([b])=>b!==prev);assert(q,'stuck');prev=a;a=q[0];m++;}while(a!==i);
 assert(m>=4&&m%2===0,'cycle');
 }}
 return keys.size;
}
function fill(T,base,n,a,b){
 let [z,i,p,t]=base;let T0=letters(t);
 assert(T0.length===z&&n>=z&&(n-z)%p===0,'base');
 const state=u=>[a,b].flatMap((d,k)=>Array.from({length:d},(_,j)=>T0[R(u-d+j,z)][k])).join('');
 assert(i>a+b&&i+p<=z&&state(i)===state(i+p)&&!state(i).includes('x'),'cut');
 return T0.slice(0,i).concat(Array.from({length:1+(n-z)/p},()=>T0.slice(i,i+p)).flat(),T0.slice(i+p));
}
function typed(T,steps){
 let [a,b]=steps;
 for(let i=0;i<T.length;i++)for(let j=0;j<2;j++)assert((T[i][j]==='x')===(j===0?(i===0||i===b):(i===0||i===a)),'square');
 return T.map(t=>[...t].map((c,k)=>c==='x'?4+k:Number(c)));
}
function cert(n,D){
 if(n===11){let A=D.small11.match(/..../g).map(s=>[...s].map(Number));return verify(n,S,A,5);}
 let b=D.short.find(q=>q[0]%4===n%4);
 const H=typed(fill(null,b,n,1,2),[1,2]);
 let p=D.secondPump.find(q=>q[0]%20===n%20&&q[0]<=n);
 const J=typed(p?fill(null,p,n,3,5):letters(D.secondSmall.find(q=>q[0]===n)[1]),[3,5]);
 verify(n,[1,2],H,3);verify(n,[3,5],J,3);
 const color=(x,low)=>x<4?x+low:8+(x-4);
 const C=H.map((t,i)=>t.map(x=>color(x,0)).concat(J[R(i-4,n)].map(x=>color(x,4))));
 return verify(n,S,C,5);
}
const D = JSON.parse(readFileSync(new URL("./certificates.json", import.meta.url), "utf8"));
const finite=Array.from({length:30},(_,i)=>11+2*i);
const large=Array.from({length:160},(_,i)=>71+2*i);
let sum=0;for(let n of [...finite,...large,1001,2049,10001])sum+=cert(n,D);
for(const [n,t]of D.secondSmall)verify(n,[3,5],typed(letters(t),[3,5]),3);
for(const [n,i,d,t]of D.secondPump)for(const N of [n,n+d,n+2*d])verify(N,[3,5],typed(fill(null,[n,i,d,t],N,3,5),[3,5]),3);
for(const [n,i,d,t]of D.short)for(const N of [n,n+d,n+2*d])verify(N,[1,2],typed(fill(null,[n,i,d,t],N,1,2),[1,2]),3);
let strict=0, hit=0, all=0, parityFail=[];
for(let n=11;n<=101;n+=2){
 const inv=a=>Array.from({length:n},(_,i)=>i).find(i=>a*i%n===1);
 const pos=(a,b)=>{let x=inv(a),y=inv(b);return x!==undefined&&y!==undefined&&((x*b%n)&1)===((y*a%n)&1);};
 const square=([a,b])=>[0,a,b,(a+b)%n];
 let some=false;
 for(let j=1;j<4;j++){let P=[1,S[j]],Q=S.filter(a=>!P.includes(a));all++;
 if(pos(P[0],P[1])&&pos(Q[0],Q[1])){let A=square(P);let B=square(Q);if(Array.from({length:n},(_,i)=>i).some(t=>B.every(x=>!A.includes((x+t)%n)))){some=true;hit++;}}}
 if(!some){strict++;parityFail.push(n);}
}
console.log({constructiveInstances:193,coveredEdgeChecks:sum,pumpAndRawControls:65,parityFamilyTests:all,passingParityPairings:hit,ordersOutsideSufficientRule:strict,parityFail});
