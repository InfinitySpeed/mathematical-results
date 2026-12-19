
const assert=(x,s)=>{if(!x)throw Error(s)};
const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k};
function edgePairs(n){let out=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)out.push([i,j]);return out}
function mat(n,E,mask=0){
  const A=Array.from({length:n},()=>[]);
  E.forEach(([a,b],i)=>{if(!(mask>>i&1)){A[a].push(b);A[b].push(a);}});
  const D=A.map((_,x)=>{const d=Array(n).fill(1000),Q=[x];d[x]=0;for(let i=0;i<Q.length;i++)for(let y of A[Q[i]])if(d[y]===1000){d[y]=d[Q[i]]+1;Q.push(y);}return d});
  return D;
}
function test(){
 let tests=0,graphs=0,win=null;
 for(let n=3;n<=6;n++){
  let all=edgePairs(n);
  for(let m=1;m<1<<all.length;m++){
   if(n===6&&m%7!==0)continue;
   const E=all.filter((_,i)=>m>>i&1),D=mat(n,E);if(D[0].includes(1000))continue;graphs++;
   for(let f=1;f<1<<E.length;f++){
    const k=pc(f);if(k>3||k>=n-1)continue;const D2=mat(n,E,f); tests++;
    for(let s=1;s<1<<n;s++){
     if(pc(s)!==k+2)continue;
     if(all.every(([a,b])=>!(s>>a&1)||!(s>>b&1)||D[a][b]<D2[a][b])){
      win={n,E,f,s,D,D2,graphs,tests};break;
     }
    }
    if(win)return win;
   }
  }
 }
 return {graphs,tests,win};
}

