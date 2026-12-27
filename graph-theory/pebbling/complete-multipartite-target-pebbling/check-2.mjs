"use strict";
const text=console.log;
const result=(()=>{

function comps(n,m){if(n==1)return [[m]];let out=[];for(let i=0;i<=m;i++)for(let v of comps(n-1,m-i))out.push([i,...v]);return out}
function criterion(C,D,part,b){let ss=C.map((x,i)=>x-D[i]),q=ss.map(s=>Math.floor(Math.max(0,s)/b)),r=ss.map(s=>Math.max(0,s)%b),d=ss.map(s=>Math.max(0,-s)),sum=x=>x.reduce((a,b)=>a+b,0),P=sum(q),T=sum(d);if(P<T)return false;for(let i=0;i<=Math.max(...part);i++)for(let l=0;l<b-1;l++){let lhs=0;for(let j=0;j<C.length;j++)lhs+=part[j]==i?q[j]-(b-l)*d[j]:(b-l)*q[j]+Math.max(0,r[j]-l)-d[j];if(lhs<0)return false}return true}
function direct(C,D,part,b){let s=C.map((x,i)=>x-D[i]),p=s.map(x=>Math.floor(Math.max(0,x)/b)),d=s.map(x=>Math.max(0,-x)),sum=x=>x.reduce((a,b)=>a+b,0),P=sum(p),T=sum(d);if(P<T)return false;let bad=-1;for(let k=0;k<=Math.max(...part);k++)if(sum(d.filter((_,i)=>part[i]==k))>sum(p.filter((_,i)=>part[i]!=k)))bad=k;if(bad==-1)return true;let delta=sum(d.filter((_,i)=>part[i]==bad))-sum(p.filter((_,i)=>part[i]!=bad)),pairs=sum(p.filter((_,i)=>part[i]==bad))-sum(d.filter((_,i)=>part[i]!=bad));let rs=s.filter((_,i)=>part[i]!=bad).map(x=>Math.max(0,x)%b).sort((a,b)=>b-a);return pairs>=b*delta-sum(rs.slice(0,delta))}
function reach(C,D,p,b,memo){let key=C.join(',');if(memo.has(key))return memo.get(key);if(C.every((x,i)=>x>=D[i]))return true;for(let i=0;i<C.length;i++)if(C[i]>=b)for(let j=0;j<C.length;j++)if(p[i]!=p[j]){let V=C.slice();V[i]-=b;V[j]++;if(reach(V,D,p,b,memo)){memo.set(key,true);return true}}memo.set(key,false);return false}
let count=0,positive=0,negative=0,tot={};
for(let b=2;b<=5;b++){let prev=count;for(let p of [[0,1],[0,0,1],[0,1,2],[0,0,1,1],[0,0,0,1],[0,0,1,2],[0,1,2,3]]){let n=p.length;for(let t=1;t<=3;t++)for(let D of comps(n,t)){let memo=new Map();for(let m=0;m<=(b==2?12:b==3?15:18);m++)for(let C of comps(n,m)){let x=criterion(C,D,p,b),y=reach(C,D,p,b,memo),z=direct(C,D,p,b);if(x!=y||x!=z)throw Error(JSON.stringify({b,p,C,D,x,y,z}));count++;if(x)positive++;else negative++}}}tot[b]=count-prev}text({count,positive,negative,tot})

})();
if(result!==undefined) console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v));
