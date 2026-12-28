"use strict";
const fact=[1n];for(let i=1;i<=100;i++)fact[i]=fact[i-1]*BigInt(i);
let cases=0,comps=0,curvature=0,literal=0,literalStates=0,literalBalanced=0,center=0;
for(let n=0;n<=60;n++)for(let R1=0;R1<=n;R1++){
 let R2=n-R1;if((R1-R2)%3)continue;let c=(R1-R2)/3;
 let D=new Map(),W=0n,A=0n,distribution=new Map();
 for(let b0=0;b0<=R2;b0++)for(let b1=0;b1<=R2-b0;b1++){
 let b2=R2-b0-b1,b=[b0,b1,b2],a=b.map(x=>x+c);if(a.some(x=>x<0))continue;
 let den=1n;for(let j=0;j<3;j++)den*=fact[a[j]]*fact[b[j]];let count=fact[R1]*fact[R2]/den;
 if(!count)throw Error("noninteger weight");
 W+=count;A+=BigInt(b0)*count;D.set(b0,(D.get(b0)||0n)+count);distribution.set(b.join(","),count);comps++;
 }
 if(!W)throw Error("no allocation");
 if(3n*A!==BigInt(R2)*W)throw Error("mean");
 center++;
 for(const [j,w] of D){
 if(D.has(j-1)&&D.has(j+1)){
  if(BigInt(n)*w*w<BigInt(n+1)*D.get(j-1)*D.get(j+1))throw Error("curvature");
  curvature++;
 }
 }
 if(n<=9){
 let a=[0,0,0],b=[0,0,0],out=new Map();
 function dfs(i){if(i===n){literalStates++;if(a.some((x,j)=>x-b[j]!==c))return;literalBalanced++;let key=b.join(",");out.set(key,(out.get(key)||0n)+1n);return;}
 let q=i<R1?a:b;for(let j=0;j<3;j++){q[j]++;dfs(i+1);q[j]--;}}
 dfs(0);if(out.size!==distribution.size)throw Error("literal support");
 for(const [k,v] of out)if(distribution.get(k)!==v)throw Error("literal count");
 literal++;
 }
 cases++;
}
console.log(JSON.stringify({cases,comps,curvature,literal,literalStates,literalBalanced,center}));