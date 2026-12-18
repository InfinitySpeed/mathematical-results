const fs=require('node:fs'), assert=require('node:assert/strict');
const T=x=>x[0].map((_,i)=>x.map(r=>r[i])), mul=(x,y)=>x.map(r=>T(y).map(c=>r.reduce((s,v,i)=>s+v*c[i],0)));
const PP=[0,3,5,6,1,2,4,7],H0=PP.slice(0,4).map(p=>PP.slice(4).map(q=>2-(p^q).toString(2).split('1').length+1));
const Bs=[],As=[];for(let v=0;v<(1<<16);v++){const B=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>v>>(4*i+j)&1?1:-1));const x=mul(B,T(H0));if(x.every((r,i)=>r.every((m,j)=>m+x[j][i]===0)))Bs.push({v,B});}
for(let v=0;v<64;v++){let A=Array.from({length:4},()=>Array(4).fill(0)),t=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){A[i][j]=v>>t++&1?1:-1;A[j][i]=-A[i][j];}const C=mul(mul(T(H0),A),H0);if(C.every((r,i)=>r.every((m,j)=>i===j?!m:Math.abs(m)===4)))As.push({v,A,C});}
const o=((blocks)=>{
const {As,Bs,H}=blocks,PP=[0,3,5,6,1,2,4,7],N=[];
for(const {A,C} of As)for(const {B} of Bs)N.push(A.map((row,i)=>row.concat(B[i])).concat(C.map((row,i)=>B.map(r=>-r[i]).concat(row.map(x=>x/4)))));
const key=A=>A.flatMap((r,i)=>r.slice(i+1)).map(x=>x===1?1:0).join('');
const gen=(A)=>A.length===0?[[]]:A.flatMap((x,i)=>gen(A.filter((_,j)=>j!==i)).map(y=>[x,...y]));
const acts=[];
for(const q of gen([0,1,2,3]))for(let mask=0;mask<16;mask++){
 const canon=PP.map(u=>{const x=[1,...[0,1,2].map(j=>u>>j&1?-1:1)], y=q.map((j,k)=>x[j]*(mask>>k&1?-1:1)),z=y[0];return [PP.indexOf(y.slice(1).reduce((a,x,j)=>a+(x*z===-1?1<<j:0),0)),z];});acts.push(canon);
}
const index=new Map(N.map(A=>[key(A),A]));const used=new Set,O=[];
function invariant(A){const mul=(X,Y)=>X.map(r=>Y[0].map((_,j)=>r.reduce((a,x,i)=>a+x*Y[i][j],0)));const B=mul(A,A),C=mul(B,B),tr=C.reduce((a,r,i)=>a+r[i],0);
 function pf(x){if(!x.length)return 1;let u=x[0],z=0;for(let i=1;i<x.length;i++)z+=(i%2?1:-1)*A[u][x[i]]*pf(x.filter((_,j)=>j>0&&j!==i));return z;}
 const P=pf([0,1,2,3,4,5,6,7]);return [Math.abs(P),tr];
}
for(const A of N){if(used.has(key(A)))continue;const S=new Set;
 for(const C of acts){let B=C.map(([i,u])=>C.map(([j,v])=>A[i][j]*u*v)),id=key(B);if(!index.has(id))throw Error(id);S.add(id);used.add(id);}
 O.push({size:S.size, inv:invariant(A),key:key(A)});
}
return {solutions:N.length,actions:acts.length,orbits:O};
})({As,Bs,H:H0});assert.deepEqual(o.orbits.map(x=>x.size),[96,48,48]);
const B=((hh,orbits)=>{
const T=x=>x.map((r,i)=>r.map((_,j)=>x[j][i])),M=(x,y)=>x.map(r=>T(y).map(c=>r.reduce((s,v,i)=>s+v*c[i],0))),add=(a,b)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j])),eq=(a,b)=>a.every((r,i)=>r.every((v,j)=>v===b[i][j])),sub=(a,b)=>a.map((r,i)=>r.map((v,j)=>v-b[i][j]));
const cut=(a,i,j)=>a.slice(i*4,i*4+4).map(x=>x.slice(j*4,j*4+4));
const R=[], G=new Map;
for(let v=0;v<(1<<16);v++){const X=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>v>>(4*i+j)&1?1:-1)),W=M(M(T(hh),X),hh).map(r=>r.map(v=>v/4));if(W.some(r=>r.some(z=>Math.abs(z)!==1)))continue;
const U=M(X,T(X)),V=M(W,T(W)), k=[U,V].join(";");R.push({v,X,W,U,V});if(!G.has(k))G.set(k,[]);G.get(k).push(R.at(-1));}
const A=orbits.map(({key})=>{const d=Array.from({length:8},()=>Array(8).fill(0));let k=0;for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){d[i][j]=2*Number(key[k++])-1;d[j][i]=-d[i][j];}return d;});
const Q=A.map(a=>M(a,a).map((r,i)=>r.map((v,j)=>v+15*(i===j))));
const O=[];let match=[];
for(let i=0;i<3;i++){
 const q=Q[i];
 const u=cut(q,0,0),v=cut(q,1,1),w=cut(q,0,1),count=[0,0,0],stab=[0,0,0],witness=[null,null,null];
 for(const a of R)for(const b of (G.get([sub(u,a.U),sub(v,a.V)].join(";"))??[])){
  const {X,W}=a,{X:Y,W:Z}=b;if(!eq(add(M(X,T(Z)),M(Y,T(W))),w))continue;
  const B=X.map((r,i)=>r.concat(Y[i])).concat(Z.map((r,i)=>r.concat(W[i]))), BtB=M(T(B),B);
  for(let j=0;j<3;j++)if(eq(BtB,Q[j])){
    count[j]++;if(!add(M(A[i],B),M(B,A[j])).every(r=>r.every(x=>x===0)))continue;
    stab[j]++;witness[j]??=B;match.push([i,j,B]);
  }
 }
 O.push({i,count,stab,witness});
}
return {partners:R.length,O,match};
})(H0,o.orbits);assert.equal(B.partners,896);assert.equal(B.match.length,168);
const R=((O,G)=>{
const PP=[0,3,5,6,1,2,4,7];
const perms=(a)=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y])):[[]], acts=[];
for(const q of perms([0,1,2,3]))for(let m=0;m<16;m++){
const K=PP.map(u=>{let x=[1,...[0,1,2].map(j=>u>>j&1?-1:1)],y=q.map((a,j)=>x[a]*(m>>j&1?-1:1)),z=y[0];return [PP.indexOf(y.slice(1).reduce((a,x,j)=>a+(x*z===-1?1<<j:0),0)),z];});acts.push(K);}
const key=A=>A.flatMap((r,i)=>r.slice(i+1)).map(x=>x===1?1:0).join('');
const A=O.map(({key})=>{const d=Array.from({length:8},()=>Array(8).fill(0));let k=0;for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){d[i][j]=2*Number(key[k++])-1;d[j][i]=-d[i][j];}return d;});
const H=A.map((a,i)=>acts.filter(g=>key(g.map(([i,u])=>g.map(([j,v])=>u*v*a[i][j])))===O[i].key));
const tr=x=>x.map((r,i)=>r.map((_,j)=>x[j][i])),f=x=>x.flat().map(x=>x===1?1:0).join('');
const S=new Set, out=[];
for(const [i,j,B] of G){
 const z=i+':'+j+':';if(S.has(z+f(B)))continue;
 let H0=new Set();
 for(const C of H[i])for(const D of H[j]){let b=C.map(([u,a])=>D.map(([v,d])=>a*d*B[u][v]));H0.add(z+f(b));if(i===j)H0.add(z+f(tr(b).map(r=>r.map(x=>-x))));}
 for(const z of H0)S.add(z);out.push({i,j,B,size:H0.size});
}
if(G.some(([i,j,B])=>!S.has(i+':'+j+':'+f(B))))throw Error('coverage');
return {out,A,H:H.map(x=>x.length),num:S.size};
})(o.orbits,B.match);assert.equal(R.out.length,10);
const N=R.out.map(({i,j,B})=>R.A[i].map((r,x)=>r.concat(B[x])).concat(R.A[j].map((r,x)=>B.map(q=>-q[x]).concat(r))));
const G0=PP.map(u=>[1,...[0,1,2].map(j=>u>>j&1?-1:1)]), H1=G0.map(u=>u.map(w=>w*u[1]*u[2]*u[3]));
const D=(h)=>h.map(r=>r.concat([0,0,0,0])).concat(h.map(r=>[0,0,0,0].concat(r))),G=D(G0),H=D(H1);
const Ns=N.flatMap(A=>[mul(mul(T(G),A),G),mul(mul(T(H),A),H)]);
fs.writeFileSync('native.dat',[G,H,...N].flat(3).join(' ')+'\n');
fs.writeFileSync('blocks.inc','const int Ndata[20][8][8]='+JSON.stringify(Ns).replaceAll('[','{').replaceAll(']','}')+';\n');
console.log('Verified 192 local choices, 3 diagonal orbits, 168 cross-blocks, 10 global representatives.');
