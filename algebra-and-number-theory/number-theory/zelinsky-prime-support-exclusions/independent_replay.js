const SIEVE=5000000,sv=new Uint8Array(SIEVE+1);for(let i=2;i*i<=SIEVE;i++)if(!sv[i])for(let j=i*i;j<=SIEVE;j+=i)sv[j]=1;let primes=[];for(let i=3;i<=SIEVE;i+=2)if(!sv[i])primes.push(i);
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function powmod(a,d,n){let r=1n;for(a%=n;d;d>>=1n,a=a*a%n)if(d&1n)r=r*a%n;return r}
function prime(n){if(n<2n)return false;if(n<=BigInt(SIEVE))return !sv[Number(n)];if(n%2n===0n)return false;let d=n-1n,s=0;while(d%2n===0n){d/=2n;s++}for(let a of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n]){if(a>=n)continue;let x=powmod(a,d,n);if(x===1n||x===n-1n)continue;let ok=false;for(let j=1;j<s;j++){x=x*x%n;if(x===n-1n){ok=true;break}}if(!ok)return false}if(n>=318665857834031151167461n)return null;return true}
function bis(x){let l=0,h=primes.length;while(l<h){let m=(l+h)>>1;if(primes[m]<x)l=m+1;else h=m}return l}
function upper(P,B,r){let A=B-P,hi=BigInt(r)*B/A+2n,lo=1n,rr=BigInt(r);while(hi-lo>1n){let m=(hi+lo)/2n;if(P*m**rr>B*(m-1n)**rr)lo=m;else hi=m}return lo}

const SCALE=1n<<40n;
function ceil(a,b){return (a+b-1n)/b}
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function emin(p,R){let e=2,v=p*p;while(v<2n*R){v*=p;e++}return [e,v]}
function tau(p,R){return ceil(SCALE*R,emin(p,R)[1])}
function W(pp,R){let s=0n,m=null;for(let p of pp){let t=tau(p,R);s+=t;let v=(p-1n)*t;if(m===null||v<m)m=v}return s+m}
function Wmax(pp,L,H){let w=W(pp,H);for(let p of pp){let v=emin(p,L)[1],r=(v-1n)/2n;while(r<=H){if(r>=L){let q=W(pp,r);if(q>w)w=q}v*=p;r=(v-1n)/2n}}return w}
function capTau(pLo,pHi,L,H){let [e,_]=emin(pHi,L);let x=ceil(SCALE*H,pLo**BigInt(e));return x<SCALE/2n?x:SCALE/2n}
function min(a,b){return a<b?a:b}
function max(a,b){return a>b?a:b}
function add(a,b){return [a[0]*b[1]+b[0]*a[1],a[1]*b[1]]}
function less(a,b){return a[0]*b[1]<b[0]*a[1]}
function cap(pLo,pHi,L,H,Pprod,Qhi){let e=emin(pHi,L)[0],v=[H,pLo**BigInt(e)],w=[Pprod*Qhi,pLo**BigInt(e-1)];if(less(w,v))v=w;if(less([1n,2n],v))v=[1n,2n];return v}
function exactPrefixBound(pp,L,H,xcap,qcap,g){let powers=pp.map(p=>emin(p,L)[1]);while(true){let end=H;for(let v of powers)end=min(end,(v-1n)/2n);let s=add(xcap,qcap),m=null;for(let i=0;i<pp.length;i++){let t=[end,powers[i]];s=add(s,t);let v=[(pp[i]-1n)*end,powers[i]];if(m===null||less(v,m))m=v}s=add(s,m);if(s[0]>g*s[1])return false;if(end===H)return true;for(let i=0;i<pp.length;i++)if((powers[i]-1n)/2n===end)powers[i]*=pp[i]}}
function replay(start,k){let pp=start.map(BigInt),P=pp.reduce((a,b)=>a*b,1n),B=pp.reduce((a,b)=>a*(b-1n),2n),gs=[];for(let g=1n;2n*g<pp[0]+BigInt(k)-1n;g+=2n)if(g%gcd(P,B)===0n&&!(pp[0]===3n&&g===1n))gs.push(g);let count=Array(k+1).fill(0),prefixTests=0,tailRoots=0,boxes=0,excluded=0n,rootX=0n,scans=0n,divhits=0,candidates=[],unknown=0;
function walk(pp,P,B,gs){let j=pp.length,A=B-P,r=k-j;if(A<=0n||!gs.length)return;count[j]++;let L=max(B/A+1n,pp.at(-1)+1n),U=(BigInt(r)*B-1n)/A;if(j===k-2){for(let g of gs){let F=B*P-A*g;if(F<=0n)continue;let x0=L,x1=min(U,(B+isqrt(F-1n))/A);if(x0%2n===0n)x0++;if(x1%2n===0n)x1--;if(x1<x0)continue;tailRoots++;rootX+=(x1-x0)/2n+1n;
function seg(x0,x1){boxes++;let u0=A*x0-B,u1=A*x1-B,q0n=B*u1+F,q0d=A*u1,q1n=B*u0+F,q1d=A*u0;let qlo=max(ceil(q0n,q0d),x0+1n),qhi=q1n/q1d;let Rlo=ceil(P*(u1+B)*q0n,A*q0d),Rhi=P*(u0+B)*q1n/(A*q1d);if(qlo>qhi||Rlo>Rhi||exactPrefixBound(pp,Rlo,Rhi,cap(x0,x1,Rlo,Rhi,P,qhi),cap(qlo,qhi,Rlo,Rhi,P,x1),g)){excluded+=(x1-x0)/2n+1n;return}let num=(x1-x0)/2n+1n;if(num<=512n){for(let x=x0;x<=x1;x+=2n){scans++;let den=A*x-B,numer=B*(x-1n)-g;if(numer%den!==0n)continue;divhits++;let q=numer/den;if(q<=x)continue;candidates.push([x.toString(),q.toString(),pp.map(String),g.toString()])}return}let a=x0+2n*(num/3n-1n),b=x0+2n*(2n*num/3n-1n);seg(x0,a);seg(a+2n,b);seg(b+2n,x1)}seg(x0,x1)}return}
if(U>BigInt(SIEVE)){unknown++;return}for(let i=bis(Number(L));i<primes.length&&primes[i]<=Number(U);i++){let v=BigInt(primes[i]);prefixTests++;if(P*v**BigInt(r)<=B*(v-1n)**BigInt(r))break;let Q=P*v,D=B*(v-1n),d=gcd(Q,D),gg=gs.filter(g=>g%d===0n);if(gg.length)walk([...pp,v],Q,D,gg)}}
walk(pp,P,B,gs);if(rootX!==excluded+scans)throw Error("coverage");return {start,k,count,prefixTests,tailRoots,boxes,rootX:String(rootX),excluded:String(excluded),scans:String(scans),divhits,candidates,unknown}}
