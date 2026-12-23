"use strict";
const text=console.log;
const result=(()=>{
function* comps(n,k,a=[]){if(k===1){yield a.concat(n);return;}for(let i=0;i<=n;i++)yield* comps(n-i,k-1,a.concat(i))}
function gcd(x,y){return y?gcd(y,x%y):x}
let totals=0,edges=0,zeros=0,fail=[],k2=0,maxCmp=0;for(let k=1;k<=5;k++)for(let N=k;N<=(k<=3?55:k===4?25:16);N++){let A=[...comps(N,k)],idx=new Map(A.map((a,i)=>[a.join(),i])),adj=A.map(()=>[]),best=A.map(a=>Math.max(...a)-Math.min(...a)),buckets=Array.from({length:N+1},()=>[]);
for(let i=0;i<A.length;i++){let a=A[i];buckets[best[i]].push(i);for(let j=0;j<k;j++)if(a[j]>0&&a[j]%2===0)for(let h=0;h<k;h++)if(h!==j){let b=a.slice();b[h]+=b[j]/2;b[j]/=2;let u=idx.get(b.join());if(u===undefined)throw Error();adj[i].push(u);edges++;if(a[h]===0)zeros++;}}
for(let w=0;w<=N;w++)for(let t=0;t<buckets[w].length;t++){let u=buckets[w][t];if(best[u]!==w)continue;for(let v of adj[u])if(w<best[v]){best[v]=w;buckets[w].push(v)}}
for(let i=0;i<A.length;i++){let a=A[i];if(a.some(x=>x===0))continue;totals++;let G=a.reduce(gcd),S=N/G,q=Math.floor(S/k),r=S%k,p=a.filter(x=>x/G%2===1).length,o=q%2?k-r:r,ans;if(k===1)ans=0;else if(k===2){let seen=new Set,x=a[0],m=N;while(!seen.has(x)){seen.add(x);m=Math.min(m,Math.abs(N-2*x));x=(2*x)%N;}ans=m;k2++;maxCmp=Math.max(maxCmp,seen.size);}else ans=G*(r?(p>=o?1:2):((q&(q-1))===0?0:2));if(ans!==best[i])fail.push([a,best[i],ans]);}
}return {totals,edges,zeros,k2,maxCmp,fail:fail.slice(0,20),nbad:fail.length}

})();
if(result!==undefined) console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v));
