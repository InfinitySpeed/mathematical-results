"use strict";
const main=()=>{
const C=x=>BigInt(x*(x-1)/2),prod=L=>L.reduce((r,x)=>r*x,1n), p=(a,k)=>BigInt(a)**BigInt(k);
function formula(r,L){let X=L.map(C),Y=L.map(x=>C(x-1));return (r<=2?1n:C(r-1))*prod(X)+(r<=2?0n:BigInt(r-1))*prod(Y)+Y.reduce((a,_,i)=>a+prod(Y.filter((_,k)=>k!==i)),0n);}
function bound(n){
switch(n%5){
case 4:return 36n*p(10,(n-9)/5)+BigInt((n<=44?3*n+363:9*n+99)/5)*p(6,(n-14)/5);
case 0:return 6n*p(10,(n-5)/5)+BigInt((n<=50?n+115:3*n+15)/5)*p(6,(n-10)/5);
case 1:return p(10,(n-1)/5)+(n<=30?BigInt(n+144)*p(6,(n-6)/5)/30n:BigInt((n-1)/5)*p(6,(n-6)/5));
case 2:return 15n*p(10,(n-7)/5)+(n<=32?BigInt(n+141)*p(6,(n-12)/5)/3n:BigInt(2*n-8)*p(6,(n-12)/5));
case 3:return 225n*p(10,(n-13)/5)+BigInt(n<=33?5*n+690:3*(10*n-70))*p(6,(n-13)/5)/9n;
}}
function exact(r,L){
 const E=[],group=[];let n=0;for(let t of [r,...L]){for(let x=n;x<n+t;x++)for(let y=x+1;y<n+t;y++)E.push([x,y]);group.push(n);n+=t;}for(let z of group.slice(1))E.push([0,z]);
 let N=Array.from({length:n},()=>new Uint8Array(n));for(let [x,y] of E)N[x][y]=N[y][x]=1;
 let A=E.map(([u,v],i)=>E.flatMap(([x,y],j)=>i!==j&&u!==x&&u!==y&&v!==x&&v!==y&&!N[u][x]&&!N[u][y]&&!N[v][x]&&!N[v][y]?[j]:[]));
 function rec(P,X){if(!P.length)return X.length?0:1;let ans=0;while(P.length){let i=P[0];P=P.slice(1);ans+=rec(P.filter(x=>A[i].includes(x)),X.filter(x=>A[i].includes(x)));X=X.concat(i);}return ans;}
 return BigInt(rec(E.map((_,i)=>i),[]));
}
let controls=0,probes=0,over=[],tie={}, gap={};
for(let n=14;n<=75;n++){
 let b=bound(n),best=0n;
 for(let r=1;r<=n;r++){
  function rec(rem,min,L){if(!rem){let z=formula(r,L);probes++;if(z>best)best=z;if(z>b)over.push([n,r,L,z.toString(),b.toString()]);if(z===b)(tie[n]??=[]).push([r,L.join('+')]);if(n<=18){if(z!==exact(r,L))throw Error('literal '+[r,L,z]);controls++;}return;}
  for(let t=min;t<=Math.min(rem,12);t++)rec(rem-t,t,L.concat(t));
  }rec(n-r,3,[]);
 }
 gap[n]=(b-best).toString();
}
return {controls,probes,over,tie,gap};

};
const independent=()=>{
function count(r,L){
 const groups=[r,...L],g=[],special=[],mult=[];
 groups.forEach((v,j)=>{g.push(j);special.push(true);mult.push(1n);if(v>1){g.push(j);special.push(false);mult.push(BigInt(v-1));}});
 const adjacent=(i,j)=>g[i]===g[j]||special[i]&&special[j]&&(g[i]===0||g[j]===0);
 let E=[];for(let i=0;i<g.length;i++)for(let j=i;j<g.length;j++)if(adjacent(i,j)&&(i!==j||mult[i]>=2n))E.push([i,j,i===j?mult[i]*(mult[i]-1n)/2n:mult[i]*mult[j]]);
 const A=E.map(([u,v],i)=>E.flatMap(([x,y],j)=>i!==j&&![u,v].some(s=>[x,y].some(t=>adjacent(s,t)))?[j]:[]));
 function rec(P,X){if(!P.length)return X.length?0n:1n;let ans=0n;while(P.length){let i=P[0];P=P.slice(1);ans+=E[i][2]*rec(P.filter(x=>A[i].includes(x)),X.filter(x=>A[i].includes(x)));X=X.concat(i);}return ans;}
 return rec(E.map((_,i)=>i),[]);
}
const v=[[5,[4,...Array(7).fill(5)]],[1,[4,4,...Array(7).fill(5)]],[5,Array(9).fill(5)],[1,[4,...Array(9).fill(5)]]].map(([r,L])=>({r,L,n:r+L.reduce((a,b)=>a+b),count:String(count(r,L)),maxDegree:Math.max(r-1+L.length,...L)}));
if(v.map(x=>x.count).join()!=='364618944,364618944,6055427328,6055427328')throw Error('replay');
return v;

};
const r=main();
if(r.controls!==376||r.probes!==2996087||r.over.length||Object.values(r.gap).some(x=>x!=="0")||r.tie[44].length!==2||r.tie[50].length!==2)throw Error("unexpected result");
console.log(JSON.stringify({r,independent:independent()},null,2));
