"use strict";
const text=console.log;
const result=(()=>{
function parts(N,k,l=1,a=[]){if(k===1)return N>=l?[a.concat(N)]:[];let r=[];for(let i=l;i*k<=N;i++)r.push(...parts(N-i,k-1,i,a.concat(i)));return r}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let stats=[],bad=[],rangebad=[];for(let k=3;k<=6;k++)for(let N=k;N<= (k<5?80:k===5?50:36);N++){let P=parts(N,k),m=new Map(P.map((a,i)=>[a.join(),i])),adj=P.map(a=>{let b=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)if(a[i]<a[j]&&((a[i]^a[j])&1)){let c=a.slice();c[j]-=c[i];c[i]*=2;c.sort((x,y)=>x-y);b.push(m.get(c.join()))}return b}),g=P.map(a=>a.reduce(gcd)),o=P.map(a=>a.filter(v=>v%2).length),groups=new Map;for(let i=0;i<P.length;i++)if(g[i]===1&&o[i]>0&&o[i]<k){let x=groups.get(o[i])??[];x.push(i);groups.set(o[i],x)}
for(let [oo,L] of groups){let set=new Set([L[0]]),Q=[L[0]];for(let i=0;i<Q.length;i++)for(let v of adj[Q[i]])if(g[v]===1&&o[v]===oo&&!set.has(v)){set.add(v);Q.push(v)}let R=new Set([L[0]]),rev=[L[0]],ra=P.map(()=>[]);for(let u of L)for(let v of adj[u])if(g[v]===1&&o[v]===oo)ra[v].push(u);for(let i=0;i<rev.length;i++)for(let v of ra[rev[i]])if(!R.has(v)){R.add(v);rev.push(v)}stats.push([k,N,oo,L.length,set.size,R.size]);if(set.size!==L.length||R.size!==L.length)bad.push([k,N,oo,L.length,set.size,R.size,P[L.find(v=>!set.has(v)||!R.has(v))]])}
let widths=P.map(a=>a[k-1]-a[0]),best=widths.slice();let changed=true;while(changed){changed=false;for(let u=0;u<P.length;u++)for(let v of adj[u])if(best[v]<best[u]){best[u]=best[v];changed=true}}for(let u=0;u<P.length;u++)if(g[u]===1&&best[u]>2)rangebad.push([k,N,P[u],best[u]]);
}return {stats:stats.length,states:stats.reduce((a,b)=>a+b[3],0),bad:bad.slice(0,30),nbad:bad.length,rangebad:rangebad.slice(0,30),nrangebad:rangebad.length}

})();
if(result!==undefined) console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v));
