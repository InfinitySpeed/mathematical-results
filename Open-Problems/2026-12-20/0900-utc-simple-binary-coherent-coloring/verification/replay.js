// Independent linear-rank and zero-XOR checks; Node or any modern JS runtime.
console.log("rot09scan", (()=>{
const A=(x,m)=>{if(!x)throw Error(m)};
const pop=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
const par=x=>pop(x)&1;
function rank(V,d){let B=Array(d).fill(0),j=0;for(let x of V)for(;x;){const h=31-Math.clz32(x);if(B[h])x^=B[h];else{B[h]=x;j++;break;}}return j;}
function select(V,k,f,from=0,B=[]){if(!k){f(B.slice());return;}for(let i=from;i<=V.length-k;i++){B.push(V[i]);select(V,k-1,f,i+1,B);B.pop();}}
let out=[];
for(let d=2;d<=5;d++){
 const v=[...Array((1<<d)-1)].map((_,i)=>i+1),U=Array.from({length:d},(_,i)=>1<<i),Q=v.filter(i=>!U.includes(i)),y=1;
 let D=Array.from({length:1<<(2*d-1)},(_,i)=>i).filter(i=>pop(i)===d-1);
 const stats={d,bases:0,tests:0,gooddeletions:0,bad:0,badExample:null,rankCounts:Array(d+1).fill(0)};
 let bases=[...U];
 select(Q,d,B=>{
  if(rank(B,d)!==d)return;
  stats.bases++;
  let P=[...U.slice(1),...B], all=0,coh=0,NN=[];
  for(let m of D){
   let C=[],T=[];for(let i=0;i<P.length;i++)((m>>i&1)?T:C).push(P[i]);
   if(rank(C,d)!==d||rank(T,d)!==d-1)continue;
   let h=0;for(let a of v)if(T.every(z=>!par(a&z))){h=a;break;}
   let pat=0;for(let x of v)if(par(h&x))pat|=1<<(x-1);
   all|=pat;if(par(h&y)){coh|=pat;NN.push(h);}
  }
  stats.rankCounts[rank(NN,d)]++;
  for(let x of Q)if(!B.includes(x)){
   stats.tests++;if(all>>>(x-1)&1){stats.gooddeletions++;if(!(coh>>>(x-1)&1)){stats.bad++;stats.badExample??={P,x,y};}}
  }
 });
 out.push(stats);
}
return out;
})());
console.log("rot09search6", (()=>{
const pop=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
const old=[1,1,2,4,8,13,11,7,15],xx=0,yy=8;
function rmask(E,m){let B=[0,0,0,0,0,0,0],n=0;for(;m;m&=m-1){let i=31-Math.clz32(m&-m);let x=E[i];while(x){let h=31-Math.clz32(x);if(B[h])x^=B[h];else{B[h]=x;n++;break;}}}return n;}
function test(E,rank){
 let n=E.length,F=(1<<n)-1,px=1<<xx,py=1<<yy,has=0,wx=null,wy=null;let co=0;
 for(let a=1;a<F;a++)if((a&px)&&(a&py)&&pop(a)===rank+1){
  const b=F^a;
  if(rmask(E,b)!==rank)continue;
  const k=+(rmask(E,a^px)===rank)+2*+(rmask(E,a^py)===rank);
  if(k===3){co=a;break;}
  if(k&1)wx??=[a^px,b];if(k&2)wy??=[a^py,b];has|=k;
 }
 // If both deletion proofs not found, allow them to put the two marked elements in different sides before deletion.
 if(!co&&has!==3)for(let [z,key] of [[px,1],[py,2]])if(!(has&key)){
  let G=F^z;
  for(let a=G;a;a=(a-1)&G)if(pop(a)===rank&&rmask(E,a)===rank&&rmask(E,G^a)===rank){
   has|=key;if(key===1)wx=[a,G^a];else wy=[a,G^a];break;
  }
 }
 return {co,has,wx,wy};
}
let seed=79751,R=n=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>8)%n;
let count=0, eligible=0,bad=[],stats={};const seen=new Set();
function tryE(E,key){if(new Set(E).size!==E.length)return;const str=E.slice(0,9).join()+";"+E.slice(9).sort((a,b)=>a-b).join();if(seen.has(str))return;seen.add(str);count++;const t=test(E,6);if(t.co||t.has===3){eligible++;stats[key]=(stats[key]||0)+1;}if(!t.co&&t.has===3)bad.push({E,...t});}
for(let c=1;c<16;c++)for(let g=0;g<4;g++)tryE([1,17,2,4,8,13,11,7,15,16,32,48,c+16*g],"1p+3W");
for(let j=0;j<6000&&bad.length<2;j++){
 let E=old.map((a,i)=>a+16*(i===0?0:i===1?1:R(4)));
 let w=[16,32,48],k=R(3);
 if(k===0)w=w.slice(0,2);if(k===1)w=w.slice(0,1);
 while(w.length<4)w.push(1+R(63));
 tryE(E.concat(w),k);
}
return {count,eligible,bad,stats};
})());
console.log("rot09ind", (()=>{
const A=(x,m)=>{if(!x)throw Error(m)};const pop=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
const sel=(V,k,f,start=0,S=[])=>{if(!k){f(S.slice());return;}for(let i=start;i<=V.length-k;i++){S.push(V[i]);sel(V,k-1,f,i+1,S);S.pop();}};
function dep(V){const m=1<<V.length,F=new Uint8Array(m),x=new Uint8Array(m);
 for(let b=1;b<m;b++){let bit=b&-b;x[b]=x[b^bit]^V[31-Math.clz32(bit)];
 if(!x[b])F[b]=1;else for(let c=b;c;c&=c-1)if(F[b^(c&-c)]){F[b]=1;break;}}
 return {F,x};
}
function perms(V){if(!V.length)return [[]];return V.flatMap((v,i)=>perms(V.filter((_,k)=>k!==i)).map(p=>[v,...p]));}
let O=[];
for(let d=3;d<=5;d++){
 let U=Array.from({length:d},(_,i)=>1<<i),Q=Array.from({length:(1<<d)-1},(_,i)=>i+1).filter(x=>!U.includes(x));
 let P=perms(U.slice(1)).map(s=>[1,...s]).map(p=>Array.from({length:1<<d},(_,j)=>p.reduce((t,v,k)=>t^(j>>k&1?v:0),0)));
 let out={d,events:0,tests:0,okDeletion:0,bad:0,basesRepresented:0,fullTests:0,fullOK:0};
 sel(Q,d,B=>{
  if(dep(B).F[(1<<d)-1])return;
  let code=B.reduce((s,b)=>s+(1n<<BigInt(b)),0n), orbit=new Set();
  for(let f of P){let h=B.reduce((s,b)=>s+(1n<<BigInt(f[b])),0n);if(h<code)return;orbit.add(h);}
  ++out.events;out.basesRepresented+=orbit.size;
  const V=U.slice(1).concat(B),{F,x}=dep(V),m=1<<V.length,valid=Array.from({length:m},(_,i)=>i).filter(i=>pop(i)===d-1&&!F[i]&&!F[(m-1)^i]);
  const all=new Uint8Array(1<<d),good=new Uint8Array(1<<d);for(let T of valid){
   const S=new Uint8Array(1<<d);for(let i=T;;i=(i-1)&T){S[x[i]]=1;if(!i)break;}
   for(let z=1;z<S.length;z++)if(!S[z]){all[z]=1;if(!S[1])good[z]=1;}
  }
  for(let x of Q)if(!B.includes(x)){out.tests++;out.fullTests+=orbit.size;if(!all[x])continue;out.okDeletion++;out.fullOK+=orbit.size;if(!good[x])out.bad++;}
 });O.push(out);
}
const V=[1,17,2,4,8,13,11,7,15,16,32,48,33];
function full(V){
const {F,x}=dep(V),M=(1<<V.length)-1,X=1,Y=1<<8;
const cols=[[],[]];let balanced=0,distinct=0,both=0,literal=0;
for(let a=0;a<=M;a++){
 const b=M^a;
 if(!F[a&~X]&&!F[b&~X]&&!F[a&~Y]&&!F[b&~Y])literal++;
 if(!(a&X)||!(a&Y)||F[b]||pop(a)!==7)continue;balanced++;
 const T=a&~(X|Y);
 if(!F[a^X]){distinct++;cols[0].push(T);}if(!F[a^Y])cols[1].push(T);
 if(!F[a^X]&&!F[a^Y])both++;
}
const intersect=Array.from({length:64},(_,i)=>i).filter(z=>cols[0].every(T=>{for(let S=T;;S=(S-1)&T){if(x[S]===z)return true;if(!S)return false;}}));
return {balanced,distinct,both,literal,cols:cols.map(arr=>arr.length),intersect,
 delX:[1338,6852].map(a=>[a,F[a],V.filter((_,i)=>a>>i&1)]),
 delY:[1071,6864].map(a=>[a,F[a],V.filter((_,i)=>a>>i&1)])};
}
return {O,ex:full(V)};
})());
console.log("rot09family", (()=>{
const A=(x,m)=>{if(!x)throw Error(m)};const U=[1,16,17,32,33,48,49],O=[2,4,8,13,11,7,15];
const pop=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
const all=[];
for(let miss of U){
 const E=U.filter(x=>x!==miss).concat(O), M=(1<<E.length)-1, m=1<<E.length;
 const F=new Uint8Array(m), X=new Uint8Array(m);
 for(let b=1;b<m;b++){let lo=b&-b;X[b]=X[b^lo]^E[31-Math.clz32(lo)];if(!X[b])F[b]=1;else for(let z=b;z;z&=z-1)if(F[b^(z&-z)]){F[b]=1;break;}}
 const del=[];
 for(let i=0;i<E.length;i++){let f=M^(1<<i),ans=0;for(let b=f;b;b=(b-1)&f)if(pop(b)===6&&!F[b]&&!F[f^b]){ans=b;break;}del.push(ans);}
 const bad=[];let valid=0;
 for(let a=0;a<E.length;a++)for(let b=a+1;b<E.length;b++)if(del[a]&&del[b]){
  valid++;const i=1<<a,j=1<<b;let n=0;
  for(let s=0;s<m;s++)if((s&i)&&(s&j)&&pop(s)===7&&!F[s^i]&&!F[s^j]&&!F[M^s])n++;
  if(!n)bad.push([E[a],E[b]]);
 }
 all.push({miss,goodDeletion:del.filter(Boolean).length,valid,bad});
}
return all;
})());
console.log("rot09padding", (()=>{
const A=(x,m)=>{if(!x)throw Error(m)};
const pop=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
function indep(v){let S=new Set([0]);for(let x of v){if(S.has(x))return false;for(let z of [...S])S.add(z^x);}return true;}
let seed=845293,R=n=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>8)%n,cases=0,slice=0,threshold=0;
for(let d=3;d<=12;d++){
 let n=(1<<d)-1, q=Math.floor(n/d);
 for(let i=0;i<d;i++){A(n-((1<<i)-1)>=q*(d-i),"eligibility");threshold++;}
 A(n<(q+1)*d,"sharp quota");
}
for(let t=0;t<4000;t++){
 const d=1+R(5),r=1+R(6),W=Array.from({length:d},(_,i)=>(1<<(r+i)));
 // Apply uniform invertible basis changes on W, then vary tests.
 for(let i=0;i<10;i++){let p=R(d),q=R(d);if(p!==q)W[p]^=W[q];}A(indep(W),"basis");
 let S=Array.from({length:R(r+3)},()=>1+R((1<<r)-1)),T=S.map(x=>x+(R(1<<d)<<r));
 A(indep(W.concat(T))===indep(S),"projection equivalence");cases++;
 if(T.length){let k=R(T.length);A(indep(W.concat(T.filter((_,i)=>i!==k)))===indep(S.filter((_,i)=>i!==k)),"marked deletion");slice++;}
}
return {cases,slice,threshold};
})());
