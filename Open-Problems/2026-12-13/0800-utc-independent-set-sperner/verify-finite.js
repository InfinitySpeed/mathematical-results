"use strict";

function dinic(A,B,E){
 let n=A.length+B.length+2,S=n-2,T=n-1,G=Array.from({length:n},()=>[]),flow=0;
 function add(u,v,c){let i=G[u].length,j=G[v].length;G[u].push([v,c,j]);G[v].push([u,0,i]);}
 A.forEach((c,i)=>add(S,i,c));B.forEach((c,j)=>add(A.length+j,T,c));
 E.forEach((row,i)=>row.forEach(j=>add(i,A.length+j,1e9)));
 let d=new Int32Array(n),p=new Int32Array(n),Q=new Int32Array(n);
 function dfs(u,f){if(u===T)return f;let g=G[u];for(;p[u]<g.length;p[u]++){let e=g[p[u]],v=e[0];if(e[1]&&d[v]===d[u]+1){let z=dfs(v,Math.min(f,e[1]));if(z){e[1]-=z;G[v][e[2]][1]+=z;return z;}}}return 0;}
 while(true){d.fill(-1);d[S]=0;let a=0,b=1;Q[0]=S;while(a<b){let u=Q[a++];for(let [v,c] of G[u])if(c&&d[v]<0){d[v]=d[u]+1;Q[b++]=v;}}if(d[T]<0)return {flow,cutA:[...d.slice(0,A.length)].flatMap((x,i)=>x>=0?[i]:[]),cutB:[...d.slice(A.length,S)].flatMap((x,i)=>x>=0?[i]:[])};p.fill(0);let q;while((q=dfs(S,1e9)))flow+=q;}
}
function comb(n,k){if(k<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return Math.round(x);}
function ranks(n,cyc){return Array.from({length:Math.floor((n+(cyc?0:1))/2)+1},(_,k)=>cyc&&k?Math.round(n*comb(n-k-1,k-1)/k):comb(n-k+1,k));}
function space(n,cyc){
 let arr=ranks(n,cyc).map(()=>[]),seen=new Set(),F=2**n-1,revmemo=new Map();
 function rev(x){let z=revmemo.get(x);if(z!==undefined)return z;z=0;for(let i=0;i<n;i++)z=(z<<1)|((x>>>i)&1);revmemo.set(x,z);return z;}
 function orbit(x,make){
  if(seen.has(x))return;
  let all=[x,rev(x)];if(cyc){let a=x,b=all[1];for(let i=1;i<n;i++){a=((a<<1)&F)|(a>>>(n-1));b=((b<<1)&F)|(b>>>(n-1));all.push(a,b);}}
  all=[...new Set(all)]; if(make)return all;
 }
 let orbitMap=new Map();
 function rec(i,x,k){if(i>=n){if(cyc&&(x&1)&&(x&(1<<(n-1))))return;if(seen.has(x))return;let a=orbit(x,true), m=arr[k].length;arr[k].push([x,a.length]);for(let y of a){seen.add(y);orbitMap.set(y,m);}return;} rec(i+1,x,k);rec(i+2,x|(1<<i),k+1);}
 rec(0,0,0);return {arr,orbitMap,F};
}
function go(n,cyc,normal=false){
 let {arr,orbitMap,F}=space(n,cyc), rr=ranks(n,cyc), mode=rr.indexOf(Math.max(...rr)), misses=[], test=0,local=[];
 if(arr.some((a,k)=>a.reduce((s,c)=>s+c[1],0)!==rr[k]))throw Error("rank enumeration");
 for(let k=0;k<arr.length-1;k++){
 let low=arr[k],high=arr[k+1],dir=k<mode, X=low.map(a=>a[1]),Y=high.map(a=>a[1]);
 let E=low.map(([x])=>{let b=(~(x|(x<<1)|(x>>>1)))&F;if(cyc){if(x&1)b&=~(1<<(n-1));if(x&(1<<(n-1)))b&=~1;}let d=new Set();while(b){let u=b&-b;b^=u;d.add(orbitMap.get(x|u));}return [...d];});
 function gcd(a,b){return b?gcd(b,a%b):a;}
 let common=gcd(rr[k],rr[k+1]),a=normal?rr[k+1]/common:1,b=normal?rr[k]/common:1;
 let Z=dinic(X.map(x=>a*x),Y.map(y=>b*y),E), want=normal?rr[k]*a:Math.min(rr[k],rr[k+1]);test++;
 if(Z.flow!==want){misses.push([k,Z.flow,want]);if(normal&&n<=12)local.push({k,A:Z.cutA.map(i=>low[i]),B:Z.cutB.map(i=>high[i])});}
 }
 return {n,cyc,normal,mode,maximum:rr[mode],total:rr.reduce((a,b)=>a+b),orbits:arr.reduce((s,x)=>s+x.length,0),test,misses,local};
}

function direct(n,cyc,tail=true){
 if(n<3||n>45)throw Error('direct n = 3..45');
 let rr=ranks(n,cyc), P=Array.from({length:53},(_,i)=>2**i),mid=23,mask=P[Math.min(n,mid)]-1,highMask=Math.floor((P[n]-1)/P[mid]),mode=rr.indexOf(Math.max(...rr));let table=[];
 function gen(k){let out=new Float64Array(rr[k]),pos=0;function eg(p,z,b){if(!z){if(!cyc||!(b&1)||b<P[n-1])out[pos++]=b;return;}for(let i=p;i<=n-2*z+1;i++)eg(i+2,z-1,b+P[i]);}eg(0,k,0);if(pos!==rr[k])throw Error("bad list length");return out;}
 function goal(k){
  if(tail){let low=k<=Math.floor((n-1)/4),up=k+1>=Math.ceil((n+(cyc?1:2))/3)&&k>=1;if(low||up)return {k,flow:Math.min(rr[k],rr[k+1]),mode:low?'degree-up':'degree-down'};}
  let A=gen(k),B=gen(k+1),ix=Array.from({length:64},()=>new Map()); const hh=x=>(((x>>>0)^Math.floor(x/65536)^Math.floor(x/2**32)*0x9e3779b9)&63);for(let j=0;j<B.length;j++)ix[hh(B[j])].set(B[j],j);
  let Ea=new Int32Array(A.length+1),E=new Int32Array(B.length*(k+1)),ep=0;
  for(let i=0;i<A.length;i++){Ea[i]=ep;let x=A[i],r=Math.floor(x/2)+(cyc?(x&1)*P[n-1]:0),l=(x%P[n-1])*2+(cyc?Math.floor(x/P[n-1]):0),b=(~(x|l|r))&mask, h=(~(Math.floor(x/P[mid])|Math.floor(l/P[mid])|Math.floor(r/P[mid])))&highMask;
   while(b){let u=b&-b;b^=u;let j=ix[hh(x+u)].get(x+u);if(j===undefined)throw Error('bad lower-bit edge');E[ep++]=j;}
   while(h){let u=h&-h;h^=u;let j=ix[hh(x+u*P[mid])].get(x+u*P[mid]);if(j===undefined)throw Error('bad upper-bit edge');E[ep++]=j;}
  }Ea[A.length]=ep;if(ep!==E.length)throw Error('edges');
  for(let m of ix)m.clear();ix=null;
  let ma=new Int32Array(A.length).fill(-1),mb=new Int32Array(B.length).fill(-1),D=new Int32Array(A.length),Q=new Int32Array(A.length),count=0;
  function dfs(i){for(let h=Ea[i];h<Ea[i+1];h++){let j=E[h],u=mb[j];if(u===-1||(D[u]===D[i]+1&&dfs(u))){ma[i]=j;mb[j]=i;return true;}}D[i]=-1;return false;}
  // Validate a greedy warm start before completing it by alternating augmentations.
  for(let i=0;i<A.length;i++)for(let h=Ea[i];h<Ea[i+1];h++){let j=E[h];if(mb[j]===-1){ma[i]=j;mb[j]=i;count++;break;}}
  while(count<Math.min(A.length,B.length)){let a=0,b=0;D.fill(-1);for(let i=0;i<A.length;i++)if(ma[i]<0){D[i]=0;Q[b++]=i;}
   let ext=false;while(a<b){let i=Q[a++];for(let h=Ea[i];h<Ea[i+1];h++){let u=mb[E[h]];if(u<0)ext=true;else if(D[u]<0){D[u]=D[i]+1;Q[b++]=u;}}}if(!ext)break;for(let i=0;i<A.length;i++)if(ma[i]<0&&dfs(i))count++;}
  // The actual unit matching is a certificate: distinct endpoints, containment and coverage.
  let seen=new Uint8Array(B.length),val=0;for(let i=0;i<A.length;i++)if(ma[i]>=0){let j=ma[i],a=A[i],b=B[j],ah=Math.floor(a/P[mid]),bh=Math.floor(b/P[mid]);if(seen[j]||mb[j]!==i||((a&b&mask)!==(a&mask))||((ah&bh)!==ah))throw Error('invalid matching');seen[j]=1;val++;}
  if(count!==val)throw Error('wrong size');return {k,flow:count,mode:'literal',edge:ep};
 }
 for(let k=0;k<rr.length-1;k++){let x=goal(k);table.push(x);if(x.flow!==Math.min(rr[k],rr[k+1]))throw Error('rank deficit '+n+' '+k+' '+x.flow);}
 return {n,cyc,mode,maximum:rr[mode],table};
}

function fastflow(A,B,E){
 let S=A.length+B.length,T=S+1,n=T+1,N=2*(S+E.reduce((z,a)=>z+a.length,0));
 let head=new Int32Array(n).fill(-1),to=new Int32Array(N),nxt=new Int32Array(N),cap=new Int32Array(N),p=0;
 function arc(u,v,c){to[p]=v;nxt[p]=head[u];cap[p]=c;head[u]=p++;}function add(u,v,c){arc(u,v,c);arc(v,u,0);}
 A.forEach((v,i)=>add(S,i,v));B.forEach((v,j)=>add(A.length+j,T,v));E.forEach((row,i)=>row.forEach(j=>add(i,A.length+j,1000000000)));
 let d=new Int32Array(n),cur=new Int32Array(n),q=new Int32Array(n),flow=0;
 function dfs(u,f){if(u===T)return f;for(let i=cur[u];i!==-1;i=cur[u]=nxt[i]){let v=to[i];if(d[v]===d[u]+1&&cap[i]){let h=dfs(v,Math.min(f,cap[i]));if(h){cap[i]-=h;cap[i^1]+=h;return h;}}}return 0;}
 while(true){d.fill(-1);d[S]=0;q[0]=S;let a=0,b=1;while(a<b){let u=q[a++];for(let i=head[u];i!==-1;i=nxt[i])if(cap[i]&&d[to[i]]<0){d[to[i]]=d[u]+1;q[b++]=to[i];}}if(d[T]===-1)break;cur.set(head);let x;while((x=dfs(S,1000000000)))flow+=x;}
 // Independently check all arc capacity use and flow conservation, without using levels or labels.
 let balance=new Float64Array(n);for(let u=0;u<n;u++)for(let i=head[u];i!==-1;i=nxt[i])if(!(i&1)){if(cap[i]<0||cap[i^1]<0)throw Error("negative");balance[u]-=cap[i^1];balance[to[i]]+=cap[i^1];}if(balance[S]!==-flow||balance[T]!==flow)throw Error("terminal balance");for(let i=0;i<S;i++)if(balance[i])throw Error("flow not conserved");
 return flow;
}
function cycle(n,dihedral=true){
 if(n<30||n>45)throw Error('n=30..45'); const p=Array.from({length:53},(_,i)=>2**i),mid=23,M=p[mid]-1,N=p[n]-1,H=Math.floor(N/p[mid]),rr=ranks(n,true);
 const R=new Uint16Array(p[15]);for(let i=1;i<R.length;i++)R[i]=(R[i>>>1]>>>1)|((i&1)<<14);
 function reverse(x){let z=R[x&(p[15]-1)]*p[n-15]+R[Math.floor(x/p[15])&(p[15]-1)]*p[n-30];let tail=Math.floor(x/p[30]);return z+(R[tail]>>>(45-n));}
 function bits(a,b,cb){while(a){let u=a&-a;a^=u;cb(31-Math.clz32(u));}while(b){let u=b&-b;b^=u;cb(mid+31-Math.clz32(u));}}
 function rot(x,i){return (x%p[i])*p[n-i]+Math.floor(x/p[i]);}
 function canonicalR(x){if(!x)return 0;let a=x;bits(x&M,Math.floor(x/p[mid]),i=>{let b=rot(x,i);if(b<a)a=b;});return a;}
 function canon(x){let q=canonicalR(x);return dihedral?Math.min(q,canonicalR(reverse(x))):q;}
 const divisors=Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0);
 function layer(k){if(!k)return [new Map([[0,0]]),[0],[1]];let mp=new Map(),W=[],K=[],a=new Int32Array(k+1);a[0]=2;
  function one(){let x=1,z=0;for(let i=1;i<k;i++){z+=a[i];x+=p[z];}let cr=canonicalR(x),cv=dihedral?canonicalR(reverse(x)):cr,c=Math.min(cr,cv);if(mp.has(c))return;let d=divisors.find(d=>rot(x,d)===x);mp.set(c,K.length);K.push(c);W.push(d*(cr===cv?1:2));}
  function rec(t,v,rem){if(t>k){if(!rem&&k%v===0)one();return;}for(let z=a[t-v];z<=rem-2*(k-t);z++){a[t]=z;rec(t+1,z===a[t-v]?v:t,rem-z);}}
  rec(1,1,n);if(W.reduce((a,b)=>a+b,0)!==rr[k])throw Error("rank orbit count "+[n,k,W.length,W.reduce((a,b)=>a+b,0),rr[k]]);
  return [mp,K,W];
 }
 let left=layer(0),table=[];
 for(let k=0;k<rr.length-1;k++){
 let right=layer(k+1), E=left[1].map(x=>{
  let r=Math.floor(x/2)+(x&1)*p[n-1],l=(x%p[n-1])*2+Math.floor(x/p[n-1]),a=(~(x|r|l))&M,b=(~(Math.floor(x/p[mid])|Math.floor(l/p[mid])|Math.floor(r/p[mid])))&H;
  let row=new Set();bits(a,b,i=>{let y=canon(x+p[i]),j=right[0].get(y);if(j===undefined)throw Error("unlisted up key "+[n,k,x,y]);row.add(j);});return [...row];});
 let flow=fastflow(left[2],right[2],E),want=Math.min(rr[k],rr[k+1]);table.push([flow,E.reduce((a,b)=>a+b.length,0),right[2].length]);
 if(flow!==want)throw Error("failed saturation: "+[n,k,flow,want]); left=right;
 }
 return {n,dihedral,rank:rr.indexOf(Math.max(...rr)),maximum:Math.max(...rr),table};
}

const [method,lo,hi]=process.argv.slice(2);
if(method==="small"){
 for(let n=3;n<=30;n++)for(const c of [false,true]){
  const a=go(n,c),b=direct(n,c,false);
  if(a.misses.length||a.maximum!==b.maximum)throw Error("independent small paths/cycles disagree");
  console.log(JSON.stringify({n,cycle:c,width:a.maximum,mode:a.mode,rankPairs:a.test,orbitClasses:a.orbits,literalEdgeCount:b.table.reduce((s,x)=>s+x.edge,0)}));
 }
} else if(method==="path"||method==="cycle"||method==="rotation"){
 for(let n=+lo;n<=+hi;n++){
  let z=method==="path"?direct(n,false,true):cycle(n,method==="cycle");
  console.log(JSON.stringify(z));if(global.gc)global.gc();
 }
} else if(method==="normal"){
 for(let n=3;n<=+hi;n++)for(const c of [false,true])console.log(JSON.stringify(go(n,c,true)));
} else throw Error("Small, path lower upper, cycle lower upper, rotation lower upper, or normal 3 upper");
