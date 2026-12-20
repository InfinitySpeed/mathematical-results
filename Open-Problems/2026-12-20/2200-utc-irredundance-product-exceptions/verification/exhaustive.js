"use strict";
const result = (()=>{
"use strict";
const A=(x,msg)=>{if(!x)throw Error(msg);};
const product=(arr)=>arr.reduce((a,b)=>a*b,1);
function formula(parts){
 const ns=parts.map(p=>p.reduce((a,b)=>a+b,0)), N=product(ns), max=parts.map(p=>Math.max(...p));
 if(!parts.length||parts.some(p=>p.length==1))return N;
 const heavy=ns.map((n,i)=>2*max[i]>n?i:-1).filter(i=>i>=0);
 if(!heavy.length)return Math.max(...ns.map((n,i)=>N/n*max[i]));
 let ans=0;
 for(let a=0;a<2**(heavy.length-1);a++){
  let b=1,c=1;
  for(let j=0;j<heavy.length;j++){let i=heavy[j],x=max[i],y=ns[i]-x;if(a>>j&1)[x,y]=[y,x];b*=x;c*=y;}
  ans+=Math.max(b,c);
 }
 return ans*product(ns.filter((_,i)=>!heavy.includes(i)));
}
function literal(parts){
 let tuples=[[]];
 for(const pp of parts)tuples=tuples.flatMap(t=>pp.flatMap((m,i)=>Array.from({length:m},()=>[...t,i])));
 const n=tuples.length, b=tuples.map((_,i)=>1<<i), U=(1<<n)-1;
 const adj=tuples.map(x=>tuples.reduce((s,y,i)=>x.every((z,j)=>z!=y[j])?s|b[i]:s,0));
 let alpha=0,IR=0;
 for(let S=1;S<=U;S++){
  let k=0,ind=true,r=true;
  for(let T=S;T;T&=T-1){
   k++; const bit=T&-T,i=31-Math.clz32(bit), nbr=adj[i];
   if(!(nbr&S))continue;ind=false;let pn=false;
   for(let W=nbr&~S;W;W&=W-1){const j=31-Math.clz32(W&-W);if((adj[j]&S)===bit){pn=true;break;}}
   if(!pn){r=false;break;}
  }
  if(ind)alpha=Math.max(alpha,k);if(r)IR=Math.max(IR,k);
 }
 return [alpha,IR];
}
function allParts(n,min=1){
 if(n==0)return [[]];
 const out=[];
 for(let a=min;a<=n;a++)for(const p of allParts(n-a,a))out.push([a,...p]);return out;
}
function exhaustive(){
 const menu=[];for(let i=2;i<=18;i++)for(const p of allParts(i))if(p.length>=2)menu.push([i,p]);
 let seen=0,totalSubsets=0,sliceCounts=[0,0,0,0,0,0];
 function rec(ar,first,N){
  if(ar.length){
   const f=formula(ar),[a,b]=literal(ar);A(f===a&&f===b,JSON.stringify({ar,f,a,b}));seen++;totalSubsets+=(2**N-1);sliceCounts[ar.length]++;
  }
  for(let j=first;j<menu.length;j++){const [n,p]=menu[j];if(N*n>18)break;rec([...ar,p],j,N*n);}
 }
 rec([],0,1);return {seen,totalSubsets,sliceCounts};
}
function heavyReplay(){
 let seed=90331,rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;};
 let instances=0, blocks=0,pairs=0,ties=0;
 for(let z=0;z<8192;z++){
  const h=1+rand(8),A0=Array.from({length:h},()=>1+rand(8)),B0=A0.map(b=>b+1+rand(8));
  let D=[];for(let x=0;x<2**h;x++)D.push(B0.reduce((m,b,i)=>m*(x>>i&1?b:A0[i]),1));
  let v=0,u=0,Z=[];
  for(let x=0;x<2**h;x++){const y=((1<<h)-1)^x;if(x>=y)continue;
   if(D[x]===D[y])ties++;const a=D[x]>=D[y]?x:y;Z.push(a);v+=D[a];u+=Math.abs(D[x]-D[y]);blocks++;
  }
  for(let i=0;i<Z.length;i++)for(let j=0;j<=i;j++){A(Z[i]&Z[j],"two selected blocks share no heavy part");pairs++;}
  const N=product(A0.map((a,i)=>a+B0[i]));
  A((N+u)===2*v&&formula(A0.map((a,i)=>[a,B0[i]]))===v,"matching vs majority");
  instances++;
 }
 return {instances,blocks,pairs,ties};
}
return {literal:exhaustive(),heavy:heavyReplay(),example:formula([[3,1,1],[3,1,1],[3,1,1]])};

})();
console.log(JSON.stringify(result, null, 2));
