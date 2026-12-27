"use strict";
const text=console.log;
const result=(()=>{

function comps(n,m){if(n==1)return [[m]];let out=[];for(let i=0;i<=m;i++)for(let v of comps(n-1,m-i))out.push([i,...v]);return out}
function evalCD(C,D,part){let P=0,d=0,z=0;let pi=[],di=[],zi=[];for(let i=0;i<C.length;i++){let p=part[i],s=C[i]-D[i],a=Math.max(0,s)>>1,b=Math.max(0,-s),c=Math.max(0,s)%2;P+=a;d+=b;z+=c;pi[p]=(pi[p]||0)+a;di[p]=(di[p]||0)+b;zi[p]=(zi[p]||0)+c}return P>=d&&pi.every((p,i)=>2*P-p+z-zi[i]>=d+di[i])}
function formula(D,part){let n=D.length,t=D.reduce((a,b)=>a+b),s=D.filter(x=>x>0).length;let A=s<n?2*t+n-s-2:2*t-Math.min(...D)-1;let Bs=[];for(let k=0;k<=Math.max(...part);k++){let ds=D.filter((_,i)=>part[i]==k),a=ds.length,ti=ds.reduce((a,b)=>a+b),si=ds.filter(x=>x>0).length,m=Math.min(...ds);if(si<a)Bs.push(2*t+2*ti+a-si-2);else {Bs.push(t+ti-1);if(a>1||t>ti)Bs.push(2*t+2*ti-3*m-1)}}return Math.max(A,...Bs)+1}
function partitions(n){let out=[];function go(p){if(p.length==n){if(Math.max(...p)>0)out.push(p);return}for(let i=0;i<=Math.max(...p)+1;i++)go([...p,i])}go([0]);return out.filter(p=>p.every((x,i)=>i==0||x<=Math.max(...p.slice(0,i))+1))}
function reach(C,D,p,memo){let key=C.join(',');if(memo.has(key))return memo.get(key);if(C.every((x,i)=>x>=D[i]))return true;for(let i=0;i<C.length;i++)if(C[i]>=2)for(let j=0;j<C.length;j++)if(p[i]!=p[j]){let V=C.slice();V[i]-=2;V[j]++;if(reach(V,D,p,memo)){memo.set(key,true);return true}}memo.set(key,false);return false}
let totals={configs:0,demands:0,strong:0,solvability:0,formula:0,checksByN:{}};
for(let n=2;n<=5;n++){let prev=totals.configs;let ps=partitions(n).filter(p=>p.join('')==[...p].sort((a,b)=>a-b).join('')&&p.map((x,i)=>p.filter(y=>x==y).length).every((x,i,a)=>i==0||x>=a[i-1]));for(let p of ps)for(let t=1;t<=3;t++){let largest=Math.max(...p.map(x=>p.filter(y=>x==y).length));let base=largest==1?2*t+n-2:Math.max(2*t+n-2,4*t+largest-2);for(let D of comps(n,t)){let f=formula(D,p),s=D.filter(x=>x).length;if(f>base-s+1)throw Error('strong '+JSON.stringify({p,D,f,base,s}));totals.strong++;let memo=new Map();let maxBad=-1;for(let m=0;m<=f;m++)for(let C of comps(n,m)){let x=evalCD(C,D,p),y=reach(C,D,p,memo);if(x!=y)throw Error('reach '+JSON.stringify({C,D,p,x,y}));if(!y)maxBad=Math.max(maxBad,m);totals.configs++}if(maxBad+1!=f)throw Error('exact '+JSON.stringify({D,p,f,maxBad}));totals.demands++;totals.formula++}}totals.checksByN[n]=totals.configs-prev}
text(totals)


})();
if(result!==undefined) console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v));
