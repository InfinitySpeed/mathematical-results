"use strict";
const pairs=[];for(let i=1;i<=5;i++)for(let j=i+1;j<=5;j++)pairs.push([i,j]);const X=pairs.map(([i,j])=>Array.from({length:6},(_,k)=>k===0||k===i||k===j?1:-1));
function det(M){let n=M.length;if(!n)return 1n;let sum=0n;function rec(i,mask,prod,sign){if(i===n){sum+=prod*sign;return;}for(let j=0;j<n;j++)if(!(mask>>j&1)&&M[i][j]){let c=0;for(let k=j+1;k<n;k++)if(mask>>k&1)c++;rec(i+1,mask|1<<j,prod*M[i][j],c%2?-sign:sign);}}rec(0,0,1n,1n);return sum;}
function coeff(delta){let idx=delta.map((d,i)=>d?i:-1).filter(i=>i>=0),co=Array(7).fill(0n);for(let mask=0;mask<(1<<idx.length);mask++){let a=idx.filter((_,i)=>(mask>>i)&1),M=a.map(i=>a.map(j=>BigInt(X[i].reduce((s,x,k)=>s+x*X[j][k],0))));co[a.length]+=det(M)*a.reduce((s,i)=>s*BigInt(delta[i]),1n);}return co;}
let S=Array(10).fill(0);S[0]=2;let T=Array(10).fill(0);for(let e of [0,1,5,7])T[e]=1;T[0]=-1;let C4=T.map((v,i)=>i===0?1:v),C6=C4.map(v=>1-v);
const cases=[[S,[1,12]],[T,[1,12,0,-256]],[C4,[1,24,192,512]],[C6,[1,36,480,2944,8448,9216]],[T.map(v=>-v),[1,-12,0,256]]];
let coefficients=0,evals=0;
for(let [d,want] of cases){let co=coeff(d);for(let i=0;i<7;i++){if(co[i]!==BigInt(want[i]||0))throw Error("coefficient");coefficients++;}
 for(let t=-10;t<=10;t++){let lhs=det(Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>BigInt((i===j?1:0)+t*d.reduce((s,v,e)=>s+v*X[e][i]*X[e][j],0)))));
 let rhs=co.reduce((s,v,k)=>s+v*BigInt(t)**BigInt(k),0n);
 if(lhs!==rhs)throw Error("direct polynomial evaluation");evals++;}
}
console.log(JSON.stringify({coefficients,evals,cases:cases.length}));