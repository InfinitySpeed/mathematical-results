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
function active(e,a,b){let ob=[];for(let c of new Set([a[e[0]],b[e[0]]]))if(e.every(v=>a[v]===c||b[v]===c)){let X=e.filter(v=>a[v]===c&&b[v]!==c),Y=e.filter(v=>b[v]===c&&a[v]!==c);ob.push({c,X,Y});}return ob;}
function privatePath(alpha,beta,edges,k){let n=alpha.length,deg=Array(n).fill(0);for(let e of edges)for(let v of e)deg[v]++;
let des=edges.map(e=>e.find(v=>deg[v]===1));if(des.includes(undefined)||edges.some(e=>e.length<3))throw Error("class");let dd=new Set(des),base=Array.from({length:n},(_,i)=>i).filter(v=>!dd.has(v)&&alpha[v]!==beta[v]);
function badOrder(ord){let p=Array(n);ord.forEach((v,i)=>p[v]=i);let out=[];for(let i=0;i<edges.length;i++)if(alpha[des[i]]===beta[des[i]]){let z=active(edges[i],alpha,beta)[0];if(z&&Math.min(...z.X.map(v=>p[v]))>Math.max(...z.Y.map(v=>p[v])))out.push(i);}return out;}
let b0=badOrder(base),rev=base.slice().reverse(),b1=badOrder(rev);let bad=b0;if(b1.length<b0.length){base=rev;bad=b1;}
let D=alpha.filter((a,i)=>a!==beta[i]).length;if(D+2*bad.length>n)throw Error("bound");
let badset=new Set(bad),p=Array(n);base.forEach((v,i)=>p[v]=i);let slots=Array.from({length:base.length+1},()=>[]);
for(let i=0;i<edges.length;i++){let v=des[i];if(alpha[v]===beta[v])continue;let e=edges[i],os=active(e,alpha,beta),chosen=-1;
for(let j=0;j<=base.length;j++){let pos=x=>x===v?j-.5:p[x];if(os.every(z=>Math.min(...z.X.map(pos))<Math.max(...z.Y.map(pos)))){chosen=j;break;}}
if(chosen<0)throw Error("insertion");slots[chosen].push(v);}
let a=alpha.slice(),steps=0;function ch(v,c){if(a[v]===c)throw Error("same");a[v]=c;steps++;if(!proper(a,edges))throw Error("invalid path "+JSON.stringify({alpha,beta,edges,a,v,c}));}
for(let i of bad)ch(des[i],(alpha[des[i]]+1)%k);
for(let j=0;j<=base.length;j++){for(let v of slots[j])ch(v,beta[v]);if(j<base.length)ch(base[j],beta[base[j]]);}
for(let i of bad)ch(des[i],beta[des[i]]);
if(a.some((x,i)=>x!==beta[i])||steps>n||steps!==D+2*bad.length)throw Error("path end");
return {steps,cost:bad.length,base:base.length};}
let cases=0,paths=0,steps=0,rep=0,bfs=0,allPair=0;
for(let core=2;core<=6;core++)for(let r=3;r<=5;r++)for(let t=0;t<24;t++){
let edges=[],n=core,ec=1+rnd(Math.min(6,(1<<core)-1));
for(let i=0;i<ec;i++){let vs=[];while(vs.length<Math.min(core,r-1)){let v=rnd(core);if(!vs.includes(v))vs.push(v);}while(vs.length<r)vs.push(n++);if(vs.every(v=>v<core))vs.push(n++);edges.push(vs);}
for(let k=2;k<=4;k++){let a=Array.from({length:n},()=>rnd(k)),b=Array.from({length:n},()=>rnd(k));for(let e of edges){let v=e.at(-1);if(e.every(u=>a[u]===a[v]))a[v]=(a[v]+1)%k;if(e.every(u=>b[u]===b[v]))b[v]=(b[v]+1)%k;}if(!proper(a,edges)||!proper(b,edges))throw Error("generation");let q=privatePath(a,b,edges,k);cases++;paths++;steps+=q.steps;rep+=q.cost;if(n<=9&&k<=3){let z=actual(a,b,edges,k);if(z.d>q.steps)throw Error("BFS");bfs+=z.nodes;}}
}
for(let m=2;m<=4;m++){let edges=[],u=m;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)edges.push([i,j,u++]);let n=u;if(n>7)continue;let col=[];for(let x=0;x<1<<n;x++){let a=Array.from({length:n},(_,i)=>x>>i&1);if(proper(a,edges))col.push(a);}for(let a of col)for(let b of col){let q=privatePath(a,b,edges,2);allPair++;steps+=q.steps;rep+=q.cost;}}
console.log(JSON.stringify({cases,paths,steps,rep,bfs,allPair}));