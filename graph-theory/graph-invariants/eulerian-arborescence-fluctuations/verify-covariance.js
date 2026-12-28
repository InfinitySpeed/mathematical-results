// Exact covariance on balanced slices. Node.js (no dependencies).
"use strict";
function C(n,k){if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z;}
function pop(a){let s=0;while(a){s+=a&1;a>>>=1;}return s;}
let masks=0,monomials=0,quadratic=0,pairCases=0;let output=[];
for(let m=4;m<=20;m+=2){
 let N=C(m,m/2),a=0n,b=0n,s=0n,v=0n;
 // A has edges 01,23 positive; 02,13 negative. Row-sums zero.
 for(let x=0;x<2**m;x++)if(pop(x)===m/2){
   masks++;
   let y=Array.from({length:m},(_,i)=>((x>>i)&1)?1:-1);
   a+=BigInt(y[0]*y[1]);b+=BigInt(y[0]*y[1]*y[2]*y[3]);
   let z=BigInt(y[0]*y[1]+y[2]*y[3]-y[0]*y[2]-y[1]*y[3]);s+=z;v+=z*z;
 }
 if(a*BigInt(m-1)!==-N || b*BigInt((m-1)*(m-3))!==3n*N || s!==0n)throw Error("slice moments");
 // Var sum a_e y_i y_j equals 4*m(m-2)/((m-1)(m-3)).
 if(v*BigInt((m-1)*(m-3))!==4n*BigInt(m*(m-2))*N)throw Error("quadratic covariance");
 quadratic++;output.push({m,rows:String(N),second:String(a),fourth:String(b),quadratic:String(v)});
 // Analytic coefficient all even moments checked by combinatorial count
 for(let k=0;k<=m;k++){
   let E=0n;
   for(let j=0;j<=k;j++)E+=(j%2===0?1n:-1n)*C(k,j)*C(m-k,m/2-j);
   if(k%2===1){if(E!==0n)throw Error("odd");}
   else if(E*C(m,k)!==(k/2%2===0?1n:-1n)*C(m/2,k/2)*N)throw Error("even");
   monomials++;
 }
}
// 50 different ambient dimensions and every ordered pair coordinate-covariance category.
for(let m=4;m<=102;m+=2){
 let N=C(m,m/2);
 for(let k of [0,2,4]){
 let E=0n;for(let j=0;j<=k;j++)E+=(j%2===0?1n:-1n)*C(k,j)*C(m-k,m/2-j);
 if(E*C(m,k)!==(k/2%2===0?1n:-1n)*C(m/2,k/2)*N)throw Error("moment category");
 pairCases++;
 }
 let d=BigInt(m*(m-3)/2);
 if(d*2n*BigInt(m-2)!==BigInt(m*(m-3)*(m-2)))throw Error("dimension");
}
console.log(JSON.stringify({masks,monomials,quadratic,pairCases,output}));
