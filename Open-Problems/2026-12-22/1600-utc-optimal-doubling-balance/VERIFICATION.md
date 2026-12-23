# Verification

## Computational challenge
Independent exact reverse propagation over all sorted states with positive counts (k3–6, N≤80,50,36 depending k) gives 128,008 starts: 4,060 exact zero range, 80,292 exact g, 43,656 exact 2g. All formula values agree. Constructive move replay on all 128,008 starts made 9,911,943 legal moves across trajectories, max921, no failures. Separate labelled enumeration including zero states gave 44,793 positive starts k1–5, 333,574 reverse edges (55,184 entering zero-state edges), no discrepancies including 1,485 k2 starts. Stronger target certificate checked 8,945 eligible target states (2,453 adjacent-max), 1,615,663 initial/target ordered tests, no counterexample. Exploratory SCC for mixed gcd1 same parity count and only odd-even moves: 349 groups,107,886 states, no counterexample; not proved and not part of theorem. Tests support but do not replace the analytic proof.

Run individual JavaScript blocks using Node.js. Blocks are independent; top-level return expressions are wrapped in a function for standalone execution.

# Run each block separately as JavaScript function body (e.g. Function(source)()).

## Sorted exhaustive forward graph and parity groups
```js
function parts(N,k,l=1,a=[]){if(k===1)return N>=l?[a.concat(N)]:[];let r=[];for(let i=l;i*k<=N;i++)r.push(...parts(N-i,k-1,i,a.concat(i)));return r}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let stats=[],bad=[],rangebad=[],formulaBad=[],total=0,counts=[0,0,0];for(let k=3;k<=6;k++)for(let N=k;N<= (k<5?80:k===5?50:36);N++){let P=parts(N,k),m=new Map(P.map((a,i)=>[a.join(),i])),adj=P.map(a=>{let b=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)if(a[i]<a[j]){let c=a.slice();c[j]-=c[i];c[i]*=2;c.sort((x,y)=>x-y);b.push(m.get(c.join()))}return b}),g=P.map(a=>a.reduce(gcd)),o=P.map(a=>a.filter(v=>v%2).length),groups=new Map;for(let i=0;i<P.length;i++)if(g[i]===1&&o[i]>0&&o[i]<k){let x=groups.get(o[i])??[];x.push(i);groups.set(o[i],x)}
for(let [oo,L] of groups){let set=new Set([L[0]]),Q=[L[0]];for(let i=0;i<Q.length;i++)for(let v of adj[Q[i]])if(g[v]===1&&o[v]===oo&&!set.has(v)){set.add(v);Q.push(v)}let R=new Set([L[0]]),rev=[L[0]],ra=P.map(()=>[]);for(let u of L)for(let v of adj[u])if(g[v]===1&&o[v]===oo)ra[v].push(u);for(let i=0;i<rev.length;i++)for(let v of ra[rev[i]])if(!R.has(v)){R.add(v);rev.push(v)}stats.push([k,N,oo,L.length,set.size,R.size]);if(set.size!==L.length||R.size!==L.length)bad.push([k,N,oo,L.length,set.size,R.size,P[L.find(v=>!set.has(v)||!R.has(v))]])}
let widths=P.map(a=>a[k-1]-a[0]),best=widths.slice();let changed=true;while(changed){changed=false;for(let u=0;u<P.length;u++)for(let v of adj[u])if(best[v]<best[u]){best[u]=best[v];changed=true}}for(let u=0;u<P.length;u++){let a=P[u],G=g[u],S=N/G,q=Math.floor(S/k),r=S%k,p=a.filter(z=>(z/G)%2).length,oo=q%2?k-r:r;let f=(r===0)?((q&(q-1))===0?0:2):(p>=oo?1:2);total++;counts[f]++;if(best[u]!==f*G)formulaBad.push([k,N,a,best[u],f*G]);}
}return {total,counts,formulaBad:formulaBad.slice(0,20),formulaBadCount:formulaBad.length,stats:stats.length,states:stats.reduce((a,b)=>a+b[3],0),bad:bad.slice(0,30),nbad:bad.length,rangebad:rangebad.slice(0,30),nrangebad:rangebad.length}
```

