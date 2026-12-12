"use strict";
// Node.js. The two exact transforms have independent orbit/template construction.

function pop(x){let c=0;while(x){x&=x-1;c++;}return c;}
function G32(){
 const F=[1,10,7,14],A=[0,1,5,7,8,11],C=Array.from({length:32},()=>Array(32).fill(0));
 const phi=x=>F.reduce((s,f,i)=>s^(x>>i&1?f:0),0);
 for(let i=0;i<32;i++)for(let j=i+1;j<32;j++){
  const w=(i^j)<16?+(pop(i^j)<=2):+A.includes(phi(i)^(j&15));
  C[i][j]=C[j][i]=w;
 }return C;
}
function Q(C){
 const P=[],n=C.length;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
 const x=C[a][b],y=C[a][c],z=C[a][d],t=C[b][c],u=C[b][d],v=C[c][d];if(x+y+z+t+u+v!==3)continue;
 const X=x+y+z,Y=x+t+u,Z=y+t+v,W=z+u+v;
 if(X&&Y&&Z&&W&&X<3&&Y<3&&Z<3&&W<3)P.push([a,b,c,d]);}return P;
}
function counts(P,n){
 const G=Array(n).fill(0),H=G.map(()=>G.slice()),L=G.map(()=>G.map(()=>G.slice()));
 for(const t of P)for(const i of t){G[i]++;for(const j of t)if(i!==j){H[i][j]++;for(const k of t)if(k!==i&&k!==j)L[i][j][k]++;}}
 return {G,H,L};
}
function rational(P,w){
 const B=w.map(BigInt);let d=0n,e=0n;for(const x of B){d+=x;e+=x**4n;}let s=0n;for(const [a,b,c,d] of P)s+=B[a]*B[b]*B[c]*B[d];
 const t=24n*s,u=d**4n-e;return [t,u,32767n*t-6600n*u].map(String);
}
function popcnt2(x){return pop(x);}
const aMask=(a)=>a.reduce((s,x)=>s|(1<<x),0);
const F=[1,10,7,14], A=[0,1,5,7,8,11], phi=x=>F.reduce((s,f,i)=>s^(x>>i&1?f:0),0);
const U=Array.from({length:15},(_,i)=>i+1).filter(x=>pop(x)<=2);
const init=[aMask(U.map(phi)),aMask(U),aMask(A)];
function stepMat(m){
 const C=Array.from({length:32},()=>Array(32).fill(0));
 for(let x=0;x<32;x++)for(let y=x+1;y<32;y++){let k=(x^y)&15,b=(x^y)<16?x>>4:2;C[x][y]=C[y][x]=m[b]>>k&1;}
 return C;
}
const isP=new Uint8Array(64);for(let z=0;z<64;z++)if(pop(z)===3){
 const a=pop(z&7),b=pop(z&25),c=pop(z&42),d=pop(z&52);
 if([a,b,c,d].every(x=>x>0&&x<3))isP[z]=1;
}
const eidx=(x,y)=>(((x^y)<16?x>>4:2)<<4)+((x^y)&15);
const types=new Map(),layers=new Map();
for(let a=0;a<32;a++)for(let b=a+1;b<32;b++)for(let c=b+1;c<32;c++)for(let d=c+1;d<32;d++){
 const S=[eidx(a,b),eidx(a,c),eidx(a,d),eidx(b,c),eidx(b,d),eidx(c,d)], k=S.join();
 const w=(a<16)+(b<16)+(c<16)+(d<16);if(types.has(k))types.get(k)[6]++;else types.set(k,[...S,1]);const key=k+':'+w;if(layers.has(key))layers.get(key)[6]++;else layers.set(key,[...S,1,w]);
}
const T=Array.from(types.values()),Tby=Array.from({length:5},(_,i)=>[...layers.values()].filter(t=>t[7]===i));
const W=Array.from({length:48},(_,i)=>i).filter(i=>i!==0&&i!==16);
const B=W.map((_,z)=>T.flatMap((t,i)=>t.slice(0,6).includes(W[z])?[i]:[]));
const on=(a,x)=>a[x>>4]>>(x&15)&1;
const score=(a)=>{let v=0;for(let i=0;i<T.length;i++){const t=T[i];if(isP[on(a,t[0])|on(a,t[1])<<1|on(a,t[2])<<2|on(a,t[3])<<3|on(a,t[4])<<4|on(a,t[5])<<5])v+=t[6];}return v;};
const flip=(a,x)=>a[x>>4]^=1<<(x&15);
function change(m){
 let vv=T.map(t=>on(m,t[0])|on(m,t[1])<<1|on(m,t[2])<<2|on(m,t[3])<<3|on(m,t[4])<<4|on(m,t[5])<<5);
 const d=W.map((x,z)=>{
  let w=0;for(const i of B[z]){let t=T[i],a=0;for(let j=0;j<6;j++)if(t[j]===x)a|=1<<j;w+=t[6]*(isP[vv[i]^a]-isP[vv[i]]);}
  return w;
 });
 return d;
}
function GL(){
 let out=[];
 function go(F,span){
  if(F.length===4){out.push(span);return;}
  for(let i=1;i<16;i++)if(!span.includes(i))go([...F,i],[...span,...span.map(x=>x^i)]);
 }go([],[0]);return out;
}
const remap=(mask,f)=>aMask(f.filter((_,i)=>mask>>i&1));
function alignments(){
 const K=GL(),V=init[1],U=[...new Set(K.map(f=>remap(V,f)))],stab=K.filter(f=>remap(V,f)===V),H=[];
 const seen=new Set();
 for(const x of U.sort((a,b)=>a-b))if(!seen.has(x)){
  const O=[...new Set(stab.map(f=>remap(x,f)))];for(const y of O)seen.add(y);
  H.push({x,orbit:O.length,containsBaseline:O.includes(init[0]),O});
 }
 return {GL:K.length,U:U.length,S:stab.length,H};
}
function crossPoly(left,right,wanted=-1){
 const z=new Int32Array(65536);
 for(const t of (wanted<0?T:Tby[wanted])){
  let f=[0,0,0],ix=[];
  for(let j=0;j<6;j++){
   const k=t[j],a=k>>4,b=k&15;
   if(a<2)f[0]|=(((a===0?left:right)>>b)&1)<<j;
   else if(!ix.includes(b))ix.push(b);
  }
  const m=1<<ix.length, u=new Int16Array(m),xmask=new Int32Array(m);
  for(let b=0;b<m;b++){
   let c=f[0];for(let j=0;j<6;j++)if(t[j]>>4===2)c|=(b>>ix.indexOf(t[j]&15)&1)<<j;
   u[b]=isP[c];xmask[b]=ix.reduce((s,x,j)=>s|((b>>j&1)<<x),0);
  }
  for(let i=0;i<ix.length;i++)for(let b=0;b<m;b++)if(b>>i&1)u[b]-=u[b^(1<<i)];
  for(let b=0;b<m;b++)z[xmask[b]]+=t[6]*u[b];
 }
 return z;
}
function allcross(left,right,wanted=-1){
 let z=crossPoly(left,right,wanted);
 for(let i=0;i<16;i++)for(let b=0;b<65536;b++)if(b>>i&1)z[b]+=z[b^(1<<i)];
 return z;
}
function splitBB(c){
 const a=c.slice(),L=[16*a[0]],R=[16*a[4]];
 for(let k=1;k<=4;k++){for(let i=0;i<5-k;i++)a[i]+=a[i+1];let p=1<<(4-k);L.push(p*a[0]);R.push(p*a[4-k]);}
 return [L,R.reverse()];
}
function bernstein(N){
 const bi=[1,4,6,4,1];
 return N.map((x,i)=>(6600*(65536*bi[i]-+(i===0||i===4))-786408*x)*(12/bi[i]));
}
function proveBB(a,k=0,p=0){
 if(a[0]<0)return {p,k};if(a[4]<0)return {p:p+1,k};if(a.every(x=>x>=0))return k;
 if(k===6)return null;
 const [b,c]=splitBB(a),x=proveBB(b,k+1,2*p);if(typeof x!=="number")return x;
 const y=proveBB(c,k+1,2*p+1);return typeof y==="number"?Math.max(x,y):y;
}
function masses(){
 const aa=alignments();
 return aa.H.map(({x})=>{
  const F=[1,2,3].map(i=>allcross(x,init[1],i)),patterns=new Map;
  for(let i=0;i<65536;i++)patterns.set([F[0][i],F[1][i],F[2][i]].join(),i);
  const levels={},found=[];let unknown=0;
  for(const [key,w] of patterns){
   const f=key.split(',').map(Number),bb=bernstein([480,...f,480]),r=proveBB(bb);
   if(r===null)unknown++;else if(typeof r==="number")levels[r]=(levels[r]??0)+1;else found.push({w,f,r});
  }
  return {x,patterns:patterns.size,unknown,levels,found:found.slice(0,20)};
 });
}
function fw(z){
 for(let d=1;d<z.length;d*=2)for(let i=0;i<z.length;i+=2*d)for(let j=i;j<i+d;j++){const a=z[j],b=z[j+d];z[j]=a+b;z[j+d]=a-b;}
}
function independentOrbits(){
 const C=[];
 for(let a=0;a<32;a++)for(let b=a+1;b<32;b++)for(let c=b+1;c<32;c++)for(let d=c+1;d<32;d++){
  const R=[a,b,c,d], K=a*32768+b*1024+c*32+d,S=new Set();
  for(let f=0;f<16;f++){const T=R.map(x=>x^f).sort((a,b)=>a-b),key=T[0]*32768+T[1]*1024+T[2]*32+T[3];S.add(key);}
  if(K!==Math.min(...S))continue;C.push([R,S.size,R.filter(x=>x<16).length]);
 }return C;
}
function independent(left,right,orbits){
 const Y=Array.from({length:5},()=>new Int32Array(65536));
 for(const [R,o,k] of orbits){
  let pairs=[],C=new Set();
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    const u=R[i],v=R[j],cross= (u>>4)!==(v>>4),p=(u^v)&15;
    if(cross)C.add(p);
    pairs.push([i,j,cross,p,(u<16?left:right)>>p&1]);
  }
  const I=[...C],M=1<<I.length,a=new Int32Array(M);
  for(let b=0;b<M;b++){
   let deg=[0,0,0,0];
   for(const [i,j,c,p,on] of pairs)if(c?(b>>I.indexOf(p)&1):on){deg[i]++;deg[j]++;}
   a[b]=deg.sort((a,b)=>a-b).join()==="1,1,2,2"?1:0;
  }
  fw(a);
  for(let b=0;b<M;b++){
   const k0=I.reduce((s,j,i)=>s|((b>>i&1)<<j),0);Y[k][k0]+=a[b]*o*(16/M);
  }
 }
 for(const V of Y)fw(V);
 return Y;
}

