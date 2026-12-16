const assert=require('node:assert/strict');
let cap=12;
let rng=0x5b01; const R=n=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)%n);
function optimum(e){
 const occ=[],load=[],sz=e.length,n=1+Math.max(...e.flatMap(z=>z.slice(0,2)));
 const E=e.slice().sort((x,y)=>y[2]-x[2]);
 function rec(j,k){if(j===sz)return true;let [u,v,w]=E[j],x=k;
 for(let c=0;c<=x&&c<K;c++){if(!load[c])load[c]=new Uint8Array(n);let A=load[c];if(A[u]+w>cap||A[v]+w>cap)continue;A[u]+=w;A[v]+=w;if(rec(j+1,k+(c===k)))return true;A[u]-=w;A[v]-=w;}return false;}
 let K=0;for(;K<=sz;K++){load.length=0;if(rec(0,0))return K;}throw Error();
}
function bpLiteral(W){let h=W.length;function f(M){if(!M)return 0;let b=M&-M,i=31-Math.clz32(b);let val=1+f(M^b);for(let q=M^b;q;q&=q-1){const c=q&-q,j=31-Math.clz32(c);if(W[i]+W[j]<=cap)val=Math.min(val,1+f(M^b^c));}return val;}return f((1<<h)-1);}
function build(n,menus){const O=Array.from({length:n},()=>[]),packets=[],old=[];
 function item(i,j,w,l){const p={i,j,w,l,id:packets.length};packets.push(p);O[i].push(p);O[j].push(p);return p;}
 const map=[];
 for(let b=0;b<menus.length;b++){
  const [i,j,ww]=menus[b],a=ww.map((w,k)=>({w,id:old.length+k}));ww.forEach(w=>old.push([i,j,w]));
  const L=a.filter(x=>2*x.w<=cap).sort((a,b)=>a.w-b.w),H=a.filter(x=>2*x.w>cap);
  assert(!L.some(x=>H.some(y=>x.w+y.w<=cap)));
  const x=Math.floor(L.length/3), keep=L.length-2*x;
  const ls=L.slice(0,keep).map(t=>item(i,j,t.w,[t.id]));const hs=H.map(t=>item(i,j,t.w,[t.id]));
  map.push({i,j,ls,hs,orig:L.map(o=>({w:o.w,b})),id:b});for(let k=keep;k<L.length;k+=2)item(i,j,L[k].w+L[k+1].w,[L[k].id,L[k+1].id]);
 }
 let bin=[],B=0;
 for(let v=0;v<n;v++){
  const local=map.filter(e=>e.i===v||e.j===v);
  const LL=local.flatMap(e=>e.orig).sort((a,b)=>a.w-b.w);
  const HH=local.flatMap(e=>e.hs).sort((a,b)=>b.w-a.w);
  const A=local.map(()=>[]), ans=[], good=new Set;
  for(let h of HH){if(LL.length&&LL[0].w+h.w<=cap){let t=LL.shift();A[local.findIndex(e=>e.id===t.b)].push([h,t]);}}
  const hit=A.reduce((s,z)=>s+z.length,0),b=HH.length+Math.ceil((local.reduce((s,z)=>s+z.orig.length,0)-hit)/2);
  B=Math.max(B,b);
  local.forEach((g,k)=>{let q=Math.ceil(A[k].length/3);for(let j=0;j<q;j++){
     let p=A[k][j][0],l=g.ls[j];assert(p.w+l.w<=cap);ans.push([p,l]);good.add(p.id);good.add(l.id);
  }});
  let pool=local.map(g=>g.ls.filter(x=>!good.has(x.id)));
  for(;;){pool.sort((a,b)=>b.length-a.length);if(!pool[1]?.length)break;const l=pool[0].pop(),r=pool[1].pop();ans.push([l,r]);good.add(l.id);good.add(r.id);}
  for(const p of O[v])if(!good.has(p.id))ans.push([p]);
  assert(ans.length<=Math.ceil(4*b/3));
  if(old.length<=14){assert.equal(b,bpLiteral(old.filter(y=>y[0]===v||y[1]===v).map(y=>y[2])));counts.localLiteral++;}
  bin.push(ans);
 }
 const col=new Int32Array(packets.length).fill(-1),K=Math.ceil(4*B/3);
 for(let v=0;v<n;v++){const chosen=new Set;for(let S of bin[v]){let j=S.find(p=>col[p.id]>=0);if(j)chosen.add(col[j.id]);}
 for(let S of bin[v]){const pre=S.filter(p=>col[p.id]>=0);assert(pre.length<=1);let c=pre.length?col[pre[0].id]:0;
  if(!pre.length){while(chosen.has(c))c++;chosen.add(c);}assert(c<K);for(let p of S)col[p.id]=c;
 }}
 const V=Array.from({length:n},()=>new Uint16Array(K));const C=Array(old.length);
 packets.forEach(p=>p.l.forEach(j=>{let [u,v,w]=old[j];C[j]=col[p.id];V[u][C[j]]+=w;V[v][C[j]]+=w;}));
 assert(V.every(z=>z.every(x=>x<=cap)));
 return {G:old,B,K,colors:1+Math.max(...C)};
}
const counts={localLiteral:0,tiny:0,badBound:0,ties:0,Hwave:0,mixed:0,heavyOnly:0,lightsOnly:0,paths:0,stars:0,degrees:new Set()};
function bench(a,n){const z=build(n,a);if(z.G.length<=9){counts.tiny++;let v=optimum(z.G);assert(v>=z.B&&v<=z.colors);if(v===z.K)counts.ties++;}
const d=Array(n).fill(0);for(const [i,j] of a){d[i]++;d[j]++;}const D=Math.max(...d);counts.degrees.add(D);if(D===2)counts.paths++;if(D===n-1)counts.stars++;
if(a.some(e=>new Set(e[2]).size>1))counts.mixed++;
if(z.G.every(e=>e[2]<=6))counts.lightsOnly++;
if(z.G.every(e=>e[2]>6))counts.heavyOnly++;}
const menu=[[5],[6],[7],[8],[12],[5,5],[5,6],[6,6],[5,8],[6,7],[7,7],[12,12]];
for(let x of menu)for(let y of menu)for(let z of menu){bench([[0,1,x],[1,2,y],[2,3,z]],4);bench([[0,1,x],[0,2,y],[0,3,z]],4);}
for(let i=0;i<2400;i++){
 const n=3+R(10),a=[];
 for(let j=1;j<n;j++){let i=R(j),mode=R(5),l=1+R(13),w=Array.from({length:l},()=>mode===0?5:mode===1?6:mode===2?7+R(6):mode===3?5+R(2):R(2)?5+R(2):8+R(5));a.push([i,j,w]);}bench(a,n);
}
console.log(JSON.stringify({...counts,degrees:[...counts.degrees].sort((a,b)=>a-b),total:5856}));

