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
function construct(a,b,E,k){
let n=a.length,D=Array.from({length:n},(_,i)=>i).filter(i=>a[i]!==b[i]),r=E.length?Math.min(...E.map(e=>e.length)):n+1,m=Math.max(0,n-2*r+3),S,order;
let colors=Array.from({length:k},(_,i)=>i);
if(m<=Math.floor(D.length/2)){S=D.slice(0,m);order=D.filter(v=>!S.includes(v));let cur=a.slice(),rem=order.slice(),ord=[];let e0=E.filter(e=>!e.some(x=>S.includes(x)));while(rem.length){let t=rem.find(v=>{let old=cur[v];cur[v]=b[v];let ok=proper(cur,e0);cur[v]=old;return ok;});if(t===undefined)throw Error("rank monotone");cur[t]=b[t];ord.push(t);rem=rem.filter(v=>v!==t);}order=ord;
}else{let s1=D.filter(v=>a[v]<b[v]),s2=D.filter(v=>a[v]>b[v]);if(s1.length<=s2.length){S=s1;order=s2.slice().sort((u,v)=>a[u]-a[v]);}else{S=s2;order=s1.slice().sort((u,v)=>a[v]-a[u]);}}
if(S.length>Math.min(Math.floor(D.length/2),m))throw Error("count");
let palettes=a.map((c,i)=>new Set([c,b[i]])),tmp=new Map,forbiddenChecks=0;
for(let v of S){let forbid=new Set([a[v],b[v]]);for(let e of E)if(e.includes(v)){let us=e.filter(u=>u!==v);for(let c of palettes[us[0]]){forbiddenChecks++;if(us.every(u=>palettes[u].has(c)))forbid.add(c);}}
let c=colors.find(x=>!forbid.has(x));if(c===undefined)throw Error("no spare "+JSON.stringify({n,r,k,S,v,forbid:[...forbid]}));tmp.set(v,c);palettes[v].add(c);}
let cur=a.slice(),steps=0;function ch(v,c){if(cur[v]===c)throw Error("same");cur[v]=c;steps++;if(!proper(cur,E))throw Error("improper");}
for(let v of S)ch(v,tmp.get(v));for(let v of order)ch(v,b[v]);for(let v of S)ch(v,b[v]);if(cur.some((x,i)=>x!==b[i]))throw Error("end");return {steps,forbiddenChecks};
}
let cases=0,steps=0,check=0,bfs=0,maxgap=0;
for(let n=3;n<=12;n++)for(let r=2;r<=n;r++)for(let t=0;t<12;t++){
let s=Math.min(Math.floor(n/2),Math.max(0,n-2*r+3)),k=s?Math.floor((2*(n-1)+s-1)/(r-1))+3:2;
let a=Array.from({length:n},()=>rnd(k)),b=Array.from({length:n},()=>rnd(k)),E=[];
for(let z=0;z<45;z++){let e=[];while(e.length<r)e=Array.from(new Set([...e,rnd(n)]));e.sort((x,y)=>x-y);if(proper(a,[e])&&proper(b,[e]))E.push(e);}
let q=construct(a,b,E,k);if(q.steps>n+s)throw Error("universal");cases++;steps+=q.steps;check+=q.forbiddenChecks;
if(n<=6&&k<=5){let z=actual(a,b,E,k);if(z.d>q.steps)throw Error("literal");bfs+=z.nodes;maxgap=Math.max(maxgap,q.steps-z.d);}
}
console.log(JSON.stringify({cases,steps,check,bfs,maxgap}));