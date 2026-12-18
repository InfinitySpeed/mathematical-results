"use strict";
const pc=x=>{let i=0;for(;x;x&=x-1)i++;return i;};
function make(a){
 const e=[],par=[-1];for(const k of a){let s=par.length;par.push(0);e.push([0,s]);for(let z=0;z<k;z++){let j=par.length;par.push(s);e.push([s,j]);}}
 const n=par.length,D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:n));
 for(const [i,j] of e)D[i][j]=D[j][i]=1;
 for(let h=0;h<n;h++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=Math.min(D[i][j],D[i][h]+D[h][j]);
 return {n,D,par,e};
}
function certificates(G,k){
 const {n,D}=G;
 const F=Array.from({length:k+1},(_,c)=>D.map(d=>d.reduce((m,x,i)=>m|(x<=c?1<<i:0),0)));
 const U=Array(k+1).fill(0),C=Array(n).fill(0);
 function solve(todo){
  if(!todo)return true;
  let idx=-1,opt=null;
  for(let z=todo;z;z&=z-1){
   const i=31-Math.clz32(z&-z),a=[];
   for(let c=1;c<=k;c++){
    if(!(U[c]&F[c][i]))a.push(c);
    // Colors >=4 are exchangeable at diameter 4.
    if(c>=4&&!U[c])break;
   }
   if(!a.length)return false;
   if(opt===null||a.length<opt.length||(a.length===opt.length&&pc(F[1][i])>pc(F[1][idx]))){idx=i;opt=a;}
  }
  for(const c of opt){const b=1<<idx;U[c]|=b;C[idx]=c;if(solve(todo^b))return true;U[c]^=b;}
  return false;
 }
 return solve((1<<n)-1)?C:null;
}
function byColorClasses(G){
 const {n,D,par}=G,lists=[];
 for(const c of [2,3]){
  const L=[];
  function rec(i,m){if(i===n){L.push(m);return;}
   rec(i+1,m);
   for(let z=m;z;z&=z-1)if(D[i][31-Math.clz32(z&-z)]<=c)return;
   rec(i+1,m|(1<<i));
  }
  rec(0,0);lists.push(L);
 }
 let best=n;
 for(const x of lists[0])for(const y of lists[1])if(!(x&y)){
   const z=x|y,u=Array(n).fill(0),v=Array.from({length:n},(_,i)=>z>>i&1?-n:1);
   for(let i=n-1;i>0;i--){const j=par[i];u[j]+=Math.max(u[i],v[i]);v[j]+=u[i];}
   best=Math.min(best,3+n-pc(z)-Math.max(u[0],v[0]));
 }
 return best;
}
function formula(a){
 const b=k=>a.filter(x=>x>=k).length;
 return Math.min(a.length+1,Math.max(3,b(2)+2),Math.max(4,b(3)+3));
}
const special=[3,3,3,2,0],G=make(special),w=certificates(G,6);
if(certificates(G,5)||!w||byColorClasses(G)!==6)throw Error("counterexample");
for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++)if(w[i]===w[j]&&G.D[i][j]<=w[i])throw Error("witness");
let checked=0,minBad=99;
function rec(a,i,l,sum){
 if(i===l){
  if(a.filter(x=>x>0).length<2||sum+l+1>23)return;
  const e=make(a),f=formula(a);
  if(!certificates(e,f)||certificates(e,f-1))throw Error(JSON.stringify({a,f}));
  checked++;if(f>=6&&a.filter(x=>x>=3).length<=3)minBad=Math.min(minBad,sum+l+1);
  return;
 }
 for(let k=a[i-1]??0;k<=5;k++){a.push(k);rec(a,i+1,l,sum+k);a.pop();}
}
for(let t=2;t<=6;t++)rec([],0,t,0);
const shells=[];
for(let c=0;c<=3;c++){
 const k=[0,2,...Array(c+2).fill(3)],e=make(k),f=formula(k);
 if(!certificates(e,f)||certificates(e,f-1)||byColorClasses(e)!==f)throw Error("sharp shell");
 shells.push({c,order:e.n,chi:f});
}
console.log(JSON.stringify({checked,minBad,shells,special:{colors:w,edges:G.e,chi:6,chiWhenRootDeleted:2}}));
