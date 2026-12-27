// Node.js: exact integer complex 2x2 certificates; no floating decisions.
const add=([a,b],[c,d])=>[a+c,b+d],neg=([a,b])=>[-a,-b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],conj=([a,b])=>[a,-b],abs2=([a,b])=>a*a+b*b,sc=([a,b],x)=>[a*x,b*x],zero=[0n,0n];
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];function check(ok,msg){if(!ok)throw Error(msg)}
// For a matrix M with entries numerator/den, ||M||^2<= targetNum/targetDen.
function opLE(a,b,c,d,den,tNum,tDen=1n){const x=tNum*den*den-tDen*(abs2(a)+abs2(c)),y=tNum*den*den-tDen*(abs2(b)+abs2(d)),z=sc(add(mul(conj(a),b),mul(conj(c),d)),tDen);return x>=0n&&y>=0n&&x*y>=abs2(z)}
function traceLE(a,b,c,d,N){let k=N*N-abs2(a)-abs2(b)-abs2(c)-abs2(d);return k>=0n&&k*k>=4n*abs2(sub(mul(a,d),mul(b,c)))}
function radGE(k,p,q){if(k>=0n){let a=q-p-k*k;return a<=0n||4n*k*k*p>=a*a}let a=p-q-k*k;return a>=0n&&a*a>=4n*k*k*q}
let count={matrixCandidates:0,matrixContractions:0,normAttainers:0,nonNormal:0,deltaZero:0,deltaPositive:0,traceCandidates:0,traceContractions:0,traceInequality:0,extremePhase:0,transferRational:0};
function matrixTest(a,b,c,d,N){count.matrixCandidates++;if(!opLE(a,b,c,d,N,1n))return;count.matrixContractions++;const am=sub(a,[N,0n]),dm=sub(d,[N,0n]),r=abs2(am)+abs2(c),rr=abs2(b)+abs2(dm);if(!eq(add(mul(conj(am),b),mul(conj(c),dm)),zero)||r<rr)return;count.normAttainers++;if(abs2(b)!==abs2(c)||!eq(add(mul(conj(a),b),mul(conj(c),d)),add(mul(a,conj(c)),mul(b,conj(d)))))count.nonNormal++;
const t=4n*N*N-r,beta=add(a,[N,0n]),Delta=t-abs2(beta);
check(t>=0n&&Delta>=0n,'t delta');check(abs2(beta)+abs2(b)<=t&&abs2(beta)+abs2(c)<=t,'row & col');check(2n*N*beta[0]<=t,'transfer disk');
if(Delta===0n){count.deltaZero++;check(eq(b,zero)&&eq(c,zero),'zero slack');check(opLE(beta,b,c,zero,N,t,N*N),'pinch error');return}
count.deltaPositive++;const Dz=add(sc(d,Delta),mul(mul(c,conj(beta)),b)),den=N*Delta,En=neg(mul(mul(c,conj(beta)),b));
check(abs2(Dz)<=den*den,'contractive completion');check(opLE(sc(beta,Delta),sc(b,Delta),sc(c,Delta),En,den,t,N*N),'exact completion error');const zden=sub([t,0n],sc(conj(beta),N));check(abs2(sc(conj(beta),N))<=abs2(zden),'Schur disk');count.transferRational++;
}
function traceTest(a,b,c,d,N){count.traceCandidates++;if(!traceLE(a,b,c,d,N))return;count.traceContractions++;const am=sub(a,[N,0n]),s=abs2(am)+abs2(b)+abs2(c)+abs2(d),k=2n*N*N-2n*N*a[0]-s,p=4n*N*N*abs2(d),q=4n*abs2(sub(mul(am,d),mul(b,c)));check(radGE(k,p,q),'trace inequality');count.traceInequality++;}
for(let N=1n;N<=16n;N++){for(let aa=-N;aa<=N;aa++)for(let bb=-N;bb<=N;bb++)for(let cc=-N;cc<=N;cc++)for(let dd=-N;dd<=N;dd++){let a=[aa,0n],b=[bb,0n],c=[cc,0n],d=[dd,0n];matrixTest(a,b,c,d,N);if(N<=9n)traceTest(a,b,c,d,N)}}
const digits=[];for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++)digits.push([a,b]);for(const a of digits)for(const b of digits)for(const c of digits)for(const d of digits){matrixTest(a,b,c,d,3n);traceTest(a,b,c,d,3n)}
// Exact phase optimality lower triangle inequality |lambda+h|+1-h>=|lambda+1|.
for(let i=-25n;i<=25n;i++)for(let j=1n;j<=25n;j++){let den=i*i+j*j,lam=[i*i-j*j,2n*i*j];for(let h=0n;h<=20n;h++){let pp=abs2(add(sc(lam,20n),[h*den,0n])),qq=abs2(add(sc(lam,20n),[20n*den,0n]));check(radGE((20n-h)*den,pp,qq),'phase lower');count.extremePhase++}}
console.log(JSON.stringify(count));