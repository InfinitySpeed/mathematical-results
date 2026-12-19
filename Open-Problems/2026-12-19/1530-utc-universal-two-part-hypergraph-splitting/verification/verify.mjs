import {readFileSync} from "node:fs";
const arg = JSON.parse(readFileSync(new URL("./witnesses.json",import.meta.url),"utf8"));
function replay(arg){
const WIT=arg;
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
const lcm=(a,b)=>a/gcd(a,b)*b;
const perms=[];
function perm(a){if(a.length===6){let v=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)v+=a[i]>a[j];perms.push([a.slice(),v%2?-1n:1n]);return;}for(let i=0;i<6;i++)if(!a.includes(i))perm([...a,i]);}perm([]);
function det(A){let s=0n;for(const [p,sg] of perms){let q=sg;for(let i=0;i<6;i++)q*=A[i][p[i]];s+=q;}return s;}
let menus=0,projections=0,extended=0;
for(const {s,L,d,w,v,i:mask,m,x} of WIT){
 if(L!==Array.from({length:9},(_,j)=>j+1).filter(t=>s%t).reduce(lcm,1)||L<s||L%d)throw Error('lane');
 const C=v.map(a=>w.map((_,j)=>BigInt(a>>j&1))), b=Array.from({length:6},(_,j)=>BigInt(mask>>j&1)),q=det(C);
 if(!q||!x.every(t=>Number.isSafeInteger(t)&&t>=0))throw Error('basis');
 for(let j=0;j<6;j++){
 const dot=z=>C[j].reduce((z0,t,i)=>z0+t*BigInt(z[i]),0n);
 if(dot(x)+BigInt(m)*b[j]!==BigInt(s+L)||dot(w)!==BigInt(d))throw Error('rows');projections+=2;
 for(const f of [2n,101n,100000000n]){let y=x.map((u,k)=>BigInt(u)+(f-1n)*BigInt(L/d*w[k]));if(dot(y)+BigInt(m)*b[j]!==BigInt(s)+BigInt(L)*f)throw Error('extension');extended++;}
 }
 for(let r=0;r<=m;r++){
 const u=C.map((row,j)=>row.map((x,k)=>k===0?BigInt(s)-BigInt(r)*b[j]:x));
 const ds=Array.from({length:6},(_,j)=>det(C.map((row,k)=>row.map((x,i)=>i===j?u[k][0]:x))));
 if(ds.every(t=>t%q===0n&&t/q>=0n))throw Error('literal extension with '+s+' '+r);
 menus++;}
}
return {witnesses:WIT.length,menus,projections,extended};
}
console.log(replay(arg));
