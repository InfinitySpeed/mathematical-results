const sum=(k,m,rev=false)=>{
 const n=2*k, A=[[1n]];
 for(let i=1;i<=n;i++){let r=[];for(let j=0;j<=i;j++)r.push((A[i-1][j-1]??0n)+(A[i-1][j]??0n));A.push(r);}
 const C=(i,j)=>A[i][j]??0n; const base=C(n,k);const D=base**BigInt(m);
 let P=[],N=0n;
 for(let t=1;t<=k;t++){
  let a=0n;
  if(!rev)for(let j=0;j<=t;j++)a+=C(t,j)**2n*C(n-2*t,k-2*j);
  else for(let s=0;s<=n-2*t;s++){const h=k-s;if(h>=0&&h<=2*t&&h%2===0)a+=C(n-2*t,s)*C(t,h/2)**2n;}
  const choices=C(n,t)*C(n-t,t)/2n;
  if(2n*a>2n*base)throw Error("bad");
  P.push(a.toString());
  N+=choices*a**BigInt(m);
 }
 return {k,m,under:N<D,scaledFloor:((N*10n**12n)/D).toString(),P};
};
const controls=[[10,13,false],[30,31,false],[33,33,false],[34,33,false],[34,34,true],[35,34,false],[50,47,true],[100,81,false],[100,82,true],[200,146,true]];
for (const [k,m,p] of controls) {const A=sum(k,m), B=sum(k,m,true); if(JSON.stringify(A)!==JSON.stringify(B))throw Error("counts"); if((k>=33&&k<=35 || k>=50) && A.under!==p) throw Error("certificate"); console.log(k,m,A.under,A.scaledFloor);}
for(let k=2;k<34;k++)if(sum(k,k).under)throw Error("earlier certificate");
if(sum(34,34).scaledFloor!=="730375884566")throw Error("numerator");
