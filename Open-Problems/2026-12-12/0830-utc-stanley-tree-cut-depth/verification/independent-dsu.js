"use strict";
console.log(JSON.stringify((()=>{
function cuts(n,E,r,k){
 const hist=Array.from({length:k+1},()=>new Map());
 const del=new Set();
 function cell(){
  const p=Array.from({length:n},(_,i)=>i);
  function f(x){return p[x]===x?x:(p[x]=f(p[x]));}
  E.forEach(([a,b],i)=>{if(!del.has(i))p[f(a)]=f(b);});
  const m=new Map();p.forEach((_,i)=>m.set(f(i),(m.get(f(i))??0)+1));
  let a=r===null?"":m.get(f(r))+"|";if(r!==null)m.delete(f(r));
  const key=a+[...m.values()].sort((a,b)=>a-b).join(",");
  hist[del.size].set(key,(hist[del.size].get(key)??0)+1);
 }
 function rec(i){cell();if(del.size===k)return;for(;i<E.length;i++){del.add(i);rec(i+1);del.delete(i);}}
 rec(0);return hist;
}
function first(A,B){return A.findIndex((a,k)=>a.size!==B[k].size||[...a].some(([x,c])=>c!==B[k].get(x)));}
function decorate(n,E,R,S,u){const q=R.length+1;if(S.length+1!==q)throw Error();
 return [...E.map(([a,b])=>[a*q,b*q]),...Array.from({length:n},(_,i)=>(i===u?R:S).map(([a,b])=>[a+i*q,b+i*q])).flat()];
}
let rs=24081221;
function rand(q){rs=(Math.imul(rs,1664525)+1013904223)>>>0;return (rs>>>4)%q;}
function tree(n){return Array.from({length:n-1},(_,i)=>[i+1,rand(i+1)]);}
let single=0,uniform=0,negative=0, joint={};
for(let it=0;it<420;it++){
 let n=3+rand(4),q=3+rand(2),T=tree(n),V=tree(n),R=tree(q),S=tree(q),u=rand(n),v=rand(n);
 let t=first(cuts(n,T,u,n-1),cuts(n,T,v,n-1)),j=first(cuts(q,R,0,q-1),cuts(q,S,0,q-1));
 if(t>=0&&j>=0){let a=first(cuts(n*q,decorate(n,T,R,S,u),null,t+j),cuts(n*q,decorate(n,T,R,S,v),null,t+j));if(a!==t+j)throw Error(JSON.stringify({n,q,T,R,S,u,v,t,j,a}));single++;joint[t+','+j]=(joint[t+','+j]??0)+1;if(a!==Math.min(t,j))negative++;}
 t=first(cuts(n,T,null,n-1),cuts(n,V,null,n-1));
 if(t>=0){let a=first(cuts(n*q,decorate(n,T,R,S,-1),null,t),cuts(n*q,decorate(n,V,R,S,-1),null,t));if(a!==t)throw Error("uniform");uniform++;}
}
return {single,uniform,negative,joint};
})()));
console.log(JSON.stringify((()=>{
function cuts(n,E,r,k){
 const hist=Array.from({length:k+1},()=>new Map());
 const del=new Set();
 function cell(){
  const p=Array.from({length:n},(_,i)=>i);
  function f(x){return p[x]===x?x:(p[x]=f(p[x]));}
  E.forEach(([a,b],i)=>{if(!del.has(i))p[f(a)]=f(b);});
  const m=new Map();p.forEach((_,i)=>m.set(f(i),(m.get(f(i))??0)+1));
  let a=r===null?"":m.get(f(r))+"|";if(r!==null)m.delete(f(r));
  const key=a+[...m.values()].sort((a,b)=>a-b).join(",");
  hist[del.size].set(key,(hist[del.size].get(key)??0)+1);
 }
 function rec(i){cell();if(del.size===k)return;for(;i<E.length;i++){del.add(i);rec(i+1);del.delete(i);}}
 rec(0);return hist;
}
function first(A,B){return A.findIndex((a,k)=>a.size!==B[k].size||[...a].some(([x,c])=>c!==B[k].get(x)));}
function decorate(n,E,R,S,u){const q=R.length+1;if(S.length+1!==q)throw Error();
 return [...E.map(([a,b])=>[a*q,b*q]),...Array.from({length:n},(_,i)=>(i===u?R:S).map(([a,b])=>[a+i*q,b+i*q])).flat()];
}
let rs=24081221;
function rand(q){rs=(Math.imul(rs,1664525)+1013904223)>>>0;return (rs>>>4)%q;}
function tree(n){return Array.from({length:n-1},(_,i)=>[i+1,rand(i+1)]);}
let base=null;
for(let n=5;n<=11&&!base;n++)for(let it=0;it<3000&&!base;it++){
 const E=tree(n),H=Array.from({length:n},(_,i)=>cuts(n,E,i,2));
 for(let u=0;u<n&&!base;u++)for(let v=u+1;v<n&&!base;v++)if(first(H[u],H[v])===2)base={n,E,u,v};
}
if(!base)throw Error("none");
const {n,E,u,v}=base,R=[[0,1],[0,2]],S=[[0,1],[1,2]];
const a=first(cuts(n*3,decorate(n,E,R,S,u),null,3),cuts(n*3,decorate(n,E,R,S,v),null,3));
if(a!==3)throw Error("mismatch");
const b=first(cuts(3*n,decorate(3,R,E.map(([a,b])=>[a===u?0:a===0?u:a,b===u?0:b===0?u:b]),E.map(([a,b])=>[a===v?0:a===0?v:a,b===v?0:b===0?v:b]),0),null,3),cuts(3*n,decorate(3,R,E.map(([a,b])=>[a===u?0:a===0?u:a,b===u?0:b===0?u:b]),E.map(([a,b])=>[a===v?0:a===0?v:a,b===v?0:b===0?v:b]),1),null,3));
if(b!==3)throw Error("mismatch 2");
const root=(w)=>E.map(([a,b])=>[a===w?0:a===0?w:a,b===w?0:b===0?w:b]);const c=first(cuts(n*n,decorate(n,E,root(u),root(v),u),null,4),cuts(n*n,decorate(n,E,root(u),root(v),v),null,4)); if(c!==4)throw Error("mismatch 4");return {base,a,b,c};
})()));
console.log(JSON.stringify((()=>{
function cuts(n,E,r,k){
 const hist=Array.from({length:k+1},()=>new Map());
 const del=new Set();
 function cell(){
  const p=Array.from({length:n},(_,i)=>i);
  function f(x){return p[x]===x?x:(p[x]=f(p[x]));}
  E.forEach(([a,b],i)=>{if(!del.has(i))p[f(a)]=f(b);});
  const m=new Map();p.forEach((_,i)=>m.set(f(i),(m.get(f(i))??0)+1));
  let a=r===null?"":m.get(f(r))+"|";if(r!==null)m.delete(f(r));
  const key=a+[...m.values()].sort((a,b)=>a-b).join(",");
  hist[del.size].set(key,(hist[del.size].get(key)??0)+1);
 }
 function rec(i){cell();if(del.size===k)return;for(;i<E.length;i++){del.add(i);rec(i+1);del.delete(i);}}
 rec(0);return hist;
}
function first(A,B){return A.findIndex((a,k)=>a.size!==B[k].size||[...a].some(([x,c])=>c!==B[k].get(x)));}
function decorate(n,E,R,S,u){const q=R.length+1;if(S.length+1!==q)throw Error();
 return [...E.map(([a,b])=>[a*q,b*q]),...Array.from({length:n},(_,i)=>(i===u?R:S).map(([a,b])=>[a+i*q,b+i*q])).flat()];
}
let rs=24081221;
function rand(q){rs=(Math.imul(rs,1664525)+1013904223)>>>0;return (rs>>>4)%q;}
function tree(n){return Array.from({length:n-1},(_,i)=>[i+1,rand(i+1)]);}
const EQUAL={};
let reps={},N=0;
function key(z){return [...z].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>k+":"+v).join(";");}
const R=[[0,1],[0,2]],S=[[0,1],[1,2]];
for(let n=5;n<=10;n++){
 let groups=new Map();
 for(let it=0;it<300;it++){
  const E=tree(n),H=cuts(n,E,null,3);
  const K=key(H[1]);const group=groups.get(K)??[];
  for(const [V,J] of group.slice(0,6)){
   const d=first(H,J);
   if(d<0)continue;
   const t=first(cuts(n,E,0,3),cuts(n,V,0,3));
   if(t<0)continue;
   const u=Math.min(d,t+1),band=d===t+1?"tie":d<t+1?"uniform-first":"marked-first";
   if((EQUAL[band]??0)>=15)continue;
   const a=first(cuts(n*3,decorate(n,E,R,S,0),null,u),cuts(n*3,decorate(n,V,R,S,0),null,u));
   if(a!==u)throw Error(JSON.stringify({n,E,V,t,d,a}));
   EQUAL[band]=(EQUAL[band]??0)+1;reps[band]??={n,E,V,t,d,a};N++;
  }
  if(group.length<6)group.push([E,H]);groups.set(K,group);
 }
}
return {EQUAL,reps,N};
})()));
console.log(JSON.stringify((()=>{
function cuts(n,E,r,k){
 const hist=Array.from({length:k+1},()=>new Map());
 const del=new Set();
 function cell(){
  const p=Array.from({length:n},(_,i)=>i);
  function f(x){return p[x]===x?x:(p[x]=f(p[x]));}
  E.forEach(([a,b],i)=>{if(!del.has(i))p[f(a)]=f(b);});
  const m=new Map();p.forEach((_,i)=>m.set(f(i),(m.get(f(i))??0)+1));
  let a=r===null?"":m.get(f(r))+"|";if(r!==null)m.delete(f(r));
  const key=a+[...m.values()].sort((a,b)=>a-b).join(",");
  hist[del.size].set(key,(hist[del.size].get(key)??0)+1);
 }
 function rec(i){cell();if(del.size===k)return;for(;i<E.length;i++){del.add(i);rec(i+1);del.delete(i);}}
 rec(0);return hist;
}
function first(A,B){return A.findIndex((a,k)=>a.size!==B[k].size||[...a].some(([x,c])=>c!==B[k].get(x)));}
function decorate(n,E,R,S,u){const q=R.length+1;if(S.length+1!==q)throw Error();
 return [...E.map(([a,b])=>[a*q,b*q]),...Array.from({length:n},(_,i)=>(i===u?R:S).map(([a,b])=>[a+i*q,b+i*q])).flat()];
}
let rs=24081221;
function rand(q){rs=(Math.imul(rs,1664525)+1013904223)>>>0;return (rs>>>4)%q;}
function tree(n){return Array.from({length:n-1},(_,i)=>[i+1,rand(i+1)]);}
const E=[[0,1],[0,2],[0,3]],R=[[0,1],[0,2]],S=[[0,1],[1,2]];
let a=first(cuts(12,decorate(4,E,R,S,1),null,11),cuts(12,decorate(4,E,R,S,2),null,11));if(a!==-1)throw Error("automorphism");
let b=first(cuts(12,decorate(4,E,S,S,0),null,11),cuts(12,decorate(4,E,S,S,1),null,11));if(b!==-1)throw Error("identical gadget");
return {automorphicRoots:a,identicalGadgets:b};
})()));
