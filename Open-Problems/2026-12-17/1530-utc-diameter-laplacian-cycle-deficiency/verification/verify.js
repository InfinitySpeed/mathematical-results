'use strict';
const assert=require('node:assert/strict');
const expected={"lapCycle":{"raw":187,"checks":40,"R":[{"q":3,"t":3,"k":1,"b":[1,1,1],"p":["3","-5","1"]},{"q":4,"t":4,"k":2,"b":[0,1,2,1],"p":["2","-4","1"]},{"q":4,"t":4,"k":2,"b":[1,1,1,1],"p":["2","-4","1"]},{"q":5,"t":0,"k":1,"b":[0,0,0,0,0],"p":["5","-5","1"]},{"q":6,"t":0,"k":1,"b":[0,0,0,0,0,0],"p":["-3","1"]},{"q":6,"t":2,"k":2,"b":[0,0,0,0,1,1],"p":["2","-4","1"]},{"q":7,"t":0,"k":2,"b":[0,0,0,0,0,0,0],"p":["-7","14","-7","1"]},{"q":8,"t":0,"k":2,"b":[0,0,0,0,0,0,0,0],"p":["-4","10","-6","1"]}],"M":[{"k":1,"q":3,"b":"001","g":1,"d":2},{"k":2,"q":3,"b":"011","g":0,"d":3},{"k":2,"q":4,"b":"0001","g":0,"d":3},{"k":2,"q":4,"b":"0101","g":0,"d":4},{"k":2,"q":4,"b":"0011","g":1,"d":3},{"k":2,"q":5,"b":"00101","g":1,"d":4},{"k":2,"q":6,"b":"000001","g":1,"d":4},{"k":1,"q":6,"b":"001001","g":2,"d":5}]},"lapStrongRoot":{"tests":8477,"controls":2275,"counts":{"2,3,1":2,"3,4,1":3,"4,5,1":4},"marked":{"2,3,1":["1,1"],"3,4,1":["1,1,2"],"4,5,1":["1,1,1,3"]}},"lapLegOut":{"probes":2940,"act":702},"lapSingOut":{"tests":528,"unusual":211}};
function store(k,v){assert.deepEqual(v,expected[k]);}
const text=console.log;

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function clean(p){while(p.length&&p.at(-1)===0n)p.pop();return p;}
function norm(p){p=clean(p);if(!p.length)return p;let g=p.reduce((a,b)=>gcd(a,b),0n);if(p.at(-1)<0n)g=-g;return p.map(x=>x/g);}
function add(p,q){return clean(Array.from({length:Math.max(p.length,q.length)},(_,i)=>(p[i]??0n)+(q[i]??0n)))}
function neg(p){return p.map(x=>-x)}
function mult(p,q){let h=Array(Math.max(0,p.length+q.length-1)).fill(0n);p.forEach((v,i)=>q.forEach((w,j)=>h[i+j]+=v*w));return clean(h);}
const sc=(p,x)=>p.map(a=>a*x);
function pg(a,b){a=norm(a);b=norm(b);while(b.length){let r=a;while(r.length>=b.length){let d=r.length-b.length;r=norm(add(sc(r,b.at(-1)),[...Array(d).fill(0n),...sc(b,-r.at(-1))]));}a=b;b=norm(r);}return norm(a);}
function at1(c){return c.reduce((a,b)=>a+b,0n);}
function rm1(c){while(c.length&&at1(c)===0n){const a=c.slice(1);for(let i=a.length-2;i>=0;i--)a[i]+=a[i+1];c=a;}return c}
function mat(b){const q=b.length,N=q+b.reduce((a,x)=>a+x,0),A=Array.from({length:N},()=>Array(N).fill(0n));function edge(u,v){A[u][v]--;A[v][u]--;A[u][u]++;A[v][v]++;}
 let j=q;for(let i=0;i<q;i++){edge(i,(i+1)%q);for(let k=0;k<b[i];k++)edge(i,j++);}
 return A;}
function char(A){const n=A.length, C=[1n],tr=[];let Z=A;
 for(let k=1;k<=n;k++){tr.push(Z.reduce((s,r,i)=>s+r[i],0n));let t=0n;for(let j=1;j<=k;j++)t+=C[k-j]*tr[j-1];if(t%BigInt(k))throw Error('Newton');C.push(-t/BigInt(k));
 if(k<n)Z=Z.map(r=>r.map((_,j)=>r.reduce((s,v,i)=>s+v*A[i][j],0n)));
 }return C.reverse();}
