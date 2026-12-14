
const reps=[[3,341],[4,170],[6,325],[7,16],[8,0],[15,130],[81,149],[85,21],[89,133],[93,5],[97,58],[101,42],[105,18],[109,2]];
function fields(m,sign){
 const quad=(x,y)=>{let r=0;for(let j=0;j<2;j++)for(let i=0;i<2;i++)if(m&(1<<((x+i)+3*(y+j))))r|=1<<(i+2*j);return r;};
 return sign===0?[quad(0,0),quad(1,1),256,1,8,1]:[quad(0,1),quad(1,0),4,64,2,4];
}
const bound=q=>!!((q&9)&&(q&6));
function classify(){
 return reps.map(([id,m])=>[id,m,...[0,1].map(s=>fields(m,s).slice(0,2)).map(q=>q.map(x=>[x,bound(x)?'bounded':'unbounded']))]);
}

const add=(m,k,n)=>m.set(k,(m.get(k)||0)+n);
function evolve(m,N,joint=true){
 const f=[fields(m,0),fields(m,1)];
 const q=[...new Set(f.flatMap(x=>x.slice(0,2)))],K=q.length;
 const slots=f.map(a=>a.slice(0,2).map(p=>q.indexOf(p)));
 const A=Array.from({length:N+1},()=>[new Map,new Map,new Map]);
 A[1][2].set([...q.map(()=>1),0,0].join(','),1);
 for(let n=2;n<=N;n++)for(let s=0;s<2;s++)for(let j=1;j<n;j++)
  for(let l of [s^1,2])for(let [X,nx] of A[j][l])for(let r=0;r<3;r++)for(let [Y,ny] of A[n-j][r]){
   let x=X.split(',').map(Number),y=Y.split(',').map(Number),u=f[s];
   let z=q.map((p,i)=>(p&u[4]?0:x[i])+(p&u[5]?0:y[i]));
   for(let p=0;p<2;p++)z.push((m&u[2]?0:x[K+p])+(m&u[3]?0:y[K+p])+(p===s?x[slots[s][0]]*y[slots[s][1]]:0));
   add(A[n][s],z.join(','),nx*ny);
  }
 return A.map(row=>{let b=new Map;for(let M of row)for(let [k,c] of M)add(b,k.split(',').slice(-2,joint?undefined:-1).join(','),c);return b;});
}
function avoid4(v){
 for(let a=0;a<v.length;a++)for(let b=a+1;b<v.length;b++)for(let c=b+1;c<v.length;c++)for(let d=c+1;d<v.length;d++){
 let x=v[a],y=v[b],z=v[c],w=v[d];if(z<x&&x<w&&w<y||y<w&&w<x&&x<z)return false;}
 return true;
}
function observations(v){
 let E=[[],[]];for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++){
  const lo=Math.min(v[i],v[j]),hi=Math.max(v[i],v[j]);let H=0;
  for(let k=0;k<v.length;k++)if(k!==i&&k!==j){let x=k<i?0:k<j?1:2,y=v[k]<lo?0:v[k]<hi?1:2;H|=1<<(x+3*y);}
  E[v[i]<v[j]?0:1].push(H);
 }return E;
}
function literal(N,masks){
 let A=masks.map(()=>Array.from({length:N+1},()=>new Map)), counts=Array(N+1).fill(0);
 for(let n=1;n<=N;n++){let p=Array(n);function gen(j,u){
  if(j===n){if(!avoid4(p))return;counts[n]++;const E=observations(p);for(let i=0;i<masks.length;i++){let m=masks[i],k=E.map(z=>z.reduce((a,b)=>a+(!(b&m)?1:0),0)).join(',');add(A[i][n],k,1);}return;}
  for(let a=0;a<n;a++)if(!(u&(1<<a))){p[j]=a;gen(j+1,u|(1<<a));}
 }gen(0,0);}
 return {A,counts};
}
const same=(A,B)=>A.size===B.size&&[...A].every(([k,c])=>B.get(k)===c);
const marginal=A=>{let b=new Map;for(const [k,c] of A)add(b,k.split(',')[0],c);return b;};
function finiteAlgebraic(id,N){
 const range=Array.from({length:N+1},()=>undefined);
 if(id===97){
  const A=range.map(()=>Array.from({length:3},()=>[new Map,new Map]));
  A[1][2][1].set(0,1);
  for(let n=2;n<=N;n++)for(let j=1;j<n;j++)for(let s=0;s<2;s++)for(let l of [s^1,2])for(let r=0;r<3;r++)for(let i=0;i<2;i++)for(let k=0;k<2;k++)
   for(let [a,p] of A[j][l][i])for(let [b,q] of A[n-j][r][k])add(A[n][s][s?0:k],a+b+(s?0:i),p*q);
  return A.map(row=>{let R=new Map;for(let L of row)for(let M of L)for(const [v,c] of M)add(R,String(v),c);return R;});
 }
 const A=range.map(()=>Array.from({length:3},()=>Array.from({length:4},()=>new Map)));
 for(let f=0;f<4;f++)A[1][2][f].set(f&1,1);
 for(let n=2;n<=N;n++)for(let j=1;j<n;j++)for(let s=0;s<2;s++)for(let l of [s^1,2])for(let r=0;r<3;r++)for(let f=0;f<4;f++){
  const e=f>>1,c=f&1;
  let L,R;
  if(id===81){L=s?c:3*e; R=s?f:0;}
  else{L=f;R=s?f:3*e;}
  for(let [a,p] of A[j][l][L])for(let [b,q] of A[n-j][r][R])add(A[n][s][f],a+b,p*q);
 }
 return A.map(row=>{const R=new Map;for(let L of row)for(const [v,c] of L[2])add(R,String(v),c);return R;});
}