function mk(n,E){return E.map(([a,b])=>[Math.min(a,b),Math.max(a,b)]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);}
function literal(n,E){
 const D=mat(n,E),A=Array.from({length:n},()=>[]);E.forEach(([a,b],i)=>{A[a].push([b,i]);A[b].push([a,i])});
 let all=new Set;
 for(let a=0;a<n;a++){
  function rec(b,S){
   if(b>a&&S&&!A[a].some(([j])=>D[j][b]===D[a][b]+1)&&!A[b].some(([j])=>D[a][j]===D[a][b]+1))all.add(S);
   for(const [j,k] of A[b])if(D[a][j]===D[a][b]+1)rec(j,S|1<<k);
  }rec(a,0);
 }
 return [...all];
}
function cover(paths,cap=1<<27){
 let best=99,nodes=0,winner=0;const seen=new Set;
 function go(m){
  if(++nodes>cap)throw Error('cap');
  if(seen.has(m))return;seen.add(m);
  const c=pc(m);if(c>=best)return;
  const left=paths.filter(x=>!(x&m));
  if(!left.length){best=c;winner=m;return;}
  left.sort((a,b)=>pc(a)-pc(b));let mask=0,g=0;for(let p of left)if(!(p&mask)){mask|=p;g++;}
  if(c+g>=best)return;
  const bits=[];for(let x=left[0];x;x&=x-1){const b=x&-x;bits.push([b,left.filter(y=>y&b).length]);}
  bits.sort((x,y)=>y[1]-x[1]);for(let [z] of bits)go(m|z);
 }
 go(0);assert(paths.every(x=>x&winner)||paths.length===0,'certificate');
 return [best,nodes,winner];
}
function clique(n,E){
 const nb=Array(n).fill(0);for(let [a,b] of E){nb[a]|=1<<b;nb[b]|=1<<a;}
 let k=0;for(let m=1;m<1<<n;m++){let c=pc(m);if(c<=k)continue;if(nb.every((x,i)=>!(m>>i&1)||!(m&(~x)^(1<<i))))k=c;}
 return k;
}
function sig(n,E){
 const nb=Array(n).fill(0);for(let [a,b] of E){nb[a]|=1<<b;nb[b]|=1<<a;}
 let paths=[];
 E.forEach(([a,b],i)=>{if((nb[a]|1<<a)===(nb[b]|1<<b))paths.push(1<<i);else for(let j=0;j<i;j++){
  const t=E[j],dis=t.find(x=>x!==a&&x!==b),end=[a,b].find(x=>!t.includes(x));
  if(dis!==undefined&&end!==undefined&&t.some(x=>x===a||x===b)&&!(nb[dis]>>end&1))paths.push((1<<i)|(1<<j));
 }});
 // Optional internal P3 constraints involving a mandatory edge are redundant.
 return cover(paths)[0];
}
function corona(n,E,H){
 const O=[];let k=n;for(let h of H){O.push(k);k+=h.n;}
 const F=[...E];for(let i=0;i<n;i++){for(let j=0;j<H[i].n;j++)F.push([i,O[i]+j]);for(let [a,b] of H[i].E)F.push([O[i]+a,O[i]+b]);}
 return {n:k,E:F,O};
}
function decomp(n,E,H,G){
 const M=new Map(G.E.map(([a,b],i)=>[a+512*b,i])),bit=(a,b)=>1<<M.get(Math.min(a,b)+512*Math.max(a,b));
 const D=mat(n,E);const A=Array.from({length:n},()=>[]);
 for(let [a,b] of E){A[a].push(b);A[b].push(a);}
 const out=[];
 for(let i=0;i<n;i++){
 let h=H[i],o=G.O[i],nb=Array(h.n).fill(0);for(let [a,b] of h.E){nb[a]|=1<<b;nb[b]|=1<<a;}
 for(let a=0;a<h.n;a++)for(let b=0;b<a;b++){
  if(nb[a]>>b&1){if((nb[a]|1<<a)===(nb[b]|1<<b))out.push(bit(o+a,o+b));}
  else {out.push(bit(i,o+a)|bit(i,o+b));for(let u=0;u<h.n;u++)if((nb[a]&nb[b])>>u&1)out.push(bit(o+a,o+u)|bit(o+u,o+b));}
 }
 for(let j=i+1;j<n;j++){
  function go(x,s){if(x===j){for(let a=0;a<H[i].n;a++)for(let b=0;b<H[j].n;b++)out.push(s|bit(i,G.O[i]+a)|bit(j,G.O[j]+b));return;}
  for(let y of A[x])if(D[y][j]===D[x][j]-1)go(y,s|bit(x,y));}
  go(i,0);
 }
 }
 return [...new Set(out)];
}
function gains(n,E,w){
 const D=mat(n,E),all=edgePairs(n); let best=0,T=Array(1<<n).fill(99);
 for(let f=0;f<1<<E.length;f++){
  const M=mat(n,E,f),k=pc(f), conflicts=Array(n).fill(0);
  for(let [u,v] of all)if(M[u][v]===D[u][v]){conflicts[u]|=1<<v;conflicts[v]|=1<<u;}
  for(let A=0;A<1<<n;A++){
   if(k>=T[A])continue;
   if(conflicts.every((x,i)=>!(A>>i&1)||!(x&A)))T[A]=k;
  }
 }
 for(let A=0;A<1<<n;A++)best=Math.max(best,w.reduce((s,z,i)=>s+z*(A>>i&1),0)-T[A]);
 return [best,T];
}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function run(){
 let c=0,paths=0,nodes=0,hos=0;const n3=[];
 for(let n=1;n<=3;n++){let all=edgePairs(n);for(let m=0;m<1<<all.length;m++)n3.push({n,E:all.filter((_,i)=>m>>i&1)});}
 for(let n=2;n<=4;n++){const all=edgePairs(n);for(let g=0;g<1<<all.length;g++){
  const E=all.filter((_,i)=>g>>i&1);if(mat(n,E)[0].includes(1000))continue;
  const R=n<=3?Array.from({length:n===2?169:120},(_,i)=>Array.from({length:n},(_,j)=>n3[((n===2?Math.floor(i/13**j):i*(j*2+1)+j*5))%n3.length])):Array.from({length:5},(_,i)=>Array.from({length:n},(_,j)=>n3[(i*3+j*5)%n3.length]));
  for(let H of R){
   const G=corona(n,E,H),P=literal(G.n,G.E),Q=decomp(n,E,H,G);
   assert(eq([...P].sort((a,b)=>a-b),[...Q].sort((a,b)=>a-b)),'path list');
   const [exact,z]=cover(P),w=H.map(({n,E})=>clique(n,E)),cost=H.reduce((s,{n,E})=>s+n+sig(n,E),0)-gains(n,E,w)[0];
   assert(cost===exact,'cover');
   c++;paths+=P.length;nodes+=z;hos+=H.length;
  }
 }}
 return {c,paths,nodes,hos};
}

