
function strip(n,broken,extras=[]){
 const s=(n+1)>>1,t=n>>1,P=Array.from({length:n},()=>0),Q=new Set(broken);
 for(let i=0;i<n;i++){if(i>=2)P[i]=0;if(i>=3&&!Q.has(i-3))P[i]=(i-3>>1)+1}
 for(let [a,b] of extras){if((a^b)&1)P[b]=Math.max(P[b],(a>>1)+1);}
 const lo=[],hi=[];
 for(let k=0;k<=n;k++){let l=Infinity,h=-1;for(let i=Math.max(0,k-t);i<=Math.min(k,s);i++){let j=k-i;let ok=true;for(let a=0;a<i;a++)if(P[2*a]>j)ok=false;for(let a=0;a<j;a++)if(P[2*a+1]>i)ok=false;if(ok){l=Math.min(i,l);h=i}}lo.push(l);hi.push(h);}
 return {lo,hi,n,s,t};
}
function uq(a){let n=16*a+34,s=n/2, M=[6,...Array.from({length:a+1},(_,k)=>8+4*k)], B=[];M=[...M,...M.map(j=>s+2-j)];for(let j=1;j<=n-4;j+=4)B.push(j);for(let j of M)B.push(2*j-4);return strip(n,B);}
function q23(){return strip(23,[1,5,8,9,10,11,14,18],[[8,13],[9,14]]);}
function score(X,exact=false){
 const {n,lo,hi,s,t}=X, Z=exact?0n:0,O=exact?1n:1;
 if(lo[0]!==0||hi[0]!==0||lo[n]!==s||hi[n]!==s)return null;
 for(let k=1;k<=n;k++)if(lo[k]<Math.max(0,k-t)||hi[k]>Math.min(k,s)||lo[k]-lo[k-1]<0||lo[k]-lo[k-1]>1||hi[k]-hi[k-1]<0||hi[k]-hi[k-1]>1||(k<n&&lo[k]>=hi[k]))return null;
 const F=[[O]],R=Array(n+1);R[n]=[O];
 const get=(A,k,i)=>A[k][i-lo[k]]??Z;
 for(let k=1;k<=n;k++){const a=[];for(let i=lo[k];i<=hi[k];i++)a.push(get(F,k-1,i-1)+get(F,k-1,i));F[k]=a;}
 for(let k=n-1;k>=0;k--){const a=[];for(let i=lo[k];i<=hi[k];i++)a.push(get(R,k+1,i+1)+get(R,k+1,i));R[k]=a;}
 const den=F[n][0],D=Array.from({length:s+1},()=>Array(t+1).fill(Z));
 for(let k=1;k<=n;k++) for(let i=Math.max(1,lo[k]);i<=hi[k];i++)D[i][k-i]=get(F,k-1,i-1)*get(R,k,i);
 let num=Z,pairs=[];
 for(let i=1;i<=s;i++){let p=Z;for(let j=1;j<=t;j++){p+=D[i][j-1];let b=p<den-p?p:den-p;if(b>num){num=b;pairs=[];}if(b===num)pairs.push([i,j]);}}
 return {num,den,pairs};
}
function change(X,j,l,h){let Y={...X,lo:[...X.lo],hi:[...X.hi]};Y.lo[j]+=l;Y.hi[j]+=h;return Y;}
function edits(X,mode=0){const out=[]; for(let j=2;j<X.n-1;j++)for(let l=-1;l<=1;l++)for(let h=-1;h<=1;h++){if(!l&&!h)continue;if(mode===0&&(l&&h))continue;let Y=change(X,j,l,h);if(score(Y))out.push([Y,j,l,h]);}return out;}
function key(X){return X.lo.join(",")+"/"+X.hi.join(",");}
function fract(a){return Number(a.num)/Number(a.den);}

function tw(w){let n=w.length, A=[1],B=[1],C=Array(n+1),D=Array(n+1);C[n]=D[n]=1;
 for(let k=0;k<n;k++){let a=A[k],b=B[k];if(w[k]===0)b+=a;else a+=b;A.push(a);B.push(b)}
 for(let k=n-1;k>=0;k--){C[k]=C[k+1]+(w[k]===0?D[k+1]:0);D[k]=D[k+1]+(w[k]===1?C[k+1]:0);}
 const den=A[n]+B[n];let num=0;
 for(let k=0;k<=n;k++){let p=A[k]*C[k];num=Math.max(num,Math.min(p,den-p));}return [num,den];}
