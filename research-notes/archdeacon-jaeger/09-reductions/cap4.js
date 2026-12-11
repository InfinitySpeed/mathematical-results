
const R=[], ids=Array.from({length:5},()=>Array(5).fill(-1));
for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j){ids[i][j]=R.length;R.push([i,j]);}
const neg=R.map(([a,b])=>ids[b][a]), pairs=[[0,1],[0,2],[0,3]], P=[];
function stat(idsA){
 function sum(a,b){let v=[0,0,0,0,0];for(let q of[a,b]){let [i,j]=R[q];v[i]++;v[j]--;}return v}
 let x='',y='';for(let [a,b] of pairs){let v=sum(idsA[a],idsA[b]),nz=v.filter(Boolean);x+=+(nz.length===2&&nz.includes(1)&&nz.includes(-1));y+=+(nz.length===0)}
 return x+'/'+y;
}
const isBalanced=a=>{let v=[0,0,0,0,0];for(let q of a){let [i,j]=R[q];v[i]++;v[j]--;}return v.every(z=>!z)};
const map=new Map();for(let i=0;i<20;i++)for(let j=0;j<20;j++)for(let k=0;k<20;k++)for(let l=0;l<20;l++){let a=[i,j,k,l];if(isBalanced(a))map.set(stat(a),a);}
const K=[...map.keys()].sort(),samples=K.map(k=>map.get(k));
let T=Array.from({length:21**3},()=>[]);
for(let a=0;a<20;a++)for(let b=0;b<20;b++)for(let c=0;c<20;c++)if(isBalanced([a,b,c]))for(let mask=0;mask<8;mask++)T[(mask&1?a:20)*441+(mask&2?b:20)*21+(mask&4?c:20)].push([a,b,c]);
function solve(n,E,ports,values) {
 const A=Array.from({length:n},()=>[]);E.forEach(([u,v],i)=>{A[u].push([i,0,v]);A[v].push([i,1,u]);});ports.forEach((v,j)=>A[v].push([-1,j,-1]));let F=Array(E.length).fill(20);let done=Array(n).fill(false);
 const branches=v=>T[A[v].reduce((s,[e,sig,u])=>((e<0?values[sig]: (F[e]===20?20:(sig?neg[F[e]]:F[e])))+21*s),0)];
 function rec(k){if(k===n)return true;let best=null,v=-1;for(let u=0;u<n;u++)if(!done[u]){let b=branches(u);if(!b.length)return false;if(!best||b.length<best.length){best=b;v=u;}}
 done[v]=true;
 for(let b of best){const w=[];for(let j=0;j<3;j++){const [e,s]=A[v][j];if(e>=0&&F[e]===20){F[e]=s?neg[b[j]]:b[j];w.push(e);}}if(rec(k+1))return true;for(let e of w)F[e]=20}
 done[v]=false;return false;}
 return rec(0);
}
function profile(n,E,ports){return samples.map(a=>+solve(n,E,ports,a)).join('')}
function all(n,max=Infinity){let graph=Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,w)=>[i,w+i+1])).flat(), target=(3*n-4)/2,c=Array(n).fill(0),N=0,sets=new Map();
 function test(e){let A=Array.from({length:n},()=>[]);e.forEach(([u,v])=>{A[u].push(v);A[v].push(u)});let q=new Set([0]);for(let u of q)for(let v of A[u])q.add(v);if(q.size!==n)return;
 let ps=A.flatMap((a,u)=>Array(3-a.length).fill(u));if(N++>=max)return;let p=profile(n,e,ps);if(!sets.has(p))sets.set(p,{e:e.slice(),ps,n:0});sets.get(p).n++;}
 function gen(i,e){if(N>=max)return;if(e.length===target){test(e);return}if(graph.length-i<target-e.length)return;let [u,v]=graph[i];if(c[u]<3&&c[v]<3){c[u]++;c[v]++;e.push([u,v]);gen(i+1,e);e.pop();c[u]--;c[v]--;}gen(i+1,e);}
 gen(0,[]);return {N,sets:[...sets]};}