## Restricted odd/even SCC test (conjectural only)
```js
function parts(N,k,l=1,a=[]){if(k===1)return N>=l?[a.concat(N)]:[];let r=[];for(let i=l;i*k<=N;i++)r.push(...parts(N-i,k-1,i,a.concat(i)));return r}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let stats=[],bad=[],rangebad=[];for(let k=3;k<=6;k++)for(let N=k;N<= (k<5?80:k===5?50:36);N++){let P=parts(N,k),m=new Map(P.map((a,i)=>[a.join(),i])),adj=P.map(a=>{let b=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)if(a[i]<a[j]&&((a[i]^a[j])&1)){let c=a.slice();c[j]-=c[i];c[i]*=2;c.sort((x,y)=>x-y);b.push(m.get(c.join()))}return b}),g=P.map(a=>a.reduce(gcd)),o=P.map(a=>a.filter(v=>v%2).length),groups=new Map;for(let i=0;i<P.length;i++)if(g[i]===1&&o[i]>0&&o[i]<k){let x=groups.get(o[i])??[];x.push(i);groups.set(o[i],x)}
for(let [oo,L] of groups){let set=new Set([L[0]]),Q=[L[0]];for(let i=0;i<Q.length;i++)for(let v of adj[Q[i]])if(g[v]===1&&o[v]===oo&&!set.has(v)){set.add(v);Q.push(v)}let R=new Set([L[0]]),rev=[L[0]],ra=P.map(()=>[]);for(let u of L)for(let v of adj[u])if(g[v]===1&&o[v]===oo)ra[v].push(u);for(let i=0;i<rev.length;i++)for(let v of ra[rev[i]])if(!R.has(v)){R.add(v);rev.push(v)}stats.push([k,N,oo,L.length,set.size,R.size]);if(set.size!==L.length||R.size!==L.length)bad.push([k,N,oo,L.length,set.size,R.size,P[L.find(v=>!set.has(v)||!R.has(v))]])}
let widths=P.map(a=>a[k-1]-a[0]),best=widths.slice();let changed=true;while(changed){changed=false;for(let u=0;u<P.length;u++)for(let v of adj[u])if(best[v]<best[u]){best[u]=best[v];changed=true}}for(let u=0;u<P.length;u++)if(g[u]===1&&best[u]>2)rangebad.push([k,N,P[u],best[u]]);
}return {stats:stats.length,states:stats.reduce((a,b)=>a+b[3],0),bad:bad.slice(0,30),nbad:bad.length,rangebad:rangebad.slice(0,30),nrangebad:rangebad.length}
```

## Labelled reverse graph including zero counts
```js
function* comps(n,k,a=[]){if(k===1){yield a.concat(n);return;}for(let i=0;i<=n;i++)yield* comps(n-i,k-1,a.concat(i))}
function gcd(x,y){return y?gcd(y,x%y):x}
let totals=0,edges=0,zeros=0,fail=[],k2=0,maxCmp=0;for(let k=1;k<=5;k++)for(let N=k;N<=(k<=3?55:k===4?25:16);N++){let A=[...comps(N,k)],idx=new Map(A.map((a,i)=>[a.join(),i])),adj=A.map(()=>[]),best=A.map(a=>Math.max(...a)-Math.min(...a)),buckets=Array.from({length:N+1},()=>[]);
for(let i=0;i<A.length;i++){let a=A[i];buckets[best[i]].push(i);for(let j=0;j<k;j++)if(a[j]>0&&a[j]%2===0)for(let h=0;h<k;h++)if(h!==j){let b=a.slice();b[h]+=b[j]/2;b[j]/=2;let u=idx.get(b.join());if(u===undefined)throw Error();adj[i].push(u);edges++;if(a[h]===0)zeros++;}}
for(let w=0;w<=N;w++)for(let t=0;t<buckets[w].length;t++){let u=buckets[w][t];if(best[u]!==w)continue;for(let v of adj[u])if(w<best[v]){best[v]=w;buckets[w].push(v)}}
for(let i=0;i<A.length;i++){let a=A[i];if(a.some(x=>x===0))continue;totals++;let G=a.reduce(gcd),S=N/G,q=Math.floor(S/k),r=S%k,p=a.filter(x=>x/G%2===1).length,o=q%2?k-r:r,ans;if(k===1)ans=0;else if(k===2){let seen=new Set,x=a[0],m=N;while(!seen.has(x)){seen.add(x);m=Math.min(m,Math.abs(N-2*x));x=(2*x)%N;}ans=m;k2++;maxCmp=Math.max(maxCmp,seen.size);}else ans=G*(r?(p>=o?1:2):((q&(q-1))===0?0:2));if(ans!==best[i])fail.push([a,best[i],ans]);}
}return {totals,edges,zeros,k2,maxCmp,fail:fail.slice(0,20),nbad:fail.length}
```