function brute(m){let best=[1,1],w=[],opt=[],count=0;
for(let i=1;i<2**m-1;i+=2){for(let j=0;j<m;j++)w[j]=(i>>j)&1;const [p,q]=tw(w);const d=p*best[1]-q*best[0];if(d<0){best=[p,q];opt=[];count=0;}if(d<=0){count++;if(opt.length<8)opt.push(w.join(""));}}return [m,best,count,opt];}


function wideOrForest(n){
 let all=0,thin=0,no22=0,forest=0;
 for(let s=1;s<n;s++){
 const t=n-s,lo=[0],hi=[0];
 function rec(k,u,v){
 if(k===n+1){
  const A=Array.from({length:n},()=>[]);let edges=0,forbid=false;
  for(let i=1;i<=s;i++)for(let j=1;j<=t;j++)if(lo[i+j-1]<i&&i<=hi[i+j-1]){A[i-1].push(s+j-1);A[s+j-1].push(i-1);edges++;}
  for(let a=0;a<s;a++)for(let b=0;b<a;b++)if(A[a].filter(x=>A[b].includes(x)).length>=2)forbid=true;
  const seen=new Set();let cc=0;for(let i=0;i<n;i++)if(!seen.has(i)){cc++;seen.add(i);let q=[i];for(let j=0;j<q.length;j++)for(let t of A[q[j]])if(!seen.has(t)){seen.add(t);q.push(t);}}
  const b=lo.every((x,j)=>hi[j]-x<=1),f=edges+cc===n;
  assert(b===f&&f===!forbid,'structural');
  all++;thin+=b;forest+=f;no22+=!forbid;return;
 }
 for(let a=u;a<=u+1;a++)for(let b=v;b<=v+1;b++){if(a < Math.max(0,k-t)||b>Math.min(k,s)||a>b)continue;lo[k]=a;hi[k]=b;rec(k+1,a,b);}
 }
 rec(1,0,0);
 }
 return [n,all,thin,no22,forest];
}

function assert(b,m){if(!b)throw Error(m);}
console.log(JSON.stringify({publicQ:score(q23(),true),publicU:Array.from({length:5},(_,i)=>score(uq(i),true))},(_,x)=>typeof x==="bigint"?String(x):x));
console.log(JSON.stringify({structural:Array.from({length:9},(_,j)=>wideOrForest(j+2))}));
console.log(JSON.stringify({words:(()=>{
function assert(b,m){if(!b)throw Error(m);}
function fb(n){const F=[0,1];while(F.length<=n)F.push(F.at(-1)+F.at(-2));return F;}
function region(w){
 let lo=[0,0],hi=[0,1];for(let b of w){lo.push(lo.at(-1)+b);hi.push(hi.at(-1)+b);}
 const s=hi.at(-1),n=w.length+2;
 lo.push(s);hi.push(s);return {n,s,t:n-s,lo,hi};
}
function literal(w){
 const {lo,hi,s,t,n}=region(w), C=Array.from({length:s},()=>Array(t).fill(0));
 let paths=0;
 function walk(a,b,chosen){
  if(a+b===n){paths++;let l=0,r=0;for(let ch of chosen){if(ch===1)l++;else{for(let k=0;k<l;k++)C[k][r]++;r++;}}return;}
  if(a<s&&a+1>=lo[a+b+1]&&a+1<=hi[a+b+1])walk(a+1,b,[...chosen,1]);
  if(b<t&&a>=lo[a+b+1]&&a<=hi[a+b+1])walk(a,b+1,[...chosen,0]);
 }
 walk(0,0,[]);
 return [Math.max(0,...C.flat().map(p=>Math.min(p,paths-p))),paths];
}
const small=[];let total=0,literalPaths=0,literalWords=0,grid=0,ratios=[];
const fib=fb(24);
for(let m=0;m<=20;m++){
 let count=0,ties=0,best=Infinity,wins=[];
 for(let i=0;i<2**m;i++){
  const w=Array.from({length:m},(_,j)=>(i>>j)&1);
  const a=tw(w),[p,q]=a;total++;count++;const alt=w.every((v,j)=>j===0||v!==w[j-1]);
  assert(p*fib[m+3]>=q*fib[m+1],"lower");
  assert((p*fib[m+3]===q*fib[m+1])===alt,"equality");
  if(alt){ties++;wins.push([p,q,w.join("")]);}
  if(m<=12){const t=score(region(w),true);assert(t.num===BigInt(p)&&t.den===BigInt(q),"grid");grid++;}
  if(m<=9){const b=literal(w);assert(b[0]===p&&b[1]===q,"literal");literalWords++;literalPaths+=q;}
  if(m<=4)small.push([w.join(""),p,q]);
 }
 ratios.push([m,count,ties,wins[0]?.slice(0,2)]);
}
const result={total,grid,literalWords,literalPaths,small,ratios};
return result;
})()}));
console.log(JSON.stringify({runs:(()=>{
function spec(w){
 let R=[];for(let i=0;i<w.length;i++){if(i&&w[i]===w[i-1])R[R.length-1]++;else R.push(1);}
 const a=Array(R.length).fill(null),b=Array(R.length).fill(null);
 let x=1,y=1;for(let i=0;i<R.length;i++){a[i]=[x,y];[x,y]=[y,x+R[i]*y]}
 x=y=1;for(let i=R.length-1;i>=0;i--){b[i]=[x,y];[x,y]=[y,x+R[i]*y]}
 let p=1,q=w.length?1e20:2;
 for(let i=0;i<R.length;i++){
 const [u,v]=a[i],[x,y]=b[i],r=R[i],d=r>>1,den=r*v*y+u*y+v*x,num=d*v*y+(r%2?Math.max(u*y,v*x):Math.min(u*y,v*x));
 if(num*q>p*den){p=num;q=den;}
 }
 return [p,q];
}
let trials=0,threshold=0,low=[];
const B=(p,q)=> {const e=3*q-2*p;return e>0&&e*e>=5*q*q;};
for(let m=0;m<=15;m++){
 let ct=0;
 for(let i=0;i<2**m;i++){
  const w=Array.from({length:m},(_,k)=>(i>>k)&1),[p,q]=tw(w),[u,v]=spec(w);
  if(p*v!==q*u)throw Error('run mismatch');
  trials++;
  const b=B(p,q),alt=w.every((x,k)=>k===0||x!==w[k-1]);
  if(b!==(alt&&m%2===1))throw Error('threshold mismatch');
  threshold++;ct+=b;
 }
 if(ct)low.push([m,ct]);
}
return {trials,threshold,low};
})()}));

