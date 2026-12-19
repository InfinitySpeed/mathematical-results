
const assert=(x,m)=>{if(!x)throw Error(m||'check failed')};
const rank=(q,k,v)=>{
 let a=v.map(x=>Array.from({length:k},(_,i)=>Math.floor(x/q**i)%q)),r=0;
 for(let j=0;j<k;j++){
  const t=a.findIndex((z,i)=>i>=r&&z[j]);if(t<0)continue;
  [a[r],a[t]]=[a[t],a[r]];
  for(let i=r+1;i<a.length;i++){let c=a[i][j],b=a[r][j];for(let z=j;z<k;z++)a[i][z]=(q*q+b*a[i][z]-c*a[r][z])%q}
  r++;
 }return r
};
let literal=0, checks=0;
for(const [q,k] of [[2,1],[2,2],[2,3],[3,1],[3,2]])for(let l=0;l<=3;l++){
 const N=q**k, vs=new Set();
 for(let I=0;I<N**(l+2);I++){
  const a=Array.from({length:l+2},(_,i)=>Math.floor(I/N**i)%N),b=a.slice(0,l),x=a[l],y=a[l+1];
  const r=rank(q,k,b);vs.add([r,rank(q,k,b.concat(x))-r,rank(q,k,b.concat(y))-r,rank(q,k,a)-r].join());literal++;
 }
 const expected=new Set();
 for(let r=0;r<=Math.min(l,k);r++)for(const [x,y,t] of [[0,0,0],[1,0,1],[0,1,1],[1,1,1],[1,1,2]])if(k-r>=t)expected.add([r,x,y,t].join());
 assert(vs.size===expected.size&&Array.from(vs).every(x=>expected.has(x)),'literal squares');
 checks+=vs.size;
}
const dp=(N,b,m,t)=>{
 let S=new Map([[0,0n]]);
 for(let d=0;d<=N;d++){
 let out=new Map();
 for(const [state,V] of S)for(let y=0;y<2;y++)for(let z=0;z<2;z++){
  const x=+(!(y*z || (state>>2)*((state>>1&1)||(state&1))));
  const u=4*y+2*z+(state>>1&1);
  const W=V+BigInt(x)*b[d]+BigInt(y)*m[d]+BigInt(z)*t[d];
  if(!out.has(u)||W>out.get(u))out.set(u,W)
 }S=out;
 }return [...S.values()].reduce((a,b)=>a>b?a:b)
};
let overlaps=0;
for(let N=1;N<=3;N++)for(let seed=0;seed<20;seed++){
 const w=Array.from({length:3},(_,s)=>Array.from({length:N+1},(_,d)=>BigInt(1+(41*seed+17*s+37*d+13*d*s+7*d*seed)%89)));
 let res=0n;
 for(let I=0;I<2**(3*(N+1));I++){
 const f=(s,d)=>d<0?0:(I>>(3*d+s))&1;
 let v=0n,ok=true;
 for(let d=0;d<=N;d++){
 if(f(0,d)&&(f(1,d)*f(2,d)||f(1,d-1)*(f(2,d-1)||f(2,d-2)))) {ok=false;break}
 for(let s=0;s<3;s++)if(f(s,d))v+=w[s][d];
 }
 if(ok&&v>res)res=v
 }
 assert(dp(N,...w)===res,'brute-force DP');overlaps++;
}
const pow=(q,k)=>q**BigInt(k);
const D=(q,i)=>{let n=1n,d=1n;for(let j=1;j<=i;j++){const v=pow(q,j);n*=v-1n;d*=v}return[n,d]};
const W=10n**18n;
function up(q,s,d){
 const [hn,hd]=D(q,12),[bn,bd]=D(q,d),[cn,cd]=D(q,d+s);
 const a=W*hn*bd*cd,b=hd*bn*cn*pow(q,d*(d+s));
 return (a+b-1n)/b;
}
const tail=(W*96n+130815n-1n)/130816n; // 48*2^-16/(1-2^-9) = 96/130816.
let offsets=[];
for(const a of [1,2]){
 const w=[-1,0,1].map(s=>Array.from({length:4},(_,d)=>up(2n,s+a,d)));
 const raw=dp(3,...w);
 assert(raw+tail<2147n*W/1000n,'binary offset bound');
 offsets.push([a,(raw+tail).toString()])
}
function c(q,lo){
 const [n,d]=D(q,12);
 const x=q**3n-2n*q*q-q+1n, y=(q-1n)**2n*(q*q-1n);
 return lo?[n*(q-1n)*pow(q,12)*x-n*x,d*(q-1n)*pow(q,12)*y]:[n*x,d*y]
}
const [L,H]=c(4n,true);assert(1000n*L>147n*H,'F4 lower bound');
for(const q of [3n,5n,7n]){const [A,B]=c(q,false);assert(A*H<L*B,'centered competitor')}
const [A,B]=D(3n,12);assert(1000n*A<588n*B,'ternary offset'); // excess <= Delta_3/4 < .147.
console.log(JSON.stringify({literal,checks,overlaps,offsets}));