let exactCounts=0, floorFail=null, omitFail=null;
function tally(a, mode){
 const x=a.map(([l,k])=>Math.floor(l/3)),u=a.map(([l,k],i)=>l-2*x[i]-(mode===1?Math.floor(k/3):Math.ceil(k/3)));
 const h=a.reduce((s,[l,k])=>s+k,0),B=h+Math.ceil(a.reduce((s,[l,k])=>s+l-k,0)/2),U=u.reduce((s,w)=>s+w,0);
 const b=h+x.reduce((s,z)=>s+z,0)+(mode===2?Math.ceil(U/2):Math.max(Math.ceil(U/2),...u));
 const K=Math.ceil(4*B/3);
 return {B,K,b};
}
const Q=Array.from({length:11},(_,l)=>Array.from({length:l+1},(_,k)=>[l,k])).flat();
for(const x of Q)for(const y of Q)for(const z of Q){const a=[x,y,z],g=tally(a,0),f=tally(a,1);assert(g.b<=g.K);if(f.b>f.K&&!floorFail)floorFail={a,...f};exactCounts++;}
let lower=0;
for(let N=1;N<=30;N++){const m=2*N;cap=6*(m+1);const A=Array.from({length:m},(_,i)=>2*(m+1)+m-i);
const e=[...A.map((w,i)=>[i,i+1,Array(2*N).fill(w)]),...Array.from({length:m+1},(_,i)=>[i,m+1+i,Array(2*N).fill(i===m?cap:cap-A[i])])];
let z=build(2*m+2,e),lb=Math.ceil(z.G.length/(m+1));assert(z.B===3*N&&lb===4*N&&z.colors===4*N);lower++;
}
console.log(JSON.stringify({exactCounts,floorFail,lower}));
