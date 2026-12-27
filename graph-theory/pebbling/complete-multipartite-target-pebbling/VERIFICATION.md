# Verification

Verification: 909,460 configurations against literal DFS through n5,t<=3 b2, 513 demand cases exact. General b 2..5, 2,919,177 decisions against literal memoized recursion plus independent top-remainder characterization (positive 2,597,779, negative 321,398). Exact general formula: 732 demand cases, 558 fully enumerated thresholds up to 26, 1,874,337 configurations (overlap prior tests), 308 positive-cover/single-target controls, strong inequality all732. 10,000 random high-resource greedy trials: no failures, but do not claim arbitrary greedy correctness (Hall matching chosen in theorem; greedy can leave unmatched pairs even when direct matching exists).

Run individual JavaScript blocks using Node.js. Blocks are independent; top-level return expressions are wrapped in a function for standalone execution.

# Independent JS replay (V8)
Run each block independently. Counts overlap; not unique instances across blocks.
Block1:
```js

function comps(n,m){if(n==1)return [[m]];let out=[];for(let i=0;i<=m;i++)for(let v of comps(n-1,m-i))out.push([i,...v]);return out}
function evalCD(C,D,part){let P=0,d=0,z=0;let pi=[],di=[],zi=[];for(let i=0;i<C.length;i++){let p=part[i],s=C[i]-D[i],a=Math.max(0,s)>>1,b=Math.max(0,-s),c=Math.max(0,s)%2;P+=a;d+=b;z+=c;pi[p]=(pi[p]||0)+a;di[p]=(di[p]||0)+b;zi[p]=(zi[p]||0)+c}return P>=d&&pi.every((p,i)=>2*P-p+z-zi[i]>=d+di[i])}
function formula(D,part){let n=D.length,t=D.reduce((a,b)=>a+b),s=D.filter(x=>x>0).length;let A=s<n?2*t+n-s-2:2*t-Math.min(...D)-1;let Bs=[];for(let k=0;k<=Math.max(...part);k++){let ds=D.filter((_,i)=>part[i]==k),a=ds.length,ti=ds.reduce((a,b)=>a+b),si=ds.filter(x=>x>0).length,m=Math.min(...ds);if(si<a)Bs.push(2*t+2*ti+a-si-2);else {Bs.push(t+ti-1);if(a>1||t>ti)Bs.push(2*t+2*ti-3*m-1)}}return Math.max(A,...Bs)+1}
function partitions(n){let out=[];function go(p){if(p.length==n){if(Math.max(...p)>0)out.push(p);return}for(let i=0;i<=Math.max(...p)+1;i++)go([...p,i])}go([0]);return out.filter(p=>p.every((x,i)=>i==0||x<=Math.max(...p.slice(0,i))+1))}
function reach(C,D,p,memo){let key=C.join(',');if(memo.has(key))return memo.get(key);if(C.every((x,i)=>x>=D[i]))return true;for(let i=0;i<C.length;i++)if(C[i]>=2)for(let j=0;j<C.length;j++)if(p[i]!=p[j]){let V=C.slice();V[i]-=2;V[j]++;if(reach(V,D,p,memo)){memo.set(key,true);return true}}memo.set(key,false);return false}
let totals={configs:0,demands:0,strong:0,solvability:0,formula:0,checksByN:{}};
for(let n=2;n<=5;n++){let prev=totals.configs;let ps=partitions(n).filter(p=>p.join('')==[...p].sort((a,b)=>a-b).join('')&&p.map((x,i)=>p.filter(y=>x==y).length).every((x,i,a)=>i==0||x>=a[i-1]));for(let p of ps)for(let t=1;t<=3;t++){let largest=Math.max(...p.map(x=>p.filter(y=>x==y).length));let base=largest==1?2*t+n-2:Math.max(2*t+n-2,4*t+largest-2);for(let D of comps(n,t)){let f=formula(D,p),s=D.filter(x=>x).length;if(f>base-s+1)throw Error('strong '+JSON.stringify({p,D,f,base,s}));totals.strong++;let memo=new Map();let maxBad=-1;for(let m=0;m<=f;m++)for(let C of comps(n,m)){let x=evalCD(C,D,p),y=reach(C,D,p,memo);if(x!=y)throw Error('reach '+JSON.stringify({C,D,p,x,y}));if(!y)maxBad=Math.max(maxBad,m);totals.configs++}if(maxBad+1!=f)throw Error('exact '+JSON.stringify({D,p,f,maxBad}));totals.demands++;totals.formula++}}totals.checksByN[n]=totals.configs-prev}
text(totals)

```
Block2:
```js

function comps(n,m){if(n==1)return [[m]];let out=[];for(let i=0;i<=m;i++)for(let v of comps(n-1,m-i))out.push([i,...v]);return out}
function criterion(C,D,part,b){let ss=C.map((x,i)=>x-D[i]),q=ss.map(s=>Math.floor(Math.max(0,s)/b)),r=ss.map(s=>Math.max(0,s)%b),d=ss.map(s=>Math.max(0,-s)),sum=x=>x.reduce((a,b)=>a+b,0),P=sum(q),T=sum(d);if(P<T)return false;for(let i=0;i<=Math.max(...part);i++)for(let l=0;l<b-1;l++){let lhs=0;for(let j=0;j<C.length;j++)lhs+=part[j]==i?q[j]-(b-l)*d[j]:(b-l)*q[j]+Math.max(0,r[j]-l)-d[j];if(lhs<0)return false}return true}
function direct(C,D,part,b){let s=C.map((x,i)=>x-D[i]),p=s.map(x=>Math.floor(Math.max(0,x)/b)),d=s.map(x=>Math.max(0,-x)),sum=x=>x.reduce((a,b)=>a+b,0),P=sum(p),T=sum(d);if(P<T)return false;let bad=-1;for(let k=0;k<=Math.max(...part);k++)if(sum(d.filter((_,i)=>part[i]==k))>sum(p.filter((_,i)=>part[i]!=k)))bad=k;if(bad==-1)return true;let delta=sum(d.filter((_,i)=>part[i]==bad))-sum(p.filter((_,i)=>part[i]!=bad)),pairs=sum(p.filter((_,i)=>part[i]==bad))-sum(d.filter((_,i)=>part[i]!=bad));let rs=s.filter((_,i)=>part[i]!=bad).map(x=>Math.max(0,x)%b).sort((a,b)=>b-a);return pairs>=b*delta-sum(rs.slice(0,delta))}
function reach(C,D,p,b,memo){let key=C.join(',');if(memo.has(key))return memo.get(key);if(C.every((x,i)=>x>=D[i]))return true;for(let i=0;i<C.length;i++)if(C[i]>=b)for(let j=0;j<C.length;j++)if(p[i]!=p[j]){let V=C.slice();V[i]-=b;V[j]++;if(reach(V,D,p,b,memo)){memo.set(key,true);return true}}memo.set(key,false);return false}
let count=0,positive=0,negative=0,tot={};
for(let b=2;b<=5;b++){let prev=count;for(let p of [[0,1],[0,0,1],[0,1,2],[0,0,1,1],[0,0,0,1],[0,0,1,2],[0,1,2,3]]){let n=p.length;for(let t=1;t<=3;t++)for(let D of comps(n,t)){let memo=new Map();for(let m=0;m<=(b==2?12:b==3?15:18);m++)for(let C of comps(n,m)){let x=criterion(C,D,p,b),y=reach(C,D,p,b,memo),z=direct(C,D,p,b);if(x!=y||x!=z)throw Error(JSON.stringify({b,p,C,D,x,y,z}));count++;if(x)positive++;else negative++}}}tot[b]=count-prev}text({count,positive,negative,tot})
```
Block3:
```js

function comps(n,m){if(n==1)return [[m]];let out=[];for(let i=0;i<=m;i++)for(let v of comps(n-1,m-i))out.push([i,...v]);return out}
function criterion(C,D,part,b){let ss=C.map((x,i)=>x-D[i]),q=ss.map(s=>Math.floor(Math.max(0,s)/b)),r=ss.map(s=>Math.max(0,s)%b),d=ss.map(s=>Math.max(0,-s)),sum=x=>x.reduce((a,b)=>a+b,0),P=sum(q),T=sum(d);if(P<T)return false;for(let i=0;i<=Math.max(...part);i++)for(let l=0;l<b-1;l++){let lhs=0;for(let j=0;j<C.length;j++)lhs+=part[j]==i?q[j]-(b-l)*d[j]:(b-l)*q[j]+Math.max(0,r[j]-l)-d[j];if(lhs<0)return false}return true}
function direct(C,D,part,b){let s=C.map((x,i)=>x-D[i]),p=s.map(x=>Math.floor(Math.max(0,x)/b)),d=s.map(x=>Math.max(0,-x)),sum=x=>x.reduce((a,b)=>a+b,0),P=sum(p),T=sum(d);if(P<T)return false;let bad=-1;for(let k=0;k<=Math.max(...part);k++)if(sum(d.filter((_,i)=>part[i]==k))>sum(p.filter((_,i)=>part[i]!=k)))bad=k;if(bad==-1)return true;let delta=sum(d.filter((_,i)=>part[i]==bad))-sum(p.filter((_,i)=>part[i]!=bad)),pairs=sum(p.filter((_,i)=>part[i]==bad))-sum(d.filter((_,i)=>part[i]!=bad));let rs=s.filter((_,i)=>part[i]!=bad).map(x=>Math.max(0,x)%b).sort((a,b)=>b-a);return pairs>=b*delta-sum(rs.slice(0,delta))}
function reach(C,D,p,b,memo){let key=C.join(',');if(memo.has(key))return memo.get(key);if(C.every((x,i)=>x>=D[i]))return true;for(let i=0;i<C.length;i++)if(C[i]>=b)for(let j=0;j<C.length;j++)if(p[i]!=p[j]){let V=C.slice();V[i]-=b;V[j]++;if(reach(V,D,p,b,memo)){memo.set(key,true);return true}}memo.set(key,false);return false}

function formula(D,part,b){let n=D.length,t=D.reduce((a,b)=>a+b),s=D.filter(x=>x>0).length;let A=s<n?b*t+(b-1)*(n-s)-b:b*t-(b-1)*Math.min(...D)-1;let Bs=[];for(let k=0;k<=Math.max(...part);k++){let ds=D.filter((_,i)=>part[i]==k),a=ds.length,ti=ds.reduce((a,b)=>a+b),si=ds.filter(x=>x>0).length,m=Math.min(...ds);if(a<2)continue;if(si<a)Bs.push(b*b*ti+b*(t-ti)+(b-1)*(a-si)-b);else Bs.push(b*b*ti+b*(t-ti)-(b*b-1)*m-1)}return Math.max(A,...Bs)+1}
let cases=0,configs=0,exact=0,prior=0,strong=0;
for(let b=2;b<=5;b++)for(let p of [[0,1],[0,0,1],[0,1,2],[0,0,1,1],[0,0,0,1],[0,0,1,2],[0,1,2,3]]){let n=p.length,a=Math.max(...p.map(x=>p.filter(y=>x==y).length));for(let t=1;t<=3;t++){let base=b*t+(b-1)*(n-2);if(a>1)base=Math.max(base,b*b*t+(b-1)*(a-2));for(let D of comps(n,t)){let f=formula(D,p,b),s=D.filter(x=>x).length;if(f>base-(b-1)*(s-1))throw Error('strong');strong++;if(s==1){let i=D.findIndex(x=>x),ai=p.filter(x=>x==p[i]).length,ub=b*t+(b-1)*(n-2);if(ai>1)ub=Math.max(ub,b*b*t+(b-1)*(ai-2));if(f!=ub)throw Error('root '+JSON.stringify({D,p,b,f,ub}));prior++}if(s==n){let v=Math.max(...D.map((x,i)=>D.reduce((z,y,j)=>z+y*(i==j?1:p[i]==p[j]?b*b:b),0)));if(v!=f)throw Error('stack');prior++}if(f<=26){let maxBad=-1,memo=new Map();for(let m=0;m<=f;m++)for(let C of comps(n,m)){let x=criterion(C,D,p,b),y=reach(C,D,p,b,memo);if(x!=y)throw Error('reach');if(!y)maxBad=m;configs++}if(maxBad+1!=f)throw Error('formula '+JSON.stringify({D,p,b,f,maxBad}));exact++}cases++}}}
text({cases,configs,exact,prior,strong})

```
Block4, exploratory greedy, not proof:
```js

let seed=1234567;function rand(k){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%k}
function sum(a){return a.reduce((x,y)=>x+y,0)}
function formula(D,P,b){let n=D.length,t=sum(D),s=D.filter(x=>x>0).length,A=s<n?b*t+(b-1)*(n-s)-b:b*t-(b-1)*Math.min(...D)-1;let Bs=[];for(let i=0;i<=Math.max(...P);i++){let ds=D.filter((_,j)=>P[j]==i),a=ds.length,ti=sum(ds),si=ds.filter(x=>x>0).length;if(a<2)continue;Bs.push(si<a?b*b*ti+b*(t-ti)+(b-1)*(a-si)-b:b*b*ti+b*(t-ti)-(b*b-1)*Math.min(...ds)-1)}return Math.max(A,...Bs)+1}
function construct(C,D,P,b){C=[...C];let mv=0;let move=(i,j)=>{if(C[i]-D[i]<b||P[i]==P[j])throw Error('illegal');C[i]-=b;C[j]++;mv++};while(true){let i=-1,j=-1;for(let x=0;x<C.length&&i<0;x++)if(C[x]-D[x]>=b)for(let y=0;y<C.length;y++)if(P[x]!=P[y]&&C[y]<D[y]){i=x;j=y;break}if(i==-1)break;move(i,j)}
// This arbitrary direct greedy is NOT presumed optimal: after stopping all remaining deficits and supply lie in one part. May consume direct supply differently; compare failure only.
while(true){let j=C.findIndex((c,i)=>c<D[i]);if(j<0)return {success:true,mv};let outside=C.map((c,i)=>i).filter(i=>P[i]!=P[j]).sort((i,k)=>(C[k]-D[k])-(C[i]-D[i]));let k=outside[0];if(k===undefined)return {success:false,mv};while(C[k]-D[k]<b){let i=C.findIndex((c,x)=>P[x]==P[j]&&c-D[x]>=b);if(i<0)return {success:false,mv};move(i,k)}move(k,j)}}
let badGreedy=0,total=0,moves=0,record=null;
for(let trial=0;trial<10000;trial++){let n=3+rand(18),b=2+rand(8),k=2+rand(n-1),P=Array.from({length:n},(_,i)=>i<k?i:rand(k)),D=Array.from({length:n},()=>rand(7)),t=sum(D);if(!t)continue;let f=formula(D,P,b),C=Array(n).fill(0);for(let z=0;z<f;z++)C[rand(n)]++;let q=construct(C,D,P,b);if(!q.success){badGreedy++;if(!record)record={b,P,D,C,f}}moves+=q.mv;total++}text({total,moves,badGreedy,record})

```

