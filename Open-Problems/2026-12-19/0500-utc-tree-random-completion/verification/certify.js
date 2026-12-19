
const C=(i,j,c)=>new Map([[i+":"+j,BigInt(c)]]);
const Z=C(0,0,1),u=C(1,0,1),e=C(0,1,1);
function add(...a){let f=new Map;for(let x of a)for(let [k,v] of x)f.set(k,(f.get(k)||0n)+v);return f;}
function mul2(a,b){let f=new Map;for(let [k,v] of a)for(let [l,w] of b){
 if(!v||!w)continue;
 let [i,j]=k.split(":").map(Number),[s,t]=l.split(":").map(Number),key=(i+s)+":"+(j+t);
 f.set(key,(f.get(key)||0n)+v*w);
}return f}
const mul=(...a)=>a.reduce(mul2,Z);
const pow=(a,k)=>mul(...Array(k).fill(a));
const S=(k,a)=>mul(C(0,0,k),a);
const D=add(Z,pow(u,2),pow(u,4)),R=add(u,pow(u,2)),N=add(Z,R),U=pow(u,4);
function pol(Lfactor,L){
 return add(S(2*Lfactor,mul(pow(add(R,S(-1,mul(e,N))),2),add(mul(add(mul(e,N),S(2,R)),D),S(-3,mul(U,N))))),
        S(-1,mul(add(S(2*Lfactor,U),S(-1,mul(L,D))),e,add(Z,S(-1,e)),pow(N,3))));
}
const small=pol(1,pow(e,2)), large=pol(2,add(S(4,e),S(-1,Z)));
const ch=(n,k)=>{if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n+1-i)/BigInt(i);return v};
const fac=n=>Array.from({length:n},(_,i)=>BigInt(i+1)).reduce((a,b)=>a*b,1n);
function bern(P,[a,b,d],[A,B,Dd]){
 const nu=Math.max(...[...P.keys()].map(x=>Number(x.split(':')[0]))),ne=Math.max(...[...P.keys()].map(x=>Number(x.split(':')[1])));
 const H=Array.from({length:nu+1},()=>Array(ne+1).fill(0n));
 for(const [key,c] of P)if(c){
  let [i,j]=key.split(":").map(Number);
  for(let x=0;x<=i;x++)for(let y=0;y<=j;y++){
   H[x][y]+=c*BigInt(d)**BigInt(nu-i)*BigInt(Dd)**BigInt(ne-j)*ch(i,x)*ch(j,y)*BigInt(a)**BigInt(i-x)*BigInt(b-a)**BigInt(x)*BigInt(A)**BigInt(j-y)*BigInt(B-A)**BigInt(y);
  }
 }
 const Bc=Array.from({length:nu+1},()=>Array(ne+1).fill(0n));
 for(let s=0;s<=nu;s++)for(let t=0;t<=ne;t++)for(let i=0;i<=s;i++)for(let j=0;j<=t;j++)
  Bc[s][t]+=H[i][j]*ch(s,i)*ch(t,j)*(fac(nu)/ch(nu,i))*(fac(ne)/ch(ne,j));
 return Bc;
}
function calc(Q,eA,eB,eD,M){
 let bad=[],zero=0,pos=0;
 for(let i=0;i<M;i++)for(let j=0;j<M;j++){
  const B=bern(Q,[i,i+1,M],[eA*M+(eB-eA)*j,eA*M+(eB-eA)*(j+1),eD*M]);
  if(B.flat().some(x=>x<0n))bad.push([i,j,B.flat().filter(x=>x<0n).length]);
  zero+=B.flat().filter(x=>x===0n).length;pos+=B.flat().filter(x=>x>0n).length;
 }return {M,bad,zero,pos};
}

function subst(P){
 const Q=new Map;let maxe=4;
 for(const [key,c] of P)if(c){
  let [i,j]=key.split(':').map(Number);Q.set((i+2*j-3)+':'+j,c*3n**BigInt(j)*2n**BigInt(maxe-j));
 }
 if([...Q.keys()].some(x=>Number(x.split(':')[0])<0))throw Error('not divisible');return Q;
}

function bernDirect(P,[a,b,d],[A,B,Dd]){
 const nu=Math.max(...[...P.keys()].map(x=>Number(x.split(':')[0]))),ne=Math.max(...[...P.keys()].map(x=>Number(x.split(':')[1])));
 const f=add(...Array.from(P,([key,c])=>{
   const [i,j]=key.split(':').map(Number);
   return S(c,mul(pow(add(S(a,Z),S(b,u)),i),pow(S(d,add(Z,u)),nu-i),
     pow(add(S(A,Z),S(B,e)),j),pow(S(Dd,add(Z,e)),ne-j)));
 }));
 return Array.from({length:nu+1},(_,i)=>Array.from({length:ne+1},(_,j)=>f.get(i+':'+j)||0n));
}
const direct=[],hist=[];
function check(P,ui,ei){
 const B=bern(P,ui,ei),G=bernDirect(P,ui,ei);let k=0;
 for(let i=0;i<B.length;i++)for(let j=0;j<B[i].length;j++){
 if(B[i][j]<=0n||G[i][j]<=0n)throw Error('nonpositive coefficient');
 const a=ch(B.length-1,i)*ch(B[i].length-1,j),d=fac(B.length-1)*fac(B[i].length-1);
 if(a*B[i][j]!==d*G[i][j])throw Error('independent Bernstein mismatch');k++;
 }hist.push(k);
}
check(subst(small),[0,1,4],[0,1,1]);
for(let i=1;i<4;i++)for(let j=0;j<4;j++)check(small,[i,i+1,4],[j,j+1,12]);
for(let i=0;i<2;i++)for(let j=0;j<2;j++)check(large,[i,i+1,2],[8+3*j,11+3*j,24]);
let verified=0,anti=0;
for(let n=1;n<=6;n++){
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);const N=BigInt(n);
 for(let m=0;m<2**E.length;m++){
  const d=Array(n).fill(0n);for(let i=0;i<E.length;i++)if(m>>i&1){const [x,y]=E[i];d[x]++;d[y]++;}
  const sum=d.reduce((a,b)=>a+b),sq=d.reduce((a,b)=>a+b*b,0n);
  let b=0n;for(let i=0;i<E.length;i++)if(m>>i&1)b+=2n*d[E[i][0]]*d[E[i][1]];
  anti+=+(N*b<sum*sq);
  for(const [x,y] of [[1n,5n],[1n,2n],[2n,3n],[3n,4n],[4n,5n],[9n,10n],[99n,100n]]){
   const q=x*x,den=y*y,p=den-q;
   const val=p**3n*N**4n+3n*p*p*q*sum*N*N+p*q*q*(2n*sq*N+sum*sum)-(den**3n-q**3n)*b;
   const rn=x*(y+x),rd=y*y+x*y+x*x;
   const h=(p*rd+q*rn)**3n-den**3n*rn**3n;
   if(val*rd**3n>h*N**4n)throw Error('finite graph unexpectedly exceeds bound');
   verified++;
  }
 }
}
console.log(JSON.stringify({boxes:hist.length,coefficients:hist.reduce((a,b)=>a+b),nonpositive:0,verified,anti}));
