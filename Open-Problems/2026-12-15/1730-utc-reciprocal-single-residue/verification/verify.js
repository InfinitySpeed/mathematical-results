
"use strict";
const A=require("node:assert/strict");
const gcd=(a,b)=>b?gcd(b,a%b):a;
function tris(n){
 const T=[];
 for(let v=2;v*(v+1)<=n;v++)for(let u=1;u<v && v*(u+v)<=n;u++){
  if(gcd(u,v)!==1)continue;
  const x=u*v,y=u*(u+v),z=v*(u+v);
  for(let f=1;f*z<=n;f++)T.push([f*x,f*y,f*z].sort((a,b)=>a-b));
 }
 return T;
}
function direct(n){const z=[];for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++)if(a*b%(b-a)===0){
 const c=a*b/(b-a);if(c>b&&c<=n)z.push([a,b,c]);
}return z;}
const base=(x,n)=>2*x>n||(4*x<=n&&x%2===1);
const equals=(x,v)=>x%(2**(v+1))===2**v;
const part=(x,h)=>x%h;
function dom(n,T,b0,b1){
 const M=32,M1=512;
 const cls=x=>x<=n/2?(part(x,M)===b0?0:part(x,M1)===b1?1:-1):-1;
 const left=[],right=[],ban=new Set(),ed=[];let count=0;
 for(let x=1;x<=n;x++)if(cls(x)===0)left.push(x);else if(cls(x)===1)right.push(x);
 for(const t of T){
  const u=t.filter(x=>!base(x,n));
  A(u.length);
  if(u.some(x=>cls(x)<0))continue;
  if(u.length===1)ban.add(u[0]);
  else if(u.length===2){A(cls(u[0])!==cls(u[1]));ed.push(cls(u[0])===0?u:u.slice().reverse());}
  else throw Error("three additions");
 }
 const L=left.filter(x=>!ban.has(x)),R=right.filter(x=>!ban.has(x)),adj=new Map(L.map(x=>[x,[]]));
 for(const [x,y] of ed)if(!ban.has(x)&&!ban.has(y)){adj.get(x).push(y);count++;}
 if(n<=8000){
  const literal=new Set();for(const x of L)for(const y of R){const z=x*y/Math.abs(x-y);if(Number.isInteger(z)&&2*z>n&&z<=n)literal.add(x+","+y);}
  const made=new Set();for(const [x,ys] of adj)for(const y of ys)made.add(x+","+y);
  A.equal([...literal].sort().join(";"),[...made].sort().join(";"));
 }
 const Mch=new Map();
 function aug(x,seen){
  for(const y of adj.get(x))if(!seen.has(y)){seen.add(y);if(!Mch.has(y)||aug(Mch.get(y),seen)){Mch.set(y,x);return true;}}
  return false;
 }
 for(const x of L)aug(x,new Set());
 const matched=new Map([...Mch].map(([y,x])=>[x,y]));
 const Zl=new Set(L.filter(x=>!matched.has(x))),Zr=new Set(),stack=[...Zl];
 while(stack.length){let x=stack.pop();for(const y of adj.get(x))if(matched.get(x)!==y&&!Zr.has(y)){Zr.add(y);
   if(Mch.has(y)&&!Zl.has(Mch.get(y))){Zl.add(Mch.get(y));stack.push(Mch.get(y));}
 }}
 const add=new Set([...Zl,...R.filter(y=>!Zr.has(y))]);
 A.equal(add.size,L.length+R.length-Mch.size);
 A(T.every(t=>!t.every(x=>base(x,n)||add.has(x))));
 if(n<=400){
  const all=[...L,...R];let best=0;
  A(all.length<20);
  for(let m=0;m<2**all.length;m++){
   let x=new Set(all.filter((_,i)=>m>>i&1));if(x.size<=best)continue;
   if(T.every(t=>!t.every(y=>base(y,n)||x.has(y))))best=x.size;
  }
  A.equal(add.size,best);
 }
 return [add.size,count,L.length,R.length,Mch.size];
}
let out=[],classes=0,cases=0;
for(const n of [56,72,92,100,128,156,192,256,320,400,480,1000,2000,4000,8000,16000,32000,64000]){
 const T=tris(n);
 if(n<=1000){const D=direct(n);A.equal(D.map(x=>x.join(",")).sort().join(";"),T.map(x=>x.join(",")).sort().join(";"));cases+=D.length;}
 let best=null,edges=0,active=null;
 for(let r=4;r<32;r+=8)for(let t=16;t<512;t+=32){
  let ans=dom(n,T,r,t);edges+=ans[1];classes++;if(ans[4]&&!active)active=[...ans,r,t];if(best===null||ans[0]>best[0])best=[...ans,r,t];
 }
 out.push({n,triples:T.length,edges,best,active});
}
console.log(JSON.stringify({classes,cases,out},null,2));
