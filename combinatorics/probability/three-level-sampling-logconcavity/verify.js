function check() {
const bin=(n,k)=>{if(!Number.isInteger(k)||k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z};
const C=Array.from({length:100},(_,n)=>Array.from({length:n+1},(_,k)=>bin(n,k)));
const B=(n,k)=>Number.isInteger(k)?C[n]?.[k]||0n:0n;
let groups=0,halfChecks=0,identity=0,lc=0,small=0,finiteFail=0,unrestricted=0,weightedCases=0;
for(let a=0;a<=20;a+=2)for(let b=0;b<=20;b++)for(let c=0;c<=20;c++)if((b-c)%2===0){let N=(a+b+c)/2,d=(c-b)/2;
let coeff=(d)=>{let z=0n;for(let j=0;j<=b;j++)z+=B(b,j)*B(c,j+d)*B(a,N-2*j-d);return z};
let delta=coeff(d)-coeff(d-1);groups++;if(a>=2||b%2===0){halfChecks++;if(delta<0n)throw Error("group "+[a,b,c]);}if(a===2&&b%2===1&&delta!==0n)throw Error("zero");}
for(let A=0;A<=10;A++)for(let b=0;b<=10;b++)for(let c=0;c<=10;c++)for(let n=0;n<=A+b+c;n++){
  let f=(i,d)=>{let m=n-i;return B(b,(m-d)/2)*B(c,(m+d)/2)};
  let h=(d)=>{let z=0n;for(let i=0;i<=A;i++)z+=B(A,i)*f(i,d);return z};
  for(let d=-b;d<=c;d++){let delta=h(d)**2n-h(d-1)*h(d+1);unrestricted++; if(A*A>=b*c){lc++;if(delta<0n)throw Error("lc "+[A,b,c,n,d]);if(A<=2)small++}
  let keep=0n,RHS=0n;
  for(let i=0;i<=A;i++)for(let j=Math.max(0,i-2);j<=Math.min(A,i+2);j++)for(let x=Math.max(0,i+j-A);x<=Math.min(i,j);x++)if(i+j-2*x<=2){
    keep+=B(A,i)*B(i,x)*B(A-i,j-x)*(f(i,d)*f(j,d)-f(i,d-1)*f(j,d+1));}
  for(let i=0;i<=A;i++){let F=f(i,d);if((i-(n-d))%2===0){let a=i*(A-i);RHS+=B(A,i)*((1n+BigInt(a))*F*F);let z=f(i-1,d-1)*f(i+1,d+1)+f(i+1,d-1)*f(i-1,d+1);RHS-=B(A,i)*BigInt(a)*z/2n;}
    else RHS-=B(A,i)*f(i-1,d)*f(i+1,d);}
  if(keep!==RHS)throw Error("identity "+[A,b,c,n,d,keep,RHS]);identity++;
  if(delta<keep)throw Error("reduction");if(A*A>=b*c&&keep<0n)finiteFail++;
  }}
if(finiteFail)throw Error("truncated finite fails "+finiteFail);
return {groups,halfChecks,identity,lc,small,unrestricted,finiteFail}}

function literal(){
let populations=0,pairs=0,indices=0,groups=0,negative=0;
for(let A=0;A<=6;A++)for(let B=0;B<=5;B++)for(let C=0;C<=5;C++)if(A+B+C<=10){let N=A+B+C,vals=[...Array(A).fill(0),...Array(B).fill(-1),...Array(C).fill(1)],zmask=(1<<A)-1;
let by=Array.from({length:N+1},()=>[]),score=[];
for(let mask=0;mask<1<<N;mask++){let n=0,d=0;for(let i=0;i<N;i++)if(mask>>i&1){n++;d+=vals[i]}by[n].push(mask);score[mask]=d;}
for(let n=0;n<=N;n++){let ds=new Map,g=new Map;for(let u of by[n])for(let v of by[n]){pairs++;let total=score[u]+score[v];if(total%2)continue;let d=total/2,e=score[u]-score[v],val=e===0?1:e===-2?-1:0;if(!val)continue;let key=[u&v,u^v,d].join(","),a=0;for(let t=(u^v)&zmask;t;t&=t-1)a++;g.set(key,{a,v:(g.get(key)?.v||0)+val});}
for(let [key,{a,v}]of g){groups++;if(a>=2&&v<0)throw Error("negative discarded group");let d=+key.split(",")[2],s=ds.get(d)||[0,0];s[0]+=v;if(a<=2)s[1]+=v;ds.set(d,s)}
for(let [d,[full,keep]]of ds){indices++;if(full<keep)throw Error("literal reduction");if(A*A>=B*C&&keep<0)throw Error("literal retained");if(full<0)negative++}
}populations++;}
return{populations,pairs,groups,indices,negative}}

console.log(JSON.stringify({retained:check(),literal:literal()}));
