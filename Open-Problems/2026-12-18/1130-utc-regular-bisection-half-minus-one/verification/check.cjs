const literal=(maxn)=>{
const cnt=x=>{let n=0;for(;x;x&=x-1)n++;return n}, hist={},wit={};
for(let n=2;n<=maxn;n++){
const k=n>>1,pairs=Array.from({length:k},(_,p)=>[2*p,2*p+1]),E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
const num=1<<E.length, H={graphs:0,cert:0,opt:0,evenBoundary:0,oddBoundary:0,identities:0};const N=Array(n).fill(0);
const Q=Array.from({length:1<<k},(_,s)=>pairs.reduce((m,[i,j],p)=>m|1<<((s>>p&1)?i:j),0));if(n%2)Q.push(...Q.slice().map(x=>x|1<<(n-1)));
for(let g=0;g<num;g++){
 N.fill(0);for(let x=g;x;x&=x-1){const [i,j]=E[31-Math.clz32(x&-x)];N[i]|=1<<j;N[j]|=1<<i;}
 const d=N.map(cnt);if(!d.every(x=>x===d[0]))continue;H.graphs++;
 const Z=pairs.map(([u,v])=>{const m=N[u]>>v&1,U=(1<<u)|(1<<v);return [m,pairs.filter(([x])=>x!==u).reduce((a,[x,y])=>a+Math.abs(cnt(N[x]&U)-cnt(N[y]&U)),(n%2)?cnt(N[n-1]&U):0)];});
 const good=Z.every(([m,w])=>w<2*m+(d[0]%2?6:8));if(good)H.cert++;
 let best=-1, masks=[];
 for(const q of Q){let x=N.map((m,i)=>cnt((q>>i&1)?m&~q:m&q)),c=x.reduce((a,b)=>a+b,0);
 if(c>best){best=c;masks=[];}if(c===best)masks.push([q,x]);}
 for(const [q,x] of masks){H.opt++;
 for(let p=0;p<k;p++){const [u,v]=pairs[p],[m,w]=Z[p];
 if(x[u]+x[v]<d[0]+m||2*Math.abs(x[u]-x[v])>w)throw Error('bound');
 for(const a of [u,v])if(x[a]<Math.floor((d[0]-1)/2)){
  if(good)throw Error('certificate');
  const key=[d[0]%2,m,w-2*m,x[a]-Math.floor((d[0]-1)/2)].join(',');
  if(w===2*m+(d[0]%2?6:8)){H[d[0]%2?'oddBoundary':'evenBoundary']++;wit[key]??={n,g,q,x,N:N.slice(),d:d[0],Z};}
 }
 }
 if(n%2&&2*x[n-1]<d[0])throw Error('singleton');
 }
}
hist[n]=H;
}return {hist,wit};};
const random=(samples,mode)=>{
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};let seed=202612181137+mode;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%n;}
const witnesses={}, audit={graphs:0,local:0,verified:0,cert:0,identity:0,badGlobal:0};
function run(n,d){
 let N=Array(n).fill(0),E=[];const put=(i,j)=>{if(N[i]>>j&1)return;N[i]|=1<<j;N[j]|=1<<i;E.push([i,j]);};for(let i=0;i<n;i++)for(let j=1;j<=d/2;j++)put(i,(i+j)%n);if(d%2)for(let i=0;i<n/2;i++)put(i,i+n/2);
 for(let z=0;z<n*d*2;z++){const i=rand(E.length),j=rand(E.length);if(i===j)continue;let [a,b]=E[i],[c,e]=E[j];if(rand(7)%2)[c,e]=[e,c];if(new Set([a,b,c,e]).size!==4||N[a]>>e&1||N[c]>>b&1)continue;N[a]^=1<<b;N[b]^=1<<a;N[c]^=1<<e;N[e]^=1<<c;N[a]|=1<<e;N[e]|=1<<a;N[b]|=1<<c;N[c]|=1<<b;E[i]=[a,e];E[j]=[c,b];}
 if(!N.every(m=>pc(m)===d))throw Error('invalid graph');
 const k=n>>1, P=Array.from({length:k},(_,a)=>[2*a,2*a+1]);
 const W=P.map(([a,b],p)=>{const u=(1<<a)|(1<<b), T=N.map(x=>pc(x&u));return [N[a]>>b&1,P.reduce((v,[a,b],q)=>v+(q!==p?Math.abs(T[a]-T[b]):0),n%2?T[n-1]:0),T]});
 let C=2**n-1;const bdeg=(m,i)=>pc((m>>i&1)?N[i]&~m:N[i]&m);
 const count=z=>N.reduce((a,b,i)=>a+bdeg(z,i),0);
 let states=[],cert=W.every(([m,w])=>w<2*m+(d%2?6:8));audit.graphs++;audit.cert+=cert;
 if(mode===0){for(let repeat=0;repeat<4;repeat++){
 let s=P.reduce((x,[a,b])=>x|1<<(rand(97)%2?a:b),n%2?rand(97)%2<<(n-1):0);
 for(let i=0;i<n*n;i++){let go=false;for(let j=0;j<k+n%2;j++){let p=(j+repeat)% (k+n%2),t=(p===k?1<<(n-1):3<<(2*p));
 if(count(s^t)>count(s)){s^=t;go=true;break;}}if(!go)break;}
 states.push(s);
 }}else{let best=-1;for(let undo=0;undo<(1<<(k+n%2));undo++){let s=P.reduce((x,[a,b],i)=>x|1<<(undo>>i&1?a:b),(n%2)?(undo>>k&1)<<(n-1):0),c=count(s);if(c>best){states=[];best=c;}if(c===best)states.push(s);}}
 for(const z of states){let x=N.map((_,i)=>bdeg(z,i));audit.local++;if(!P.every(([a,b],p)=>2*d-2*(x[a]+x[b])+2*W[p][0]<=0))throw Error('not local');
 for(const [p,[a,b]] of P.entries()){
  const [m,w,T]=W[p],lo=Math.min(x[a],x[b]);let exact=0;T.forEach((v,i)=>{if(i!==a&&i!==b) exact+=v*(((z>>i&1)^(z>>a&1))?1:-1);});
  if(exact!==2*(x[a]-x[b])||Math.abs(exact)>w)throw Error('identity');audit.identity++;
  if(lo>=Math.floor((d-1)/2))continue;
  if(cert)throw Error('contradicts sufficient condition');audit.badGlobal++;
  const key=[d%2,m,w-2*m].join(',');if(w-2*m!==(d%2?6:8))continue;
  witnesses[key]??={n,d,z,N: N.slice(),cross:x,p,m,w,obj:count(z)/2};
 }
 if(n%2&&2*x[n-1]<d)throw Error('single');
 }
}
for(let i=0;i<samples;i++){let n=[10,12,14,16,18,20,11,13,15,17,19][i%11],d=3+Math.floor(i/11)%(n-4);if(n%2&&d%2)d++;run(n,d);}
return {witnesses,audit};};
const phases=(N,Q)=>{
const n=N.length,k=n>>1,pc=x=>{let n=0;for(;x;x&=x-1)n++;return n}, d=N.map(pc),p=i=>i>>1;
const Z=Array.from({length:k},(_,q)=>[2*q,2*q+1]);if(n%2)Z.push([n-1]);
const H=Z.map(()=>[]),edges=[];
for(let i=0;i<Z.length;i++)for(let j=i+1;j<Z.length;j++){
 let z=0;for(let a=0;a<Z[i].length;a++)for(let b=0;b<Z[j].length;b++)z+=((N[Z[i][a]]>>Z[j][b])&1)*(a===b?1:-1);
 if(z){H[i].push(j);H[j].push(i);edges.push([i,j,z]);}
}
const C=[], where=Array(Z.length).fill(-1);
for(let a=0;a<H.length;a++)if(where[a]<0){let L=[a];where[a]=C.length;for(let q=0;q<L.length;q++)for(const j of H[L[q]])if(where[j]<0){where[j]=C.length;L.push(j);}C.push(L.flatMap(i=>Z[i]));}
const signs=N.map((_,i)=>(Q>>i&1)?1:-1), ts=(K,i)=>2*pc(K>>i&1?N[i]&~K:N[i]&K)-d[i];
function signBad(t,i){return t< (d[i]%2?-1:-2);}
let S=Array.from({length:k},(_,p)=>ts(Q,2*p)+ts(Q,2*p+1)), E0=N.reduce((s,_,i)=>s+ts(Q,i),0), W=[], orbit=[];
for(let a=0;a<k;a++){
 const u=2*a,v=u+1, U=(1<<u)|(1<<v),c=where[a],A=C.map(L=>-signs[u]*L.filter(i=>i!==u&&i!==v).reduce((z,j)=>z+signs[j]*pc(N[j]&U),0));W.push(A);
 let total=new Map([[A[c],1n]]);
 for(let p=0;p<C.length;p++)if(p!==c){let z=new Map();for(let [v,w] of total)for(let s of [-1,1])z.set(v+s*A[p],(z.get(v+s*A[p])??0n)+w);total=z;}
 const r=[...total].reduce((u,[z,c])=>u+(signBad((S[a]+z)/2,2*a)||signBad((S[a]-z)/2,2*a+1)?c:0n),0n);orbit.push(2n*r);
}
if(C.length>14)return null;
let literal=Array(k).fill(0), survive=0;
for(let m=0;m<(1<<C.length);m++){
 const K=C.reduce((q,A,j)=>m>>j&1?q^A.reduce((p,v)=>p|1<<v,0):q,Q),T=N.map((_,i)=>ts(K,i));
 if(E0!==T.reduce((s,t)=>s+t,0))throw Error('cut invariance'); if(n%2&&T[n-1]!==ts(Q,n-1))throw Error('singleton invariance');
 let bad=false;
 for(let i=0;i<k;i++){
 let D=W[i].reduce((z,a,j)=>z+a*(((m>>j&1)^(m>>where[i]&1))?-1:1),0);
 if(D!==T[2*i]-T[2*i+1]||T[2*i]+T[2*i+1]!==S[i])throw Error('phase identity');
 if(signBad(T[2*i],2*i)||signBad(T[2*i+1],2*i+1)){literal[i]++;bad=true;}
 }
 if(!bad&&(!(n%2)||!signBad(T[n-1],n-1)))survive++;
}
if(orbit.some((x,i)=>x!==BigInt(literal[i])))throw Error('convolution');
return {C: C.length,edges:edges.length,literal,den:1<<C.length,sum:literal.reduce((a,b)=>a+b,0),survive};
};
const minimumOne=(N)=>{
const n=N.length, adj=(u,v)=>!!(N[u]>>v&1), V=[...N.keys()], mat=Array(n).fill(-1);
function tryAug(u, seen){for(const v of V)if(adj(u,v)&&!seen[v]){seen[v]=true;if(mat[v]<0||tryAug(mat[v],seen)){mat[v]=u;return true;}}return false;}
for(const u of V)if(!tryAug(u,[]))return null;
let cycles=[], seen=new Set;
for(const u of V)if(!seen.has(u)){let c=[];for(let w=u;!seen.has(w);w=mat[w]){seen.add(w);c.push(w);}cycles.push(c);}
function solve(C){
 let E=[],T=[];
 for(const v of C){let i=0;if(v.length%2){T.push(v.slice(0,3));i=3;}for(;i<v.length;i+=2)E.push(v.slice(i,i+2));}
 const e=E.length,t=T.length, choose=(x,y)=>E.slice(0,x).concat(T.slice(0,y)).flat(), eNeighbor=(u,L)=>L.some(v=>adj(u,v));
 if(t%2){
  if(e%2)return choose((e+1)/2,(t-1)/2);
  if(e)return choose((e-2)/2,(t+1)/2);
  for(let i=0;i<t;i++)for(let j=0;j<t;j++)if(i!==j)for(let v of T[i])if(eNeighbor(v,T[j]))return [...T[j],v,...T.filter((_,a)=>a!==i&&a!==j).slice(0,(t-3)/2).flat()];
  return false;
 }
 if(e%2===0)return choose(e/2,t/2);
 if(e>=3&&t>=2)return choose((e-3)/2,t/2+1);
 if(t===0){
  for(let i=0;i<e;i++){let [u,v]=E[i];for(let j=0;j<e;j++)for(let h=0;h<e;h++)if(i!==j&&i!==h&&j!==h&&eNeighbor(u,E[j])&&eNeighbor(v,E[h]))return [u,...E[j],...E.filter((_,a)=>a!==i&&a!==j&&a!==h).slice(0,(e-3)/2).flat()];}
  throw Error('odd number of pairs with no two distinct neighboring pairs');
 }
 const [u,v]=E[0]; 
 for(let i=0;i<t;i++)for(let j=0;j<t;j++)if(i!==j&&eNeighbor(u,T[i])&&eNeighbor(v,T[j]))return [u,...T[i],...T.filter((_,a)=>a!==i&&a!==j).slice(0,(t-2)/2).flat()];
 const i=T.findIndex(A=>eNeighbor(u,A));if(i<0||T.some((A,j)=>j!==i&&(eNeighbor(u,A)||eNeighbor(v,A))))throw Error('single common triple');
 for(let j=0;j<t;j++)if(j!==i)for(let a of T[i])if(eNeighbor(a,T[j]))return [a,...T[j],...T.filter((_,k)=>k!==i&&k!==j).slice(0,(t-2)/2).flat()];
 const core=new Set([u,v,...T[i]]), remain=C.filter(A=>A.every(x=>!core.has(x)));
 const k=solve(remain);if(k===false)return false;
 if(k.length!==Math.floor((2+3*t-5)/2))throw Error('wrong floor');
 return [...k,...T[i]];
}
return solve(cycles);
};
const assert=require('node:assert/strict');
const q=literal(7), a=random(4000,0), b=random(390,1);assert.equal(q.hist[7].graphs,932);assert.equal(a.audit.identity,116360);assert.equal(b.audit.identity,62168);
function macro(r){let N=Array(4*r).fill(0);for(let i=0;i<r;i++)for(let j=0;j<r;j++){let v=2*(r+j)+(i>=r/2);for(let u of [2*i,2*i+1]){N[u]|=1<<v;N[v]|=1<<u;}}return N;}
for(const r of [2,4,6]){const A=macro(r),m=A.reduce((s,_,i)=>s|(i%2?0:1<<i),0);assert.equal(phases(A,m).survive,({2:16,4:224,6:3200})[r]);}
function CU(L){const A=Array(L.reduce((a,b)=>a+b,0)).fill(0);let w=0;for(const l of L){for(let i=0;i<l;i++){let u=w+i,v=w+(i+1)%l;A[u]|=1<<v;A[v]|=1<<u;}w+=l;}return A;}
for(const [L,ok] of [[[3],false],[[3,3],true],[[3,3,3],false],[[3,5],false],[[3,3,5],true],[[3,3,3,5],false],[[3,5,5],true],[[4,4,4],true],[[6],true]]){const N=CU(L),x=minimumOne(N);assert.equal(Boolean(x),ok);if(x){const m=x.reduce((a,i)=>a|1<<i,0);assert.equal(x.length,N.length>>1);assert.ok(N.every((d,i)=>d&((m>>i&1)?m:~m)));}}
console.log('pair flip, signed phase and minimum-one regression checks passed');