## Constructive move replay
```js
function solve(a){a=a.slice();let k=a.length,N=a.reduce((x,y)=>x+y,0), moves=0;const orig=a.slice(),g=(x,y)=>y?g(y,x%y):x,G=a.reduce(g);a=a.map(x=>x/G);N/=G;let p=a.filter(x=>x%2).length,q=Math.floor(N/k),r=N%k,oo=q%2?k-r:r;
function mv(j,i){if(!(a[j]>a[i]&&a[i]>0&&i!==j))throw Error(JSON.stringify({a,j,i,orig}));a[j]-=a[i];a[i]*=2;moves++;if(moves>1e7)throw Error("limit");}
function cycle(i,j,want){let M=a[i]+a[j];if(M%2!==1)throw Error("not odd");let x=a[i];while(a[i]!==want){if(a[i]<a[j])mv(j,i);else mv(i,j);if(a[i]===x)throw Error("cycle target");}}
function absorb(P,U,V,D){let m=a[P];for(let t=1;t<=D;t*=2){if(Math.floor(D/t)%2)mv(U,P);else mv(V,P)}}
function one(S){while(true){let P=S.reduce((i,j)=>a[i]<=a[j]?i:j),m=a[P];if(m===1)return P;let U=S.find(i=>a[i]%m!==0),V=S.find(i=>i!==U&&i!==P);if(U===undefined)throw Error("gcd");if(a[V]<a[U]&&a[V]%m!==0)[U,V]=[V,U];while(a[V]<a[U])mv(U,V);if(a[U]<m)continue;absorb(P,U,V,Math.floor(a[U]/m));}}
function cup(Z,F,P){let c=a[Z];if(c%2||a[P]%2!==1)throw Error("cup");mv(F,Z);cycle(Z,P,c);}
function two(S){for(;;){let Z=S.filter(i=>a[i]%2===0).reduce((i,j)=>a[i]<=a[j]?i:j),c=a[Z];if(c===2)return Z;let F=S.find(i=>a[i]%2===0&&a[i]%c!==0),P=S.find(i=>a[i]%2);if(F!==undefined){while(a[F]>c)cup(Z,F,P);continue;}
F=S.find(i=>a[i]%2&&a[i]%c!==c/2);if(F===undefined)throw Error("rho");P=S.find(i=>a[i]%2&&i!==F);while(a[F]>c)cup(Z,F,P);let rho=a[F];mv(Z,F);if(rho>c/2)mv(F,Z);
}}
let O,E;const S=Array.from({length:k},(_,i)=>i);
if(!r&&(q&(q-1))===0){while(q>1){while(a.some(x=>x%2)){let I=S.filter(i=>a[i]%2),i=I[0],j=I.find(j=>a[j]!==a[i]);if(j===undefined){let z=S.find(j=>a[j]%2===0&&a[j]!==2*a[i]);if(z===undefined)throw Error("equal odds");if(a[z]>a[i])mv(z,i);else mv(i,z);I=S.filter(i=>a[i]%2);i=I[0];j=I.find(j=>a[j]!==a[i]);}if(a[i]<a[j])mv(j,i);else mv(i,j);}a=a.map(x=>x/2);q/=2;}return {width:0,moves};}
if(r&&p>=oo){O=Array(oo).fill(q%2?q:q+1);E=Array(k-oo).fill(q%2?q+1:q);}
else if(r===0&&q%2===0){O=[q-1,q+1];E=Array(k-2).fill(q);}
else{let t=q%2?q:q+1;if(p===k){let i=0,j=a.findIndex(x=>x!==a[0]);if(j<0)throw Error("uniform");if(a[i]<a[j])mv(j,i);else mv(i,j);p-=2;}let hi=(N-k*(t-1)-p)/2;O=Array(p).fill(t);E=Array(k-p-hi).fill(t-1).concat(Array(hi).fill(t+1));}
if(O.length<1||E.length<1||O.reduce((x,y)=>x+y,0)+E.reduce((x,y)=>x+y,0)!==N)throw Error(JSON.stringify({orig,O,E}));
let active=S.slice();if(a.every(x=>x%2)){let i=0,j=a.findIndex(x=>x!==a[0]);if(j<0)throw Error("uniform2");if(a[i]<a[j])mv(j,i);else mv(i,j);}
if(O.length>=2){let Z=two(active);while(O.length>=2){let w=O.shift(),P=active.find(i=>a[i]%2),R=active.find(i=>i!==P&&a[i]%2);while(a[P]>w)cup(Z,P,R);while(a[P]<w){let F=active.find(i=>i!==P&&i!==Z&&a[i]>2);if(F===undefined)throw Error("donor");cup(Z,F,P);}active=active.filter(i=>i!==P);}
}
let odd=O[0];E.sort((x,y)=>x-y);while(active.length>2){let P=one(active),E0=E.shift(),L=active.filter(i=>i!==P).sort((i,j)=>a[j]-a[i]),V=L[0],U=L[1];while(a[U]<E0)mv(V,U);if(a[U]>a[V])[U,V]=[V,U];if(a[U]<E0)throw Error("small");let D=a[U]-E0;if(D)absorb(P,U,V,D);active=active.filter(i=>i!==U);}
let P=active.find(i=>(a[i]&(a[i]-1))===0);if(P===undefined)throw Error("no power");let M=a[active[0]]+a[active[1]];cycle(P,active.find(i=>i!==P),Math.ceil(M/2));
let target=E.concat(O),res=a.slice().sort((x,y)=>x-y);let width=res[k-1]-res[0];return {width:width*G,moves,res:res.map(x=>x*G)};
}
function* parts(N,k,l=1,a=[]){if(k===1){if(N>=l)yield a.concat(N);return;}for(let i=l;i*k<=N;i++)yield* parts(N-i,k-1,i,a.concat(i))}
let cnt=0,maxMoves=0,sumMoves=0,fail=[];for(let k=3;k<=6;k++)for(let n=k;n<=(k<=4?80:k===5?50:36);n++)for(let a of parts(n,k)){const g=(x,y)=>y?g(y,x%y):x,G=a.reduce(g),S=n/G,q=Math.floor(S/k),r=S%k,p=a.filter(z=>z/G%2).length,oo=q%2?k-r:r;let want=G*(r?(p>=oo?1:2):((q&(q-1))===0?0:2));try{let x=solve(a);if(x.width!==want)throw Error(JSON.stringify(x));cnt++;maxMoves=Math.max(maxMoves,x.moves);sumMoves+=x.moves}catch(e){if(fail.length<20)fail.push([a,want,String(e)])}}return {cnt,maxMoves,sumMoves,fail}
```

