// Run with Node.js. Each section performs actual literal checks or exact DP.
const one = ()=>{
function run(k,n,edges,offset=0){
 const S=Array.from({length:k*n},(_,i)=>i);
 const parts=[];let base=k+1;
 function id(i,l){return i*n+l}
 const u=k;
 const A=()=>Array.from({length:base*n},()=>new Set());
 for(const [i,j,r] of edges){parts.push({i,j,r,w:base});base+=r;}
 const g=A(),add=(a,b)=>{g[a].add(b);g[b].add(a)};
 for(let a=0;a<base;a++){
  for(let l=0;l<n;l++)for(let m=l+1;m<n;m++)add(id(a,l),id(a,m));
  if(a!==u)for(let l=0;l<n;l++)add(id(u,l),id(a,l));
 }
 for(const {i,j,r,w} of parts)for(let c=0;c<r;c++)for(let l=0;l<n;l++){add(id(i,l),id(w+c,l));add(id(j,l),id(w+c,l));}
 let P=[],spent=new Set(),covered=new Set();
 function path(z){
  const [a,b]=[z[0],z[z.length-1]],key=Math.min(a,b)*g.length+Math.max(a,b);
  if(spent.has(key))throw Error('duplicate');spent.add(key);
  for(let i=1;i<z.length;i++)if(!g[z[i-1]].has(z[i]))throw Error('edge');
  let Q=[a],D=Array(g.length).fill(-1);D[a]=0;
  for(let i=0;i<Q.length&&D[b]<0;i++)for(const c of g[Q[i]])if(D[c]<0){D[c]=D[Q[i]]+1;Q.push(c)}
  if(D[b]!==z.length-1)throw Error('geodesic');
  for(const a of z)covered.add(a);P.push(z);
 }
 for(const {i,j,r,w} of parts){
  for(let l=0;l<n;l++)for(let m=l;m<n;m++){
   const c=(l+m)%n;if(c>=r)continue;
   path(l===m?[id(i,l),id(w+c,l),id(j,l)]:[id(i,l),id(w+c,l),id(w+c,m),id(j,m)]);
  }
  for(let c=n;c<r;c++){
   S.push(id(w+c,0));
   for(let m=1;m<n;m++)path([id(w+c,0),id(w+c,m),id(i,m)]);
  }
 }
 // Reversed cells of any hub pair are always unused, even for an absent base pair.
 for(let m=1;m<n;m++)path([id(0,m),id(u,m),id(u,0),id(1,0)]);
 if(covered.size!==g.length)throw Error([k,n,covered.size,g.length]);
 return {vertices:g.length,paths:P.length,size:S.length};
}
const edges=(k,n)=>Array.from({length:k},(_,i)=>Array.from({length:k-1-i},(_,j)=>[i,i+j+1,n])).flat();
let graphs=0,paths=0,verts=0,counts=0,strict=0,odd=0;
for(let k=2;k<=7;k++)for(let n=2;n<=12;n++){
 const f=run(k,n,edges(k,n));graphs++;paths+=f.paths;verts+=f.vertices;if(f.size!==k*n)throw Error('size');
 if(k>=4 && k<=6 && n<=7){const a=[];function dfs(){if(a.length===k){const s=a.reduce((s,z)=>s+z,0);let q=0;for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)q+=Math.max(a[i],a[j]);if(s&&s>=q)throw Error('unique');counts++;strict+=Number(s>0);return}for(let z=0;z<=n;z++){a.push(z);dfs();a.pop()}}dfs();}
}
for(let k=3;k<=8;k++)for(let n=2;n<=8;n++){
 const L=edges(k,n).filter(([a,b])=>b===a+1||(a===0&&b===k-1));
 for(let d=0;d<3;d++){
 const E=L.map(([a,b])=>[a,b,n+(a+2*b+d)%4]);
 if(k>=4)E.push([0,2,(n+d)%n]);
 const f=run(k,n,E);graphs++;paths+=f.paths;verts+=f.vertices;
 if(f.size!==k*n+E.reduce((s,e)=>s+Math.max(0,e[2]-n),0))throw Error('mix');
 odd+=Number(n%2!==0);
 }
}
return {graphs,paths,verts,counts,strict,odd};
};
const factors = ()=>{
const edge=(a,b)=>a<b?[a,b]:[b,a];
const key=(a,b)=>a*10000+b;
function factor(n){
 const even=!(n%2),u=even?n-1:n;
 const menu=Array.from({length:u},(_,t)=>{
  const A=[];for(let j=1;j<=(u-1)/2;j++)A.push(edge((t+j)%u,(t-j+u)%u));
  if(even)A.push([t,n-1]);
  return A;
 });
 const dir=(p,s)=>s?[p[1],p[0]]:p;
 if(even)return {covers:[...menu,...menu.map(A=>A.map(e=>dir(e,1))),Array.from({length:n},(_,i)=>[i,i])],extra:null};
 const omitted=[0,1],cycles=menu.flatMap((A,t)=>[A,...(omitted.includes(t)?[]:[A.map(e=>dir(e,1))])]);
 const opts=omitted.map(t=>menu[t].map(e=>dir(e,1))).flat();
 const need=Array.from({length:n},(_,j)=>j).filter(j=>!omitted.includes(j));
 const to=Array(opts.length).fill(-1);
 function match(j,vis){
  for(let i=0;i<opts.length;i++)if(!vis[i]&&opts[i].includes(j)){
   vis[i]=true;
   if(to[i]<0||match(to[i],vis)){to[i]=j;return true}
  }
  return false;
 }
 for(const j of need)if(!match(j,[]))throw Error('augment');
 for(let t=0,k=0;t<n;t++){
  cycles[k++].push([t,t]);
  if(!omitted.includes(t)){
   const i=to.indexOf(t);
   if(i<0)throw Error('deficit');
   cycles[k++].push(opts[i]);
  }
 }
 return {covers:cycles,extra:opts[to.indexOf(-1)]};
}
function relabel(f,M){
 return {covers:f.covers.map(A=>A.map(([a,b])=>[M[a],M[b]])),extra:f.extra?.map(a=>M[a])};
}
function inspect(n,f){
 let E=new Set(),sizes=new Set();
 for(const A of f.covers){
  let U=new Set();for(const [a,b] of A){if(E.has(key(a,b)))throw Error('overlap');E.add(key(a,b));U.add(a);U.add(b)}
  if(U.size!==n)throw Error('cover');sizes.add(A.length);
 }
 if(f.extra){const [a,b]=f.extra;if(a===b||E.has(key(a,b))||E.size!==n*n-1)throw Error('spare');}
 else if(E.size!==n*n)throw Error('no spare');
 return {cells:E.size,sizes:[...sizes]};
}
let c=0,spare=0,positions=0,flags=0;
for(let n=2;n<=76;n++){
 const f=factor(n),A=2*n-(n%2?2:1);if(f.covers.length!==A)throw Error('A');
 positions+=inspect(n,f).cells;c++;
 if(n%2){
  for(let i=0;i<Math.min(n,8);i++)for(let j=i+1;j<Math.min(n,8);j++){
   const M=Array(n).fill(-1);M[f.extra[0]]=i;M[f.extra[1]]=j;
   let free=Array.from({length:n},(_,l)=>l).filter(x=>x!==i&&x!==j);
   for(let z=0;z<n;z++)if(M[z]<0)M[z]=free.shift();
   if(relabel(f,M).extra.join(',')!==[i,j].join(','))throw Error('relabel');
   spare++;
  }
 }else{
  const c0=f.covers.find(A=>A.every(([a,b])=>a===b));if(c0.length!==n)throw Error('loop cover');flags++;
 }
}
return {factor,relabel,inspect,counts:{c,spare,positions,flags}};
};
const products = fac=>{
function verify(k,n,rs){
 const {factor,relabel}=fac;
 const A=2*n-(n%2?2:1), pure=factor(n), u=k;
 function id(z,l){return z*n+l}
 const parts=[];let N=k+1,index=0;
 for(let a=0;a<k;a++)for(let b=a+1;b<k;b++){const r=rs[index++];parts.push({a,b,r,w:N});N+=r;}
 const g=Array.from({length:N*n},()=>new Set());
 const add=(a,b)=>{g[a].add(b);g[b].add(a)};
 for(let a=0;a<N;a++){
  for(let l=0;l<n;l++)for(let m=l+1;m<n;m++)add(id(a,l),id(a,m));
  if(a!==u)for(let l=0;l<n;l++)add(id(u,l),id(a,l));
 }
 for(const {a,b,r,w} of parts)for(let j=w;j<w+r;j++)for(let l=0;l<n;l++){add(id(j,l),id(a,l));add(id(j,l),id(b,l))}
 const T=new Set(Array.from({length:k*n},(_,i)=>i)),seen=new Set(), pairs=new Set(),used=[];
 function path(z){
  const [a,b]=[z[0],z[z.length-1]],key=Math.min(a,b)*g.length+Math.max(a,b);
  if(!T.has(a)||!T.has(b))throw Error('terminals');
  if(pairs.has(key))throw Error('duplicate');pairs.add(key);
  for(let i=1;i<z.length;i++)if(!g[z[i-1]].has(z[i]))throw Error('adjacency');
  const J=new Set([a]);let Q=[a],d=0;
  while(!J.has(b)){const R=[];for(const x of Q)for(const y of g[x])if(!J.has(y)){J.add(y);R.push(y)}Q=R;d++}
  if(d!==z.length-1)throw Error('distance');
  for(const a of z)seen.add(a);
 }
 const route=(a,b,w,i,j)=>path(i===j?[id(a,i),id(w,i),id(b,i)]:[id(a,i),id(w,i),id(w,j),id(b,j)]);
 const allSat=rs.every(r=>r===A),fullOdd=allSat&&(n%2)&&2*parts.length>=n;
 for(const [z,{a,b,r,w}] of parts.entries()){
  let f=pure;
  if(fullOdd){
   const M=Array(n).fill(-1);M[pure.extra[0]]=(2*z)%n;M[pure.extra[1]]=(2*z+1)%n;
   const free=Array.from({length:n},(_,i)=>i).filter(i=>!M.includes(i));
   for(let i=0;i<n;i++)if(M[i]<0)M[i]=free.shift();
   f=relabel(pure,M);
  }
  for(let c=0;c<Math.min(r,A);c++)for(const [i,j] of f.covers[c])route(a,b,w+c,i,j);
  for(let c=A;c<r;c++){
   T.add(id(w+c,0));for(let l=1;l<n;l++)path([id(w+c,0),id(w+c,l),id(a,l)]);
   used.push([a,b,w+c]);
  }
  if(fullOdd)route(a,b,u,...f.extra);
 }
 if(!fullOdd){
  if(used.length){
   const [a,b,w]=used[0],v=Array.from({length:k},(_,i)=>i).find(i=>i!==a&&i!==b);
   for(let l=0;l<n;l++)route(w,v,u,0,l);
  }else if(!allSat){
   const {a,b,r}=parts.find(j=>j.r<A);
   for(const [i,j] of pure.covers[r])route(a,b,u,i,j);
  }else{
   T.add(id(u,0));
   for(let l=1;l<n;l++)path([id(u,0),id(u,l),id(0,l)]);
  }
 }
 if(seen.size!==g.length)throw Error(['uncovered',k,n,rs,g.length,seen.size]);
 return {paths:pairs.size,vertices:g.length,term:T.size,delta:Number(allSat&&!fullOdd)};
}
let cases=0,spare=0,univ=0,extra=0,paths=0,vertices=0;
for(let k=3;k<=5;k++)for(let n=2;n<=12;n++){
 const c=k*(k-1)/2,A=2*n-(n%2?2:1);
 for(const rs of [Array(c).fill(A),Array(c).fill(A).map((a,i)=>i===0?A-1:a),Array(c).fill(A).map((a,i)=>i===0?A+2:i===1?n:a)]){
  const r=verify(k,n,rs);
  const x=rs.reduce((s,j)=>s+Math.max(0,j-A),0);
  if(r.term!==k*n+x+r.delta)throw Error('count');
  cases++;paths+=r.paths;vertices+=r.vertices;spare+=Number(!r.delta&&!x);univ+=r.delta;extra+=Number(x>0);
 }
}
return {cases,spare,univ,extra,paths,vertices};
};
const independent = ()=>{
function exact(n,drop=0){
 const m=n*n,L=(1<<m)-1,W=L&~drop,covers=[];
 for(let X=W;X;X=(X-1)&W){
  let U=0,counts=Array(n).fill(0);
  for(let i=0;i<m;i++)if(X>>i&1){
   const a=Math.floor(i/n),b=i%n;U|=(1<<a)|(1<<b);counts[a]++;if(b!==a)counts[b]++;
  }
  if(U!==(1<<n)-1)continue;
  let min=true;
  for(let i=0;i<m;i++)if(X>>i&1){
   const a=Math.floor(i/n),b=i%n;
   if(counts[a]>1&&counts[b]>1){min=false;break}
  }
  if(min)covers.push(X);
 }
 const f=new Int16Array(1<<m);let checked=0;
 for(let X=1;X<=W;X++)if((X&W)===X){
  const first=X&-X;let z=f[X^first];
  for(const C of covers)if((C&first)&&(C&X)===C)z=Math.max(z,1+f[X^C]);
  f[X]=z;checked++;
 }
 return [f[W],covers.length,checked];
}
let tables=[],tests=0;
for(let n=2;n<=4;n++){
 const A=2*n-(n%2?2:1),out=exact(n),diag=exact(n,1),cross=exact(n,2),two=exact(n,6);
 if(out[0]!==A||cross[0]!==A-(n%2?0:1))throw Error([n,out,cross]);
 if(n%2&&two[0]===A)throw Error('two spare');
 tests+=out[2]+diag[2]+cross[2]+two[2];tables.push({n,out,diag,cross,two});
}
let seed=16400222;const R=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
let bounds=0,strict=0,deficient=0;
for(let it=0;it<14000;it++){
 const k=3+R(8),n=2+R(40),A=2*n-(n%2?2:1),a=Array.from({length:k},()=>R(n+1));
 const allSat=it%9===0,E=[];
 let z=0,m=0;
 for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){
  const r=allSat?A:((j===i+1||(i===0&&j===k-1))?n+R(n+3):R(3*n)),ex=Math.max(0,r-A);
  z+=a[i]===n&&a[j]===n?ex:Math.max(0,r-Math.min(a[i],a[j]));m+=ex;
 }
 const aa=a.reduce((s,j)=>s+j,0);
 if(aa+z<k*n+m)throw Error('lower');
 if(allSat&&aa<k*n&&aa+z<=k*n+m)throw Error('sat strict');
 bounds++;strict+=Number(aa+z>k*n+m);deficient+=Number(aa<k*n);
}
return {tables,tests,bounds,strict,deficient};
};
const A=factors();
console.log(JSON.stringify({initial:one(),factorizations:A.counts,literalProducts:products(A),independent:independent()},null,2));
