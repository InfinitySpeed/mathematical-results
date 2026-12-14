
const assert=(x,m)=>{if(!x)throw Error(m)};
function field(p,d=0){
 const q=d?p*p:p,mod=x=>((x%p)+p)%p;
 const add=(a,b)=>mod(a%p+b%p)+p*mod((a/p|0)+(b/p|0));
 const mul=(a,b)=>mod((a%p)*(b%p)+d*(a/p|0)*(b/p|0))+p*mod((a%p)*(b/p|0)+(b%p)*(a/p|0));
 const inv=a=>{for(let b=1;b<q;b++)if(mul(a,b)===1)return b;throw Error('not field');};
 const pow=(a,k)=>{let b=1;while(k>0){if(k&1)b=mul(a,b);a=mul(a,a);k>>=1;}return b;};
 return {q,add,mul,inv,pow, p,neg:x=>mul(p-1,x)};
}
function gf2(deg,poly){
 const q=1<<deg, add=(a,b)=>a^b,mul=(a,b)=>{let u=0;while(b){if(b&1)u^=a;b>>=1;a<<=1;if(a&q)a^=poly;}return u;};
 const inv=a=>{for(let b=1;b<q;b++)if(mul(a,b)===1)return b;throw Error('not field');};
 const pow=(a,k)=>{let b=1;while(k>0){if(k&1)b=mul(a,b);a=mul(a,a);k>>=1;}return b;};
 return {q,add,mul,inv,pow,neg:x=>x};
}
function vectors(F,n){
 const {q}=F,P=[];
 for(let pos=0;pos<n;pos++)for(let u=0;u<q**(n-pos-1);u++){
  let a=Array(n).fill(0);a[pos]=1;
  for(let i=pos+1;i<n;i++)a[i]=(u/(q**(i-pos-1))|0)%q;P.push(a);
 }
 return P;
}
function dot(F,p,q){let s=0;for(let i=0;i<p.length;i++)s=F.add(s,F.mul(p[i],q[i]));return s;}
function incidence(F){const P=vectors(F,3),v=P.length;if(v>500)return null;return P.map(a=>P.map((b,j)=>dot(F,a,b)===0?j:-1).filter(j=>j>=0));}
function maxLength(N,cap=3000000){
 let L=N.map(a=>a.reduce((s,j)=>s|(1n<<BigInt(j)),0n)),memo=new Map(),nodes=0,ties=0,bail=false;
 function go(m){if(memo.has(m))return memo.get(m);if(++nodes>cap){bail=true;return -1;}let b=0;
 for(let a of L){let t=m|a;if(t!==m){let z=go(t);if(bail)return -1;b=Math.max(b,1+z);}}
 memo.set(m,b);return b;}
 let length=go(0n);return {length,nodes,bail};}
function exactBound(q){
 const v=q*q+q+1;let k=0;
 for(let j=1;j<=v;j++){if((Math.floor(j/2)*Math.ceil(j/2)+q*j)>q*v)break;k=j;}
 return k;
}
function pRank(N,p){
 let A=N.map(a=>Int16Array.from({length:N.length},(_,j)=>a.includes(j)?1:0));let r=0;
 for(let c=0;c<A.length;c++){let t=A.findIndex((a,i)=>i>=r&&a[c]);if(t<0)continue;[A[t],A[r]]=[A[r],A[t]];let u=1;while(u*A[r][c]%p!==1)u++;
 for(let i=r+1;i<A.length;i++){let z=A[i][c]*u%p;if(!z)continue;for(let j=c;j<A.length;j++)A[i][j]=(p+A[i][j]-z*A[r][j]%p)%p;}r++;
 }
 return r;
}

