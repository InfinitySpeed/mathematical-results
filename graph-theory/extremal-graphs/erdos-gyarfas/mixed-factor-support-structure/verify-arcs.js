'use strict';
const assert=require('node:assert/strict');

function choose(n,k){const a=[];function go(v,x){if(x.length===k){a.push(x);return}for(let i=v;i<n;i++)go(i+1,[...x,i])}go(0,[]);return a}
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]]}
const dist=(u,v,n)=>Math.min(Math.abs(u-v),n-Math.abs(u-v));
const pow=x=>x>=4&&(x&(x-1))===0;

function lens(g,u,v){let a=0;function dfs(x,seen,h){if(x===v){a|=1<<h;return}for(let y of g[x])if(!(seen>>y&1))dfs(y,seen|1<<y,h+1)}dfs(u,1<<u,0);return a}
function graph(p,q,a,b){let g=Array.from({length:p+q},()=>[]);const e=(u,v)=>{g[u].push(v);g[v].push(u)};for(let i=0;i<p;i++)e(i,(i+1)%p);for(let i=0;i<q;i++)e(p+i,p+(i+1)%q);for(let i=0;i<a.length;i++)e(a[i],p+b[i]);return g}
function dyadic(g){for(let u=0;u<g.length;u++)for(let v of g[u])if(u<v){const h=g.map(x=>x.slice());h[u]=h[u].filter(w=>w!==v);h[v]=h[v].filter(w=>w!==u);if(lens(h,u,v)&((1<<3)|(1<<7)|(1<<15)))return true}return false}

function arcPairs(n,u){
 const a=u.map((x,i)=>[x,i]).sort((a,b)=>a[0]-b[0]),g=a.map(([x],i)=>(a[(i+1)%4][0]-x+n)%n);
 return [0,1].map(t=>({length:g[t]+g[t+2], pairs:[[a[t][1],a[(t+1)%4][1]],[a[t+2][1],a[(t+3)%4][1]]]}));
}
const arc=(n,x,y)=>{const a=Math.abs(x-y);return [a,n-a]};
function within(p,q,a,b){let mask=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)for(const d of arc(p,a[i],a[j]))for(const e of arc(q,b[i],b[j]))if(pow(2+d+e))mask|=1<<(2+d+e);return mask}
function crossing(mid,p,q,a,b,c,d){let mask=0;
 for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)for(let h=0;h<c.length;h++)for(let k=h+1;k<c.length;k++)
 for(const z of arcPairs(mid,[a[i],a[j],c[h],c[k]]))if(z.pairs.every(([x,y])=>(x>>1)!==(y>>1)))
 for(const f of arc(p,b[i],b[j]))for(const g of arc(q,d[h],d[k]))if(pow(4+f+g+z.length))mask|=1<<(4+f+g+z.length);
 return mask;
}
function four(p,q,a,b){let mask=0;for(const x of arcPairs(p,a))for(const y of arcPairs(q,b)){
 const u=x.pairs.flatMap(([i,j])=>[i*4+j,j*4+i]),v=y.pairs[0];
 if(u.includes(v[0]*4+v[1]))continue;
 let L=4+x.length+y.length;if(pow(L))mask|=1<<L;
 }return mask;
}
function lists(mid,p,k){
 const z=[];for(const a of choose(mid,k))for(const b0 of choose(p,k))for(const b of perms(b0))if(!within(mid,p,a,b))z.push([a,b,a.reduce((s,x)=>s|1<<x,0)]);return z;
}
const ts={};
for(const [mid,p,q,j,k] of [[5,7,7,3,2],[5,7,7,2,2],[7,5,5,3,3],[7,5,7,3,3],[7,7,7,3,3],[7,5,5,3,2],[7,5,7,3,2],[7,7,5,3,2],[7,7,7,3,2]]){
 const A=lists(mid,p,j),B=lists(mid,q,k);
 const counts={};for(const [a,b,x] of A)for(const [c,d,y] of B)if(!(x&y)){
   const t=crossing(mid,p,q,a,b,c,d);counts[t]=(counts[t]??0)+1;
 }
 ts[[mid,p,q,j,k]]=counts;
}
const s4={};
for(const [p,q,k] of [[5,5,2],[5,7,4],[7,7,4],[5,7,5]]){
 const z=lists(p,q,k);const counts={};for(const [a,b] of z){const t=four(p,q,a,b);counts[t]=(counts[t]??0)+1;}s4[[p,q,k]]=counts;
}

assert.deepEqual({ts,s4},{"ts":{"5,7,7,3,2":{"65536":4900,"65792":1960},"5,7,7,2,2":{"0":7840,"256":1960,"65536":3920},"7,5,5,3,3":{"256":4200,"65536":1400,"65792":4200},"7,5,7,3,3":{"65536":1960,"65792":3920},"7,7,7,3,3":{"65536":2744},"7,5,5,3,2":{"0":10500,"256":2800,"65536":2100,"65792":1400},"7,5,7,3,2":{"0":1960,"65536":15680,"65792":5880},"7,7,5,3,2":{"0":1960,"65536":7840,"65792":1960},"7,7,7,3,2":{"65536":13720,"65792":2744}},"s4":{"5,5,2":{},"5,7,4":{"256":70},"7,7,4":{},"5,7,5":{}}});
console.log(JSON.stringify({ts,s4},null,2));