## General target criterion
```js
function* parts(n,k,l=1,a=[]){if(k===1){if(n>=l)yield a.concat(n);return}for(let x=l;x*k<=n;x++)yield* parts(n-x,k-1,x,a.concat(x))}function gcd(a,b){return b?gcd(b,a%b):a}let count=0,targets=0,eligible=0,fail=[];for(let k=3;k<=5;k++)for(let n=k;n<=(k===3?65:k===4?40:28);n++){let A=[...parts(n,k)],map=new Map(A.map((a,i)=>[a.join(),i])),rev=A.map(()=>[]),g=A.map(a=>a.reduce(gcd)),odd=A.map(a=>a.filter(x=>x%2).length);for(let u=0;u<A.length;u++)for(let i=0;i<k;i++)if(A[u][i]%2===0)for(let j=0;j<k;j++)if(i!==j){let b=A[u].slice();b[i]/=2;b[j]+=b[i];b.sort((x,y)=>x-y);rev[u].push(map.get(b.join()))}for(let t=0;t<A.length;t++){if(g[t]!==1||odd[t]===0||odd[t]===k)continue;let E=A[t].filter(x=>x%2===0),O=A[t].filter(x=>x%2),e=E.at(-1);let cond=O.includes(e-1)||O.includes(e+1);let more=O.some(o=>{let sum=o+E.reduce((a,b)=>a+b,0),h=E.length+1;for(let E0 of E.slice(0,-1)){if(sum<h*E0-1)return false;h--;sum-=E0}let m=o+e,x=1;do{if(x===o||m-x===o)return true;x=2*x%m}while(x!==1);return false});if(!more)continue;eligible++;if(cond)targets++;let seen=new Set([t]),Q=[t];for(let i=0;i<Q.length;i++)for(let v of rev[Q[i]])if(!seen.has(v)){seen.add(v);Q.push(v)}for(let u=0;u<A.length;u++)if(g[u]===1&&odd[u]>=odd[t]){count++;if(!seen.has(u))fail.push([k,n,A[u],A[t]])}}
}return {count,targets,eligible,fail:fail.slice(0,20),nbad:fail.length}
```