function scalars(ds){
 let checks=0;
 const choose=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r;};
 for(let n=1;n<ds[97].length;n++){const q=marginal(ds[97][n]);
  if(q.size!==n)throw Error('Catalan support');
  for(let k=0;k<n;k++){let j=n-k-1,c=choose(2*j,j)/BigInt(j+1)*choose(2*n-k-2,k);
   if(c!==BigInt(q.get(String(k))))throw Error('Catalan closed form');checks++;}}
 let N=ds[81].length-1,zz=()=>Array(N+1).fill(0n),one=zz();one[0]=1n;const arr=x=>zz().map((_,i)=>i===1?x:0n);
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,b)=>a.map((_,i)=>a.slice(0,i+1).reduce((s,z,j)=>s+z*b[i-j],0n));
 function div(a,b){if(b[0]!==1n)throw Error('series divisor');let v=zz();for(let i=0;i<=N;i++)v[i]=a[i]-v.slice(0,i).reduce((s,x,j)=>s+x*b[i-j],0n);return v;}
 let S=zz();
 for(let n=1;n<=N;n++)S[n]=(n===1?1n:0n)+S[n-1]+S.slice(1,n).reduce((p,x,i)=>p+x*S[n-1-i],0n);
 let T=div(S,add(one,S)),D=mul(T,S);
 for(let t=0n;t<=BigInt(N);t++){
  let h=div(add(arr(1n),div(mul(arr(t),S),sub(one,mul(add(one,S),add(arr(t),D))))),sub(one,T));
  for(let n=1;n<=N;n++){let p=marginal(ds[81][n]),v=0n;for(let [k,c] of p)v+=BigInt(c)*t**BigInt(k);if(v!==h[n])throw Error('S81 scalar formula');checks++;}
 }
 return checks;
}
function replay(){
 const lit=literal(8,reps.map(s=>s[1])), all=literal(6,Array.from({length:512},(_,i)=>i));
 const counts=[0,1,2,6,22,90,394,1806,8558];
 if(lit.counts.join()!==counts.join())throw Error('wrong separable controls');
 for(let i=0;i<512;i++){let d=evolve(i,6);for(let n=1;n<=6;n++)if(!same(d[n],all.A[i][n]))throw Error('all mask '+i+' '+n);}
 let cert=[],ds={};
 for(let [i,[id,m]] of reps.entries()){
  let d=evolve(m,10);ds[id]=d;for(let n=1;n<=8;n++)if(!same(d[n],lit.A[i][n]))throw Error('rep '+id+' '+n);
  for(let n=1;n<=10;n++)if(!same(marginal(d[n]),(()=>{const b=new Map;for(let [p,c] of d[n])add(b,p.split(',')[1],c);return b;})()))throw Error('symmetric '+id);
  if([81,97,105].includes(id)){
   let C=finiteAlgebraic(id,10);for(let n=1;n<=10;n++)if(!same(C[n],marginal(d[n])))throw Error('algebraic '+id+' '+n);
  }else{
   const [q,p]=fields(m,0);if(bound(q)||bound(p))throw Error('witness bound');
   const ms=q=>!(q&9), a=ms(q),b=ms(p);
   for(let k of [1,2,3,5,8,12,16,24]){const v=Array.from({length:2*k},(_,j)=>j<k?(a?j:k-1-j):(b?j:3*k-1-j)), e=observations(v)[0].filter(x=>!(x&m)).length;if(e<k*k)throw Error('witness degree');}
   cert.push([id,a?'+':'-',b?'+':'-']);
  }
 }
 return {scalar:scalars(ds),allBoth:512*6,targetBoth:14*8,algebraic:3*10,nonD:cert.length*8,counts,cert};
}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('verify.mjs'))console.log(JSON.stringify(replay()));
