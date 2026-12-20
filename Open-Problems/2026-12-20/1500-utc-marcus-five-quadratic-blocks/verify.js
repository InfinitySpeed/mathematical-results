
const F=[1n]; for(let i=1;i<=60;i++) F[i]=BigInt(i)*F[i-1];
const fac=a=>a.reduce((x,k)=>x*F[k],1n);
const of=s=>s.split(',').map(Number);
const add=(a,b)=>a.map((v,i)=>v+b[i]);
function make(d,k){const m=[];function go(a,k){if(a.length===d-1){m.push([...a,k]);return;}for(let j=0;j<=k;j++)go([...a,j],k-j);}go([],k);return m;}
const e=(d,k)=>Array.from({length:d},(_,j)=>j?0:k);
function perm(a){const dp=Array(1<<a.length).fill(0n);dp[0]=1n;for(let s=1;s<dp.length;s++){let h=s,i=-1;while(h){i++;h&=h-1;}for(let j=0;j<a.length;j++)if(s&(1<<j))dp[s]+=a[i][j]*dp[s^(1<<j)];}return dp.at(-1);}
function direct(q,k,d,r){const zero=e(d,0).join(',');let poly=new Map([[zero,1n]]);
for(const p of q){const out=new Map();for(const [v,x] of poly)for(const [w,y] of p){const u=add(of(v),of(w)).join(',');out.set(u,(out.get(u)??0n)+x*y);}poly=out;}
let left=0n;for(const [a,x] of poly) left+=x*x*fac(add(of(a),e(d,r)));
const dot=(p,q)=>[...p].reduce((z,[a,x])=>z+x*(q.get(a)??0n)*fac(of(a)),0n);
const Q=[new Map([[e(d,k).join(','),1n]]),...q];
return [left,perm(q.map(p=>q.map(v=>dot(p,v)))),perm(Q.map(p=>Q.map(v=>dot(p,v))))];}
function fibre(q,k,d,r){const states=new Map(),res=new Map();function go(i,arr,v){if(i<q.length){for(const [a,x] of q[i]) if(x) go(i+1,[...arr,a],v*x);return;}const id=arr.slice().sort().join(';');states.set(id,(states.get(id)??0n)+v);}
go(0,[],1n);let G=0n,G2=0n,L=0n;
for(const [t,v] of states){const parts=t.split(';'),N=new Map();let total=e(d,0);for(const a of parts){N.set(a,(N.get(a)??0)+1);total=add(total,of(a));}
let weight=1n;for(const [m,c] of N)weight*=F[c]*fac(of(m))**BigInt(c);
const extra=F[k]*BigInt(1+(N.get(e(d,k).join(','))??0));
G+=weight*v*v;G2+=extra*weight*v*v;
const id=total.join(','),[sum,bg]=res.get(id)??[0n,0n];res.set(id,[sum+v,bg+(extra-1n)*weight*v*v]);}
for(const [a,[v]] of res)L+=fac(add(of(a),e(d,r)))*v*v;
return [[L,G,G2],res];}
let seed=12152026;function random(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
const Q=(d,k,m,b)=>{const a=make(d,k);return Array.from({length:m},()=>{const p=new Map();for(let j=0;j<4;j++){let i=a[random(a.length)].join(',');p.set(i,BigInt(b?1+random(4):random(9)-4));}return p;});};
let agree=0,pos=0,one=0,scalar=0;
for(let i=0;i<1200;i++){let d=2+random(4),k=2+random(4),m=1+random(5),r=1+random(k-1);const q=Q(d,k,m,false), a=direct(q,k,d,r),[b]=fibre(q,k,d,r);if(a.join()!=b.join())throw ['disagree',a,b];agree++;}
for(let i=0;i<600;i++){let d=2+random(4),k=2+random(5),m=1+random(6),r=1+random(k+2);const q=Q(d,k,m,true), a=direct(q,k,d,r);if((F[k]-1n)*a[0]<F[r]*(a[2]-a[1]))throw 'sign nonnegative';pos++;}
for(let i=0;i<600;i++){let d=2+random(4),k=2+random(5),m=1+random(6),r=1+random(k+2);const q=Q(d,k,m,false);for(let j=1;j<m;j++)q[j]=new Map([[make(d,k)[random(make(d,k).length)].join(','),1n+BigInt(random(3))]]);const a=direct(q,k,d,r);if((F[k]-1n)*a[0]<F[r]*(a[2]-a[1]))throw 'sign one';one++;}
for(let k=2;k<=7;k++)for(let r=1;r<=5;r++)for(let b=0;b<=3;b++){if((F[k]-1n)*F[k*b+r]<F[r]*F[k*b]*(F[k]*BigInt(b+1)-1n))throw 'scalar';scalar++;}
const q=[new Map([['0,2,0,0,0',1n],['0,1,1,0,0',1n]]),new Map([['0,0,2,0,0',1n],['0,1,1,0,0',-1n]]),new Map([['0,0,0,2,0',1n]]),new Map([['0,0,0,0,2',1n]])];
const [a,b]=fibre(q,2,5,1);
const ex=b.get('0,2,2,2,2');
if(ex[0]!==0n||ex[1]!==24n||a[0]+a[1]-a[2]!==8n)throw ['counter',a,ex];
console.log(JSON.stringify({agree,pos,one,scalar,example:a.map(String),fibre:ex.map(String)}));
let sep=0,flat=0;
for(let i=0;i<120;i++){let k=2+random(4),m=2+random(4),d=2*m+1,r=1+random(4);
const q=Array.from({length:m},(_,j)=>new Map(Array.from({length:k+1},(_,w)=>{const a=e(d,0);a[2*j+1]=w;a[2*j+2]=k-w;return [a.join(','),BigInt(random(11)-5)];})));
const [L,G,H]=direct(q,k,d,r);
if((F[k]-1n)*L!==F[r]*(H-G))throw 'disjoint equality';sep++;
}
for(let k=2;k<=7;k++)for(let r=1;r<=5;r++){const q=[new Map([[e(3,0).map((_,j)=>j===1?k:0).join(','),1n]])];const [L,G,H]=direct(q,k,3,r);if((F[k]-1n)*L!==F[r]*(H-G))throw 'sharp';flat++;}
console.log(JSON.stringify({sep,flat}));