"use strict";
const text=console.log;
const result=(()=>{

function comps(n,m){if(n==1)return [[m]];let out=[];for(let i=0;i<=m;i++)for(let v of comps(n-1,m-i))out.push([i,...v]);return out}
function criterion(C,D,part,b){let ss=C.map((x,i)=>x-D[i]),q=ss.map(s=>Math.floor(Math.max(0,s)/b)),r=ss.map(s=>Math.max(0,s)%b),d=ss.map(s=>Math.max(0,-s)),sum=x=>x.reduce((a,b)=>a+b,0),P=sum(q),T=sum(d);if(P<T)return false;for(let i=0;i<=Math.max(...part);i++)for(let l=0;l<b-1;l++){let lhs=0;for(let j=0;j<C.length;j++)lhs+=part[j]==i?q[j]-(b-l)*d[j]:(b-l)*q[j]+Math.max(0,r[j]-l)-d[j];if(lhs<0)return false}return true}
function direct(C,D,part,b){let s=C.map((x,i)=>x-D[i]),p=s.map(x=>Math.floor(Math.max(0,x)/b)),d=s.map(x=>Math.max(0,-x)),sum=x=>x.reduce((a,b)=>a+b,0),P=sum(p),T=sum(d);if(P<T)return false;let bad=-1;for(let k=0;k<=Math.max(...part);k++)if(sum(d.filter((_,i)=>part[i]==k))>sum(p.filter((_,i)=>part[i]!=k)))bad=k;if(bad==-1)return true;let delta=sum(d.filter((_,i)=>part[i]==bad))-sum(p.filter((_,i)=>part[i]!=bad)),pairs=sum(p.filter((_,i)=>part[i]==bad))-sum(d.filter((_,i)=>part[i]!=bad));let rs=s.filter((_,i)=>part[i]!=bad).map(x=>Math.max(0,x)%b).sort((a,b)=>b-a);return pairs>=b*delta-sum(rs.slice(0,delta))}
function reach(C,D,p,b,memo){let key=C.join(',');if(memo.has(key))return memo.get(key);if(C.every((x,i)=>x>=D[i]))return true;for(let i=0;i<C.length;i++)if(C[i]>=b)for(let j=0;j<C.length;j++)if(p[i]!=p[j]){let V=C.slice();V[i]-=b;V[j]++;if(reach(V,D,p,b,memo)){memo.set(key,true);return true}}memo.set(key,false);return false}

function formula(D,part,b){let n=D.length,t=D.reduce((a,b)=>a+b),s=D.filter(x=>x>0).length;let A=s<n?b*t+(b-1)*(n-s)-b:b*t-(b-1)*Math.min(...D)-1;let Bs=[];for(let k=0;k<=Math.max(...part);k++){let ds=D.filter((_,i)=>part[i]==k),a=ds.length,ti=ds.reduce((a,b)=>a+b),si=ds.filter(x=>x>0).length,m=Math.min(...ds);if(a<2)continue;if(si<a)Bs.push(b*b*ti+b*(t-ti)+(b-1)*(a-si)-b);else Bs.push(b*b*ti+b*(t-ti)-(b*b-1)*m-1)}return Math.max(A,...Bs)+1}
let cases=0,configs=0,exact=0,prior=0,strong=0;
for(let b=2;b<=5;b++)for(let p of [[0,1],[0,0,1],[0,1,2],[0,0,1,1],[0,0,0,1],[0,0,1,2],[0,1,2,3]]){let n=p.length,a=Math.max(...p.map(x=>p.filter(y=>x==y).length));for(let t=1;t<=3;t++){let base=b*t+(b-1)*(n-2);if(a>1)base=Math.max(base,b*b*t+(b-1)*(a-2));for(let D of comps(n,t)){let f=formula(D,p,b),s=D.filter(x=>x).length;if(f>base-(b-1)*(s-1))throw Error('strong');strong++;if(s==1){let i=D.findIndex(x=>x),ai=p.filter(x=>x==p[i]).length,ub=b*t+(b-1)*(n-2);if(ai>1)ub=Math.max(ub,b*b*t+(b-1)*(ai-2));if(f!=ub)throw Error('root '+JSON.stringify({D,p,b,f,ub}));prior++}if(s==n){let v=Math.max(...D.map((x,i)=>D.reduce((z,y,j)=>z+y*(i==j?1:p[i]==p[j]?b*b:b),0)));if(v!=f)throw Error('stack');prior++}if(f<=26){let maxBad=-1,memo=new Map();for(let m=0;m<=f;m++)for(let C of comps(n,m)){let x=criterion(C,D,p,b),y=reach(C,D,p,b,memo);if(x!=y)throw Error('reach');if(!y)maxBad=m;configs++}if(maxBad+1!=f)throw Error('formula '+JSON.stringify({D,p,b,f,maxBad}));exact++}cases++}}}
text({cases,configs,exact,prior,strong})


})();
if(result!==undefined) console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v));
