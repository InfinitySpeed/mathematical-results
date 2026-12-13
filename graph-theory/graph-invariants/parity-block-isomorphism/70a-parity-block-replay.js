// Node 20+. Integer/Boolean replay: baseline reconstruction and sharp ambiguity.
'use strict';
const assert=require('node:assert/strict');
const pop=(x)=>{let n=0;while(x){x&=x-1;n++;}return n;};
function reconstruct(rows,m,d){
 const n=rows.length;if(m<=4*d||n<=2*d)throw Error('orient first; width > 4d and height > 2d required');
 const r=rows.map(x=>Number(pop(x^rows[0])>2*d));
 let c=0;
 for(let j=0;j<m;j++){let v=0;for(let i=0;i<n;i++)v+=((rows[i]>>j)&1)^r[i];if(2*v>n)c|=1<<j;}
 const M=(1<<m)-1;
 const baseline=r.map(b=>c^(b?M:0));
 const E=rows.map((x,i)=>x^baseline[i]);
 return E.every(x=>pop(x)<=d)&&Array.from({length:m},(_,j)=>E.reduce((v,x)=>v+((x>>j)&1),0)).every(x=>x<=d)?{baseline,E}:null;
}
function verify(n,m){
 const E=[]; let tested=0;
 function go(i,used){
  if(i===n){
   for(let r=0;r<(1<<(n-1));r++)for(let c=0;c<(1<<m);c++){
    const B=E.map((_,k)=>c^((k>0&&(r>>(k-1)&1))?((1<<m)-1):0));
    const rec=reconstruct(B.map((b,k)=>b^E[k]),m,1);
    if(!rec||rec.E.some((x,k)=>x!==E[k])||rec.baseline.some((x,k)=>x!==B[k]))throw Error('false recovery');
    tested++;
   }
   return;
  }
  E[i]=0;go(i+1,used);
  for(let j=0;j<m;j++)if(!(used>>j&1)){E[i]=1<<j;go(i+1,used|1<<j);}
 }
 go(0,0);return tested;
}
let tests=0;
for(const [n,m] of [[3,5],[4,5],[5,5]]){const t=verify(n,m);tests+=t;console.log(n,m,t);}
for(let d=1;d<=8;d++){
 const n=4*d; const getB=(i,j)=>Number((i<2*d)!==(j<2*d)); let A=[[],[]];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const a=getB(i,j)&&((i-j+4*d)%(2*d)<d);
  if(a)A[0].push([i,j]); if(getB(i,j)&&!a)A[1].push([i,j]);
 }
 for(const S of A)for(let k=0;k<n;k++){assert.equal(S.filter(([i])=>i===k).length,d);assert.equal(S.filter(([,j])=>j===k).length,d);}
}
console.log('PASS', tests, 'reconstructions and 8 explicit ambiguity constructions');
