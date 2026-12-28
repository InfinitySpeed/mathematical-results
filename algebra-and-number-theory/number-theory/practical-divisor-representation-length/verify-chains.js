"use strict";
function gcd(a,b){while(b){let r=a%b;a=b;b=r;}return a<0n?-a:a;}
function pow(a,b,n){let r=1n;while(b){if(b&1n)r=r*a%n;a=a*a%n;b>>=1n;}return r;}
const small=[2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n,61n,67n,71n,73n,79n,83n,89n,97n,101n];
function mr(n){if(n<2n)return false;for(let p of small){if(n===p)return true;if(n%p===0n)return false;}let d=n-1n,s=0;while(!(d&1n)){d>>=1n;s++;}
 for(let a of [2n,325n,9375n,28178n,450775n,9780504n,1795265022n]){a%=n;if(!a)continue;let v=pow(a,d,n);if(v===1n||v===n-1n)continue;let ok=false;for(let j=1;j<s;j++){v=v*v%n;if(v===n-1n){ok=true;break;}}if(!ok)return false;}return true;}
function rho(n){if(n%2n===0n)return 2n;for(let c=1n;;c++){
 let x=2n,y=2n,d=1n;for(let i=0;i<2000000&&d===1n;i++){x=(x*x+c)%n;y=(y*y+c)%n;y=(y*y+c)%n;d=gcd(x-y,n);}if(d>1n&&d<n)return d;
 }}
function fact(n,out=[]){if(n===1n)return out;for(let p of small)while(n%p===0n){out.push(p);n/=p;}if(n===1n)return out;if(mr(n)){out.push(n);return out;}let d=rho(n);fact(d,out);fact(n/d,out);return out;}
const certs=new Map();
function cert(n){if(n===2n)return {p:"2"};if(certs.has(n))return certs.get(n);if(!mr(n))throw Error("screen composite");let fs=fact(n-1n).sort((a,b)=>a<b?-1:a>b?1:0),uniq=[];for(let p of fs)if(!uniq.includes(p))uniq.push(p);
 let witnesses=[];for(let q of uniq){let a=2n;while(pow(a,n-1n,n)!==1n||gcd(pow(a,(n-1n)/q,n)-1n,n)!==1n)a++;witnesses.push(String(a));cert(q);}
 let c={p:String(n),f:fs.map(String),w:witnesses};certs.set(n,c);return c;}
certs.set(2n,{p:"2"});
function verify(n){if(n===2n)return true;let c=certs.get(n);if(!c)return false;let fs=c.f.map(BigInt);if(fs.reduce((p,q)=>p*q,1n)!==n-1n)return false;let uniq=[...new Set(fs)];
 return uniq.every((q,i)=>verify(q)&&pow(BigInt(c.w[i]),n-1n,n)===1n&&gcd(pow(BigInt(c.w[i]),(n-1n)/q,n)-1n,n)===1n);}
function unitDiv(P){let d=[1n];for(let p of P)d=d.concat(d.map(x=>x*p));return d.sort((a,b)=>a<b?-1:1);}
let chosen=[],sums=0,gaps=0,witnesses=0,pratt=0,dpOps=0,literal=0,best=0,unique=new Set();
for(let r=4;r<=15;r++)for(let v=0;v<6;v++){
 let P=small.slice(0,r-1).concat(small[r-1+v]);let N=P.reduce((p,q)=>p*q,1n),S=P.reduce((p,q)=>p*(q+1n),1n);if(S>=2n**64n||unique.has(String(N)))continue;unique.add(String(N));
 let z=1n;for(let p of P){if(p>z+1n)throw Error("non-practical prefix");z*=p+1n;}
 let p=S+1n;if(p%2n===0n)p--;while(!mr(p)){p-=2n;gaps++;}
 if(p<=P.at(-1)||p>S+1n)throw Error("new prime");
 cert(p);if(!verify(p))throw Error("Pratt");pratt++;
 let gap=S-(p-1n);if(gap<0n||gap>100000n)throw Error("unexpected gap");
 let d=unitDiv(P),D=Number(gap),dp=new Int32Array(D+1);dp.fill(-1);dp[0]=0;
 for(let x of d){sums++;if(x>gap)break;let a=Number(x);for(let j=D;j>=a;j--){dpOps++;if(dp[j-a]>=0)dp[j]=Math.max(dp[j],1+dp[j-a]);}}
 if(dp[D]<0)throw Error("gap coverage");
 let forced=d.filter(x=>x>gap).length,hard=d.length-dp[D];if(hard<forced)throw Error("omission forced");
 if(r<=4){let mx=-1;for(let mask=0;mask<2**d.length;mask++){let s=0n,c=0;for(let i=0;i<d.length;i++)if(mask>>i&1){s+=d[i];c++;}if(s===gap)mx=Math.max(mx,c);literal++;}if(mx!==dp[D])throw Error("literal omission");}
 chosen.push({r,v,N:String(N),p:String(p),n:String(N*p),gap:String(gap),tau:d.length,hard,forced});best=Math.max(best,hard);witnesses++;
}
console.log(JSON.stringify({witnesses,gaps,sums,pratt,dpOps,literal,best,certificates:[...certs.values()],chosen}));
