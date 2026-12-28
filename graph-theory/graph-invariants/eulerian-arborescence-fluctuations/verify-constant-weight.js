"use strict";
function C(n,k){if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z;}
function count(a){let c=0;while(a){c+=a&1;a>>>=1;}return c;}
function gcd(a,b){while(b){let r=a%b;a=b;b=r;}return a;}
let regimes=0,masks=0,orthogonality=0,cycles=0,contrasts=0;
for(let m=4;m<=15;m++)for(let k=1;k<m;k++){
 const N=C(m,k);let n=0n,V=0n,mean=0n,cross=Array(m).fill(0n),M=0n;
 for(let x=0;x<2**m;x++)if(count(x)===k){
 let y=Array.from({length:m},(_,i)=>(x>>i)&1);
 let Q=BigInt(y[0]*y[1]+y[2]*y[3]-y[0]*y[2]-y[1]*y[3]);V+=Q*Q;mean+=Q;n++;masks++;
 for(let j=0;j<m;j++)cross[j]+=Q*BigInt(y[j]);
 M+=BigInt(y[0]*y[1]-2*y[0]*y[1]*y[2]+y[0]*y[1]*y[2]*y[3]);
 }
 const D=BigInt(m*(m-1)*(m-2)*(m-3)),A=BigInt(k*(k-1)*(m-k)*(m-k-1));
 if(n!==N||mean!==0n||V*D!==4n*A*N||M*D!==A*N||cross.some(x=>x!==0n))throw Error("slice covariance");
 orthogonality+=m;regimes++;contrasts++;
 // Minimal block construction cyclic intervals with step k; enough for all admissible residues.
 let d=m/gcd(m,k),deg=Array(m).fill(0);for(let i=0;i<d;i++)for(let j=0;j<k;j++)deg[(i*k+j)%m]++;
 if(deg.some(x=>x!==d*k/m))throw Error("regular cyclic block");cycles++;
}
console.log(JSON.stringify({regimes,masks,orthogonality,cycles,contrasts}));
