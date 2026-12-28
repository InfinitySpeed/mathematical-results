"use strict";
function pop(x){let n=0;while(x){x&=x-1;n++;}return n;}
function verts(mask,n){let a=[];for(let i=0;i<n;i++)if(mask>>i&1)a.push(i);return a;}
function proper(a,edges){return edges.every(e=>e.some(v=>a[v]!==a[e[0]]));}
function valid(mask,alpha,beta,edges,buf){for(let e of edges){let c=-1,uniform=true;for(let v of e){let x=buf>>v&1?alpha.length+20+v:(mask>>v&1?beta[v]:alpha[v]);if(c<0)c=x;else if(x!==c){uniform=false;break;}}if(uniform)return false;}return true;}
function oracle(alpha,beta,edges){let n=alpha.length,D=0;for(let i=0;i<n;i++)if(alpha[i]!==beta[i])D|=1<<i;let best=2*n,nodes=0;for(let S=0;S<1<<n;S++){let cost=pop(S&D)+2*pop(S&~D);if(pop(D)+cost>=best)continue;let todo=D&~S,seen=new Uint8Array(1<<n);seen[0]=1;for(let m=0;m<1<<n;m++){if(!seen[m])continue;nodes++;let rem=todo&~m;while(rem){let k=rem&-rem;rem^=k;if(valid(m|k,alpha,beta,edges,S))seen[m|k]=1;}}
if(seen[todo])best=pop(D)+cost;}return {d:best,nodes};}
function actual(alpha,beta,edges,k){let n=alpha.length,num=k**n,pow=Array.from({length:n},(_,i)=>k**i),encode=a=>a.reduce((s,x,i)=>s+x*pow[i],0);let a=encode(alpha),b=encode(beta),dist=new Int16Array(num);dist.fill(-1);let q=[a];dist[a]=0;let seq=Array(n);for(let h=0;h<q.length;h++){let u=q[h];if(u===b)return {d:dist[u],nodes:h+1};for(let i=0;i<n;i++)seq[i]=Math.floor(u/pow[i])%k;for(let i=0;i<n;i++){let old=seq[i];for(let c=0;c<k;c++)if(c!==old){let z=u+(c-old)*pow[i];if(dist[z]>=0)continue;seq[i]=c;if(proper(seq,edges)){dist[z]=dist[u]+1;q.push(z);}}seq[i]=old;}}
return {d:Infinity,nodes:q.length};}
function ordOracle(alpha,beta,edges){let n=alpha.length,D=0;for(let i=0;i<n;i++)if(alpha[i]!==beta[i])D|=1<<i;
let ob=[];for(let e of edges){let E=e.reduce((x,v)=>x|1<<v,0);for(let c of new Set([alpha[e[0]],beta[e[0]]])){if(!e.every(v=>alpha[v]===c||beta[v]===c))continue;let X=0,Y=0;for(let v of e){if(alpha[v]===c&&beta[v]!==c)X|=1<<v;if(beta[v]===c&&alpha[v]!==c)Y|=1<<v;}if(!X||!Y)throw Error("improper");ob.push({E,X,Y});}}
let best=2*n,perms=0,cover=0;function dfs(order,remain){if(!remain){perms++;let pos=Array(n);order.forEach((v,i)=>pos[v]=i);let bad=[];for(let z of ob){let mn=n,mx=-1;for(let v of verts(z.X,n))mn=Math.min(mn,pos[v]);for(let v of verts(z.Y,n))mx=Math.max(mx,pos[v]);if(mn>mx)bad.push(z.E);}for(let S=0;S<1<<n;S++){cover++;let cost=pop(S&D)+2*pop(S&~D);if(pop(D)+cost>=best)continue;if(bad.every(E=>E&S))best=pop(D)+cost;}return;}for(let u of verts(remain,n))dfs(order.concat(u),remain^(1<<u));}dfs([],D);return {d:best,perms,cover};}
let seed=1234567;function rnd(x){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%x;}
let cases=0,states=0,perms=0,covers=0,bfs=0,ordinary=0,strict=0,examples=[];
for(let n=3;n<=7;n++)for(let t=0;t<35;t++){
let alpha=Array.from({length:n},()=>rnd(3)),beta=Array.from({length:n},()=>rnd(3)),edges=[];
for(let e=0;e<1<<n;e++)if(pop(e)>=2&&rnd(4)===0){let x=verts(e,n);if(proper(alpha,[x])&&proper(beta,[x]))edges.push(x);}
let o=oracle(alpha,beta,edges),p=ordOracle(alpha,beta,edges);if(o.d!==p.d)throw Error("oracles disagree");
if(n<=5){let q=actual(alpha,beta,edges,3+n);if(o.d!==q.d)throw Error("BFS disagree "+JSON.stringify({alpha,beta,edges,o,q}));bfs+=q.nodes;}
let q2=actual(alpha,beta,edges,3);if(q2.d<o.d)throw Error("monotonic");if(q2.d>o.d){strict++;if(examples.length<5)examples.push({n,edges,alpha,beta,d:o.d,d3:Number.isFinite(q2.d)?q2.d:null});}
cases++;states+=o.nodes;perms+=p.perms;covers+=p.cover;ordinary+=q2.nodes;}
console.log(JSON.stringify({cases,states,perms,covers,bfs,ordinary,strict,examples}));
