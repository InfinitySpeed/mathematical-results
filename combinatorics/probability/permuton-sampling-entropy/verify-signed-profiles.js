function assert(x,m){if(!x)throw Error(m)}
function perms(n){let out=[],used=new Uint8Array(n),p=[];function f(){if(p.length===n){out.push(p.slice());return}for(let i=0;i<n;i++)if(!used[i]){used[i]=1;p.push(i);f();p.pop();used[i]=0}}f();return out}
function minimal(P,S){let r=P[0].length;for(let i=0;i<r-1;i++){let ok=true;for(let j=0;j<P.length;j++)ok&&=(S[j][i]===S[j][i+1]&&P[j][i+1]-P[j][i]===S[j][i]);if(ok)return false}return true}
function expand(P,S,C){const r=C.length,n=C.reduce((a,b)=>a+b,0),A=[];for(let j=0;j<P.length;j++){let off=new Int32Array(r);for(let i=0;i<r;i++)for(let k=0;k<r;k++)if(P[j][k]<P[j][i])off[i]+=C[k];const row=[];for(let i=0;i<r;i++)for(let x=0;x<C[i];x++)row.push(off[i]+(S[j][i]===1?x:C[i]-1-x));assert(row.length===n&&new Set(row).size===n,"permutation");A.push(row)}return A}
function runCounts(A){const n=A[0].length;if(!n)return[];let out=[],start=0;for(let i=0;i<n-1;i++)if(A.some(v=>Math.abs(v[i+1]-v[i])!==1)){out.push(i+1-start);start=i+1}out.push(n-start);return out}
function comps(n,r,fn,cur=[]){if(r===1){if(n>=2)fn(cur.concat(n));return}for(let x=2;x<=n-2*(r-1);x++)comps(n-x,r-1,fn,cur.concat(x))}
function cellgrid(P,S,anchor){const r=P[0].length,d=P.length+1,W=100,axis=[anchor.slice()];for(let j=0;j<d-1;j++)axis.push(anchor.map(x=>{let i=Math.floor(x/W),z=x-i*W;return P[j][i]*W+(S[j][i]===1?z:W-z)}));
const sorted=axis.map(a=>a.slice().sort((x,y)=>x-y)),id=(x,A)=>A.filter(z=>z<x).length,out=new Set();let cuts=0;
for(let i=0;i<r;i++){let cut=[0,W];for(let x of axis[0])if(x>i*W&&x<(i+1)*W)cut.push(x-i*W);for(let j=0;j<d-1;j++)for(let y of sorted[j+1])if(y>P[j][i]*W&&y<(P[j][i]+1)*W){let z=y-P[j][i]*W;cut.push(S[j][i]===1?z:W-z)}cut=[...new Set(cut)].sort((a,b)=>a-b);for(let a=0;a<cut.length-1;a++){const x=(cut[a]+cut[a+1])/2,coords=[id(i*W+x,sorted[0])];for(let j=0;j<d-1;j++)coords.push(id(P[j][i]*W+(S[j][i]===1?x:W-x),sorted[j+1]));out.add(coords.join(","));cuts++}}
const rank=axis.slice(1).map(A=>A.map(x=>id(x,sorted[axis.indexOf(A)])));const runs=runCounts(rank);
return{e:out.size,cuts,runs:runs.length}}
function fact(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x}
function weak(n,r,fn,C=[]){if(r===1){fn(C.concat(n));return}for(let j=0;j<=n;j++)weak(n-j,r-1,fn,C.concat(j))}
function choose(n,k){return fact(n)/(fact(k)*fact(n-k))}
let seed=9735;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function permRandom(n){let a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let cases=0,terms=0,typical=0,patterns=0,momentChecks=0,rows=[];let seen=new Set();
for(let r=2;r<=6;r++)for(let rep=0;rep<12;rep++){let P,S,id;do{P=[permRandom(r)];S=[Array.from({length:r},()=>rand(11)<5?1:-1)];id=P[0]+";"+S[0]}while(!minimal(P,S)||(r>=3&&seen.has(id)));seen.add(id);let w=Array.from({length:r},()=>1+rand(6)),W=w.reduce((a,b)=>a+b,0);
for(let n=2*r;n<=2*r+2;n++){let probs=new Map(),typ=new Map(),N=fact(n),sum=0n,counts=[];weak(n,r,C=>{terms++;let p=expand(P,S,C)[0].join(","),v=N;for(let k of C)v/=1n;let denom=C.reduce((s,k)=>s*fact(k),1n);v=N/denom;for(let i=0;i<r;i++)v*=BigInt(w[i])**BigInt(C[i]);probs.set(p,(probs.get(p)||0n)+v);sum+=v;counts.push(v);if(C.every(x=>x>=2)){typical++;assert(!typ.has(p),"typical collision");typ.set(p,v)}});
for(let [p,v] of typ)assert(probs.get(p)===v,"bad counts collide with typical");assert(sum===BigInt(W)**BigInt(n),"prob normalization");assert(BigInt(probs.size)>=choose(n-r-1,r-1)&&BigInt(probs.size)<=choose(n+r-1,r-1),"support bounds");patterns+=probs.size;
for(let k of [2n,3n,4n]){let a=[...probs.values()].reduce((s,x)=>s+x**k,0n),b=counts.reduce((s,x)=>s+x**k,0n);assert(a>=b,"lumping power order");momentChecks++}cases++;rows.push({r,n,W,support:probs.size,typical:typ.size})}}
console.log(JSON.stringify({cases,templates:seen.size,terms,typical,patterns,momentChecks,rows}));