function caps(X,k,W){
 const {n,lo,hi,s,t}=X,z=n-k;
 const N=hi[k]-lo[k]+1,sw=lo[z]!==s-hi[k]||hi[z]!==s-lo[k];
 if(sw&&(lo[z]!==s-k+lo[k]||hi[z]!==s-k+hi[k]))throw Error("seam");
 const M=Array.from({length:N},(_,d)=>{
  let A=Array(N).fill(0n);A[d]=1n;
  for(let r=k+1;r<=z;r++){const B=[];for(let i=lo[r];i<=hi[r];i++)B.push((A[i-lo[r-1]]??0n)+(A[i-lo[r-1]-1]??0n));A=B;}
  return sw?A:A.reverse();
 });
 let Y={...X,lo:[...lo],hi:[...hi]},seen=0,pass=0,firstBest=1;
 let best=score(X,true),win=null;
 function rec(r,u,v,A,B){
  if(r===k+1){
   seen++;let p=0n,q=0n;
   for(let i=0;i<N;i++)for(let j=0;j<N;j++){let w=M[i][j]*(A[j]+B[j]);p+=A[i]*w;q+=B[i]*w;}
   const b=p<q?p:q;firstBest=Math.min(firstBest,Number(b)/Number(p+q));
   if(b*best.den>best.num*(p+q))return;pass++;
   for(let j=1;j<k;j++){if(sw){Y.lo[n-j]=s-j+Y.lo[j];Y.hi[n-j]=s-j+Y.hi[j];}else{Y.lo[n-j]=s-Y.hi[j];Y.hi[n-j]=s-Y.lo[j];}}
   let r0=score(Y,true);if(!r0)throw Error('invalid splice');
   if(r0.num*best.den<best.num*r0.den){best=r0;win=JSON.parse(JSON.stringify(Y));}
   return;
  }
  for(let dl=0;dl<=1;dl++)for(let dh=0;dh<=1;dh++){
   let l=u+dl,h=v+dh;if(l>=h||h-l>=W||l>lo[k]||h>hi[k]||l+k-r<lo[k]||h+k-r<hi[k]||l<Math.max(0,r-t)||h>Math.min(s,r))continue;
   Y.lo[r]=l;Y.hi[r]=h;const AA=[],BB=[];
   for(let i=l;i<=h;i++){AA.push((A[i-u]??0n)+(A[i-u-1]??0n));BB.push((B[i-u]??0n)+(B[i-u-1]??0n));}
   rec(r+1,l,h,AA,BB);
  }
 }
 rec(2,0,1,[1n,0n],[0n,1n]);return {n:X.n,k,W,seen,pass,firstBest,best:[String(best.num),String(best.den)],win};
}

console.log(JSON.stringify({caps:[q23(),uq(0),uq(2)].flatMap(X=>[7,9,11].flatMap(k=>[3,4].map(W=>caps(X,k,W))))}));
