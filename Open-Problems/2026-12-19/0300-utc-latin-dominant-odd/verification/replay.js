{
let rng=0x93212345;function rnd(n){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%n}function perm(n){let ar=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1);[ar[i],ar[j]]=[ar[j],ar[i]]}return ar}
function trades(A,k){let n=A.length;for(let t=0;t<k;t++){let r=rnd(n),s=rnd(n-1);if(s>=r)s++;let t0=rnd(n),c=t0,cy=[];do{cy.push(c);c=A[r].indexOf(A[s][c]);}while(c!==t0);for(let j of cy)[A[r][j],A[s][j]]=[A[s][j],A[r][j]];}}
function base(m,type){return Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>type===1?(j-i+m)%m:(i+j)%m))}
function pack(m,v){let a=m-1,n=2*m-1,S=base(a,0), X=base(m,0),Y=base(m,0),Z=base(m,1);
if(v)for(let A of [S,X,Y,Z])trades(A,5+rnd(45));
let px=perm(m).filter(x=>x),py=perm(m).filter(x=>x),zx=perm(a),ss=perm(a),sr=perm(a),sc=perm(a);
let sx=perm(m),sy=perm(m),sz=perm(m);
let L=Array.from({length:n},()=>Array(n));
const xx=X[0], yy=Y.map(r=>r[0]), zz=Z.map(r=>r.indexOf(0));
let xc=sx.map(t=>xx.indexOf(t)),yr=sy.map(t=>yy.indexOf(t)),zr=sz,zc=sz.map(t=>zz[t]);
for(let i=0;i<a;i++)for(let j=0;j<a;j++)L[i][j]=ss[S[sr[i]][sc[j]]];
for(let i=0;i<a;i++)for(let j=0;j<m;j++)L[i][a+j]=a+sx.indexOf(X[px[i]][xc[j]]);
for(let i=0;i<m;i++)for(let j=0;j<a;j++)L[a+i][j]=a+sy.indexOf(Y[yr[i]][py[j]]);
for(let i=0;i<m;i++)for(let j=0;j<m;j++)L[a+i][a+j]=i===j?a+i:zx[Z[zr[i]][zc[j]]-1];
return L}
function check(L){let n=L.length;for(let i=0;i<n;i++)if(new Set(L[i]).size!==n||new Set(L.map(x=>x[i])).size!==n||L[i].some(x=>x<0||x>=n||x===undefined))throw Error('latin')}
function solve(L,F=null,first=false){let n=L.length,N=(1<<n)-1, ans=[],P=Array(n);let A=L.map((v,i)=>v.map(x=>1<<x));let ct=0;
function go(R,C,S){ct++;if(!R){ans.push(P.slice());return first}let best=-1,J=0,t=n+1;for(let p=R;p;p&=p-1){let e=p&-p,i=31-Math.clz32(e),h=0,k=0;for(let q=C;q;q&=q-1){let f=q&-q,j=31-Math.clz32(f);if((!F||!(F[i]&f))&&!(S&A[i][j])){h|=f;k++;}}if(!k)return false;if(k<t){t=k;best=i;J=h;if(k===1)break;}}for(let j=J;j;j&=j-1){let f=j&-j,c=31-Math.clz32(f);P[best]=c;if(go(R^(1<<best),C^f,S|A[best][c]))return true;}return false}
go(N,N,0);return {ans,ct};}
function assess(L){let n=L.length,a=(n-1)>>1;check(L);let F=L.map((_,i)=>i<a?0:1<<i);
let s=solve(L,F,true);if(!s.ans.length)return {strong:true,L};
let T=solve(L).ans, d=[];for(let i=0;i<T.length;i++){let p=T[i];if(!T.some(q=>!p.some((x,j)=>x===q[j])))d.push(p);}
return {strong:false,total:T.length,dom:d.length,d,L:d.length?L:null};}
function aligned(m){let a=m-1,n=2*m-1;return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<a?(j<a?(i+j)%a:a+(i+1+j-a)%m):(j<a?a+(i-a+j+1)%m:(i===j?i:((j-i+m)%m)-1))))}
function masks(n,k){return Array.from({length:1<<n},(_,i)=>i).filter(i=>i.toString(2).replaceAll('0','').length===k)}
function allowance(m){let a=m-1,n=2*m-1,j=m/2-1;let L=aligned(m);check(L);
const mask=masks(a,j),M=(1<<n)-1, ans=new Set();let nodes=0;
const opts=L.map((v,i)=>v.flatMap((s,h)=>i<a&&h<a||i===h&&i>=a?[]:[[1<<h,1<<s]]));
for(let r of mask)for(let c of mask)for(let s of mask){function go(R,C,S){nodes++;if(!R)return true;let idx=-1,small=null;for(let p=R;p;p&=p-1){let i=31-Math.clz32(p&-p);let a=opts[i].filter(([x,y])=>(x&C)&&(y&S));if(!a.length)return false;if(!small||a.length<small.length){idx=i;small=a;if(a.length===1)break;}}for(let [x,y] of small)if(go(R^(1<<idx),C^x,S^y))return true;return false}
if(go(M^r,M^c,M^s))ans.add(r+','+c+','+s);}
return {m,ans,total:mask.length**3,nodes,L};}
const q=allowance(6);console.log({m:q.m,yes:q.ans.size,total:q.total,nodes:q.nodes});
function permutes(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>permutes(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
const RP=permutes([1,2,3,4]).map(x=>[0,...x]),SP=permutes([0,1,2,3,4]),L0=Array.from({length:5},()=>Array(5).fill(-1)),col=Array(5).fill(0);
for(let i=0;i<5;i++){L0[0][i]=i;L0[i][0]=i;col[i]=i?1<<i:31;}
const allowed=Array.from({length:32},()=>Array.from({length:32},()=>new Int32Array(32)));for(let x of q.ans){let [r,c,s]=x.split(',').map(Number);allowed[r][c][s]=1;}
let checked=0,miss=0,comp=0,one;
function score(){for(let p of solve(L0).ans)for(let I of RP)for(let S of SP){let ok=false;out:for(let r=0;r<5;r++)for(let s=r+1;s<5;s++)for(let c=0;c<5;c++)for(let d=0;d<5;d++)if(c!==d&&c!==p[I[r]]&&d!==p[I[s]]&&L0[I[r]][c]!==L0[I[s]][d]&&allowed[(1<<r|1<<s)][(1<<c|1<<d)][(1<<S[L0[I[r]][c]]|1<<S[L0[I[s]][d]])]){ok=true;break out;}if(!ok){miss++;one={L0,I,S,p};}comp++;}checked++;}
function rec(i,j,S){if(i===5){score();return}
if(j===5){rec(i+1,1,1<<(i+1));return}for(let s=1;s<32;s<<=1)if(!(s&(col[j]|S))){col[j]|=s;L0[i][j]=31-Math.clz32(s);rec(i,j+1,S|s);col[j]^=s;}}
rec(1,1,2);console.log({checked,comp,miss,one});
}
{
let rng=0x93212345;function rnd(n){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%n}function perm(n){let ar=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1);[ar[i],ar[j]]=[ar[j],ar[i]]}return ar}
function trades(A,k){let n=A.length;for(let t=0;t<k;t++){let r=rnd(n),s=rnd(n-1);if(s>=r)s++;let t0=rnd(n),c=t0,cy=[];do{cy.push(c);c=A[r].indexOf(A[s][c]);}while(c!==t0);for(let j of cy)[A[r][j],A[s][j]]=[A[s][j],A[r][j]];}}
function base(m,type){return Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>type===1?(j-i+m)%m:(i+j)%m))}
function pack(m,v){let a=m-1,n=2*m-1,S=base(a,0), X=base(m,0),Y=base(m,0),Z=base(m,1);
if(v)for(let A of [S,X,Y,Z])trades(A,5+rnd(45));
let px=perm(m).filter(x=>x),py=perm(m).filter(x=>x),zx=perm(a),ss=perm(a),sr=perm(a),sc=perm(a);
let sx=perm(m),sy=perm(m),sz=perm(m);
let L=Array.from({length:n},()=>Array(n));
const xx=X[0], yy=Y.map(r=>r[0]), zz=Z.map(r=>r.indexOf(0));
let xc=sx.map(t=>xx.indexOf(t)),yr=sy.map(t=>yy.indexOf(t)),zr=sz,zc=sz.map(t=>zz[t]);
for(let i=0;i<a;i++)for(let j=0;j<a;j++)L[i][j]=ss[S[sr[i]][sc[j]]];
for(let i=0;i<a;i++)for(let j=0;j<m;j++)L[i][a+j]=a+sx.indexOf(X[px[i]][xc[j]]);
for(let i=0;i<m;i++)for(let j=0;j<a;j++)L[a+i][j]=a+sy.indexOf(Y[yr[i]][py[j]]);
for(let i=0;i<m;i++)for(let j=0;j<m;j++)L[a+i][a+j]=i===j?a+i:zx[Z[zr[i]][zc[j]]-1];
return L}
function check(L){let n=L.length;for(let i=0;i<n;i++)if(new Set(L[i]).size!==n||new Set(L.map(x=>x[i])).size!==n||L[i].some(x=>x<0||x>=n||x===undefined))throw Error('latin')}
function solve(L,F=null,first=false){let n=L.length,N=(1<<n)-1, ans=[],P=Array(n);let A=L.map((v,i)=>v.map(x=>1<<x));let ct=0;
function go(R,C,S){ct++;if(!R){ans.push(P.slice());return first}let best=-1,J=0,t=n+1;for(let p=R;p;p&=p-1){let e=p&-p,i=31-Math.clz32(e),h=0,k=0;for(let q=C;q;q&=q-1){let f=q&-q,j=31-Math.clz32(f);if((!F||!(F[i]&f))&&!(S&A[i][j])){h|=f;k++;}}if(!k)return false;if(k<t){t=k;best=i;J=h;if(k===1)break;}}for(let j=J;j;j&=j-1){let f=j&-j,c=31-Math.clz32(f);P[best]=c;if(go(R^(1<<best),C^f,S|A[best][c]))return true;}return false}
go(N,N,0);return {ans,ct};}
function assess(L){let n=L.length,a=(n-1)>>1;check(L);let F=L.map((_,i)=>i<a?0:1<<i);
let s=solve(L,F,true);if(!s.ans.length)return {strong:true,L};
let T=solve(L).ans, d=[];for(let i=0;i<T.length;i++){let p=T[i];if(!T.some(q=>!p.some((x,j)=>x===q[j])))d.push(p);}
return {strong:false,total:T.length,dom:d.length,d,L:d.length?L:null};}
function aligned(m){let a=m-1,n=2*m-1;return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<a?(j<a?(i+j)%a:a+(i+1+j-a)%m):(j<a?a+(i-a+j+1)%m:(i===j?i:((j-i+m)%m)-1))))}
function masks(n,k){return Array.from({length:1<<n},(_,i)=>i).filter(i=>i.toString(2).replaceAll('0','').length===k)}
function allowance(m){let a=m-1,n=2*m-1,j=m/2-1;let L=aligned(m);check(L);
const mask=masks(a,j),M=(1<<n)-1, ans=new Set();let nodes=0;
const opts=L.map((v,i)=>v.flatMap((s,h)=>i<a&&h<a||i===h&&i>=a?[]:[[1<<h,1<<s]]));
for(let r of mask)for(let c of mask)for(let s of mask){function go(R,C,S){nodes++;if(!R)return true;let idx=-1,small=null;for(let p=R;p;p&=p-1){let i=31-Math.clz32(p&-p);let a=opts[i].filter(([x,y])=>(x&C)&&(y&S));if(!a.length)return false;if(!small||a.length<small.length){idx=i;small=a;if(a.length===1)break;}}for(let [x,y] of small)if(go(R^(1<<idx),C^x,S^y))return true;return false}
if(go(M^r,M^c,M^s))ans.add(r+','+c+','+s);}
return {m,ans,total:mask.length**3,nodes,L};}
const q=allowance(6);console.log({m:q.m,yes:q.ans.size,total:q.total,nodes:q.nodes});
const n=11,M=(1<<11)-1, m=6, a=5,L=aligned(m), bs=masks(5,2);
let seen=0,node=0; for(let r of bs)for(let c of bs)for(let s of bs){let constraints=[r,c,s],rows=[];for(let i=0;i<n;i++)if(!(r>>i&1))for(let j=0;j<n;j++)if(!(c>>j&1)&&!(i<5&&j<5)&&!(i>=5&&i===j)&&!(s>>L[i][j]&1))rows.push([i,j,L[i][j]]);
function step(R){node++;if(constraints.every(x=>x===M))return true;let sm=null;for(let u=0;u<3;u++)for(let v=0;v<n;v++)if(!(constraints[u]>>v&1)){let t=R.filter(X=>X[u]===v);if(!t.length)return false;if(!sm||t.length<sm.length)sm=t;}
for(let t of sm){for(let i=0;i<3;i++)constraints[i]^=1<<t[i];if(step(R.filter(z=>t.every((v,i)=>z[i]!==v))))return true;for(let i=0;i<3;i++)constraints[i]^=1<<t[i];}return false;}
if(step(rows)!==q.ans.has(r+','+c+','+s))throw Error('independent disagreement');seen++;}
console.log({seen,node});
}
{
function hist(q,n){let out=[],a=[],f=Math.floor(n/q);function rec(i,left){if(!i){if(!left&&Math.max(...a)-Math.min(...a)<=2)out.push(a.slice());return}for(let x=Math.max(1,f-2);x<=f+2&&x<=left;x++){a.push(x);rec(i-1,left-x);a.pop();}}rec(q,n);return out}
function audit(q,n,xor){let H=hist(q,n), c=0,nonzero=0,ex,succ=0;const add=(a,b)=>xor?a^b:(a+b)%q,sub=(a,b)=>xor?a^b:(a-b+q)%q;
const dev=(x,y)=>{let up=-1,down=-1;for(let i=0;i<q;i++){let d=x[i]-y(i);if(d===1&&up<0)up=i;else if(d===-1&&down<0)down=i;else if(d)return false;}return up<0?null:[up,down];};
const vec=(A,B,C)=>{let x=[[],[],[]];for(let i=0;i<q;i++){let v=dev(C,k=>B[sub(k,i)]);if(v===false)return null;if(v)x[0].push([i,sub(v[1],i),v[0]]);
let w=dev(C,k=>A[sub(k,i)]);if(w===false)return null;if(w)x[1].push([sub(w[1],i),i,w[0]]);
let u=dev(A,j=>B[sub(i,j)]);if(u===false)return null;if(u)x[2].push([u[0],sub(i,u[1]),i]);}
if(x[0].join(';')!==x[1].sort((a,b)=>a[0]-b[0]).join(';')||x[0].join(';')!==x[2].sort((a,b)=>a[0]-b[0]).join(';'))return null;
if(x[0].some(([i,j,k])=>A[i]!==B[j]||B[j]!==C[k]))return null;return x[0];}
for(let A of H)for(let B of H)for(let C of H){c++;let R=vec(A,B,C);if(!R)continue;succ++;let d=0;for(let i=0;i<q;i++){for(let j=0;j<C[i]%q;j++)d=add(d,i);for(let j=0;j<(A[i]+B[i])%q;j++)d=sub(d,i);}if(d){nonzero++;ex??={A,B,C,R,d};}}
return {q,n,xor,c,succ,nonzero,ex};}
for(let [q,x] of [[3,false],[4,false],[4,true],[5,false]])for(let n=4*q;n<5*q;n++)console.log(audit(q,n,x));
}
{
let rng=0x93212345;function rnd(n){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%n}function perm(n){let ar=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1);[ar[i],ar[j]]=[ar[j],ar[i]]}return ar}
function trades(A,k){let n=A.length;for(let t=0;t<k;t++){let r=rnd(n),s=rnd(n-1);if(s>=r)s++;let t0=rnd(n),c=t0,cy=[];do{cy.push(c);c=A[r].indexOf(A[s][c]);}while(c!==t0);for(let j of cy)[A[r][j],A[s][j]]=[A[s][j],A[r][j]];}}
function base(m,type){return Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>type===1?(j-i+m)%m:(i+j)%m))}
function pack(m,v){let a=m-1,n=2*m-1,S=base(a,0), X=base(m,0),Y=base(m,0),Z=base(m,1);
if(v)for(let A of [S,X,Y,Z])trades(A,5+rnd(45));
let px=perm(m).filter(x=>x),py=perm(m).filter(x=>x),zx=perm(a),ss=perm(a),sr=perm(a),sc=perm(a);
let sx=perm(m),sy=perm(m),sz=perm(m);
let L=Array.from({length:n},()=>Array(n));
const xx=X[0], yy=Y.map(r=>r[0]), zz=Z.map(r=>r.indexOf(0));
let xc=sx.map(t=>xx.indexOf(t)),yr=sy.map(t=>yy.indexOf(t)),zr=sz,zc=sz.map(t=>zz[t]);
for(let i=0;i<a;i++)for(let j=0;j<a;j++)L[i][j]=ss[S[sr[i]][sc[j]]];
for(let i=0;i<a;i++)for(let j=0;j<m;j++)L[i][a+j]=a+sx.indexOf(X[px[i]][xc[j]]);
for(let i=0;i<m;i++)for(let j=0;j<a;j++)L[a+i][j]=a+sy.indexOf(Y[yr[i]][py[j]]);
for(let i=0;i<m;i++)for(let j=0;j<m;j++)L[a+i][a+j]=i===j?a+i:zx[Z[zr[i]][zc[j]]-1];
return L}
function check(L){let n=L.length;for(let i=0;i<n;i++)if(new Set(L[i]).size!==n||new Set(L.map(x=>x[i])).size!==n||L[i].some(x=>x<0||x>=n||x===undefined))throw Error('latin')}
function solve(L,F=null,first=false){let n=L.length,N=(1<<n)-1, ans=[],P=Array(n);let A=L.map((v,i)=>v.map(x=>1<<x));let ct=0;
function go(R,C,S){ct++;if(!R){ans.push(P.slice());return first}let best=-1,J=0,t=n+1;for(let p=R;p;p&=p-1){let e=p&-p,i=31-Math.clz32(e),h=0,k=0;for(let q=C;q;q&=q-1){let f=q&-q,j=31-Math.clz32(f);if((!F||!(F[i]&f))&&!(S&A[i][j])){h|=f;k++;}}if(!k)return false;if(k<t){t=k;best=i;J=h;if(k===1)break;}}for(let j=J;j;j&=j-1){let f=j&-j,c=31-Math.clz32(f);P[best]=c;if(go(R^(1<<best),C^f,S|A[best][c]))return true;}return false}
go(N,N,0);return {ans,ct};}
function assess(L){let n=L.length,a=(n-1)>>1;check(L);let F=L.map((_,i)=>i<a?0:1<<i);
let s=solve(L,F,true);if(!s.ans.length)return {strong:true,L};
let T=solve(L).ans, d=[];for(let i=0;i<T.length;i++){let p=T[i];if(!T.some(q=>!p.some((x,j)=>x===q[j])))d.push(p);}
return {strong:false,total:T.length,dom:d.length,d,L:d.length?L:null};}
let count=0,min=Infinity,few=null,ans=null,sum=0;
for(let t=0;t<48;t++){let L=pack(6,t%2),a=assess(L);count++;if(a.strong||a.dom){ans={t,a};break}sum+=a.total;if(a.total<min){min=a.total;few={t,a};}}
console.log({count,min,few,ans,sum});
}