function peel(N){
 const L=N.length;assert(L<=24,'peel cap');
 const P=Array(L).fill(0);for(let i=0;i<L;i++)for(let j of N[i])P[j]|=1<<i;
 const D=new Uint8Array(1<<L);D[0]=1;let valid=1,m=0;
 for(let a=1;a<D.length;a++){for(let q of P){let h=a&q;if(h&&(h&(h-1))===0&&D[a^h]){D[a]=1;valid++;let z=0;for(let t=a;t;t&=t-1)z++;if(z>m)m=z;break;}}}
 return {v:L,subsets:D.length,legalSubsets:valid,m};
}
function pairCondition(F,N){
 const q=F.q,v=N.length,C=N.map(a=>new Set(a));let p=0;
 for(let i=0;i<v;i++){assert(N[i].length===q+1,'degree');for(let j=0;j<i;j++){assert(N[i].filter(x=>C[j].has(x)).length===1,'design covariance');p++;}}
 return {q,v,degree:q+1,p};
}
function regularIndependentPrime(q){
 const R=(x)=>((x%q)+q)%q;let N=[];
 // Ordinary affine points first, then points at infinity by slope, then vertical.
 for(let a=0;a<q;a++)for(let b=0;b<q;b++)N.push([...Array.from({length:q},(_,x)=>x*q+R(a*x+b)),q*q+a]);
 for(let a=0;a<q;a++)N.push([...Array.from({length:q},(_,y)=>a*q+y),q*q+q]);
 N.push(Array.from({length:q+1},(_,x)=>q*q+x));
 const C=N.map(a=>new Set(a));for(let i=0;i<N.length;i++)for(let j=0;j<i;j++)assert(N[i].filter(x=>C[j].has(x)).length===1,'independent design');
 return N;
}
function unital(F,r){
 const P=vectors(F,3), norm=x=>F.pow(x,r+1), bar=x=>F.pow(x,r);
 const U=P.filter(a=>F.add(F.add(norm(a[0]),norm(a[1])),norm(a[2]))===0);
 assert(F.q===r*r&&U.length===r**3+1,'unital size');
 let p=0;for(let a of U){let t=a.map(bar);for(let b of U){assert((dot(F,t,b)===0)===(a===b),'tangent');p++;}}
 return {r,q:F.q,points:U.length,p};
}
function symplectic(F){
 const P=vectors(F,4),q=F.q,v=P.length,S=P.map(p=>[]),neighbors=P.map(()=>new Set);
 const omega=(a,b)=>F.add(F.add(F.mul(a[0],b[1]),F.neg(F.mul(a[1],b[0]))),F.add(F.mul(a[2],b[3]),F.neg(F.mul(a[3],b[2]))));
 const canon=a=>{let b=F.inv(a.find(x=>x!==0));return a.map(x=>F.mul(x,b)).join();};
 const index=new Map(P.map((a,i)=>[a.join(),i])),L=new Map;let pairs=0;
 for(let a=0;a<v;a++)for(let b=0;b<a;b++)if(omega(P[a],P[b])===0){
   neighbors[a].add(b);neighbors[b].add(a);const p=P[a],z=P[b];
   let Q=[b];for(let t=0;t<q;t++)Q.push(index.get(canon(p.map((x,j)=>F.add(x,F.mul(t,z[j]))))));
   Q.sort((a,b)=>a-b);assert(new Set(Q).size===q+1,'line');
   let k=Q.join();if(!L.has(k)){L.set(k,L.size);for(let u of Q)S[u].push(L.size-1);}
 }
 assert(L.size===v&&v===(q+1)*(q*q+1),'point/log size');
 for(let i=0;i<v;i++){assert(S[i].length===q+1&&neighbors[i].size===q*(q+1),'regular');for(let j=0;j<i;j++){
  const per=neighbors[i].has(j),B=new Set(S[j]);
  assert(S[i].filter(z=>B.has(z)).length===(per?1:0),'line incidence');
  let c=0;for(let z of neighbors[i])if(neighbors[j].has(z))c++;
  assert(c===(per?q-1:q+1),'point Gram');pairs++;
 }}
 return {q,v,lines:L.size,pairs};
}

const primitive=[field(2),field(3),gf2(2,7),field(5),field(7),gf2(3,11),field(3,2)];
const exact=primitive.map(F=>{let N=incidence(F);return {q:F.q,v:N.length,U:exactBound(F.q),rank:pRank(N,F.p??2),...maxLength(N,F.q>=7?300000:3000000)}});
assert(exact.slice(0,4).map(x=>x.length).join()==='4,7,10,15','exact search');
assert(exact.slice(4).every(x=>x.bail),'bounded controls');
for(let h of exact){assert(h.bail||h.length<=h.U,'upper bound');if([2,4,8].includes(h.q))assert(h.rank===3**Math.log2(h.q)+1,'old rank');}
console.log(exact);