function crossDeriv(){
 const C=stepMat(init),N=32,nb=Array(4).fill(0);
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)for(let c=b+1;c<N;c++)nb[C[a][b]+C[a][c]+C[b][c]]++;
 const pairNum=[15,16],triple=nb.map(x=>6*x*31);
 for(let e=0;e<2;e++){
  triple[e]+=3*N*15*pairNum[e];triple[e+2]+=3*N*16*pairNum[e];
 }
 const trD=31*(N**3-N),scale=3*31*trD;
 if(triple.reduce((a,b)=>a+b)!==trD)throw Error('normalization');
 const uu=Array.from({length:N},()=>Array(N).fill(0));
 for(let a=0;a<N;a++)for(let b=a;b<N;b++)for(let c=b;c<N;c++)for(let d=c;d<N;d++){
  if(a===d)continue;
  const X=[a,b,c,d],K=new Set(X),J=[],P=[];
  let wt=24;for(let i of K){const m=X.filter(x=>x===i).length;wt/=[1,1,2,6,24][m];}
  let idx=0,k0=0;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    const u=X[i],v=X[j];
    if(u===v)J.push(idx);else{P.push([u,v,idx]);k0|=C[u][v]<<idx;}idx++;
  }
  for(let i=0;i<1<<J.length;i++){
    let p=scale;
    if(J.length===1)p=scale/31*pairNum[i];
    if(J.length===2)p=scale/(31*31)*pairNum[i&1]*pairNum[i>>1];
    if(J.length===3){const e=pop(i),choose=[1,3,3,1][e];p=scale/(trD*choose)*triple[e];}
    let f=k0;for(let j=0;j<J.length;j++)f|=(i>>j&1)<<J[j];
    for(const [u,v,j] of P)uu[u][v]+=wt*p*(isP[f^(1<<j)]-isP[f]);
  }
 }
 const H={};
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++){
  const t=31*uu[a][b]/scale;if(!Number.isInteger(t))throw Error('nonintegral scaled derivative');
  const key=(C[a][b]?"edge:":"nonedge:")+t;
  H[key]=(H[key]??0)+1;
 }
 return {nb,triple,trD,scale,min:Math.min(...uu.flat()),max:Math.max(...uu.flatMap((r,i)=>r.slice(i+1))),H};
}
function verify(){
 const fail=x=>{throw Error(JSON.stringify(x));};
 const A=alignments(),O=independentOrbits();
 if(A.GL!==20160||A.U!==168||A.S!==120||A.H.length!==6||O.length!==2360)fail([A.GL,A.U,A.S,A.H.length,O.length]);
 let verified=0;
 const summaries=[];
 for(const a of A.H){
   const F=independent(a.x,init[1],O);
   const R=F.map((L,i)=>{const a0=allcross(a.x,init[1],i);for(let j=0;j<a0.length;j++){if(16*a0[j]!==L[j])fail([i,j]);verified++;}return a0;});
   let mx=0,by=Array(17).fill(0),patterns=new Map(),best=[],D=[0,0];
   for(let j=0;j<65536;j++){
    const p=R.map(r=>r[j]),sum=p.reduce((a,b)=>a+b,0);
    if(sum>mx){mx=sum;best=[];}if(sum===mx)best.push(j);
    by[pop(j)]=Math.max(by[pop(j)],sum);
    patterns.set(p.join(),p);
   }
   for(const p of patterns.values()){
     const c=bernstein(p),r=proveBB(c);
     if(r!==0&&r!==1||c[0]<=0||c[4]<=0)fail([a.x,p,r]);
     D[r]++;
   }
   if(a.containsBaseline){
    const t=Array.from({length:16},(_,i)=>aMask(Array.from({length:16},(_,j)=>j).filter(j=>best[0]>>j&1).map(j=>i^j))).sort((a,b)=>a-b);
    if(best.join()!==t.join()||best.length!==16||best.some(i=>R.map(x=>x[i]).join()!=="480,1760,4320,1760,480"))fail(best);
    const v=GL().find(f=>remap(init[1],f)===init[1]&&remap(init[0],f)===a.x);
    if(!v||!t.includes(remap(init[2],v)))fail('wrong equality orbit');
   }
   summaries.push({left:a.x,orbit:a.orbit,mx,by,best:best.length,D});
 }
 if(summaries.map(x=>x.mx).join()!=="8064,8192,8352,8288,8576,8800")fail(summaries);
 const C=stepMat(init),P=Q(C),Z=counts(P,32);
 if(Q(G32()).length!==8800||P.length!==8800||Z.G.some(k=>k!==1100))fail('baseline');
 for(let i=0;i<32;i++)for(let j=0;j<32;j++)for(let t=0;t<16;t++)if(Z.H[i][j]!==Z.H[i^t][j^t])fail('non-circulant');
 const sym=[];
 for(let t=0;t<16;t++){
  function f(i,a){return Z.H[i].slice(a,a+16).reduce((s,x,j)=>s+((-1)**(pop(j&t)%2))*x,0);}
  const a=f(0,0),b=f(16,16),c=f(0,16);
  if(t===0?(a!==1560||b!==1560||c!==1740):(a+36>0||b+36>0||(a+36)*(b+36)-c*c<0))fail([t,a,b,c]);
  sym.push([t,a,b,c]);
 }
 const curvatureTimes4096=(32767*18-1650)*4096-(32767+1)*(1100*64+275);
 if(curvatureTimes4096<=0)fail('mass box');
 const d=crossDeriv();
 if(d.max>=0||Object.values(d.H).reduce((a,b)=>a+b,0)!==496)fail(d);
 return {verified,summaries,sym,curvatureTimes4096,derivativeHistogramInUnitsOf1over31:d.H};
}
console.log(JSON.stringify(verify(),null,2));
