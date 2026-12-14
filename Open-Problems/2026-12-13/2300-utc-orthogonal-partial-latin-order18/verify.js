'use strict';
const A=(x,msg)=>{if(!x)throw Error(msg)};
const I=n=>Array.from({length:n},(_,i)=>i);
const P=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function block(q,off){
 let mul=(x)=>q===4||q===8 ? ((x<<1) ^ ((x>>(Math.log2(q)-1)) ? (q===4?7:11):0)) : (2*x)%q;
 let add=(x,y)=>q===4||q===8 ? x^y : (x+y)%q;
 return I(q).flatMap(x=>I(q).map(y=>[x,y,add(x,y),add(x,mul(y))].map(z=>z+off)));
}
function witness(orders){
 let D=[],offset=0;
 for(const q of orders){ D.push(...block(q,offset));offset+=q; }
 const n=offset;
 const table=P.map(()=>new Uint8Array(n*n));
 for(const u of D)P.forEach(([a,b],i)=>{
    let k=u[a]*n+u[b];A(!table[i][k],'repeated pair');table[i][k]=1;
 });
 let candidates=0;
 for(const a of I(n))for(const b of I(n))for(const c of I(n))for(const d of I(n)){
    const w=[a,b,c,d];
    A(P.some(([i,j],k)=>table[k][w[i]*n+w[j]]),'pair-table extension');
    // Independent literal codeword comparisons.
    A(D.some(v=>w.filter((x,j)=>x===v[j]).length>=2),'literal extension');
    candidates++;
 }
 for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)
   A(D[i].filter((x,k)=>x===D[j][k]).length<=1,'literal orthogonality');
 return [orders,D.length,candidates];
}
function oneHole(q){
 const D=block(q,0);
 for(let absent=0;absent<D.length;absent++){
   const R=D.filter((_,i)=>i!==absent);
   const v=I(4).map(j=>I(q).find(x=>R.filter(w=>w[j]===x).length===q-1));
   A(v.every((x,j)=>x===D[absent][j]),'one-hole deficient tuple');
   A(R.every(w=>w.filter((x,j)=>x===v[j]).length<2),'one-hole nonextension');
 }
 return D.length;
}
let highBoxes=0;
for(let a of I(7))for(let b of I(7))for(let c of I(7))for(let d of I(7)){
 let t=[a,b,c,d];
 if(P.every(([i,j])=>t[i]*t[j]>=2)){A(a+b+c+d>=7,'single block high budget');highBoxes++;}
}
const qcheck=[];
for(let k=3;k<=5;k++){
 const out=5+k, cases=[];let det=0;
 for(let a=1;a<=13;a++)for(let b=1;b<=13;b++){
   let possible=a*Math.max(0,b-6)<=out && b*Math.max(0,a-6)<=out;
   if(a+b===15&&possible)det++;
   if(a+b===14&&possible)cases.push([a,b]);
 }
 A(!det,'candidate match deficiency two');
 A(JSON.stringify(cases)==='[[1,13],[7,7],[13,1]]','raw Hall rectangle profiles');
 qcheck.push([k,cases]);
}
// Independent enumeration of admissible coordinate degree multisets. These
// are numerical relaxations, not realizable-design counts.
function freqProfiles(k){
 const min=7-k,max=5,F=108+k;
 function ok(curr){
   const f={};for(const x of curr)f[x]=(f[x]||0)+1;
   return (f[5]||0)>=min&&(f[5]||0)<=max&&curr.filter(x=>x>=7).length>=7;
 }
 let count=0,list=[];
 function walk(r,low,sum,out){
   if(!r){if(!sum&&ok(out)){count++;list.push(out.join(','));}return;}
   for(let x=low;x<=k+5 && x*r<=sum;x++){
      if(sum-x>(r-1)*(k+5))continue;walk(r-1,x,sum-x,[...out,x]);
   }
 }
 walk(18,5,F,[]);
 const other=[];
 function walkHist(d,left,s,h){
    if(d>k+5){if(!left&&!s){const a=h.flatMap(([n,v])=>I(v).map(()=>n));if(ok(a))other.push(a.join(','));}return;}
    for(let v=0;v<=left&&v*d<=s;v++)walkHist(d+1,left-v,s-v*d,[...h,[d,v]]);
 }
 walkHist(5,18,F,[]);A(list.sort().join(';')===other.sort().join(';'),'profile replay');
 return count;
}
const stats={witnesses:[witness([4,7,7]),witness([5,5,8])],completionControls:[4,5,7].reduce((s,q)=>s+oneHole(q),0),highBoxes,qcheck,frequencyProfiles:[3,4,5].map(freqProfiles)};
if(typeof console!=='undefined')console.log(JSON.stringify(stats));
