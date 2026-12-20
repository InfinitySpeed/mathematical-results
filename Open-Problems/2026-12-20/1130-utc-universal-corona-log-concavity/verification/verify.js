"use strict";
// Node.js, exact BigInt recurrence and controls. No packages.
const emit=x=>console.log(JSON.stringify(x,null,2));
const root=(b,c)=>{const a=Array(b.length+c.length-1).fill(0n);for(let i=0;i<b.length;i++)for(let j=0;j<c.length;j++)a[i+j]+=b[i]*c[j];return a;};
const diff=a=>a.slice(1).map((v,i)=>v*BigInt(i+1));
function rec(Q,R,a,b,m,reduce=false){
 const B=Q.map(BigInt),C=R.map(BigInt);let D=root(B,C),w=root(diff(B),C),v=root(B,diff(C)),U=w.map((x,i)=>BigInt(a)*x+BigInt(b)*v[i]);
 if(reduce){if(B.join()!=='1,2,1')throw Error('reduction');D=root([1n,1n],C);w=C.map(x=>2n*x);v=root([1n,1n],diff(C));U=w.map((x,i)=>BigInt(a)*x+BigInt(b)*v[i]);}
 const out=[1n];for(let n=1;n<=m;n++){let z=0n;for(let i=1;i<=D.length-1&&i<n;i++)z-=BigInt(n-i)*D[i]*out[n-i];for(let j=0;j<U.length&&j<n;j++)z+=U[j]*out[n-1-j];if(z%BigInt(n))throw Error('division '+n);out.push(z/BigInt(n));}return out;
}
function pwr(a,n){let p=[1n];while(n-- >0)p=root(p,a);return p;}
function polSum(a,b,c){return Array.from({length:Math.max(a.length,b.length,c.length)},(_,i)=>(a[i]||0n)+(b[i]||0n)-(c[i]||0n));}
let X=0;
for(let p of [2,3,7,13])for(let n=0;n<16;n++)for(let j=0;j<=n;j++)for(let k of [1,2,5,11]){
 const Q=[1,p,1],R=[1,p+k,1],A=root(pwr(Q.map(BigInt),n-j),pwr(R.map(BigInt),j)),B=rec(Q,R,n-j,j,2*n,p===2);
 if(A.some((x,i)=>x!==B[i]))throw Error('product cross-check');X++;
}
let ctrl=0,by=[0,0],att=[];const ev2=a=>a.reduce((s,x,i)=>s+x*2n**BigInt(i),0n);
for(let n=1;n<=4;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=0;j<i;j++)E.push([i,j]); 
 for(let mask=0;mask<2**E.length;mask++){
 const Q=Array(n+1).fill(0n);
 for(let v=0;v<2**n;v++)if(!E.some(([i,j],k)=>(mask>>k&1)&&(v>>i&1)&&(v>>j&1)))Q[Array.from({length:n},(_,i)=>v>>i&1).reduce((a,b)=>a+b,0)]++;
 const a=ev2(Q),d=2n*ev2(diff(Q))-a; if(d===0n)throw Error('critical at two');
 const P1=Q.slice(),P2=Q.slice();P1[1]+=a;P2[1]+=4n*a;
 if(ev2(P1)!==3n*a||ev2(P2)!==9n*a)throw Error('balanced masses');
 if((2n*ev2(diff(root(P1,P1)))-(2n*ev2(diff(root(Q,P2)))))!==-4n*a*d)throw Error('mean gap');
 by[+(d>0n)]++;ctrl++;
 }
}
let coreTests=0;
for(let p of [1,2,3,4])for(let a of [1,2,3])for(let b of [1,2,3,4]){
 // Two KA in one branch, one KB in the other; literal core enumeration.
 const Q=[1n,BigInt(p),1n],N=2*a+b,kind=[...Array(a).fill(0),...Array(a).fill(1),...Array(b).fill(2)],E=[];
 for(let i=0;i<N;i++)for(let j=0;j<i;j++)if(kind[i]===kind[j]||kind[i]===2||kind[j]===2)E.push([i,j]);
 let A=Array(2*N+1).fill(0n);for(let z=0;z<1<<N;z++)if(!E.some(([i,j])=>(z>>i&1)&&(z>>j&1))){let c=z.toString(2).replaceAll("0","").length;let R=pwr(Q,N-c);R.forEach((v,i)=>A[i+c]+=v);}
 let R=Q.slice(),S=Q.slice();R[1]+=BigInt(a);S[1]+=BigInt(b);
 const B=polSum(root(pwr(Q,N-2),pwr(R,2)),root(pwr(Q,N-1),S),pwr(Q,N));
 if(A.some((x,i)=>x!==B[i]))throw Error('literal core');coreTests++;
}
const N=60000,j=11725,Q=[1,2,1],ks=[[12,2000],[36,1000],[0,0]];
function triple(mode){const a=ks.map(([k,m])=>rec(Q,[1,2+k,1],N-m,m,j+1,mode));return [j-1,j,j+1].map(i=>a[0][i]+a[1][i]-a[2][i]);}
const A=triple(false),B=triple(true),z=A[0]*A[2]-A[1]*A[1];
if(z<=0n||A.some((x,i)=>x!==B[i]))throw Error('witness');
emit({coefficient_power_checks:X,attachments:ctrl,attachment_gap_signs:by,literal_core_checks:coreTests,witness:{n:N,j,coeff_digits:A.map(x=>String(x).length),delta_digits:String(z).length,residues:[1000000007n,1000000009n].map(p=>[...A,z].map(x=>String(x%p)))}});
