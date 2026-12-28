const abs=x=>x<0n?-x:x,gcd=(x,y)=>y?gcd(y,x%y):abs(x),norm=([a,b,c])=>{if(c<0n){a=-a;b=-b;c=-c}let g=gcd(gcd(a,b),c);return [a/g,b/g,c/g]},isqrt=n=>{if(n<0n)throw Error("sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y}};const fl=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d);
function floor([a,b,c],d){let h=isqrt(b*b*d);if(b<0n)h=-h-1n;return fl(a+h,c)}
function reciprocal([a,b,c],i,d){a-=i*c;return norm([-a*c,b*c,b*b*d-a*a])}
const add=([a,b,c],n)=>norm([a+n*c,b,c]),neg=([a,b,c])=>[-a,-b,c],scale=([a,b,c],p,q=1n)=>norm([a*p,b*p,c*q]);
const inv=(z,d)=>reciprocal(z,0n,d);
const sub=(x,y)=>norm([x[0]*y[2]-y[0]*x[2],x[1]*y[2]-y[1]*x[2],x[2]*y[2]]);
const mul=(x,y,d)=>norm([x[0]*y[0]+x[1]*y[1]*d,x[0]*y[1]+x[1]*y[0],x[2]*y[2]]);
let checks=0,steps=0;
function grammar(x,d,parity){let v=x,seen=new Set();for(let n=0;n<10000;n++){if(n>0){let key=v.join()+","+n%2;if(seen.has(key))return;seen.add(key)}
let a=floor(v,d);if(n>0){if(a<1n||n%2===parity&&a!==2n)throw Error("digit: "+[a,n,v,d]);checks++;}v=reciprocal(v,a,d);steps++}throw Error("unexpected long cycle")}
function verify(x,y,p,q,d){let z=mul(x,y,d);if(z[1]!==0n||z[0]*q!==p*z[2])throw Error("product:"+[x,y,z,p,q,d]);grammar(x,d,0);grammar(y,d,0);return z}
let plus=0,minus=0,arithmetic=0,negative=0,extra=0;
for(let q=1n;q<=35n;q++)for(let B=1n;B<=5n;B++)for(let sig of [1n,-1n]){let p=B*q+sig;if(p<1n)continue;let K=p*q,d=K*(K+1n),c=norm([-K,1n,1n]);let m=B*q+2n*K,n=q;let x=add(scale(inv(add(c,m),d),sig),1n),y=add(scale(inv(add(c,n),d),sig),B);
if(sig===-1n){x=neg(x);y=neg(y);minus++}else plus++;verify(x,y,p,q,d)}
for(let s=1n;s<=50n;s++)for(let n=1n;n<=3n;n++){let p=8n*s,q=4n*s*n+2n*s-1n;let m=q,h=0n,v=n,D=p*p*v*v+4n*p*(q-p*n*h),c=norm([-p*v,1n,2n*p]);verify(inv(add(c,m),D),add(inv(add(c,n),D),p),p,q,D);arithmetic++}
for(let s=1n;s<=50n;s++)for(let q=1n;q<=13n;q+=2n){if(gcd(s,q)!==1n)continue;let p=8n*s,M=4n*s*q,D=M*M-1n,delta=[M,-1n,1n],z=add(neg(delta),1n),aW=sub([1n,0n,2n],scale(delta,s,q)),aWp=sub([1n,0n,2n],scale(delta,q,4n*s));grammar(aW,D,1);grammar(aWp,D,1);
let n=(q-1n)/2n+2n*q,g=scale(z,1n,2n),b=inv(add(g,n),D),bprime=inv(add(aW,s*(2n*n+1n)/q-1n),D),c=inv(add(bprime,2n),D);
if(sub(sub([p/2n,0n,1n],scale(b,q)),scale(c,p)).some((v,i)=>i<2&&v!==0n))throw Error("negative relation");
let m=(q-1n)/2n+q,I=3n*p/2n;verify(add(b,-I),inv(add(c,m),D),-p,q,D);negative++}
for(let s=1n;s<=20n;s++)for(let m1=3n;m1<=9n;m1+=2n)for(let d0=1n;d0<=7n;d0+=2n){for(let k=1n;k<=s*(m1+d0)/2n;k+=2n){if(s*(m1+d0)%k)continue;let p=8n*s,q=2n*s*m1*d0-k;if(q<1n||gcd(p,q)!==1n)continue;let n=(m1-1n)/2n,h=(d0-1n)/2n,v=n+h,m=q+h,D=p*p*v*v+4n*p*(q-p*n*h),c=norm([-p*v,1n,2n*p]);verify(inv(add(c,m),D),add(inv(add(c,n),D),p),p,q,D);extra++}}
let posWa=0,firstRow=0;
function positiveWa(p,q,N){let a=p*q/(4n*N);if(a<1n||p*q%(4n*N)!==0n||(N+1n)%(2n*a)!==0n||N+1n<4n*a)throw Error("criterion");let M=N+1n,D=M*M-1n,delta=[M,-1n,1n],z=add(neg(delta),1n),wa=sub([1n,0n,2n],scale(delta,a)),wap=sub([1n,0n,2n],scale(delta,1n,4n*a));grammar(wa,D,1);grammar(wap,D,1);
let g=scale(z,1n,2n),b=inv(add(g,q),D),K=p/2n,bp=inv(add(wa,K*q+K/2n+a-1n),D),c=inv(add(bp,2n),D);let t=sub(sub(scale(b,q),scale(c,p)),[1n-K,0n,1n]);if(t[0]!==0n||t[1]!==0n)throw Error("positive relation");
let m=1n;while((p*m+K-1n)%q!==0n)m++;let i=(p*m+K-1n)/q;
verify(add(b,i),inv(add(c,m),D),p,q,D)}
for(let a=1n;a<=30n;a++)for(let j=2n;j<=6n;j++){let N=2n*a*j-1n,p=4n*a*N,q=1n;positiveWa(p,q,N);posWa++}
for(let q=1n;q<=1001n;q+=2n){let p=8n;if(q===3n)continue;else if(q%4n===3n)positiveWa(p,q,q);else if(q===1n){let K=p*q,D=K*(K+1n),c=norm([-K,1n,1n]),B=p-1n;verify(add(inv(add(c,B+2n*K),D),1n),add(inv(add(c,1n),D),B),p,q,D)}else{let n=(q-1n)/4n,v=n,D=p*p*v*v+4n*p*q,c=norm([-p*v,1n,2n*p]);verify(inv(add(c,q),D),add(inv(add(c,n),D),p),p,q,D)}firstRow++}
globalThis.result={plus,minus,arithmetic,negative,extra,posWa,firstRow,grammarChecks:checks,quadraticSteps:steps,productChecks:plus+minus+arithmetic+negative+extra+posWa+firstRow};
console.log(globalThis.result);