"use strict";
function C(n,k){if(k<0||k>n)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return Math.round(z);}
function pop(x){let s=0;while(x){s+=x&1;x>>>=1;}return s;}
let total=0,regimes=0,nodes=0,zeroChecks=0,tripleChecks=0;let records=[];
for(let n=2;n<=8;n++)for(let m=3;m<=8;m++)for(let k=1;k<m;k++){
 if(n*k%m||C(m,k)**n>7e7)continue;
 let d=n*k/m,options=[];for(let x=0;x<(1<<m);x++)if(pop(x)===k)options.push(x);
 let col=Array(m).fill(0),seq=Array(n).fill(0),count=0;
 let Xs=Array(3).fill(0n),As=Array(3).fill(0n),Ds=Array(3).fill(0n);
 function rec(i){nodes++;if(i===n){
  total++;count++;let l=Array.from({length:m},()=>Array(m).fill(0));
  for(let x of seq)for(let j=0;j<m;j++)if(x>>j&1)for(let h=j+1;h<m;h++)if(x>>h&1){l[j][h]++;l[h][j]++;}
  let X=l.map((a,j)=>a.map((c,h)=>j===h?0:(m-1)*c-d*(k-1)));
  if(X.some(a=>a.reduce((s,x)=>s+x,0)!==0))throw Error("zero margin");
  zeroChecks+=m;
  for(let h=2;h<m;h++){
   let a=BigInt(X[0][1]),b=BigInt(X[0][h]),c=BigInt(X[1][h]);let T=a+b+c;
   let R=[0,0,0,0],bCounts=[0,0,0],aCounts=[0,0,0];
   for(let row of seq){let z=[row&1,(row>>1)&1,(row>>h)&1];let q=z.reduce((a,b)=>a+b,0);R[q]++;if(q===1)aCounts[z.indexOf(1)]++;if(q===2)bCounts[z.indexOf(0)]++;}
   if(3*(l[0][1]+l[0][h]+l[1][h])!==3*(3*R[3]+R[2])||aCounts.some((v,j)=>v-bCounts[j]!==d-R[2]-R[3]))throw Error("triple counts");
   for(let q=0;q<3;q++){let P=BigInt(2+2*q);Xs[q]+=a**P;As[q]+=T**P;Ds[q]+=(a-b)**P;}
   tripleChecks++;
  }
  return;
 }
 for(let x of options){
  let ok=true;for(let j=0;j<m;j++){let v=col[j]+((x>>j)&1);if(v>d||v+n-i-1<d){ok=false;break;}}
  if(!ok)continue;
  seq[i]=x;for(let j=0;j<m;j++)col[j]+=(x>>j)&1;rec(i+1);for(let j=0;j<m;j++)col[j]-=(x>>j)&1;
 }
 }
 rec(0);if(!count)throw Error("missing matrix");
 for(let q=0;q<3;q++){
 let p=BigInt(2+2*q),B=3n**p,fac=3n*2n**p;
 if(As[q]*fac>(fac-2n)*B*Xs[q])throw Error("contraction");
 if(Ds[q]*BigInt(m-2)**p<Xs[q]*BigInt(m-1)**p)throw Error("Jensen row identity");
 }
 regimes++;records.push({n,m,k,count,moment4:String(Xs[1]),ratioNumerator:String(As[1])});
}
console.log(JSON.stringify({regimes,total,nodes,zeroChecks,tripleChecks,records}));
