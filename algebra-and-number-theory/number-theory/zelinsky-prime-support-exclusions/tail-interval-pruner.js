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
function runPruned(start,k,opts={}){let prefixLimit=opts.prefixLimit||5000000,tailLimit=opts.tailLimit||100000000,leaf=BigInt(opts.leaf||256),gFilter=opts.gFilter||null,counts=Array(k+1).fill(0),prefixTests=0,tailTests=0,divhits=0,comphits=0,unknownCount=0,unknown=[],surv=[],truncated=false,boxes=0,excludedBoxes=0,excludedX=0n,provedSingle=0,tailRoots=0;
let pp=start.map(BigInt),P=pp.reduce((a,b)=>a*b,1n),B=pp.reduce((a,b)=>a*(b-1n),2n);let GS=[];for(let g=1n;2n*g<pp[0]+BigInt(k)-1n;g+=2n){if(g%gcd(P,B)===0n&&(gFilter===null||gFilter.includes(Number(g)))&&!(pp[0]===3n&&g===1n))GS.push(g)}
function tail(pp,P,B,lo,hi,g){let A=B-P,F=B*P-A*g;if(F<=0n)return;hi=min(hi,(B+isqrt(F-1n))/A);if(lo%2n===0n)lo++;if(hi%2n===0n)hi--;if(hi<lo)return;tailRoots++;
function Q(x){return [B*(x-1n)-g,A*x-B]}
function box(l,h){if(truncated)return;boxes++;let [qHn,qHd]=Q(l),[qLn,qLd]=Q(h);if(qHd<=0n||qLd<=0n)throw Error("den");let qLo=ceil(qLn,qLd),qHi=qHn/qHd;if(qHi<=l||qHi<qLo){excludedBoxes++;excludedX+=(h-l)/2n+1n;return}qLo=max(qLo,l+1n);
let RLo=ceil(P*h*qLn,qLd),RHi=P*l*qHn/qHd;if(RHi<RLo){excludedBoxes++;excludedX+=(h-l)/2n+1n;return}
let w=Wmax(pp,RLo,RHi),cx=capTau(l,h,RLo,RHi),cq=capTau(qLo,qHi,RLo,RHi);cx=min(cx,ceil(SCALE*P*h*qHi,l*l)); // R/x^2 <= P*qHi/l, this bound is weaker but safe
cx=min(cx,ceil(SCALE*P*qHi,l));cq=min(cq,ceil(SCALE*P*h,qLo));
if(w+cx+cq<=SCALE*g){excludedBoxes++;excludedX+=(h-l)/2n+1n;return}
if(h-l<=leaf*2n){for(let x=l,u=A*l-B;x<=h;x+=2n,u+=2n*A){tailTests++;if(tailTests>tailLimit){truncated=true;return}if(F%u!==0n)continue;divhits++;let z=F/u+B;if(z%A!==0n)continue;let q=z/A;if(q<=x)continue;let p=prime(x),t=prime(q);if(p===false||t===false){comphits++;continue}let all=[...pp,x,q],R=P*x*q,phi=B*(x-1n)*(q-1n)/2n;if(R-2n*phi!==g)throw Error("gap");surv.push({pp:all.map(String),R:String(R),g:String(g),primeCert:p===true&&t===true})};return}
let m=l+2n*((h-l)/4n);box(l,m);box(m+2n,h)}
let b0=boxes;box(lo,hi);if(boxes-b0===1)provedSingle++}
function rec(pp,P,B,gs){if(!gs.length||B<=P||truncated)return;let j=pp.length,r=k-j,A=B-P;counts[j]++;let lo=B/A+1n;if(lo<=pp.at(-1))lo=pp.at(-1)+1n;let hi=upper(P,B,r);if(hi<lo)return;if(j===k-2){for(let g of gs)tail(pp,P,B,lo,hi,g);return}
if(hi>BigInt(SIEVE)){unknownCount++;if(unknown.length<20)unknown.push({pp:pp.map(String),lo:String(lo),hi:String(hi),gs:gs.map(String)});return}
for(let i=bis(Number(lo));i<primes.length&&primes[i]<=Number(hi);i++){let v=BigInt(primes[i]);prefixTests++;if(prefixTests>prefixLimit){truncated=true;return}let Q=P*v,D=B*(v-1n),d=gcd(Q,D),gg=gs.filter(g=>g%d===0n);if(gg.length)rec([...pp,v],Q,D,gg);if(truncated)return}}
rec(pp,P,B,GS);return {start,k,counts,prefixTests,tailRoots,boxes,excludedBoxes,excludedX:String(excludedX),provedSingle,tailTests,divhits,comphits,surv,unknownCount,unknown,truncated}}

for(let s of [[3,11],[3,13],[3,17],[3,19],[3,23]])text(runPruned(s,9));text(runPruned([5],11,{prefixLimit:1000000,tailLimit:30000000}));