## Independent replay

Independent fresh forward BFS, not copied from the original reverse graph or constructive code. Run body with Function(source)().

```js
let seed=279721;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function closed(a){let g=a.reduce(gcd),b=a.map(x=>x/g),n=b.reduce((x,y)=>x+y,0),k=b.length,q=Math.floor(n/k),r=n%k,p=b.filter(x=>x%2).length;
if(r===0){let t=q;while(t%2===0)t/=2;return t===1?0:2*g}
return (p>=(q%2?k-r:r)?g:2*g)}
function key(a){return a.slice().sort((x,y)=>x-y).join(":")}
let visits=0,edges=0,zeroVisits=0;function forward(a){let S=new Set([key(a)]),q=[a],min=Infinity;for(let head=0;head<q.length;head++){let x=q[head];min=Math.min(min,Math.max(...x)-Math.min(...x));if(x.includes(0))zeroVisits++;visits++;for(let i=0;i<x.length;i++)for(let j=0;j<x.length;j++)if(i!==j&&x[j]>0&&x[i]>=x[j]){let y=x.slice();y[i]-=x[j];y[j]+=x[j];edges++;let z=key(y);if(!S.has(z)){S.add(z);q.push(y)}}}return {min,S}}
let c=0,testsTarget=0,fail=[];function test(a,targets=false){let r=forward(a);c++;if(r.min!==closed(a))fail.push([a,r.min,closed(a)]);if(targets){let g=a.reduce(gcd),p=a.filter(x=>x%2).length,N=a.reduce((x,y)=>x+y,0),k=a.length;if(g!==1)return;for(let t=0;t<30;t++){let b=Array(k).fill(1);for(let i=k;i<N;i++)b[rand(k)]++;let o=b.filter(x=>x%2),e=b.filter(x=>x%2===0).sort((x,y)=>x-y);if(o.length===0||e.length===0||o.length>p)continue;let good=o.some(O=>{let sum=O+e.reduce((x,y)=>x+y,0),h=e.length+1;for(let i=0;i<e.length-1;i++){if(sum<h*e[i]-1)return false;sum-=e[i];h--}let L=O+e.at(-1),r=1;do{if(r===O||L-r===O)return true;r=2*r%L}while(r!==1);return false});if(good){testsTarget++;if(!r.S.has(key(b)))fail.push([a,b,"target missed"])}}}}
for(let k=3;k<=5;k++)for(let n=k;n<=22;n++){function en(i,rem,a){if(i===1){if(rem>=1)test(a.concat(rem),true);return}for(let v=1;v<=Math.floor(rem/i);v++){if(a.length&&v<a.at(-1))continue;en(i-1,rem-v,a.concat(v))}}en(k,n,[])}
for(let t=0;t<280;t++){let k=t<100?3:t<200?4:5,n=k+rand(k===3?165:k===4?75:40),a=Array(k).fill(1);for(let i=k;i<n;i++)a[rand(k)]++;test(a,true)}
return {startCases:c,visits,edges,zeroVisits,targets:testsTarget,fail:fail.slice(0,10),nfail:fail.length}
```
Observed: 1,737 starts (all sorted positive k=3–5, N≤22 and 280 randomized larger instances including k3 up to N=167), 255,803 reachable-state visits, 1,505,743 outgoing legal edges including equal-pair emptying, 83,560 zero-state visits and 31,184 eligible mixed source/target comparisons. No discrepancies. Counts include repeated visits across starts, not unique global states.

