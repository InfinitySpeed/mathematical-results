// Node.js, no dependencies. Every outerplanar graph admits a convex noncrossing
// drawing; counts are of edge sets in a fixed circular order, not isomorphism classes.
function enumerate(N,cb){
 const E=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)E.push([i,j]);
 const X=E.map(([a,b],k)=>E.map(([c,d],l)=>l>k&&((a<c&&c<b&&b<d)||(c<a&&a<d&&d<b))?1<<l:0).reduce((a,b)=>a|b,0));
 const G=Array(N).fill(0),D=Array(N).fill(0);
 function dfs(k,F){if(k===E.length){cb(G,D);return;} dfs(k+1,F);if((F>>k)&1)return;let [a,b]=E[k];G[a]^=1<<b;G[b]^=1<<a;D[a]++;D[b]++;dfs(k+1,F|X[k]);D[a]--;D[b]--;G[a]^=1<<b;G[b]^=1<<a;}
 dfs(0,0);
}

function verify(n){
let stats={all:0,bip:0,triFree:0,bipMax:0,triFreeMax:0,bipTie:0,nonbipAbove:0,twoCounts:0,threePairs:0};
const fours=[],ids=Array.from({length:n},(_,i)=>i);
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)fours.push([i,j,k,l]);
const target=n<4?0:n===4?1:Math.floor(n*n/2)-2*n;
enumerate(n,(G,D)=>{
stats.all++;let colors=ids.map(()=>-1),bip=true;
for(let u of ids)if(colors[u]===-1){colors[u]=0;const Q=[u];for(let v of Q)for(let w of ids)if((G[v]>>w)&1){if(colors[w]===-1){colors[w]=1-colors[v];Q.push(w);}else if(colors[w]===colors[v])bip=false;}}
let tri=false;for(let u of ids)for(let v=u+1;v<n;v++)if(((G[u]>>v)&1)&&(G[u]&G[v]))tri=true;
if(bip)stats.bip++;if(!tri)stats.triFree++;
const pairs=new Int16Array(n*n),sq=new Int16Array(n*n);let p=0;
for(let I of fours){const mask=I.reduce((a,b)=>a|1<<b,0);const deg=I.map(v=>{let w=G[v]&mask,c=0;while(w){w&=w-1;c++;}return c;});
if(deg.every(d=>d===2)){for(let u of I)for(let v of I)if(u<v&&((G[u]>>v)&1))sq[u*n+v]++;}
const ep=I.filter((v,i)=>deg[i]===1);if(ep.length===2&&deg.every(d=>d===1||d===2)){p++;pairs[ep[0]*n+ep[1]]++;}}
if(!tri)stats.triFreeMax=Math.max(p,stats.triFreeMax);
if(!bip&&p>target)stats.nonbipAbove++;
if(!bip)return;
let oriented=0;
for(const u of ids)for(const v of ids)if(u<v&&((G[u]>>v)&1))
for(const x of ids)if(x!==v&&((G[u]>>x)&1)&&!((G[v]>>x)&1))
for(const y of ids)if(y!==u&&y!==x&&((G[v]>>y)&1)&&!((G[u]>>y)&1)&&!((G[x]>>y)&1))oriented++;
if(oriented!==p)throw Error("independent count");
stats.twoCounts++;
stats.bipMax=Math.max(stats.bipMax,p);if(p===target)stats.bipTie++;
if(p>target)throw Error("bound");
const mag=Math.max(...pairs);if(mag>3||Math.max(...sq)>2)throw Error("local bound");
const triples=pairs.filter(z=>z===3).length;stats.threePairs+=triples;
if(triples>2*sq.filter(z=>z===2).length)throw Error("domino injection");
});
return {n,target,...stats};
}
function fan(n,a=Math.floor(n/2)){
const p=[];for(let i=1;i<=2*a-1;i++){if(i%2===1)p.push([0,i]);if(i>1)p.push([i-1,i]);}for(let j=2*a;j<n;j++)p.push([0,j]);return p;
}
function fanCount(n,k){
const E=fan(n,k),N=Array.from({length:n},()=>new Set());for(const [u,v] of E){N[u].add(v);N[v].add(u);}
let c=0;for(const [u,v] of E)for(const a of N[u])if(a!==v&&!N[v].has(a))for(const b of N[v])if(b!==u&&!N[u].has(b)&&!N[a].has(b)&&a!==b)c++;
return c;
}
const stats=[4,5,6,7,8].map(verify);
for(let n=5;n<=512;n++)if(fanCount(n)!==Math.floor(n*n/2)-2*n)throw Error("fan "+n);
let fixed=0;for(let b=2;b<=25;b++)for(let a=b;a<=55;a++)if(a+b>=5){if(fanCount(a+b,b)!==2*a*b-2*(a+b))throw Error("fixed parts");fixed++;}
console.log(JSON.stringify({stats,fanOrders:508,fixed}));
