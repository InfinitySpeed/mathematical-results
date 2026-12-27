function char(d,max){
 let A=[1n],B=[1n];if(d===0)return A;
 for(let j=1;j<=d;j++){
   let z=Array(Math.min(j,max)+1).fill(0n);for(let i=0;i<z.length;i++){
    z[i]=(j===d?1n:2n)*(A[i]??0n)-(A[i-1]??0n)-(j===1?0n:B[i]??0n);}
   [A,B]=[z,A];
 }return A;
}
function traceP(d,max){let c=char(d,max),f=[0n];for(let n=1;n<=max;n++){
 let s=-BigInt(n)*(c[n]??0n);for(let i=1;i<n&&i<c.length;i++)s-=c[i]*f[n-i];f.push(s);}return f;}
function scaledPoly(val){
 let d=val.length-1,delta=val.slice(),p=[1n],P=Array(d+1).fill(0n),fac=1n,F=1n;
 for(let i=2;i<=d;i++)F*=BigInt(i);
 for(let k=0;k<=d;k++){
  for(let j=0;j<p.length;j++)P[j]+=p[j]*(F/fac)*delta[0];
  delta=delta.slice(1).map((u,i)=>u-delta[i]);
  let q=Array(p.length+1).fill(0n);p.forEach((v,i)=>{q[i]-=BigInt(k)*v;q[i+1]+=v});p=q;fac*=BigInt(k+1);
 }return {P,F};
}

const max=120,D=2*max+2,K=Array.from({length:D+1},(_,i)=>traceP(i+1,max));let count=0,av=[];
for(let n=3;n<=max;n++){const val=Array.from({length:2*n+3},(_,m)=>K.slice(0,m+1).reduce((s,v,j)=>s+BigInt(m+1-j)*v[n],0n));
 const {P}=scaledPoly(val);const neg=P.flatMap((x,k)=>x<0n?[k]:[]);if(neg.length&&n<13)throw Error('minimality');
 if(n>=13){const templ=Array.from({length:2*n+3},(_,i)=>i).filter(i=>(n%2===1&&i===1)||(i>=2&&i<=2*n-25&&((i+2*(n%2))%4>=2)));
 if(neg.join()!=templ.join())av.push([n,neg.slice(0,5),neg.at(-1),templ.at(-1)]); else count++;}
}
let checks=0;const b=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r;};
for(let t=0;t<=20;t++){let M=[0n],T=BigInt(t);
 for(let m=1;m<=30;m++){
   let l=2*m+2;
   let X=(2n*T+5n)**BigInt(l)-1n-(T+2n)*(T+3n)/2n*(3n**BigInt(l)-1n);
   for(let j=2;j<=m+1;j++)X-=2n*(2n**BigInt(2*j))*b(l,2*j)*M[m+1-j];
   const q=8n*b(l,2);if(X%q)throw Error('division'); M.push(X/q);
   let direct=0n;for(let i=1;i<=t+1;i++)direct+=BigInt(t+2-i)*(BigInt(2*i+1)**BigInt(2*m)-1n);
   if(M[m]!==direct)throw Error('antiderivative failure');checks++;
 }}
console.log(JSON.stringify({count,av,checks}));
