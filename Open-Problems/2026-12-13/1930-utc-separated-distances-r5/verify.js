/* Exact certificate; Node.js with no dependencies. */
function verify(){
const D=10n**24n;
const FLOOR=(x,y)=>x>=0n?x/y:-((-x+y-1n)/y), CEIL=(x,y)=>-FLOOR(-x,y);
const io=x=>[x,x], F=x=>{let [a,b=""]=x.split(".");let s=a.startsWith("-")?-1n:1n;return io(s*(BigInt(a.replace("-","")||"0")*D+ BigInt(b.padEnd(24,"0")||"0")))};
const iadd=([a,b],[c,d])=>[a+c,b+d], neg=([a,b])=>[-b,-a], sub=(a,b)=>iadd(a,neg(b));
const min=A=>A.reduce((a,b)=>a<b?a:b), max=A=>A.reduce((a,b)=>a>b?a:b);
const mul=([a,b],[c,d])=>{let L=[a*c,a*d,b*c,b*d];return [FLOOR(min(L),D),CEIL(max(L),D)]};
const div=(a,[c,d])=>{if(c<=0n)throw Error("denom");return mul(a,[FLOOR(D*D,d),CEIL(D*D,c)])};
const sq=x=>mul(x,x), abs=([a,b])=>a>=0n?[a,b]:b<=0n?[-b,-a]:[0n,max([-a,b])];
function isqrt(n){if(n<0n)throw Error("sqrt");if(n<2n)return n;let z=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let x=(z+n/z)>>1n;if(x>=z)return z;z=x;}}
const sqrt=([a,b])=>[isqrt(a*D),isqrt(b*D)+1n];
function trig(X,p){if(X[0]!==X[1]||abs(X)[1]>F("1.5")[1])throw Error("range");if(X[0]<0n&&p)return neg(trig(neg(X),p));let u=p?X:F("1"),S=u,x2=sq(X);for(let j=1;j<=18;j++){u=neg(div(mul(u,x2),io(BigInt((2*j+p-1)*(2*j+p))*D)));let v=iadd(S,u);if(j===18)return [min([S[0],v[0]]),max([S[1],v[1]])];S=v;}}
const OUT=x=>Number(x)/Number(D), T=(a,b)=>a[0]>b[1], K=(a,b)=>a[1]<b[0], limit=x=>io(x);
const seeds=[
["A","0.49764","0.34083","2.46051","-0.36416","0.0002","0.66308","0","0","1","0.85180"],
["grid21","0.496864","0.341463","2.467302","-0.35329","0.000057","0.693477","1.280410","21","1.1711","0.9981"],
["grid22","0.496523","0.340306","2.470318","-0.34953","0.000053","0.694511","1.276214","22","1.1632","0.9914"],
["grid27","0.497046","0.340996","2.465701","-0.35606","0.000051","0.688247","1.296554","27","1.1325","0.9651"]];
const N0=8192n;
function cert(row,second=false){const N=row[0]==='A'?32768n:N0;
let [id,...arr]=row,[R,P,w,phi,C,h,rot,Q,S,cap]=arr.map(F);
const beta=F("0.500006"),g=F("1.000002"), k=F("0.500002"), A=mul(F("2"),mul(R,P)),Ec=iadd(iadd(mul(F("2"),sq(R)),sq(P)),sq(C));
const cRot=trig(rot,0),sRot=trig(rot,1),rad=mul(sqrt(F("2")),R),slope=mul(mul(R,w),trig(div(w,F("4")),0)),native=mul(F("2"),mul(R,trig(div(w,F("4")),1)));
function at(t){let z=iadd(phi,mul(w,sub(t,F("0.75"))));if(z[0]!==z[1])z=io(z[0]); // t denominator is dyadic; exact floor bracket added below
let se=trig(z,1),co=trig(z,0); // any discarded z error is <= 2 lattice units
se=iadd(se,[-2n,2n]);co=iadd(co,[-2n,2n]);let E=iadd(Ec,mul(A,se)),p=iadd(E,sq(h));
let ret=div(mul(mul(mul(A,w),h),co),mul(mul(g,beta),p)),x=mul(R,co),y=iadd(mul(R,se),P);
return {ret,E,x,y,p,z};}
const range=(a,b)=>[min([a[0],b[0]]),max([a[1],b[1]])];
let lo=at(F("0.5")), hi=at(F("1"));
if(!(T(slope,F("1"))&&T(lo.E,F("0"))&&K(sq(native),lo.E)&& T(mul(beta,F("0.999997")),k) && K(abs(at(F("0.495")).z),F("1"))&&K(abs(at(F("1.005")).z),F("1"))))throw Error("construction "+id);
function ratio(e,x,y,p){
 const normal=iadd(iadd(iadd(rad,abs(sub(mul(x,cRot),mul(y,sRot)))),abs(iadd(mul(x,sRot),mul(y,cRot)))),C);
 return div(mul(mul(F("2"),h),iadd(sqrt(e),div(mul(F("2"),normal),Q))),mul(g,p));}
if(second&&!(T(lo.E,F("0.32"))&&K(hi.E,F("0.71"))&&T(h,F("0.68"))&&K(h,F("0.70"))&&K(A,F("0.35"))&&K(w,F("2.5"))&&K(R,F("0.50"))&&K(C,F("0.001"))&&T(Q,F("20"))))throw Error("Lipschitz guards");
let b=lo,ret=0n,mu=0n;
for(let i=0n;i<N;i++){
 let v=at(io(D/2n+(i+1n)*D/(2n*N)));
 if(!second){
 ret+=min([D,b.ret[0],v.ret[0]]);
 if(Q[0]){
 // cos(t) has at most one interior maximum, at zero. sin(t) increases.
 let xr=range(b.x,v.x);if(b.z[0]<=0n&&v.z[1]>=0n)xr[1]=R[1];
 let e=range(b.E,v.E),y=range(b.y,v.y);let f=ratio(e,xr,y,iadd(e,sq(h)));
 if(f[1]>mu)mu=f[1];
 }
 }else{
 let c=at(io(D/2n+(2n*i+1n)*D/(4n*N)));
 ret+=min([D,c.ret[0]-CEIL(8n*D,4n*N)]);
 if(Q[0]){let f=ratio(c.E,c.x,c.y,c.p)[1]+CEIL(6n*D,4n*N);if(f>mu)mu=f;}
 }
 b=v;
}
let nu=D/2n+FLOOR(ret,2n*N), C0=div(sqrt(hi.E),sq(limit(nu))), grid=mul(C0,S);
if(Q[0]&&(!K(limit(mu),S)||!T(mul(S,slope),iadd(F("1"),div(mul(F("2"),sqrt(F("2"))),Q)))))throw Error("rounding "+id+" "+OUT(mu));
if(!K(grid,cap))throw Error("cap "+id+" "+OUT(grid[1]));
return {id,mu:OUT(mu),nu:OUT(nu),unscaled:OUT(C0[1]),grid:OUT(grid[1]),slope:OUT(slope[0]),macro:OUT(sub(lo.E,sq(native))[0]),cap:OUT(cap[0])};
}
return {first:seeds.map(x=>cert(x)),second:seeds.filter(x=>x[0]!=="A").map(x=>cert(x,true))};

}
console.log(JSON.stringify(verify(),null,2));