function transfer(b){
 let M=[[[1n],[]],[[],[1n]]],den=[1n],D=[-1n,1n];
 for(const c of b){const N=[-2n,3n+BigInt(c),-1n];
  M=[M[0].map((p,j)=>add(mult(N,p),neg(mult(D,M[1][j])))),M[0].map(p=>mult(D,p))];
  den=mult(den,D);
 }
 return rm1(M.flat().reduce((g,p,i)=>pg(g,i===0||i===3?add(p,neg(den)):p),[]));
}
function distance(A){let m=0;for(let i=0;i<A.length;i++){
 const ds=Array(A.length).fill(-1),Q=[i];ds[i]=0;for(let k=0;k<Q.length;k++)for(let j=0;j<A.length;j++)if(A[Q[k]][j]<0n&&ds[j]<0){ds[j]=1+ds[Q[k]];Q.push(j);m=Math.max(m,ds[j]);}
 }return m;}
function dform(b){let q=b.length,f=Math.floor(q/2),s=b.map((x,i)=>x?i:-1).filter(x=>x>=0),m=f+(s.length>0);
 for(const i of s)for(const j of s)if(i!==j)m=Math.max(m,2+Math.min(Math.abs(i-j),q-Math.abs(i-j)));
 return m;}
function mone(b){let q=b.length,s=b.map((x,i)=>x?i:-1).filter(x=>x>=0);if(!s.length)return q%6===0?2:0;let k=b.reduce((s,x)=>s+x,0)-s.length;
 for(let i=0;i<s.length;i++){let g=((s[(i+1)%s.length]+q-s[i]-1)%q);k+=g%3===2;}
 return k;
}
function generate(q,N,fn){const b=[];function go(n){if(b.length===q){if(!n)fn(b.slice());return}for(let j=0;j<=n;j++){b.push(j);go(n-j);b.pop();}}
go(N);}
function key(b){return [b,b.slice().reverse()].flatMap(x=>x.map((_,i)=>[...x.slice(i),...x.slice(0,i)].join(''))).sort()[0]}
let raw=0,checks=0,R=[],M=[];
for(let q=3;q<=8;q++)for(let t=0;t<=6;t++)generate(q,t,b=>{
 let k=q+t-dform(b)-2;if(k!==1&&k!==2)return;raw++;
 if(key(b)!==b.join(''))return;
 const A=mat(b),d=distance(A);if(k!==A.length-d-2)throw Error('diam');
 const p=char(A),g=rm1(pg(p,p.slice(1).map((x,i)=>x*BigInt(i+1))));
 const s=transfer(b);if(g.join()!==s.join())throw Error([b,g,s]);
 let u=p.length-rm1(p).length;if(u!==mone(b))throw Error('one');
 if(g.length>1)R.push({q,t,k,b,p:g.map(String)});checks++;
});
for(let q=3;q<=12;q++)for(let a=1;a<(1<<q);a++){
 let b=Array.from({length:q},(_,i)=>a>>i&1),k=q+b.reduce((s,x)=>s+x,0)-dform(b)-mone(b);
 if((k===1||k===2)&&key(b)===b.join(''))M.push({k,q,b:b.join(''),g:mone(b),d:dform(b)});
}
store("lapCycle",{raw,checks,R,M});text({raw,checks,R,M});

