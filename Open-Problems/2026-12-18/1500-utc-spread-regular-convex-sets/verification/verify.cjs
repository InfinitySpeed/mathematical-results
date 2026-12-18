"use strict";
// Node >=18; all certification comparisons are integer/BigInt.
const assert=require("node:assert/strict");
const run=()=> {
const ok=(b)=>{if(!b)throw Error("certificate condition failed")};
const p=(a,n)=>a**BigInt(n),abs=x=>x<0n?-x:x;
ok(p(17n,4)>p(5n,4)*p(2n,7));
ok(p(85n,4)*p(16n,7)<p(63n,4)*p(19n,7));
ok(63*19===1197&&25*16===400);
ok(9998n**2n*400n>10002n**2n*399n);
function y(b,j){let a=[0n];for(let i=0;i<j;i++){const u=(b-1n)*p(b,i);a=a.concat(a.map(x=>x+u));}return a}
let intervals=0,cover=0,differences=0,axes=0,lines=0,nonzero=0,triples=0;
for(let b=4n;b<=8n;b++)for(let j=1;j<=6;j++) {
 const v=y(b,j);
 ok(v.at(-1)===p(b,j)-1n);
 for(let a=0;a<v.length;a++)for(let z=a+1;z<v.length;z++){
  let l=1;while((a>>l)!==(z>>l))l++;
  ok((v[z]-v[a])*b>=(b-2n)*p(b,l));
  intervals++;
  for(let k=0;k<=l;k++){
   const block=1<<k, left=(a>>l)<<l, right=left+(1<<l);
   const labels=new Set();
   for(let i=a;i<=z;i++)labels.add(i>>k);
   ok(labels.size<=2**(l-k));
   for(let w=left;w<right;w+=block)ok(v[w+block-1]-v[w]===p(b,k)-1n);
   cover++;
  }
 }
 for(let h=0;h<=j;h++){
  const exact=new Set();for(const a of v.slice(0,1<<h))for(const z of v.slice(0,1<<h))exact.add(z-a);
  let signed=new Set([0n]);for(let i=0;i<h;i++){const q=(b-1n)*p(b,i);signed=new Set([...signed].flatMap(x=>[x-q,x,x+q]));}
  ok(exact.size<=3**h&&exact.size===signed.size&&[...exact].every(x=>signed.has(x)));differences++;
 }
}
// Two recursive levels share the same abscissas; height choice handled by
// exact inequalities over all transverse triples rather than floating point.
function H(x,a=0,b=x.length) {
 if(b-a===1)return [0n];
 const m=(a+b)>>1, lo=H(x,a,m), hi=H(x,m,b);
 const all=lo.concat(hi), r=x[b-1]-x[a], T=all.reduce((s,v)=>abs(v)>s?abs(v):s,0n);
 return lo.concat(hi.map(z=>z+1n+4n*r*T));
}
function orient(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
const s=x=>x<0n?-1:x>0n?1:0;
function cup(x,v,flip){
 const n=x.length, tab=Array.from({length:n},()=>Array(n).fill(2));
 let ans=1;for(let j=0;j<n;j++)for(let k=j+1;k<n;k++){
  for(let i=0;i<j;i++)if(flip*s(orient([x[i],v[i]],[x[j],v[j]],[x[k],v[k]]))>0)tab[j][k]=Math.max(tab[j][k],tab[i][j]+1);
  ans=Math.max(ans,tab[j][k]);}
 return ans;
}
for(let b=3n;b<=6n;b++){
 const X=Array.from({length:9},(_,i)=>BigInt(i)),Y=y(b,3),g=H(X),f=H(Y);
 for(const [a,h] of [[X,g],[Y,f]]){
  const bound=1+2*Math.ceil(Math.log2(a.length));
  ok(cup(a,h,1)<=bound&&cup(a,h,-1)<=bound);
 }
 let P=X.flatMap((x,i)=>Y.map((y,j)=>[x,y,i,j]));
 const L=10n**32n;
 const proj=([x,y,i,j])=>[x*L*L+f[j],y*L*L+L*g[i]];
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++) {
  const a=P[i],c=P[j],d=P[k], raw=orient(a,c,d), got=orient(proj(a),proj(c),proj(d));
  triples++;
  if(raw!==0n){ok(s(raw)===s(got));nonzero++;continue;}
  if(a[0]===c[0]&&c[0]===d[0]){
   ok(s(got)===-s(orient([a[1],f[a[3]]],[c[1],f[c[3]]],[d[1],f[d[3]]])));axes++;
  }else{
   ok(s(got)===s(orient([a[0],g[a[2]]],[c[0],g[c[2]]],[d[0],g[d[2]]])));lines++;
  }
 }
}
return {intervals,cover,differences,triples,axes,lines,nonzero};
};
if(require.main===module)console.log(JSON.stringify(run()));
module.exports=run;