function fixed(n,deg,callback,max=Infinity) {
 const d=deg.slice(),ports=d.flatMap((x,i)=>Array(3-x).fill(i));
 let nSolved=0, edges=[];
 function rec(i) {
  if(nSolved>=max)return;
  if(i===n){let A=Array.from({length:n},()=>[]);for(let [u,v] of edges){A[u].push(v);A[v].push(u);}
    let q=new Set([0]);for(let u of q)for(let v of A[u])q.add(v);if(q.size!==n)return;
    nSolved++; callback(edges,ports);return}
  let unmet=d[i], list=d.slice(i+1).map((x,j)=>[x,j+i+1]).filter(x=>x[0]>0), remTotal=list.reduce((s,[x])=>s+x,0)+unmet;
  if(list.length<unmet||list.some(([x])=>x>list.length-1+(unmet>0?1:0)))return;
  function choose(start,k){if(!k){rec(i+1);return;}for(let j=start;j<=list.length-k;j++){let v=list[j][1];d[v]--;edges.push([i,v]);choose(j+1,k-1);edges.pop();d[v]++;}}
  choose(0,unmet);
 }
 rec(0);return nSolved;
}
function perms(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>perms(a.filter(y=>y!==x)).map(rest=>[x,...rest]));}
const perms4=perms([0,1,2,3]), convert=(p,perm)=>K.map((_,j)=>{let b=perm.map(i=>samples[j][i]);return p[K.indexOf(stat(b))]}).join(''); 

const orbitProfiles = new Map(), base = new Map();
const add=(map,p)=>{for(let perm of perms4){let q=convert(p,perm);if(!map.has(q))map.set(q,q)}};
const addbase=p=>{add(orbitProfiles,p);add(base,p)};
addbase(K.map(k=>+k.slice(4)[0]).join(''));
addbase(profile(2,[[0,1]],[0,0,1,1]));
addbase(profile(4,[[0,1],[0,2],[1,3],[2,3]],[0,1,2,3]));
const bridgeSplits=(n,e)=>e.flatMap((_,i)=>{let q=new Set([0]);for(let u of q)for(let [j,[v,w]] of e.entries())if(j!==i){if(v===u)q.add(w);if(w===u)q.add(v)}return q.size<n?[q]:[]});
const includes=(p,q)=>[...q].every((v,i)=>v==='0'||p[i]==='1');
for(let n of [2,4,6,8]) {
 let count=0,min=[0,0,0], bad=0,local=new Set();
 for(let start of [[1,1],[1,2,2],[2,2,2,2]]) {
  if(start.length>n)continue;
  const deg=[...start,...Array(n-start.length).fill(3)];
  fixed(n,deg,(e,ps)=>{
    const splits=bridgeSplits(n,e);
    if(splits.some(q=>!ps.some(v=>q.has(v))||!ps.some(v=>!q.has(v))))return;
    const typ=profile(n,e,ps);add(orbitProfiles,typ);
    if(splits.length||start.length!==4)return;
    ++count;local.add(typ);
    const candidates=[...base.values()];
    let m=candidates.findIndex(q=>includes(typ,q));
    if(m<0)bad++;else min[Math.floor(m/3)]++;
  });
 }
 console.log(n,count,local.size,min,bad);
}
const toMask=s=>s.split('').reduce((x,y,i)=>x+((+y)<<i),0);
function partitionCount(caps) {
 let ks=[...caps.keys()].map(toMask),c=0;
 for(let i=1;i<16384;i++)if(ks.every(k=>(i&k)!==0&&(i&k)!==k))c++;
 return c;
}
console.log("Profiles, separating masks",base.size,partitionCount(base),orbitProfiles.size,partitionCount(orbitProfiles));


const orbitKey = w=>{let best=Infinity;for(let p of perms([0,1,2,3,4]))for(let f of [false,true]){let k=0;for(let x of w){let [a,b]=R[x];k=k*20+ids[p[f?b:a]][p[f?a:b]];}best=Math.min(best,k);}return best;};
const uniform=new Map();
for(let i=0;i<20;i++)for(let j=0;j<20;j++)for(let k=0;k<20;k++)for(let l=0;l<20;l++){
 let w=[i,j,k,l];if(!isBalanced(w))continue;let s=stat(w),key=orbitKey(w);if(uniform.has(s)&&uniform.get(s)!==key)throw Error('signature compression');uniform.set(s,key);
}
if(new Set(uniform.values()).size!==15)throw Error('orbit count');console.log('Compression verified: 15 orbits with simultaneous palette and sign symmetry.');

