const assert=(x,m)=>{if(!x)throw Error(m)};
let rng=554917343;
const rnd=n=>{rng=(Math.imul(rng,1664525)+1013904223)|0;return (rng>>>0)%n;};
const row=n=>Array.from({length:n},(_,i)=>i);
const pc=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
function mixedProof(M,reds,blues,R=row(M.length),C=row(M[0].length)){
 for(const i of R)for(const j of C)if(!M[i][j]){
  if(blues!==1)throw Error('one blue required');
  const R1=R.filter(x=>x!==i),C1=C.filter(x=>x!==j);
  for(const a of R1)for(const b of C1)if(M[a][b]){
   if(reds===1)return [[i,j],[a,b]];
   for(const c of R1)for(const d of C1)if(c!==a&&d!==b&&M[c][d])return [[i,j],[a,b],[c,d]];
  }
 }
}
let matrixCount=0,eligibleMixed=0,mixedReverse=0;
for(const [r,c] of [[3,3],[3,4],[3,5],[4,4]])for(let mask=0;mask<2**(r*c);mask++){
 ++matrixCount;
 const M=row(r).map(i=>row(c).map(j=>(mask>>(i*c+j))&1));
 if(M.every(a=>a.reduce((s,x)=>s+x,0)>=2)&&row(c).every(j=>M.filter(a=>!a[j]).length>=2)){
  eligibleMixed++;assert(mixedProof(M,2,1),'2:1 matching');
  const T=row(c).map(j=>row(r).map(i=>1-M[i][j]));
  mixedReverse++;assert(mixedProof(T,2,1),'reverse 2:1 matching');
 }
}
function graph(s,ac,bd){
 const V=s.map((m,i)=>row(m).map(x=>x+s.slice(0,i).reduce((a,b)=>a+b,0))),n=s.reduce((a,b)=>a+b);
 const E=Array.from({length:n},()=>new Uint8Array(n));
 for(let k=0;k<4;k++)for(const a of V[k])for(const b of V[(k+1)%4])E[a][b]=1;
 for(const [k,M] of [[0,ac],[1,bd]])for(let i=0;i<s[k];i++)for(let j=0;j<s[k+2];j++){
  const a=V[k][i],b=V[k+2][j];E[M[i][j]?a:b][M[i][j]?b:a]=1;
 }
 return {V,E};
}
const minOut=E=>Math.min(...E.map(v=>v.reduce((a,b)=>a+b,0)));
function pack(edges,k,used=0n,at=0){
 if(!k)return [];
 for(let i=at;i<edges.length;i++){
  const [bit,C]=edges[i];
  if(bit&used)continue;
  const tail=pack(edges,k-1,used|bit,i+1);
  if(tail)return [C,...tail];
 }
}
function exactSmall(E,k){
 const edges=new Map;
 for(let a=0;a<E.length;a++)for(let b=a+1;b<E.length;b++)if(E[a][b])
 for(let c=a+1;c<E.length;c++)if(c!==b&&E[b][c]){
  if(E[c][a])edges.set((1n<<BigInt(a))|(1n<<BigInt(b))|(1n<<BigInt(c)),[a,b,c]);
  for(let d=a+1;d<E.length;d++)if(d!==b&&d!==c&&E[c][d]&&E[d][a])
   edges.set((1n<<BigInt(a))|(1n<<BigInt(b))|(1n<<BigInt(c))|(1n<<BigInt(d)),[a,b,c,d]);
 }
 return pack([...edges],k);
}
function certificate(E,C,k){
 assert(C&&C.length===k,'count');const used=new Set;
 for(const z of C){assert(z.length===3||z.length===4,'length');
  for(let i=0;i<z.length;i++){assert(!used.has(z[i])&&E[z[i]][z[(i+1)%z.length]],'invalid arc or collision');used.add(z[i]);}
 }
}
let small=0,smallQualified=0,witnessK2=0;
for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let c=1;c<=3;c++)for(let d=1;d<=3;d++){
 const n=a+b+c+d;if(n>9)continue;
 for(let x=0;x<(1<<(a*c));x++)for(let y=0;y<(1<<(b*d));y++){
  const {E}=graph([a,b,c,d],row(a).map(i=>row(c).map(j=>(x>>(i*c+j))&1)),row(b).map(i=>row(d).map(j=>(y>>(i*d+j))&1)));
  ++small;const md=minOut(E);
  if(md>=4){certificate(E,exactSmall(E,3),3);smallQualified++;}
  if(md>=2&&n===6&&!exactSmall(E,2))witnessK2++;
 }
}
const counts={};
function construct(V,E,k){
 const out=[],s=V.map(v=>v.length);
 if(s.every(z=>z>=k)){
  for(let i=0;i<k;i++)out.push(V.map(L=>L[i]));
  return ['balanced',out];
 }
 const at=s.indexOf(Math.min(...s)), W=row(4).map(i=>V[(at+i)%4].slice());
 const [A,B,C,D]=W,tot=()=>out.length, take=(l,v)=>{l.splice(l.indexOf(v),1);return v;};
 function tri(f){
  for(const b of B)for(const d of D)if(f?E[d][b]:E[b][d]){
   take(B,b);take(D,d);out.push(f?[b,C.shift(),d]:[d,A.shift(),b]);return;
  }
  throw Error('greedy triangle');
 }
 function base(){out.push(W.map(x=>x.shift()));}
 function bip(t){
  if(!t)return;
  const es=[];
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++)
   for(let h=0;h<D.length;h++)for(let q=h+1;q<D.length;q++){
    let a=B[i],b=B[j],c=D[h],d=D[q];
    if(E[a][c]&&E[c][b]&&E[b][d]&&E[d][a])es.push([(1n<<BigInt(a))|(1n<<BigInt(b))|(1n<<BigInt(c))|(1n<<BigInt(d)),[a,c,b,d]]);
    if(E[a][d]&&E[d][b]&&E[b][c]&&E[c][a])es.push([(1n<<BigInt(a))|(1n<<BigInt(b))|(1n<<BigInt(c))|(1n<<BigInt(d)),[a,d,b,c]]);
   }
  const p=pack(es,t);assert(p,'bipartite theorem replay');out.push(...p);
 }
 if(B.length<k){
  let x=A[0],z=C.find(z=>E[x][z]);
  assert(z!==undefined,'adjacent A,B');take(A,x);take(C,z);out.push([x,z,D.shift()]);
  while(tot()<k)tri(true);
  return ['adjacent',out];
 }
 if(D.length<k){
  while(D.length)tri(true);
  out.push([A.shift(),B.shift(),C.shift()]);
  return ['adjacentReverse',out];
 }
 const a=A.length,c=C.length;
 if(c>=k){for(let i=0;i<k-a;i++)tri(true);for(let i=0;i<a;i++)base();return ['largeOpposite',out];}
 const t=k-c;
 
 const z=t===1?k-3:c-1;
 const m=Math.min(a-1,z);
 for(let i=0;i<z-m;i++)tri(true);
 for(let i=0;i<m;i++)base();
 const f=t===1?2:1;
 const M=D.map(d=>B.map(b=>E[d][b]));
 const match=mixedProof(M,f,1);assert(match,'mixed matching');
 const chosen=match.map(([i,j])=>[D[i],B[j],M[i][j]]);
 for(const [d,b,dir] of chosen){take(B,b);take(D,d);out.push(dir?[b,C.shift(),d]:[d,A.shift(),b]);}
 if(t>=2)bip(t-1);
 return [t===1?'repair1':t===2?'repair2':'reserveAndReduce',out];
}
function block(r,c,j){
 const R=row(r), C=row(c);
 return R.map(i=>C.map(x=>((x+Math.floor(i*c/r))%c)<j?1:0));
}
let eligible=0,controls=0;
for(let k=3;k<=8;k++)for(let tr=0;tr<80;tr++)for(let a=1;a<=k;a++)for(const c of [Math.max(a,k-3),Math.max(a,k-2),Math.max(a,k-1),k]){
 const b=2*(2*k-2-a)+4,d=b;
 const need=2*k-2-c;
 const AC=row(a).map(()=>row(c).map(()=>((rnd(97)+tr)%2)));
 const BD=block(b,d,Math.max(0,need)+rnd(3));
 // independent swaps and individual flips only when they leave the cross out-degree requirement intact
 const bv=BD.map(z=>z.reduce((s,x)=>s+x,0)),dv=row(d).map(j=>BD.filter(z=>!z[j]).length);
 for(let h=0;h<20;h++){
  let i=rnd(b),j=rnd(d),x=BD[i][j];if((x&&bv[i]>2*k-2-c)||(!x&&dv[j]>2*k-2-a)){BD[i][j]=1-x;bv[i]+=1-2*x;dv[j]+=2*x-1;}
 }
 const {V,E}=graph([a,b,c,d],AC,BD);
 ++controls;if(minOut(E)<2*k-2)continue;
 const [tag,C]=construct(V,E,k);certificate(E,C,k);eligible++;counts[tag]=(counts[tag]||0)+1;
}
for(let k=3;k<=20;k++)for(const z of [[k-1,k-1,2*k,2*k],[k-1,2*k,2*k,k-1]]){
 let [a,b,c,d]=z;
 const ac=row(a).map(()=>row(c).map((_,i)=>z[1]===k-1?+(i<k-1):0));
 const bd=row(b).map((_,i)=>row(d).map((_,j)=>z[1]===k-1?0:0));
 const {V,E}=graph(z,ac,bd);
 if(minOut(E)<2*k-2)continue;
 const [tag,C]=construct(V,E,k);certificate(E,C,k);eligible++;counts[tag]=(counts[tag]||0)+1;
}
let skinny=0;
for(let t=3;t<=5;t++) {
 const k=t+1,b=2*t,d=b*(2*t-1);
 const {V,E}=graph([1,b,1,d],[[0]],row(b).map(i=>row(d).map(j=>+(Math.floor(j/(2*t-1))===i))));
 assert(minOut(E)===2*k-2,'skinny degree');
 const [tag,C]=construct(V,E,k);certificate(E,C,k);assert(tag==='reserveAndReduce','skinny mode');skinny++;
}
const tight=graph([2,2,2,2],[[1,0],[0,1]],[[1,0],[0,1]]).E;
assert(minOut(tight)===3&&tight.length===8&&!exactSmall(tight,3),'k=3 tight');
console.log({skinny,matrixCount,eligibleMixed,mixedReverse,small,smallQualified,witnessK2,largeGenerated:controls,eligible,counts});