{

function qmul([a,b],[c,d],t){return [a*c-b*d,a*d+b*c+t*b*d]}
const qneg=([a,b])=>[-a,-b],qadd=([a,b],[c,d])=>[a+c,b+d],zero=([a,b])=>!(a||b);
function rankQ(A,t){
 let B=A.map((r,i)=>r.map((v,j)=>[v,i===j?-1n:0n])),m=0;
 for(let j=0;j<A.length&&m<A.length;j++){
  const k=B.findIndex((r,i)=>i>=m&&!zero(r[j]));if(k<0)continue;
  [B[m],B[k]]=[B[k],B[m]];
  for(let i=m+1;i<A.length;i++)if(!zero(B[i][j])){
   const a=B[m][j],b=B[i][j];
   for(let l=j+1;l<A.length;l++)B[i][l]=qadd(qmul(a,B[i][l],t),qneg(qmul(b,B[m][l],t)));
   B[i][j]=[0n,0n];
   const g=B[i].slice(j+1).flat().reduce((s,z)=>gcd(s,z),0n);
   if(g>1n)for(let l=j+1;l<A.length;l++)B[i][l]=B[i][l].map(x=>x/g);
  }
  m++;
 }
 return m;
}

function rem(p,s){
 let r=p.slice();while(r.length>=3){let i=r.length-1, a=r.pop();r[i-1]+=BigInt(s)*a;r[i-2]-=a;clean(r);}return r;
}
function divide(p,s){const q=Array(p.length-2).fill(0n),h=p.slice();for(let i=h.length-1;i>=2;i--){const a=h[i];h[i-1]+=BigInt(s)*a;h[i-2]-=a;q[i-2]=a;}if(h[0]||h[1])throw Error('division');return q;}
function tree(n,arr){
 let d=Array(n).fill(1);for(const v of arr)d[v]++;let e=[];
 for(const v of arr){let u=d.indexOf(1);e.push([u,v]);d[u]--;d[v]--;}
 const u=d.indexOf(1),v=d.lastIndexOf(1);if(n>=2)e.push([u,v]);return e;
}
let tests=0,controls=0,counts={},marked={};
for(let n=1;n<=6;n++){
 const a=[];
 function gen(){
  if(a.length<Math.max(0,n-2)){for(let i=0;i<n;i++){a.push(i);gen();a.pop();}return;}
  const e=tree(n,a);
  for(let root=0;root<n;root++){
   const L=Array.from({length:n},()=>Array(n).fill(0n));L[root][root]++;
   for(const [u,v] of e){L[u][u]++;L[v][v]++;L[u][v]--;L[v][u]--;}
   const p=char(L);if(p[0]!==((-1n)**BigInt(n)))throw Error('unimodular');
   tests++;
   for(let s=3;s<=13;s++){let m=0,pol=p;while(pol.length>=3&&!rem(pol,s).length)m++,pol=divide(pol,s);
    if(tests%41===0||m>=1&&n-m<=3){
 const a=rankQ(L,BigInt(s));if(a!==n-m)throw Error('quadratic ring disagreement');controls++;
 if(m>=1&&n-m<=3){
 const key=[n,s,m].join();counts[key]=(counts[key]??0)+1;
 const norm=L.map((v,i)=>Number(v[i])-(i===root?1:0)).sort((a,b)=>a-b).join();
 if(s>=4&&!(e.filter(a=>a.includes(root)).length===n-1&&[...L.keys()].every(i=>i===root||L[i][i]===1n)))throw Error('unexpected rooted shape');
 if(s>=4){const A=L.map((r,i)=>r.map((v,j)=>i===root||j===root?0n:v)).filter((r,i)=>i!==root).map(r=>r.filter((_,j)=>j!==root));
   if(A.length-rankQ(A,BigInt(s))!==0)throw Error('root can vanish');
 }
 marked[key]=[norm,...(marked[key]||[]).filter(x=>x!==norm)];
 }
}
   }
  }
 }
 gen();
}
store('lapStrongRoot',{tests,controls,counts,marked});text({tests,controls,counts,marked});
}
{

function rank(A){let h=A.map(r=>r.slice()),k=0;for(let j=0;j<h[0].length&&k<h.length;j++){
 let t=h.findIndex((a,i)=>i>=k&&a[j]!==0n);if(t<0)continue;[h[t],h[k]]=[h[k],h[t]];
 for(let i=k+1;i<h.length;i++)if(h[i][j]){
  const a=h[k][j],b=h[i][j];
  for(let v=j+1;v<h[i].length;v++)h[i][v]=a*h[i][v]-b*h[k][v];h[i][j]=0n;
  const g=h[i].slice(j+1).reduce((a,b)=>gcd(a,b),0n);if(g>1n)for(let v=j+1;v<h[i].length;v++)h[i][v]/=g;
 }k++;
}return k;}
function cycleLegs(L){
 const n=L.length+L.flat().reduce((s,z)=>s+z,0),A=Array.from({length:n},()=>Array(n).fill(0n));let p=L.length;
 const edge=(u,v)=>{A[u][v]--;A[v][u]--;A[u][u]++;A[v][v]++};
 for(let i=0;i<L.length;i++){edge(i,(i+1)%L.length);for(const l of L[i]){
  let tail=i;for(let j=0;j<l;j++){edge(tail,p);tail=p++;}
 }}
 return A;
}
function detDiag(L,l){
 let p=1n,q=BigInt(1-l);
 for(let i=2;i<=L;i++){let v=BigInt(2-l)*q-p;p=q;q=v;}return q;
}
function predicted(L,l){
 const q=L.length,J=[],B=Array.from({length:q},(_,i)=>Array.from({length:q},(_,j)=>i===j?BigInt(2-l+L[i].length):(j===(i+1)%q||j===(i+q-1)%q)?-1n:0n));
 let n=0,div=1n;
 for(const paths of L)for(const d of paths){const z=detDiag(d,l);if(z)div*=z;}
 for(let i=0;i<q;i++){
  let t=false;for(const d of L[i]){const z=detDiag(d,l);if(!z)n++,t=true;else B[i][i]-=0n;}
  if(t)J.push(i);
 }
 for(let i=0;i<q;i++)for(let j=0;j<q;j++)B[i][j]*=div;
 for(let i=0;i<q;i++)for(const d of L[i]){const z=detDiag(d,l);if(z)B[i][i]-=(d===1?1n:detDiag(d-1,l))*(div/z);}
 const R=B.filter((_,i)=>!J.includes(i)).map(r=>r.filter((_,j)=>!J.includes(j)));
 return n-J.length+R.length-(R.length?rank(R):0);
}
let state=97410321,probes=0,act=0;
function rnd(n){state^=state<<13;state^=state>>>17;state^=state<<5;return (state>>>0)%n}
for(let j=0;j<420;j++){
 const L=Array.from({length:3+rnd(7)},()=>Array.from({length:rnd(3)},()=>1+rnd(5)));
 const A=cycleLegs(L);
 for(const l of [0,1,2,3,4,5,7]){
  const m=A.length-rank(A.map((r,i)=>r.map((v,k)=>v-(i===k?BigInt(l):0n))));
  const e=predicted(L,l);if(m!==e)throw Error(JSON.stringify([L,l,m,e]));
  act+=+(m>0);probes++;
 }
}
store("lapLegOut",{probes,act});text({probes,act});


function tr(A){return A[0].map((_,i)=>A.map(r=>r[i]));}
function mm(A,B){const V=tr(B);return A.map(r=>V.map(c=>r.reduce((s,x,i)=>s+x*c[i],0n)));}
function block(A,C,B){return A.map((r,i)=>[...r,...C[i]]).concat(tr(C).map((r,i)=>[...r,...B[i]]));}
let st=789351;
function rngBlock(n){st^=st<<13;st^=st>>>17;st^=st<<5;return (st>>>0)%n}
const rv=()=>BigInt(rngBlock(7)-3);
function gaussian(R){return R.map((r,i)=>r.map((v,j)=>i===j?1n:j<i?rv():0n));}
let tests=0,unusual=0;
for(let t=0;t<528;t++){
 const s=1+rngBlock(7),m=1+rngBlock(7),b=rngBlock(m+1),r=rngBlock(Math.min(s,m-b)+1);
 const D=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j&&i<b?1n:0n));
 const U=Array.from({length:s},(_,i)=>Array.from({length:s},(_,j)=>i===j?1n:0n)),V=D.map((r,i)=>r.map((_,j)=>i===j?1n:0n));
 const A=U.map(row=>row.map(rv));for(let i=0;i<s;i++)for(let j=i+1;j<s;j++)A[j][i]=A[i][j];
 const C=U.map((_,i)=>D.map((_,j)=>j<b?rv():j<b+r&&i<r?j-b===i?1n:j-b>i?rv():0n:0n));
 const E=A.map((row,i)=>row.map((z,j)=>z-C[i].slice(0,b).reduce((a,c,k)=>a+c*C[j][k],0n))).slice(r).map(q=>q.slice(r));
 const expected=m-b-r+E.length-(E.length?rank(E):0), R=gaussian(U),S=gaussian(V);
 const actual=s+m-rank(block(mm(mm(R,A),tr(R)),mm(mm(R,C),tr(S)),mm(mm(S,D),tr(S))));
 if(expected!==actual)throw Error('singular transfer');
 unusual+=+(r>0&&r<s);tests++;
}
store("lapSingOut",{tests,unusual});text({tests,unusual});

}
