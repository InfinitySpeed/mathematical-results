// Independent audit for the 383 non-longest B4 elements (the longest is covered by Reiner–Roichman).
// Run: node verify-nonlongest-independent.js
function checkB4(){
const n=4, pack=v=>v.join(','), N=4, W=new Map(), E=[1,2,3,4], lens=new Map();
const s=(v,j)=>{let u=v.slice();if(j===0)u[0]=-u[0];else [u[j-1],u[j]]=[u[j],u[j-1]];return u};
function l(v){let c=v.filter(x=>x<0).length;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)c+=+(v[i]>v[j])+ +(v[i]+v[j]<0);return c}
function red(v){let key=pack(v);if(W.has(key))return W.get(key);let d=l(v),out=[];if(!d)out=[''];else for(let j=0;j<4;j++){let u=s(v,j);if(l(u)===d-1)for(let w of red(u))out.push(w+j)}W.set(key,out);return out;}
const S=[];for(let a of [1,2,3,4])for(let b of [1,2,3,4])for(let c of [1,2,3,4])for(let d of [1,2,3,4])if(new Set([a,b,c,d]).size===4)for(let m=0;m<16;m++)S.push([a,b,c,d].map((x,i)=>m>>i&1?-x:x));
const roots=[];for(let i=0;i<4;i++){let e=Array(4).fill(0);e[i]=1;roots.push(e);for(let j=0;j<i;j++)for(let k of [-1,1]){let f=e.slice();f[j]=k;roots.push(f)}}
let planes=new Map(),dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0),gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
for(let i=0;i<roots.length;i++)for(let j=i+1;j<roots.length;j++){let a=roots[i],b=roots[j],q=[];for(let x=0;x<4;x++)for(let y=x+1;y<4;y++)q.push(a[x]*b[y]-b[x]*a[y]);let g=q.reduce(gcd,0)*(Math.sign(q.find(x=>x!==0)));let p=q.map(k=>k/g).join(',');planes.set(p,(planes.get(p)||0)|1<<i|1<<j)}
const rel=[];for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){let m=b-a>1?2:a?3:4;let A='',B='';for(let i=0;i<m;i++){A+=i%2?b:a;B+=i%2?a:b}rel.push([A,B],[B,A])}
let r=[],pivots=0;for(let v of S){if(v.every((x,i)=>x===-i-1))continue;let w=red(v),sz=w.length,keys=new Map(w.map((x,i)=>[x,i])),adj=Array.from(w,x=>{let a=[];for(let [f,t] of rel)for(let i=0;i<=x.length-f.length;i++)if(x.startsWith(f,i)){let p=keys.get(x.slice(0,i)+t+x.slice(i+f.length));if(p===undefined)throw Error('move');a.push(p)}return a});
let end=Array(4);v.forEach((e,i)=>end[Math.abs(e)-1]=Math.sign(e)*(i+1));let sep=0;roots.forEach((e,i)=>{if(dot(e,end)<0)sep|=1<<i});let L=[...planes.values()].filter(x=>(x&sep)===x).length;
let D=0, ub=new Int16Array(sz).fill(32767),d=new Int16Array(sz),seen=new Int32Array(sz),Q=new Int32Array(sz),epoch=0;
while(true){let i=-1,M=D;for(let k=sz-1;k>=0;k--)if(ub[k]>M){i=k;M=ub[k]}if(i<0)break;
pivots++;epoch++;let start=0,end=1;seen[i]=epoch;d[i]=0;Q[0]=i;
while(start<end){let j=Q[start++];for(let x of adj[j])if(seen[x]!==epoch){seen[x]=epoch;Q[end++]=x;d[x]=d[j]+1}}if(end!==sz)throw Error('connected');
let ec=d[Q[end-1]];D=Math.max(D,ec);for(let k=0;k<sz;k++)ub[k]=Math.min(ub[k],d[k]+ec)}
r.push([v,D,L,sz]);}
return {r,pivots};
}
const table = JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname, 'diameters-b4.json'), 'utf8'));
const r = checkB4();
const expected = new Map(table.map(([w,...x])=>[w.join(','),x]));
for (const [w,...x] of r.r) {
 if(JSON.stringify(expected.get(w.join(',')))!==JSON.stringify(x)) throw Error('mismatch: '+w);
}
const result={elements:r.r.length,words:r.r.reduce((z,x)=>z+x[3],0),pivots:r.pivots,equalities:r.r.filter(x=>x[1]===x[2]).length,maxGap:Math.max(...r.r.map(x=>x[2]-x[1]))};
if (result.elements!==383 || result.words!==79460 || result.equalities!==217 || result.maxGap!==14) throw Error(JSON.stringify(result));
console.log(JSON.stringify(result));