console.log(JSON.stringify({literal:run()}));
console.log(JSON.stringify({cones:(()=>{
let cases=0,pairs=0;
for(let n=1;n<=5;n++){const all=edgePairs(n);for(let m=0;m<1<<all.length;m++){
 const E=all.filter((_,i)=>m>>i&1),H={n,E},G=corona(1,[],[H]),P=literal(G.n,G.E);
 const deg=Array(n).fill(0);for(let [a,b] of E){deg[a]++;deg[b]++;}
 const W=Array.from({length:n},(_,i)=>i).filter(i=>deg[i]<n-1),Q=E.filter(([a,b])=>W.includes(a)&&W.includes(b)).map(([a,b])=>[W.indexOf(a),W.indexOf(b)]);
 const exp=n+sig(n,E)-clique(W.length,Q);
 assert(exp===cover(P)[0],'cone');cases++;pairs+=P.length;
}}
return {cases,pairs};
})()}));
console.log(JSON.stringify({special:(()=>{
function blockDP(n,blocks,w){
 const B=blocks,via=Array.from({length:n},()=>[]);B.forEach((v,i)=>v.forEach(x=>via[x].push(i)));
 function at(u,parent){
 const r=via[u].filter(j=>j!==parent).map(j=>block(j,u));
 const z=r.reduce((s,x)=>s+x[0],0);
 return [z,z+Math.max(w[u],...r.map(([a,b])=>b-a))];
 }
 function block(j,v){
 const ch=B[j].filter(u=>u!==v).map(u=>at(u,j)),p=ch.map(([a,b])=>b-a).sort((a,b)=>b-a);
 let s=ch.reduce((x,v)=>x+v[0],0),lo=s,hi=-Infinity;
 for(let k=1;k<=p.length;k++){s+=p[k-1];lo=Math.max(lo,s-k*(k-1)/2-k);hi=Math.max(hi,s-k*(k-1)/2);}
 return [lo,hi];
 }
 return Math.max(...at(0,-1));
}
function mp(parts){let owner=parts.flatMap((p,i)=>Array(p).fill(i));return edgePairs(owner.length).filter(([a,b])=>owner[a]!==owner[b]);}
function sigmaMP(parts){return parts.reduce((s,a,i)=>s+parts.slice(0,i).reduce((u,b)=>u+a*b-((a===1&&b===1)?0:Math.min(a,b)),0),0);}
function tauMP(parts,a){
 let z=0;for(let i=0;i<parts.length;i++){
 for(let j=0;j<i;j++)z+=a[i]*a[j];
 z+=(parts[i]-a[i])*a.reduce((s,k,j)=>s+(i!==j?Math.max(0,k-1):0),0);
 }
 return z;
}
function choices(sets,f,pre=[]){if(!sets.length)return f(pre);for(let z of sets[0])choices(sets.slice(1),f,[...pre,z]);}
let seed=19831;const rng=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296};
let block=0,mpstates=0,mpCheck=0,sg=0,trianglefree=0;
for(let trial=0;trial<74;trial++){
 let n=1,B=[],E=[];const limit=2+(trial%6);
 while(n<limit){const size=Math.min(limit-n,1+Math.floor(3*rng())),u=Math.floor(n*rng()),a=[u];for(let j=0;j<size;j++)a.push(n++);B.push(a);for(let i=0;i<a.length;i++)for(let j=0;j<i;j++)E.push([a[i],a[j]]);}
 if(E.length>12)continue;
 const weights=Array.from({length:n},()=>1+Math.floor(rng()*6));
 const d=blockDP(n,B,weights),[z,T]=gains(n,E,weights);assert(d===z,'block value');assert(T.every((v,i)=>v>=pc(i)-1),'block lower');block++;
}
for(let r=1;r<=5;r++)for(let n=1;n<=10;n++){
 function go(a,next,left){
  if(a.length===r){
   if(left!==0)return;
   if(n<=8&&mp(a).length<=20){assert(sig(n,mp(a))===sigmaMP(a),'attach MP');sg++;}
   if(r<2)return;
   if(n<=6&&mp(a).length<=12){const E=mp(a),[v,T]=gains(n,E,Array(n).fill(1));for(let A=0;A<(1<<n);A++){
    const L=[];let j=0;for(let s of a){let k=0;while(s--)k+=A>>j++&1;L.push(k);}
    assert(T[A]===tauMP(a,L),'tau MP '+[a,L,T[A],tauMP(a,L)].join('/'));mpstates++;
   }}
   for(let w=1;w<=6;w++){
    let u=-Infinity,v=-Infinity;const fn=b=>w*b.reduce((x,y)=>x+y,0)-tauMP(a,b);
    choices(a.map(x=>Array.from({length:x+1},(_,j)=>j)),a=>u=Math.max(u,fn(a)));
    choices(a.map(x=>[...new Set([0,1,x])]),a=>v=Math.max(v,fn(a)));
    assert(u===v,'corners');mpCheck++;
   }
   return;
  }
  for(let j=next;j<=left;j++)go([...a,j],j,left-j);
 }go([],1,n);
}
for(let n=1;n<=6;n++){
 const Es=edgePairs(n);
 for(let m=0;m<1<<Es.length;m++){
  const E=Es.filter((_,i)=>m>>i&1),V=Array(n).fill(0);
  for(let [a,b] of E){V[a]|=1<<b;V[b]|=1<<a;}
  if(E.some(([a,b])=>V[a]&V[b]))continue;
  const F=E.filter(([a,b])=>pc(V[a])!==1||pc(V[b])!==1);
  function mt(i,V){if(i===F.length)return 0;let z=mt(i+1,V);const [a,b]=F[i],t=(1<<a)|(1<<b);if(!(V&t))z=Math.max(z,1+mt(i+1,V|t));return z}
  assert(sig(n,E)===E.length-mt(0,0),'matching');trianglefree++;
 }
}
return {block,mpstates,mpCheck,sg,trianglefree};
})()}));
console.log(JSON.stringify({hindex:(()=>{
function blockDP(n,blocks,w){
 const B=blocks,via=Array.from({length:n},()=>[]);B.forEach((v,i)=>v.forEach(x=>via[x].push(i)));
 function at(u,parent){
 const r=via[u].filter(j=>j!==parent).map(j=>block(j,u));
 const z=r.reduce((s,x)=>s+x[0],0);
 return [z,z+Math.max(w[u],...r.map(([a,b])=>b-a))];
 }
 function block(j,v){
 const ch=B[j].filter(u=>u!==v).map(u=>at(u,j)),p=ch.map(([a,b])=>b-a).sort((a,b)=>b-a);
 let s=ch.reduce((x,v)=>x+v[0],0),lo=s,hi=-Infinity;
 for(let k=1;k<=p.length;k++){s+=p[k-1];lo=Math.max(lo,s-k*(k-1)/2-k);hi=Math.max(hi,s-k*(k-1)/2);}
 return [lo,hi];
 }
 return Math.max(...at(0,-1));
}
function mp(parts){let owner=parts.flatMap((p,i)=>Array(p).fill(i));return edgePairs(owner.length).filter(([a,b])=>owner[a]!==owner[b]);}
function sigmaMP(parts){return parts.reduce((s,a,i)=>s+parts.slice(0,i).reduce((u,b)=>u+a*b-((a===1&&b===1)?0:Math.min(a,b)),0),0);}
function tauMP(parts,a){
 let z=0;for(let i=0;i<parts.length;i++){
 for(let j=0;j<i;j++)z+=a[i]*a[j];
 z+=(parts[i]-a[i])*a.reduce((s,k,j)=>s+(i!==j?Math.max(0,k-1):0),0);
 }
 return z;
}
function choices(sets,f,pre=[]){if(!sets.length)return f(pre);for(let z of sets[0])choices(sets.slice(1),f,[...pre,z]);}

function hDP(n,blocks,w){
 const B=blocks,via=Array.from({length:n},()=>[]);B.forEach((v,i)=>v.forEach(x=>via[x].push(i)));let extra=0;
 function at(u,parent){
  let ans=w[u];
  for(let bi of via[u])if(bi!==parent){
   const b=B[bi].filter(x=>x!==u).map(x=>at(x,bi)).sort((a,b)=>b-a);
   let k=0;
   while(k<b.length&&b[k]>=k+1){extra+=b[k]-(k+1);k++;}
   ans=Math.max(ans,k);
  }
  return ans;
 }
 const r=at(0,-1);return r+extra;
}
let seedh=191908;const rh=()=>{seedh^=seedh<<13;seedh^=seedh>>>17;seedh^=seedh<<5;return(seedh>>>0)/4294967296};
let hc=0,rc=0,monotone=0;
for(let z=0;z<405;z++){
 let n=1,B=[],lim=2+z%99;
 while(n<lim){const k=Math.min(lim-n,1+Math.floor(rh()*10)),u=Math.floor(rh()*n),q=[u];for(let j=0;j<k;j++)q.push(n++);B.push(q);}
 const w=Array.from({length:n},()=>1+Math.floor(10*rh()));
 assert(hDP(n,B,w)===blockDP(n,B,w),'h transformation');hc++;
 for(let w of [1,2,3,7,10]){
  const real=blockDP(n,B,Array(n).fill(w)), f=w+B.reduce((s,b)=>{let h=Math.min(w,b.length-1);return s+h*w-h*(h+1)/2;},0);
  assert(real===f,'homogeneous');rc++;
 }
 const deg=Array(n).fill(0);for(const q of B)for(const x of q)deg[x]+=q.length-1;
 const big=deg.map(d=>d+Math.floor(rh()*7)),m=B.reduce((s,q)=>s+q.length*(q.length-1)/2,0);
 assert(hDP(n,B,big)===big.reduce((a,b)=>a+b,0)-m,'high omega');monotone++;
}
return {hc,rc,monotone};
})()}));
console.log(JSON.stringify({unrestrictedFinite:test()}));
