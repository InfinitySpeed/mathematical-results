function sequence(n,A=-1,B=-1){
 const g=new Int32Array(n+1);g[0]=1;
 for(let i=1;i<=n;i++){const j=i>>1;g[i]=i&1?2*B*(g[j-1]??0):g[j]+A*(g[j-1]??0)}
 return g;
}
function product(n){
 const a=new Int32Array(n+1);a[0]=1;for(let d=1;2*d<=n;d*=2)for(let i=n;i>=2*d;i--)a[i]-=a[i-2*d]+2*(a[i-3*d]??0);return a;
}
function inverseTable(p){
 const I=new Int32Array(p); I[1]=1;for(let i=2;i<p;i++)I[i]=(p-Math.floor(p/i)*I[p%i]%p)%p;return I;
}
function normalIndices(g,N,p){
 const L=2*N-1,I=inverseTable(p),Z=new Uint8Array(N+1);
 let A=new Int32Array(L+1),B=new Int32Array(L+1),d=L,e=L-1; A[L]=1;
 for(let k=0;k<L;k++)B[L-1-k]=((g[k-1]??0)%p+p)%p;
 while(e>=0&&!B[e])e--;
 while(e>=0&&L-e<=N){Z[L-e]=1;const inv=I[B[e]];while(d>=e){
  let c=(p-A[d]*inv%p)%p;const shift=d-e;
  if(c)for(let k=0;k<=e;k++)A[k+shift]=(A[k+shift]+c*B[k])%p;
  while(d>=0&&!A[d])d--;
 }
 [A,B]=[B,A];[d,e]=[e,d];
 }return Z;
}
function finite(N){
 const g=sequence(2*N),g2=product(2*N);
 if(g.some((v,i)=>v!==g2[i]))throw Error('product and recurrence disagree');
 const missing=new Set(Array.from({length:N-1},(_,i)=>i+2)), found=new Int32Array(N+1), summary=[];
 for(const p of [1009,1013,1019,1021,1031,1033]){
 const z=normalIndices(g,N,p),pre=missing.size;
 for(const n of missing)if(z[n]){missing.delete(n);found[n]=p;}
 summary.push([p,N-1-pre,pre-missing.size]);if(!missing.size)break;
 }
 return {N,missing:[...missing],summary,selected:[601,1001,1500,N].map(n=>[n,found[n]])};
}
function complexityOrders(g,N,p){
 const L=2*N-1,a=Int32Array.from({length:L},(_,i)=>((g[i-1]??0)%p+p)%p),I=inverseTable(p);
 const C=new Int32Array(L+1),B=new Int32Array(L+1),T=new Int32Array(L+1),good=new Uint8Array(N+1);
 C[0]=B[0]=1;let l=0,lb=0,shift=1,b=1;
 for(let k=0;k<L;k++){
  let x=a[k]; for(let j=1;j<=l;j++)x=(x+C[j]*a[k-j])%p;
  if(!x){shift++;}
  else{
   const jump=2*l<=k;
   if(jump)for(let j=0;j<=l;j++)T[j]=C[j];
   const c=p-x*I[b]%p;for(let j=0;j<=lb;j++)C[j+shift]=(C[j+shift]+c*B[j])%p;
   if(jump){for(let j=0;j<=l;j++)B[j]=T[j];lb=l;l=k+1-l;b=x;shift=1;}
   else shift++;
  }
  if(!(k&1)&&l===(k+2)>>1)good[(k+2)>>1]=1;
 }
 return good;
}
function independent(N){
 const g=sequence(2*N);let hit=new Uint8Array(N+1),checked=[];
 for(const p of [1009,1013,1019,1021]){
 const z=complexityOrders(g,N,p),w=normalIndices(g,N,p);
 let covered=0;
 for(let n=2;n<=N;n++){if(z[n]!==w[n])throw Error([p,n,z[n],w[n]]);if(z[n])hit[n]=1;covered+=hit[n];}
 checked.push([p,covered]);if(covered===N-1)break;
 }
 return checked;
}function bare(A){
 const B=A.map(r=>r.map(BigInt)),n=A.length; if(!n)return 1n;
 let prev=1n,sgn=1n;
 for(let i=0;i<n-1;i++){let j=i;while(j<n&&!B[j][i])j++;if(j===n)return 0n;if(j!==i){[B[i],B[j]]=[B[j],B[i]];sgn=-sgn;}
 const p=B[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){const v=B[j][k]*p-B[j][i]*B[i][k];if(v%prev)throw Error('nonexact');B[j][k]=v/prev;}prev=p;
 }return sgn*B[n-1][n-1];
}
function check(g,limit){
 const q=n=>g[n]??0, a=n=>q(n-1), h=k=>((q(k+2)-3*q(k+1)+3*q(k)-q(k-1))/2)&1, values=[],valuations=[],controls=[];
 for(let n=2;n<=limit;n++){
 const M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>a(i+j))),D=bare(M);
 if(!D)throw Error('zero '+n);
 const U=D/(1n<<BigInt(n-2));if(D!==U<<BigInt(n-2))throw Error('divisibility '+n);
 if((n%4!==1)!==!!(U&1n)||n%4===1&&U%4n)throw Error('claimed congruence '+n);
 let val=0,tmp=U;while(!(tmp&1n)){val++;tmp>>=1n;}
 if(n<=10)values.push(D.toString());
 if(n%4===1)valuations.push([n,val]);
 const ids=Array.from({length:n-2},(_,i)=>i+2), u=i=>[a(i)-a(i-2),a(i+1)-a(i-1)];
 const K=ids.map(i=>ids.map(j=>{const A=a(i+j)-a(i+j-2)*2+a(i+j-4),b=u(i),c=u(j);const w=A-b[0]*c[1]-b[1]*c[0];if(w%2)throw Error('division');if((i^j)&1){const k=((i>>1)+(j>>1)-2);if((w/2&1)!==h(k))throw Error('gamma mismatch');}return w/2}));
 if(-bare(K)!==U)throw Error('exact Schur mismatch');
 controls.push(n);
 }
 return {values,valuations,exactChecks:controls.length};
}
function parameters(){
 let count=0,zeros=[];
 for(const A of [-9,-5,-1,3,7])for(const B of [-5,-3,-1,1,3,5]){
  const g=sequence(46,A,B);
  for(let n=2;n<=24;n++){
   const H=bare(Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>g[i+j-1]??0))),p=1n<<BigInt(n-2),R=H/p;
   if(H%p||((n%4!==1)!==!!(R&1n))||n%4===1&&R%4n)throw Error([A,B,n]);
   count++;if(!H)zeros.push([A,B,n]);
  }
 }
 return {count,zeros};
}
function literal(N){
 const g=sequence(2*N),p=1009,I=inverseTable(p),known=normalIndices(g,N,p);let count=0;
 for(let n=2;n<=N;n++){
 const b=Array.from({length:n},(_,i)=>Int32Array.from({length:n},(_,j)=>((g[i+j-1]??0)%p+p)%p));
 let okay=true;
 for(let i=0;i<n;i++){let j=i;while(j<n&&!b[j][i])j++;if(j===n){okay=false;break;}if(j!==i)[b[j],b[i]]=[b[i],b[j]];const inv=I[b[i][i]];
 for(let k=i+1;k<n;k++){const c=(p-b[k][i]*inv%p)%p;if(c)for(let l=i+1;l<n;l++)b[k][l]=(b[k][l]+c*b[i][l])%p;}
 }
 if(okay!==!!known[n])throw Error(['literal mismatch',n]);count++;
 }
 return count;
}

const N=Number(process.argv[2]??15000);
if(!Number.isInteger(N)||N<601||N>15000)throw Error('choose an integer N from 601 to 15000');
const results={exact:check(sequence(144),72),parameters:parameters(),literal:literal(95),finite:finite(N),independent:independent(N)};
if(results.finite.missing.length||results.independent.at(-1)[1]!==N-1)throw Error('Incomplete verification');
console.log(JSON.stringify(results));
