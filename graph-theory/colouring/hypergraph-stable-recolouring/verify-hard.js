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
function perms(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]));}
function acyclic(m,es,mask){let deg=Array(m).fill(0),out=Array.from({length:m},()=>[]),q=[],s=0;for(let [u,v] of es)if(!(mask>>u&1)&&!(mask>>v&1)){deg[v]++;out[u].push(v);}for(let u=0;u<m;u++)if(!(mask>>u&1)&&deg[u]===0)q.push(u);for(let h=0;h<q.length;h++){s++;for(let v of out[q[h]])if(!--deg[v])q.push(v);}return s===m-pop(mask);}
let cases=0,subsets=0,permutationChecks=0,hyperedges=0,literalSteps=0,rankCases=0,rankEdges=0;
for(let n=3;n<=5;n++){let P=perms(Array.from({length:n},(_,i)=>i)),M=n*(n-1)/2;
for(let t=0;t<1<<M;t++){
let arcs=[],idx=0;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)arcs.push(t>>idx++&1?[u,v]:[v,u]);
let best=M,S=0;for(let order of P){permutationChecks++;let p=Array(n);order.forEach((v,i)=>p[v]=i);let mask=0;arcs.forEach(([u,v],i)=>{if(p[u]>p[v])mask|=1<<i;});if(pop(mask)<best){best=pop(mask);S=mask;}}
let deps=[];for(let i=0;i<M;i++)for(let j=0;j<M;j++)if(i!==j&&arcs[i][0]===arcs[j][1])deps.push([i,j]);
let best2=M;for(let mask=0;mask<1<<M;mask++){subsets++;if(pop(mask)<best2&&acyclic(M,deps,mask))best2=pop(mask);}if(best!==best2||!acyclic(M,deps,S))throw Error("FAS equivalence");
for(let r=3;r<=5;r++){let a=arcs.map(x=>x[0]),b=arcs.map(x=>x[1]),es=[];for(let [i,j] of deps){let c=arcs[i][0],e=[i,j];for(let h=2;h<r;h++){e.push(a.length);a.push(c);b.push(c);}es.push(e);}
if(!proper(a,es)||!proper(b,es))throw Error("proper");let seen=new Set;for(let e of es){let key=e.slice(0,2).sort((a,b)=>a-b).join(",");if(seen.has(key))throw Error("non-linear");seen.add(key);}
let cur=a.slice(),deg=Array(M).fill(0),out=Array.from({length:M},()=>[]),q=[];for(let [i,j] of deps)if(!(S>>i&1)&&!(S>>j&1)){deg[j]++;out[i].push(j);}for(let i=0;i<M;i++)if(!(S>>i&1)&&deg[i]===0)q.push(i);for(let z=0;z<q.length;z++)for(let j of out[q[z]])if(!--deg[j])q.push(j);
function ch(i,c){cur[i]=c;literalSteps++;if(!proper(cur,es))throw Error("path");}
for(let i of verts(S,M))ch(i,n+i);for(let i of q)ch(i,b[i]);for(let i of verts(S,M))ch(i,b[i]);if(cur.some((x,i)=>x!==b[i]))throw Error("target");rankCases++;rankEdges+=es.length;}
cases++;hyperedges+=deps.length;
}}
console.log(JSON.stringify({cases,subsets,permutationChecks,hyperedges,literalSteps,rankCases,rankEdges}));