
const F=[1n]; for(let i=1;i<=128;i++)F[i]=BigInt(i)*F[i-1];
function Jscaled(a,b){ // Gamma ratios at p=2; result N/D * pi^(h/2)
 function G(t){if(!(t&1))return [F[t/2],1n,0];const s=(t+1)/2;return [F[2*s],4n**BigInt(s)*F[s],1];}
 const [x,y,j]=G(a),[u,v,k]=G(b),[h,i,l]=G(a+b);return [x*u*i,y*v*h,j+k-l];
}
let exact=0,monotone=0,vol=0,sp=0;
function B(a,b){const [x,y,j]=Jscaled(a,b);return [F[a+b]*x*x,F[a]*F[b]*y*y,j];}
function compare(x,y){const e=x[2]-y[2];let a=x[0]*y[1],b=y[0]*x[1];
 if(e>=0){a*=333n**BigInt(e);b*=106n**BigInt(e);}else{a*=113n**BigInt(-e);b*=355n**BigInt(-e);}
 return a>b;}
for(let a=1;a<=20;a++)for(let b=1;b<=20;b++){let x=B(a,b); if(!compare(x,[1n,1n,0]))throw Error('p2 positivity');exact++;
 if(!compare(B(a+1,b),x)||!compare(B(a,b+1),x))throw Error('coordinate');monotone+=2;}
for(let a=1;a<=15;a++)for(let b=1;b<=15;b++){let m=a+b; // product cube moments and sum octahedron moment formulas
 const cubeM=2n**BigInt(m), crossM=2n**BigInt(m+1), crossD=F[m+2];
 if(cubeM*crossM*3n!==2n**BigInt(2*m+1)*3n||crossD!==F[m+2])throw Error('endpoint');
 const [n0,d0,h0]=B(a,b),[n1,d1,h1]=B(a+2,b);
 if(!compare([n1,d1,h1],[n0,d0,h0]))throw Error('matrix block > volume term');sp++;
 }
function integrate(a,b,p){let s=0; const N=20000;for(let i=0;i<N;i++){const t=(i+0.5)/N;s+=a*t**(a-1)*(1-t**p)**(b/p);}return s/N;}
const diag=[];
for(const [a,b] of [[1,1],[1,3],[2,2],[2,4],[3,4],[4,5],[5,7],[8,3]]){
 let came=0;for(const p of [1.25,1.5,2,3,5]){const q=p/(p-1);
 const bin=Number(F[a+b])/Number(F[a]*F[b]);const J=integrate(a,b,p),U=integrate(a,b,q),back=integrate(b,a,p);
 if(Math.abs(J-back)>3e-5)throw Error('quadrature');const g=bin*J*U;if(g<=1)throw Error('quadrature sign');
 if(p<=2&&g<came-1e-8)throw Error('quadrature monotonicity');if(p<=2)came=g;
 if(p===2){const [n,d,h]=B(a,b);if(Math.abs(g-Number(n)/Number(d)*Math.PI**h)>3e-5)throw Error('p2 integration');}
 diag.push([a,b,p,g]);}
}
console.log(JSON.stringify({exact,monotone,sp,diagnostics:diag.length,examples:diag.filter(t=>t[2]===2)}));

const abs=x=>x<0n?-x:x;
function gcd(a,b){while(b)[a,b]=[b,a%b];return abs(a);}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return [a/g*BigInt(b<0n?-1:1),abs(b)/g];};
const add=(a,b)=>Q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]), mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const s=(...L)=>L.reduce(add,Q(0)),m=(...L)=>L.reduce(mul,Q(1)),show=a=>a[0]+'/'+a[1];
const K=[[2,0],[1,2],[-1,1],[-2,0],[-1,-2],[1,-1]].map(r=>r.map(x=>Q(x)));
const det=(x,y)=>sub(mul(x[0],y[1]),mul(x[1],y[0]));
const O=K.map((a,i)=>{const b=K[(i+1)%K.length],d=det(a,b);return [div(sub(b[1],a[1]),d),div(sub(a[0],b[0]),d)];});
function moments(V){let area=Q(0),xx=Q(0),zz=Q(0),xz=Q(0);for(let i=0;i<V.length;i++){
 const [a,b]=V[i],[c,d]=V[(i+1)%V.length],g=det([a,b],[c,d]); area=add(area,m(g,Q(1,2)));
 xx=add(xx,m(g,s(m(a,a),m(a,c),m(c,c)),Q(1,12)));
 zz=add(zz,m(g,s(m(b,b),m(b,d),m(d,d)),Q(1,12)));
 xz=add(xz,m(g,s(m(Q(2),a,b),m(a,d),m(c,b),m(Q(2),c,d)),Q(1,24)));
 }return [area,xx,xz,zz];}
const A=moments(K),B=moments(O),T=s(m(A[1],B[1]),m(A[3],B[3]),m(Q(2),A[2],B[2]));
const c2=Q(4,9), c2true=Q(32,72); // c2=4/9
if(show(c2)!==show(c2true))throw Error();
const V=mul(A[0],B[0]),normV=m(V,Q(1,8)),normT=div(T,c2),rT=add(normT,normV);
const U=mul(sub(m(A[1],A[3]),m(A[2],A[2])),sub(m(B[1],B[3]),m(B[2],B[2])));
const normDet=div(U,m(c2,c2));
console.log(JSON.stringify({K:A.map(show),polar:B.map(show),V:show(normV),T:show(normT),prismT:show(rT),Det:show(normDet)}));
function slices(V){
 const v=[...new Map(V.map(([x])=>[show(x),x])).values()].sort((a,b)=>{const [n]=sub(a,b);return n<0n?-1:n>0n?1:0;});let out=[Q(0),Q(0),Q(0),Q(0)];
 for(let i=1;i<v.length;i++){
 const l=v[i-1],r=v[i],mid=m(s(l,r),Q(1,2));const E=[];
 for(let j=0;j<V.length;j++){let [a,b]=V[j],[d,e]=V[(j+1)%V.length];if(sub(a,mid)[0]*sub(d,mid)[0]>=0n)continue;E.push(x=>add(b,m(sub(x,a),div(sub(e,b),sub(d,a)))));}
 E.sort((a,b)=>sub(a(mid),b(mid))[0]<0n?-1:1);if(E.length!==2)throw Error('slice');
 function f(x){const [a,b]=E.map(g=>g(x));let g=sub(b,a);return [g,m(x,x,g),m(Q(1,2),x,sub(m(b,b),m(a,a))),m(Q(1,3),sub(m(b,b,b),m(a,a,a)))];}
 const [P,R,S]=[l,mid,r].map(f);out=out.map((x,j)=>s(x,m(div(sub(r,l),Q(6)),s(P[j],m(Q(4),R[j]),S[j]))));
 }return out;}
for(const X of [K,O])if(slices(X).map(show).join()!==moments(X).map(show).join())throw Error('polygon integrals');
const dis=sub(add(normDet,Q(1)),normT),prismBlockMinBound=add(m(Q(1,1),normV),normT);
if(dis[0]<=0n)throw Error();
console.log(JSON.stringify({detOfNormalizedDifference:show(dis),prismTrace:show(prismBlockMinBound),independentIntegrations:2}));