
function primes(n){let a=[];for(let p=2;p<=n;p++)if(a.every(q=>q*q>p||p%q))a.push(p);return a}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}
function C(n,r){let v=1n;n=BigInt(n);for(let i=1;i<=r;i++)v=v*(n-BigInt(i)+1n)/BigInt(i);return v}
function iroot(x,n){let lo=0n,hi=1n<<BigInt(Math.ceil(x.toString(2).length/n)+1);while(hi-lo>1n){let m=(hi+lo)>>1n;if(m**BigInt(n)<=x)lo=m;else hi=m;}return lo}
function vp(n,p){let a=0;while(n&&n%p===0){n/=p;a++}return a}
function ppower(p,n){let a=0,u=1;while(u*p<=n){u*=p;a++}return [a,u]}
const P=primes(1000);

function table(rho,side,p,limit){let [e,E]=ppower(p,rho),M=E,a=0,A=1;while(M*p<=limit){M*=p;A*=p;a++}if(!a)return null;let good=new Uint8Array(M),B=BigInt(A),cnt=0;
for(let s=0;s<M;s++){let x=s;while(x<rho+1)x+=M;let r=side===0?rho:s-1-rho;let b=0,xx=s;while(b<e+a&&xx%p===0){xx/=p;b++}let seen0=false,ok=true;for(let j=1,z=p;z<=M;j++,z*=p){if(j<=b)continue;const rr=((r%z)+z)%z,borrow=rr>((s-1+M)%z);if(!borrow)seen0=true;else if(seen0){ok=false;break}}
if(!ok)continue;let q=C(x-1,rho)%B,n=(BigInt(s)*q+BigInt(r))%B;if(n<0n)n+=B;for(let z=p;z<=A;z*=p)if(Number(n%BigInt(z))<s%z){ok=false;break}if(ok){good[(s+2)%M]=1;cnt++}}
return {p,M,A,e,a,cnt,good}}
function local(rho,side,p,a){if(!a)return true;let [e,E]=ppower(p,rho),A=p**a,M=A*E;for(let t=0;t<E;t++){let s=(A-2+t*A)%M;if(s<0)s+=M;if((s+2)% (A*p)===0 && E>=p)continue;let x=s;while(x<rho+1)x+=M;let q=C(x-1,rho),k=BigInt(s),r=side===0?BigInt(rho):k-1n-BigInt(rho),n=k*q+r,ok=true;for(let z=p;z<=A;z*=p){let zz=BigInt(z),rr=(n%zz+zz)%zz;if(rr<k%zz){ok=false;break}}if(ok)return true}return false}

function fset(rho,side,lim=4096){let eta=((rho+side)%2===0?1n:-1n),L=1n;for(let i=1;i<=rho;i++)L=lcm(L,BigInt(i));let T=[],M=1n,F=1n,bound=null,Jbest=0;for(let j=2;j<=Math.min(rho,12);j++){let B=BigInt(j)*C(rho+j,j),Tj=1n;for(let u=1;u<=j;u++){let v=eta*B-BigInt(rho+u);if(v<0)v=-v;Tj*=v}T.push(L*Tj);M=lcm(M,Tj);if(j>2)F*=BigInt(j-2);let b=iroot(L*M*F,j-1);if(bound===null||b<bound){bound=b;Jbest=j-1}}
let tables=P.filter(p=>p<=Math.min(rho,43)).map(p=>table(rho,side,p,lim)).filter(t=>t&&t.cnt<t.M);let f=[],old=1n,localN=1n,tabN=1n,tot=T[0];
for(let p of P){if(p>rho+3)break;let a=0,pp=BigInt(p);while(tot%pp===0n){tot/=pp;a++}if(!a)continue;old*=BigInt(a+1);let vals=[0];for(let i=1;i<=a;i++)if(local(rho,side,p,i))vals.push(i);localN*=BigInt(vals.length);let t=tables.find(t=>t.p===p);if(t){vals=vals.filter(v=>{if(v>=t.e+t.a)return t.good[0]!==0;let p0=p**v,p1=p0*p;for(let j=p0;j<t.M;j+=p0)if(j%p1&&t.good[j])return true;return false})}
if(!vals.length)return {empty:true,rho,side,old:String(old),localN:String(localN),tabN:"0",f,T,bound,Jbest,tables};
tabN*=BigInt(vals.length);if(vals.length>1||vals[0]>0)f.push([p,vals.map(v=>BigInt(p)**BigInt(v))]);}
if(tot!==1n)throw Error("unfactored T2 "+tot);return {rho,side,old:String(old),localN:String(localN),tabN:String(tabN),f,T,bound,Jbest,tables}}

