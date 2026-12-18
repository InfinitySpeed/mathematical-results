"use strict";
const lev=(a,b)=>a<b?a+','+b:b+','+a;
const fail=msg=>{throw Error(msg);};
const add=(S,a,b)=>{const e=lev(a,b);if(S.has(e))fail('duplicate '+e);S.add(e);};
const cut=(S,a,b)=>{if(!S.delete(lev(a,b)))fail('missing splice edge');};
const color=(T,n,L,preset)=>{
 const adj=Array.from({length:n},()=>[]),r=Array(T.length).fill(-1),ban=Array(n).fill(-1);
 for(let i=0;i<T.length;i++){const [u,v]=T[i];adj[u].push([v,i]);adj[v].push([u,i]);if(preset.has(i)){const a=preset.get(i);if(ban[u]>=0||ban[v]>=0)fail('nonmatching');ban[u]=ban[v]=a;r[i]=a;}}
 const go=(v,p,e)=>{
  const used=new Set(ban[v]<0?[]:[ban[v]]);
  if(e>=0)used.add(r[e]);
  for(const [w,i] of adj[v])if(w!==p&&r[i]<0){
   for(let c=0;c<L;++c)if(!used.has(c)&&c!==ban[w]){r[i]=c;used.add(c);break;}
   if(r[i]<0)fail('color extension failed');
  }
  for(const [w,i] of adj[v])if(w!==p)go(w,v,i);
 };go(0,-1,-1);
 for(const a of adj)if(new Set(a.map(([,i])=>r[i])).size!==a.length)fail('improper');
 return r;
};
const merge=(S,a,b,c,d)=>{cut(S,a,b);cut(S,c,d);add(S,a,c);add(S,b,d);};
function apply(C,T,ports,h,offset,S){
 const f=(x,v)=>(offset+x)*h+v;
 const p=new Map(ports.map(([i,x])=>[i,x]));
 const col=color(T,h,C,p);
 for(let v=0;v<h;++v)for(let x=0;x<C;++x)add(S,f(x,v),f((x+1)%C,v));
 for(const [i,[v,w]] of T.entries()){const x=col[i],y=(x+1)%C;merge(S,f(x,v),f(y,v),f(x,w),f(y,w));}
 for(const [i,x] of ports){const [u,v]=T[i];if(!S.has(lev(f(x,u),f(x,v))))fail('port absent');}
}
function verify(S,n,allowed){
 if(S.size!==n)fail('edge count');const g=Array.from({length:n},()=>[]);
 for(const e of S){const [a,b]=e.split(',').map(Number);if(!allowed(a,b))fail('bad jump');g[a].push(b);g[b].push(a);}
 if(g.some(a=>a.length!==2))fail('not 2-regular');
 const seen=new Set,st=[0];while(st.length){const v=st.pop();if(seen.has(v))continue;seen.add(v);st.push(...g[v]);}
 if(seen.size!==n)fail('not spanning one cycle');
}
const degree=(T,n)=>{const d=Array(n).fill(0);for(const [a,b] of T){d[a]++;d[b]++;}return Math.max(...d);};
const prufer=(p,n)=>{const d=Array(n).fill(1),T=[];for(const v of p)d[v]++;
 for(const v of p){const w=d.indexOf(1);T.push([v,w]);d[v]--;d[w]--;}
 T.push(d.map((x,i)=>[x,i]).filter(([x])=>x===1).map(([,i])=>i));return T;};
const pickMatching=T=>{let a=new Set;return T.map(([x,y],i)=>{if(a.has(x)||a.has(y))return -1;a.add(x);a.add(y);return i;}).filter(i=>i>=0);};
let checks=0;for(let n=2;n<=6;++n){for(let z=0;z<n**(n-2);++z){
 let p=Array.from({length:n-2},(_,i)=>Math.floor(z/n**i)%n),T=prufer(p,n),C=Math.max(3,degree(T,n)+1),M=pickMatching(T);
 for(let t=0;t<3;t++){
  const pts=M.map((i,j)=>[i,t===0?0:(i*5+j*3+t)%C]),S=new Set;
  apply(C,T,pts,n,0,S);
  const H=new Set(T.map(([x,y])=>lev(x,y)));
  verify(S,C*n,(a,b)=>Math.floor(a/n)===Math.floor(b/n)?H.has(lev(a%n,b%n)):a%n===b%n&&[1,C-1].includes(Math.abs(Math.floor(a/n)-Math.floor(b/n))));
  checks++;
 }
}}
let seed=709181;const R=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
let large=0,forcedSame=0,branched=0;
for(let j=0;j<1200;j++){
 const z=2+R(10),Q=prufer(Array.from({length:z-2},()=>R(z)),z),d=degree(Q,z),h=2*d+2+R(4);
 const T=Array.from({length:h-1},(_,i)=>[i,i+1]);
 if(j>=600){const extra=2+R(8);for(let i=0;i<extra;i++)T.push([R(h),h+i]);branched++;} 
 const H=T.length+1,M=pickMatching(T),cols=color(Q,z,d+1,new Map);
 const L=Array.from({length:z},()=>Math.max(3,degree(T,H)+1)+R(8)),offset=[0];for(const l of L)offset.push(offset.at(-1)+l);
 const ports=Array.from({length:z},()=>[]),cross=[],S=new Set;
 for(const [i,[a,b]] of Q.entries()){
  const t=M[cols[i]],x=j%2===0?0:R(L[a]),y=j%2===0?0:R(L[b]);
  ports[a].push([t,x]);ports[b].push([t,y]);cross.push([offset[a]+x,offset[b]+y,t]);if(!x&&!y)forcedSame++;
 }
 for(let i=0;i<z;++i)apply(L[i],T,ports[i],H,offset[i],S);
 const GE=new Set(cross.map(([a,b])=>lev(a,b)));
 for(let i=0;i<z;++i)for(let x=0;x<L[i];++x)GE.add(lev(offset[i]+x,offset[i]+(x+1)%L[i]));
 for(const [a,b,t] of cross){const [u,v]=T[t];merge(S,a*H+u,a*H+v,b*H+u,b*H+v);}
 const HE=new Set(T.map(([a,b])=>lev(a,b)));
 verify(S,offset.at(-1)*H,(a,b)=>Math.floor(a/H)===Math.floor(b/H)?HE.has(lev(a%H,b%H)):a%H===b%H&&GE.has(lev(Math.floor(a/H),Math.floor(b/H))));
 large++;
}
let obstruction=false;
try {color([[0,1],[1,2],[2,3]],4,2,new Map([[0,0],[2,1]]));}catch(e){obstruction=true;}
if(!obstruction)fail('the two-colour obstruction was not detected');
let parameters=0;
for(let r=2;r<=4096;++r){
 const b=1n<<BigInt(r),p=r+2, ell=2*r+2,k=3*r*r+4*r+2;
 const u=2*p*ell, c=BigInt(ell*r+r);
 if(3n**BigInt(ell)<BigInt(k)*(b-1n)+1n||
  BigInt(u)*b>(1n<<BigInt(k-1-ell*r))||
  (1n<<BigInt(p-1))-BigInt(p-1)<b-1n||
  k+u+ell-1!==7*r*r+18*r+11)fail('parameter check '+r);
 parameters++;
}
globalThis.result={coloredCycleTreeProducts:checks,quotientJoins:large,branchedAuxiliaryTrees:branched,repeatedAttachmentVertexEdges:forcedSame,parameterBands:parameters};
if(typeof process!=="undefined")console.log(JSON.stringify(globalThis.result));
