
"use strict";
const assert=(x,s)=>{if(!x)throw Error(s)};
function* spaceBases(n,d){let piv=[];
function* rec(j){if(piv.length===d){let a=piv.map(x=>1<<x),free=[];for(let i=0;i<d;i++)for(let k=piv[i]+1;k<n;k++)if(!piv.includes(k))free.push([i,k]);for(let t=0;t<2**free.length;t++){let b=a.slice();for(let i=0;i<free.length;i++)if((t>>i)&1)b[free[i][0]]^=1<<free[i][1];yield b}return}
for(let k=j;k<=n-d+piv.length;k++){piv.push(k);yield*rec(k+1);piv.pop()}}
yield*rec(0)}
function span(a){let s=[0];for(let x of a){if(s.includes(x))continue;let n=s.length;for(let j=0;j<n;j++)s.push(s[j]^x)}return s}
function apply(cols,v){let a=0,i=0;while(v){if(v&1)a^=cols[i];v>>=1;i++}return a}
const compose=(a,b)=>b.map(x=>apply(a,x));
function action(T,u,w){return T.map(h=>Array.from({length:u+w},(_,j)=>{if(j>=u)return 0;let z=0;for(let i=0;i<w;i++)if(h&(1<<(i*u+j)))z|=1<<(u+i);return z}))}
function compatible(T,u,w){let act=action(T,u,w),rad=span(act.flat());if(rad.length!==2**w)return false;
let soc=0;for(let v=0;v<1<<(u+w);v++)if(act.every(a=>!apply(a,v)))soc++;
if(soc!==2**w)return false;
let imgs=new Set();for(let cs=1;cs<1<<T.length;cs++){let m=Array(u+w).fill(0);for(let i=0;i<T.length;i++)if((cs>>i)&1)m=m.map((x,j)=>x^act[i][j]);let a=span(m);if(a.length===2)imgs.add(a[1])}return imgs.size===(1<<w)-1}
function centralizer(act,n){
 // Equations in n*n binary entries, direct column-by-column commutators.
 let equations=[];for(let a of act)for(let j=0;j<n;j++)for(let i=0;i<n;i++){let x=0n;
 for(let k=0;k<n;k++){if((a[j]>>k)&1)x^=1n<<BigInt(n*k+i);if((a[k]>>i)&1)x^=1n<<BigInt(n*j+k)}
 equations.push(x)}
 let piv=[],r=0;for(let j=0;j<n*n;j++){let mask=1n<<BigInt(j),k=r;while(k<equations.length&&!(equations[k]&mask))k++;if(k===equations.length)continue;[equations[r],equations[k]]=[equations[k],equations[r]];for(let i=0;i<equations.length;i++)if(i!==r&&(equations[i]&mask))equations[i]^=equations[r];piv.push(j);r++}
 let free=[];for(let i=0;i<n*n;i++)if(!piv.includes(i))free.push(i);
 const b=free.map(j=>{let z=1n<<BigInt(j);for(let i=0;i<r;i++)if(equations[i]&(1n<<BigInt(j)))z|=1n<<BigInt(piv[i]);return z});
 let xs=[0n];for(let z of b){let len=xs.length;for(let i=0;i<len;i++)xs.push(xs[i]^z)}return xs.map(x=>Array.from({length:n},(_,i)=>Number((x>>BigInt(i*n))&((1n<<BigInt(n))-1n))))
}
let endomorphisms=0,imageChecks=0,commuteChecks=0;
function literalIMM(act,n){
 let scal=[];for(let s=0;s<1<<act.length;s++){let a=Array(n).fill(0);for(let j=0;j<act.length;j++)if((s>>j)&1)a=a.map((x,i)=>x^act[j][i]);scal.push(a)}
 let ends=centralizer(act,n);let good=true;
 for(let f of ends){endomorphisms++;for(let a of act){assert(compose(a,f).every((x,j)=>x===compose(f,a)[j]),"centralizer bug");commuteChecks++}
 let im=span(f); if(im.length===1<<n)continue;
 let S=new Set(im),cols=[];for(let a of scal)if(a.every(x=>S.has(x)))cols.push(...a);
 imageChecks++;let rep=span(cols);if(rep.length!==im.length)good=false;
 }return good
}
function quotient(act,n,L){let B=L.slice(),vals=span(B),set=new Set(vals);for(let i=0;i<n;i++)if(!set.has(1<<i)){B.push(1<<i);vals=span(B);set=new Set(vals)}assert(B.length===n,"basis");
 let index=new Map();for(let t=0;t<1<<n;t++)index.set(apply(B,t),t);
 return act.map(a=>B.slice(L.length).map(v=>index.get(apply(a,v))>>L.length))}
let orig=0,subspaces=0,stable=0,good=0,bad=0,types={},classSummary=[];
for(let [u,w] of [[1,3],[3,1],[2,2],[3,2]]){
 let num=0,yes=0,no=0;
 for(let T of spaceBases(u*w,3)){
 if(!compatible(T,u,w))continue;
 let a=action(T,u,w),n=u+w;orig++;num++;assert(literalIMM(a,n),"orig incompatible");
 for(let l=0;l<=n;l++)for(let L of spaceBases(n,l)){
 subspaces++;let set=new Set(span(L));if(!a.every(h=>L.every(v=>set.has(apply(h,v)))))continue;stable++;
 let b=quotient(a,n,L),m=n-l;let rad=span(b.flat());let soc=0;for(let v=0;v<1<<m;v++)if(b.every(h=>!apply(h,v)))soc++;
 let criterion=rad.length===1 ? m<=1 : soc===rad.length;
 let actual=literalIMM(b,m);assert(actual===criterion,JSON.stringify({u,w,T,L,rad:rad.length,soc,m,criterion,actual}));
 if(actual){good++;yes++}else{bad++;no++}
 }
 }classSummary.push({u,w,Tspaces:num,validQuotients:yes,invalidQuotients:no});
}
globalThis.result={orig,subspaces,stable,good,bad,endomorphisms,imageChecks,commuteChecks,classSummary};