function run(rho,side,cap=5e9){let F=fset(rho,side),counts={pair:0,passed:0,shifts:0,small:0,full:0},hits=[];if(F.empty)return {rho,side,empty:true,old:F.old,local:F.localN,tab:F.tabN,counts,hits,complete:true};
if(Number(F.tabN)>cap)return {rho,side,old:F.old,local:F.localN,tab:F.tabN,counts,hits,complete:false,reason:"cap"};
let packs=[[],[]],sz=[1,1];for(let z of F.f.sort((a,b)=>b[1].length-a[1].length)){let i=sz[0]<=sz[1]?0:1;packs[i].push(z);sz[i]*=z[1].length}
function products(L){let a=[1n];for(let [p,opts] of L){let b=[];for(let x of a)for(let o of opts){let z=x*o;if(z<=F.bound)b.push(z)}a=b;}return a}
let L=products(packs[0]),R=products(packs[1]);if(L.length<R.length)[L,R]=[R,L];let T=F.tables.map(t=>({...t,L:Uint16Array.from(L,x=>Number(x%BigInt(t.M))),R:Uint16Array.from(R,x=>Number(x%BigInt(t.M)))}));
for(let t of T){let n=0;for(let i=0;i<4096;i++){let l=(i*16807+19)%L.length,r=(i*48271+37)%R.length;if(t.good[(t.L[l]*t.R[r])%t.M])n++;}t.score=n}
T.sort((a,b)=>a.score-b.score);if(!T.length)T=[{p:1,M:1,L:new Uint16Array(L.length),R:new Uint16Array(R.length),good:[1]}];let t0=T[0],group=Array.from({length:t0.M},()=>[]);for(let j=0;j<R.length;j++)group[t0.R[j]].push(j);let live=group.map((a,i)=>a.length?i:-1).filter(i=>i>=0),memo=new Map;let tt=F.T;
for(let i=0;i<L.length;i++){let a=t0.L[i],gs=memo.get(a);if(!gs){gs=live.filter(b=>t0.good[a*b%t0.M]);memo.set(a,gs)}for(let b of gs)for(let j of group[b]){counts.pair++;let ok=true;for(let t=1;t<T.length;t++){let u=T[t];if(!u.good[u.L[i]*u.R[j]%u.M]){ok=false;break}}if(!ok)continue;counts.passed++;let D=L[i]*R[j];if(D>F.bound||D<BigInt(2*rho+3))continue;let k=D-2n,r=side===0?BigInt(rho):k-1n-BigInt(rho);if(side&&r===BigInt(rho))continue;let jShift=1;for(;jShift<tt.length;jShift++)if(tt[jShift]%(D+BigInt(jShift))!==0n)break;if(jShift!==tt.length)continue;counts.shifts++;let q=C(k-1n,rho),n=q*k+r;if(n<=k*k||q<=k)throw Error("small");if((q-r-1n)%(k+1n)!==0n)continue;counts.small++;let witness=0;for(let p of P){if(BigInt(p)>q)break;let z=BigInt(p);while(true){if(n%z<k%z){witness=p;break}if(z>=k)break;z*=BigInt(p)}if(witness)break}counts.full++;if(!witness)hits.push([String(k),String(r),String(n)]);}}
return {rho,side,old:F.old,local:F.localN,tab:F.tabN,L:L.length,R:R.length,bound:String(F.bound),Jbest:F.Jbest,first:t0.p,counts,hits,complete:true}}
let out=[];for(let rho=2;rho<=110;rho++)for(let side=0;side<2;side++){let rr=run(rho,side);if(!rr.complete)throw Error("incomplete "+rho);out.push(rr)}console.log(JSON.stringify(out))
