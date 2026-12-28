
function primes(n){let a=[];for(let p=2;p<=n;p++)if(a.every(q=>q*q>p||p%q))a.push(p);return a}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}
function C(n,r){let v=1n;n=BigInt(n);for(let i=1;i<=r;i++)v=v*(n-BigInt(i)+1n)/BigInt(i);return v}
function iroot(x,n){let lo=0n,hi=1n<<BigInt(Math.ceil(x.toString(2).length/n)+1);while(hi-lo>1n){let m=(hi+lo)>>1n;if(m**BigInt(n)<=x)lo=m;else hi=m;}return lo}
function vp(n,p){let a=0;while(n&&n%p===0){n/=p;a++}return a}
function ppower(p,n){let a=0,u=1;while(u*p<=n){u*=p;a++}return [a,u]}
const P=primes(1000);

let modChecks=0,localChecks=0;
function inv(a,m){let r=m,s=a,x=0n,y=1n;while(s){let q=r/s;[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}if(r!==1n)throw Error("inverse");return (x%m+m)%m}
function cm(n,r,p,a){let m=BigInt(p)**BigInt(a),pp=BigInt(p),x=1n,y=1n,e=0;for(let i=1;i<=r;i++){let u=BigInt(n-i+1),v=BigInt(i);while(u%pp===0n){u/=pp;e++}while(v%pp===0n){v/=pp;e--}x=x*(u%m)%m;y=y*(v%m)%m}if(e<0)throw Error("negative valuation");return e>=a?0n:x*inv(y,m)%m*(pp**BigInt(e))%m}
function table(rho,side,p,limit){let [e,E]=ppower(p,rho),M=E,a=0,A=1;while(M*p<=limit){M*=p;A*=p;a++}if(!a)return null;let good=new Uint8Array(M),cnt=0;let pas=new Uint32Array(rho+1),qtab=new Uint32Array(M);pas[0]=1;
for(let x=0;x<M;x++){qtab[(x+1)%M]=pas[rho];for(let i=Math.min(x+1,rho);i>0;i--)pas[i]=(pas[i]+pas[i-1])%A}
for(let D=0;D<M;D++){let s=(D+M-2)%M,k=s,r=side===0?rho:k-1-rho,q=qtab[k],ok=true,borrowList=[],forced=0;
for(let z=p,j=1;z<=M;z*=p,j++){if(k%z===0){forced=j;continue}let kk=(k+M-1)%z,rr=(r%z+z)%z;if(rr>kk)borrowList.push(j)}
for(let i=0;i<borrowList.length;i++)if(borrowList[i]!==forced+i+1){ok=false;break}
if(ok){let n=k*q+r;for(let z=p;z<=A;z*=p){if((n%z+z)%z<k%z){ok=false;break}}}
if(ok){good[D]=1;cnt++}modChecks++;}return {p,M,A,e,a,cnt,good}}
function local(rho,side,p,a){if(!a)return true;let [e,E]=ppower(p,rho),A=p**a,M=A*E;
for(let t=0;t<E;t++){let D=t*A,s=(D+M-2)%M;if(E>=p&&D%(A*p)===0)continue;let x=s;while(x<rho+1)x+=M;let q=cm(x-1,rho,p,a),k=BigInt(s),r=side===0?BigInt(rho):k-1n-BigInt(rho),n=k*q+r,ok=true;
for(let z=A;z>=p;z/=p){let zz=BigInt(z);if((n%zz+zz)%zz<k%zz){ok=false;break}}localChecks++;if(ok)return true;}return false}

function fset(rho,side,lim=4096){let eta=((rho+side)%2===0?1n:-1n),L=1n;for(let i=1;i<=rho;i++)L=lcm(L,BigInt(i));let T=[],M=1n,F=1n,bound=null,Jbest=0;for(let j=2;j<=Math.min(rho,12);j++){let B=BigInt(j)*C(rho+j,j),Tj=1n;for(let u=1;u<=j;u++){let v=eta*B-BigInt(rho+u);if(v<0)v=-v;Tj*=v}T.push(L*Tj);M=lcm(M,Tj);if(j>2)F*=BigInt(j-2);let b=iroot(L*M*F,j-1);if(bound===null||b<bound){bound=b;Jbest=j-1}}
let tables=P.filter(p=>p<=Math.min(rho,43)).map(p=>table(rho,side,p,lim)).filter(t=>t&&t.cnt<t.M);let f=[],old=1n,localN=1n,tabN=1n,tot=T[0];
for(let p of P){if(p>rho+3)break;let a=0,pp=BigInt(p);while(tot%pp===0n){tot/=pp;a++}if(!a)continue;old*=BigInt(a+1);let vals=[0];for(let i=1;i<=a;i++)if(local(rho,side,p,i))vals.push(i);localN*=BigInt(vals.length);let t=tables.find(t=>t.p===p);if(t){vals=vals.filter(v=>{if(v>=t.e+t.a)return t.good[0]!==0;let p0=p**v,p1=p0*p;for(let j=p0;j<t.M;j+=p0)if(j%p1&&t.good[j])return true;return false})}
if(!vals.length)return {empty:true,rho,side,old:String(old),localN:String(localN),tabN:"0",f,T,bound,Jbest,tables};
tabN*=BigInt(vals.length);if(vals.length>1||vals[0]>0)f.push([p,vals.map(v=>BigInt(p)**BigInt(v))]);}
if(tot!==1n)throw Error("unfactored T2 "+tot);return {rho,side,old:String(old),localN:String(localN),tabN:String(tabN),f,T,bound,Jbest,tables}}

function verify(rho,side,cap=5e9){
let F=fset(rho,side),counts={nodes:0,pruned:0,pass:0,shifts:0,small:0,full:0},hits=[],complete=true;if(F.empty)return {rho,side,tab:F.tabN,counts,hits,complete};
if(Number(F.tabN)>cap)return {rho,side,tab:F.tabN,counts,hits,complete:false,reason:"cap"};
let factors=F.f.sort((a,b)=>a[0]-b[0]),depth=factors.length,T=F.tables.map(t=>{
let opts=factors.map(f=>f[1].map(x=>Number(x%BigInt(t.M)))),viable=Array(depth+1);viable[depth]=t.good;
for(let d=depth-1;d>=0;d--){let v=new Uint8Array(t.M),nxt=viable[d+1];for(let s=0;s<t.M;s++){for(let u of opts[d])if(nxt[s*u%t.M]){v[s]=1;break}}viable[d]=v;}let score=viable.reduce((a,v)=>a+v.reduce((b,x)=>b+x,0),0);return {...t,opts,viable,score}
}).sort((a,b)=>a.score-b.score);
let residues=Array.from({length:depth+1},()=>new Uint16Array(T.length));residues[0].fill(1);let chosen=new Int32Array(depth);function dfs(d){counts.nodes++;if(d===depth){counts.pass++;let D=1n;for(let i=0;i<depth;i++)D*=factors[i][1][chosen[i]];if(D>F.bound||D<BigInt(2*rho+3))return;let k=D-2n,r=side===0?BigInt(rho):k-1n-BigInt(rho);if(side&&r===BigInt(rho))return;for(let j=1;j<F.T.length;j++)if(F.T[j]%(D+BigInt(j))!==0n)return;counts.shifts++;let B=1n,den=1n;for(let i=1;i<=rho;i++){B*=k-BigInt(i);den*=BigInt(i)}if(B%den)throw Error("choose");let q=B/den,n=k*q+r;if((q-r-1n)%(k+1n)!==0n)return;counts.small++;let wit=0;for(let p of P){let pp=BigInt(p);if(pp>q)break;let z=pp,delta=0n;while(z<=n){delta+=n/z-k/z-(n-k)/z;z*=pp}if(delta>0n){wit=p;break}}counts.full++;if(!wit)hits.push([String(k),String(r),String(n)]);return}
for(let o=0;o<factors[d][1].length;o++){let ok=true;for(let t=0;t<T.length;t++){let u=T[t],v=residues[d][t]*u.opts[d][o]%u.M;if(!u.viable[d+1][v]){ok=false;break}residues[d+1][t]=v}if(!ok){counts.pruned++;continue;}chosen[d]=o;dfs(d+1)}}dfs(0);return {rho,side,tab:F.tabN,bound:String(F.bound),counts,hits,complete}}
let rows=[];for(let rho=2;rho<=90;rho++)for(let side=0;side<2;side++){let x=verify(rho,side);if(!x.complete)throw Error("incomplete");rows.push(x)}console.log(JSON.stringify({rows,modChecks,localChecks}))
