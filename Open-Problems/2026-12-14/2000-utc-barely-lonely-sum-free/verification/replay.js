const A=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let a=n<0n?-n:n,b=d;while(b)[a,b]=[b,a%b];return[n/a,d/a]};
const add=(a,b)=>A(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>A(a[0]*b[0],a[1]*b[1]),div=(a,b)=>A(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const Z=A(0),O=A(1),G=A(3,4),U=A(1,8),sq=a=>mul(a,a),show=a=>a.join('/'),num=a=>Number(a[0])/Number(a[1]),tot=a=>a.reduce(add,Z),prod=a=>a.reduce(mul,O),dot=(x,y)=>tot(x.map((a,i)=>mul(a,y[i])));
const gaps=[A(3,23),A(1,7),A(1,6),A(1,5),A(1,4),A(1,3),A(1,2)].map(a=>sq(mul(A(2),sub(a,U))));
function comb(n,k,cb,i=0,a=[]){if(!k){cb(a);return}for(let j=i;j<=n-k;j++)comb(n,k-1,cb,j+1,[...a,j]);}
function solve(M){const n=M.length;M=M.map(a=>[...a]);for(let i=0;i<n;i++){let p=M.findIndex((a,j)=>j>=i&&a[i][0]);if(p<0)return null;[M[i],M[p]]=[M[p],M[i]];let d=M[i][i];M[i]=M[i].map(a=>div(a,d));for(let j=0;j<n;j++)if(j!==i&&M[j][i][0]){let c=M[j][i];M[j]=M[j].map((a,k)=>sub(a,mul(c,M[i][k])));}}return M.map(x=>x[n]);}
function problem(B,cap){let n=B.length,raw=Array.from({length:n},(_,i)=>[Array.from({length:n},(_,j)=>j<=i?O:Z),B[i]]);
for(let i=0;i<n-1;i++)raw.push([Array.from({length:n},(_,j)=>j===i?neg(G):j===i+1?O:Z),Z]);
raw.push([Array.from({length:n},(_,j)=>j===n-1?neg(O):Z),neg(cap)]);
return raw;}
function optimum(B,cap,method){let n=B.length,rows=problem(B,cap),best=null,vec=null,c=0;function visit(x){if(!x||!rows.every(([a,b])=>cmp(dot(a,x),b)>=0n))return;c++;let p=prod(x);if(!best||cmp(p,best)<0n){best=p;vec=x}}
if(method===0){comb(rows.length,n,ids=>visit(solve(ids.map(i=>[...rows[i][0],rows[i][1]]))));}
else for(let mask=0;mask<2**(n-1);mask++){let grp=[0],fac=[O];for(let i=1;i<n;i++){let cut=(mask>>(i-1))&1;grp.push(grp[i-1]+cut);fac.push(cut?O:mul(G,fac[i-1]));}let k=grp[n-1]+1;
let reduced=[...rows.slice(0,n),rows.at(-1)].map(([a,b])=>[...Array.from({length:k},(_,j)=>tot(a.map((x,i)=>grp[i]===j?mul(x,fac[i]):Z))),b]);
comb(n+1,k,ids=>{let x=solve(ids.map(i=>reduced[i]));if(x)visit(grp.map((j,i)=>mul(x[j],fac[i])));});}
return best?{best,vec,c}:null;}
const base=optimum(gaps,O,0),base2=optimum(gaps,O,1);
if(cmp(base.best,base2.best))throw Error('base mismatch');
const c7=tot(Array.from({length:7},(_,i)=>A(4n**BigInt(i),3n**BigInt(i))));
const lim=div(c7,gaps[6]);let flags=[];
for(let N=4;cmp(A(N),lim)<0n;N++){
 let cap=A(4,3*N);let B=gaps.slice(0,6);B[5]=sub(gaps[6],A(N%2,N));let x=optimum(B,cap,0),y=optimum(B,cap,1);
 if((!x)!==(!y)||x&&cmp(x.best,y.best))throw Error('profile mismatch '+N);
 if(x)flags.push({N, bound: div(A(N),x.best), x:x.vec, c:x.c, c2:y.c});}
flags.sort((a,b)=>cmp(b.bound,a.bound)>0n?1:-1);
const result={gap:show(sub(A(3,23),U)),lim:show(lim),gaps:gaps.map(show),baseline:{bound:show(div(O,base.best)),sqrt:Math.sqrt(num(div(O,base.best))),vertices:[base.c,base2.c],x:base.vec.map(show)},flags:flags.map(f=>({...f,x:f.x.map(show),sqrt:Math.sqrt(num(f.bound)),bound:show(f.bound)}))};
const gc=[A(3,23),A(1,7),A(1,6),A(1,5),A(1,4),A(1,3),A(1,2)].map(a=>mul(A(2),sub(a,U)));
const ds=gc.map((x,i)=>i?sub(x,gc[i-1]):x);
if(ds.some((x,i)=>x[0]<=0n||i&&cmp(x,ds[i-1])<0n))throw Error('plain analytic monotonicity');
const direct=div(O,prod(ds));
function at(v,p,q){let t=(v*p)%q;return Math.min(t,q-t);}
function ml(v,all){let best=A(0),cand=0;let ds=all?Array.from({length:2*Math.max(...v)},(_,i)=>i+1):[...new Set(v.flatMap((a,i)=>[2*a,...v.slice(i+1).map(b=>a+b)]))];
for(let q of ds)for(let p=0;2*p<=q;p++){cand++;let x=A(Math.min(...v.map(a=>at(a,p,q))),q);if(cmp(x,best)>0n)best=x}
return {best,cand};}
const ex=[[1,2,3,4,5,6,7],[1,2,3,4,5,7,12],[1,4,5,6,7,11,13],[1,2,3,4,5,7,18],[1,3,4,5,7,13,18],[1,2,3,4,5,6,14]];
const out=ex.map((v,i)=>{const a=ml(v,false),b=ml(v,true),target=i<3?A(1,8):i<5?A(3,23):A(2,15);
if(cmp(a.best,b.best)||cmp(a.best,target))throw Error('gap witness mismatch');
return {v,loneliness:show(a.best),candidateTimes:[a.cand,b.cand]};});
if(flags[0].N!==5||show(flags[0].bound)!=='233244675090000/11')throw Error('parity census');
if(cmp(flags[0].bound,sq(A(4604787)))>=0n||cmp(flags[0].bound,sq(A(4604786)))<=0n)throw Error('integer cutoff');
result.directAnalyticNorm=show(direct);result.gapControls=out;
console.log(JSON.stringify(result,null,2));
