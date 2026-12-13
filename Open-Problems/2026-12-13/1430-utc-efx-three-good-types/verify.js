'use strict';
const assert=require('node:assert/strict');
const S=a=>a.reduce((x,y)=>x+y,0), C=(m,n)=>Math.ceil(m/n);
function alloc(n,m){
 const q=Math.floor(S(m)/n),a=S(m)%n,b=n-a,k=m.length-1;
 const lows=Array(b).fill(0).map(()=>[0,...m.slice(1).map(z=>Math.floor(z/n))]);
 const highs=Array(a).fill(0).map(()=>[0,...m.slice(1).map(z=>Math.floor(z/n))]);
 let l=0,h=0;
 for(let j=1;j<=k;j++){
  const r=m[j]%n,L=Math.min(r,b);
  for(let i=0;i<L;i++)lows[l++%b][j]++;
  for(let i=L;i<r;i++)highs[h++%a][j]++;
 }
 for(const v of lows)v[0]=q-S(v);
 for(const v of highs)v[0]=q+1-S(v);
 return [...lows,...highs];
}
// Independent direct linear maximization over all valuation-box vertices.
function cmp(A,B,p,d){
 for(let j=0;j<A.length;j++)if(B[j]){
   const u=B.map((x,t)=>x-A[t]-(j===t));
   const score=S(u)*d+p*S(u.slice(1).map(z=>Math.max(0,z)));
   if(score>0)return false;
 }
 return true;
}
function verify(A,m,p,d){
 if(A.some(a=>a.some(x=>x<0)))return false;
 if(m.some((x,t)=>S(A.map(a=>a[t]))!==x))return false;
 return A.every(a=>A.every(b=>cmp(a,b,p,d)));
}
function explicitCorners(A,m,p,d){
 if(A.some(a=>a.some(x=>x<0)))return false;
 if(m.some((x,t)=>S(A.map(a=>a[t]))!==x))return false;
 for(let mask=0;mask<1<<(m.length-1);mask++){
  const w=m.map((_,t)=>d+(t>0&&(mask>>(t-1)&1)?p:0)), u=A.map(a=>S(a.map((x,t)=>x*w[t])));
  for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++)for(let t=0;t<m.length;t++)if(A[j][t]&&u[i]+w[t]<u[j])return false;
 }
 return true;
}
// Exhaust all balanced unlabeled bundle multisets; uniform corner forces balance.
function brute(n,m,p,d){
 const T=[], q=Math.floor(S(m)/n),a=S(m)%n,A=[];
 function gen(v,s){
  if(v.length===m.length){if(s===q||(a&&s===q+1))T.push(v);return}
  for(let z=0;z<=m[v.length]&&z+s<=q+1;z++)gen([...v,z],s+z);
 }
 gen([],0);
 function walk(k,lo){
  if(A.length===n)return !S(k);
  for(let j=lo;j<T.length;j++){
    const B=T[j],rem=k.map((x,i)=>x-B[i]);
    if(rem.some(x=>x<0)||A.some(a=>!cmp(a,B,p,d)||!cmp(B,a,p,d)))continue;
    A.push(B);if(walk(rem,j))return true;A.pop();
  }
  return false;
 }
 return walk(m,0);
}
function profileBrute(n,k,V){
 const A=[],T=[];
 for(let i=0;i<=k[0];i++)for(let j=0;j<=k[1];j++)for(let l=0;l<=k[2];l++)T.push([i,j,l]);
 const test=(a,b,v)=>b.every((x,t)=>!x||a.reduce((s,z,i)=>s+(z-b[i])*v[i],0)+v[t]>=0);
 function go(k){
  if(A.length===n)return k.every(x=>!x);
  const i=A.length;
  for(const B of T){
   const rem=k.map((x,j)=>x-B[j]);
   if(rem.some(x=>x<0)||A.some((x,j)=>!test(B,x,V[i])||!test(x,B,V[j])))continue;
   A.push(B);if(go(rem))return true;A.pop();
  }
  return false;
 }
 return go(k);
}

const rows=[];const row=(s,k,m,p,d,v)=>rows.push([rows.length+1,s,k,m.join(':'),p+'/'+d,v].join(','));
for(let n=2;n<=6;n++)for(let x=1;x<=9;x++)for(let y=x;y<=9;y++)for(let c=2*(n-1);c<=2*(n-1)+2;c++){
 const m=[c,x,y],A=alloc(n,m);
 assert(verify(A,m,1,1)&&explicitCorners(A,m,1,1));
 row('three-type-boundary',n,m,1,1,'constructive-pass');
}
let seed=71210123;const rng=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};
for(let i=0;i<320;i++){
 const n=2+rng()%18,k=3+rng()%7,m=[k*(n-1)+rng()%27,...Array.from({length:k},()=>1+rng()%100)],d=C(k,2),A=alloc(n,m);
 assert(verify(A,m,1,d)&&explicitCorners(A,m,1,d));
 row('many-types',n,m,1,d,'constructive-pass');
}
for(let n=2;n<=6;n++)for(let k=2;k<=6;k++){
 const stock=k*(n-1),d=C(k,2),m=[stock-1,...Array(k).fill(1)];
 assert(!brute(n,m,1,d));assert(brute(n,[stock,...m.slice(1)],1,d));
 row('abundance-sharp',n,m,1,d,'impossible');
}
for(let k=2;k<=6;k++)for(let odd of [1,3]){
 const m=[odd*k+4,...Array(k).fill(odd)],d=C(k,2);
 assert(brute(2,m,1,d));
 assert(!brute(2,m,20*d+1,20*d*d));
 row('valuation-radius-sharp',2,m,20*d+1,20*d*d,'impossible');
}
assert(!brute(4,[1,1,3],1,1));
for(let mask=0;mask<256;mask++){
 const k=[1,1,3],V=Array.from({length:4},(_,i)=>[1,1+(mask>>(2*i)&1),1+(mask>>(2*i+1)&1)]);
 assert(profileBrute(4,k,V));
}
assert(verify([[0,1,1],[1,1,1],[2,0,1]],[3,2,3],1,1));
const report='id,round,agents,inventory,epsilon,verdict\n'+rows.join('\n')+'\n';
if(typeof process!=='undefined'&&process.argv.includes('--csv'))console.log(report.trimEnd());
else console.log([rows.length,675,320,25,10,256]);
