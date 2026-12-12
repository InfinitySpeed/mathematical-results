"use strict";

const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return Math.abs(a)};
function HNF(rows,d){
 let a=rows.filter(v=>v.some(Boolean)).map(v=>v.slice()),r=0;
 for(let j=0;j<d&&r<a.length;j++){
  const p=a.findIndex((v,i)=>i>=r&&v[j]);if(p<0)continue;
  [a[r],a[p]]=[a[p],a[r]];
  for(let i=r+1;i<a.length;i++){
    while(a[i][j]){
      const m=Math.trunc(a[r][j]/a[i][j]);const v=a[r].map((x,k)=>x-m*a[i][k]);a[r]=a[i];a[i]=v;
    }
  }
  if(a[r][j]<0)a[r]=a[r].map(x=>-x);
  for(let i=0;i<r;i++){const m=Math.floor(a[i][j]/a[r][j]);a[i]=a[i].map((x,k)=>x-m*a[r][k]);}
  r++;
 }return a.slice(0,r);
}
function instance(X,I){
 const size=2**Math.ceil(Math.log2(Math.max(...X)+1));const edges=[],dirs=[],step=Array.from({length:size},()=>[]),num=X.length;
 const suffix=(u,i)=> u^X[i];
 for(let i=0;i<num;i++){
   const j=dirs.length;dirs.push([i,1,I[i]?j:j+1]);if(!I[i])dirs.push([i,-1,j]);
 }
 for(let i=0;i<num;i++)for(let u=0;u<size;u++){
   const v=suffix(u,i);if(I[i]&&v<u)continue;edges.push({u,v,i,t:u===v,id:edges.length});
 }
 function E(u,i,sgn){
   const v=suffix(u,i);
   if(I[i])return [edges.find(e=>e.i===i&&e.u===Math.min(u,v)).id,u<=v?1:-1];
   return [edges.find(e=>e.i===i&&e.u===(sgn===1?u:v)).id,sgn];
 }
 let Q=[0], paths=Array.from({length:size},(_,i)=>i?null:[]),T=new Set();
 for(let a=0;a<Q.length;a++)for(let i=0;i<num;i++){
   const u=Q[a],v=suffix(u,i);
   if(!paths[v]){const e=E(u,i,1);paths[v]=[...paths[u],e];T.add(e[0]);Q.push(v);}
 }
 const B=edges.filter(e=>!T.has(e.id)),d=B.length,ind=new Map(B.map((e,j)=>[e.id,j])),zer=()=>Array(d).fill(0);
 function addEdge(W,e,s){const j=ind.get(e);if(j!==undefined)W[j]+=s;}
 function peel(u,g){const [i,s]=dirs[g],[e,a]=E(u,i,s),w=zer();addEdge(w,e,a);return [suffix(u,i),w];}
 for(let u=0;u<size;u++)for(let g=0;g<dirs.length;g++)step[u][g]=peel(u,g);
 const shift=Array.from({length:size},(_,q)=>B.map(e=>{
   const w=zer();const P=[...paths[e.u],[e.id,1],...paths[e.v].slice().reverse().map(([j,s])=>[j,-s])];
   for(const [j,s] of P){const f=edges[j];const [i,a]=E(f.u^q,f.i,1);addEdge(w,i,s*a);}
   return w;
 }));
 const trans=(w,q)=>{const a=zer();for(let i=0;i<d;i++)if(w[i])for(let j=0;j<d;j++)a[j]+=w[i]*shift[q][i][j];return a;};
 const root=HNF(B.flatMap((e,j)=>e.t&&I[e.i]?[zer().map((_,k)=>k===j?2:0)]:[]),d);
 const diff=(a,b)=>a.map((x,j)=>x-b[j]);const inv=dirs.map(x=>x[2]);
 const forb=[];
 const F=step[0];
 for(let i=0;i<F.length;i++){if(F[i][0]===0)forb.push(F[i][1]);for(let j=0;j<i;j++)if(F[i][0]===F[j][0])forb.push(diff(F[i][1],F[j][1]));}
 return {d,root,step,trans,zer,diff,inv,forb,X,I,size};
}

function verify(M,D){
 const {d,root,step,trans,zer,diff,inv,forb,size}=M;
 const I=new Map(D.nodes.map(n=>[JSON.stringify(n.H),n]));
 if(I.size!==D.nodes.length||!I.has(JSON.stringify(root)))throw Error('root');
 const piv=(row)=>row.findIndex(Boolean);
 const inside=(H,w)=>{
  let v=w.map(BigInt);
  let prev=-1;
  for(const row of H){
   const j=piv(row),a=BigInt(row[j]); if(j<=prev||a<=0n)throw Error('bad echelon');prev=j;
   if(v[j]%a!==0n)return false;
   const q=v[j]/a;
   v=v.map((x,k)=>x-q*BigInt(row[k]));
  }return v.every(x=>x===0n);
 };
 const plus=(a,b)=>a.map((x,i)=>x+b[i]);
 // Independently certify the translation rule modulo base involution relations.
 for(let t=0;t<size;t++){
  for(const h of root)if(!inside(root,trans(h,t)))throw Error('not root invariant');
  const C=Array(size).fill(null),Q=[0];C[0]=zer();
  for(let i=0;i<Q.length;i++){
   const u=Q[i];
   for(let g=0;g<inv.length;g++){
     const [w,b]=step[u][g], [z,c]=step[u^t][g], [u0,a]=step[w][inv[g]];
     if(z!==(w^t)||u0!==u||!inside(root,plus(a,b)))throw Error('inverse');
     const P=plus(C[u],diff(c,trans(b,t)));
     if(C[w]){if(!inside(root,diff(P,C[w])))throw Error('translation');}
     else{C[w]=P;Q.push(w);}
   }
  }
  if(Q.length!==size)throw Error('projection not generated');
 }
 function* subsets(N,k,s=0,p=[]){if(!k){yield p;return;}for(let i=s;i<=N-k;i++)yield*subsets(N,k-1,i+1,[...p,i]);}
 function det(A){if(!A.length)return 1n;return A[0].reduce((r,x,i)=>r+(i%2?-1n:1n)*x*det(A.slice(1).map(a=>a.filter((_,k)=>k!==i))),0n);}
 function G(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
 const cache=new Map();
 function signature(E){
   // Duplicate rows have no effect on the generated lattice.
   E=[...new Map(E.filter(e=>e.some(Boolean)).map(e=>[String(e),e])).values()];
   const key=E.map(String).sort().join(';');
   if(cache.has(key))return cache.get(key);
   let val='0:1';
   done:for(let k=Math.min(d,E.length);k;k--){let g=0n;loop:for(const R of subsets(E.length,k))for(const C of subsets(d,k)){
    g=G(g,det(R.map(i=>C.map(j=>BigInt(E[i][j])))));if(g===1n)break loop;
   }if(g){val=k+':'+g;break done;}}
   cache.set(key,val);return val;
 }
 let count=0,max=0,finite=0;
 for(const N of D.nodes){
  const {H,W,kids,forbidden}=N;
  if(!root.every(x=>inside(H,x)) || !H.every(x=>Array.from({length:size},(_,q)=>inside(H,trans(x,q))).every(Boolean)))throw Error('non-invariant');
  if(forbidden){if(!forb.some(x=>inside(H,x)))throw Error('false dead end');finite++;continue;}
  if(![4,8,16].includes(W?.length))throw Error('not power length');
  max=Math.max(max,W.length);
  const K=kids.map(k=>I.get(k)?.H);if(!K.every(J=>J&&H.every(x=>inside(J,x))&&J.some(x=>!inside(H,x))))throw Error('no strict extension');
  let q=0,v=zer(),P=[];
  for(const g of W){P.push([q,v]);const [t,e]=step[q][+g];q=t;v=plus(v,e);}
  if(q!==0||!inside(H,v))throw Error('word fails closure');
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(P[i][0]===P[j][0]){
   const w=diff(P[i][1],P[j][1]); if(inside(H,w))throw Error('word repeats');
   const E=[...H,...Array.from({length:size},(_,t)=>trans(w,t))],s=signature(E);
   if(!K.some(J=>J.every(x=>signature([...E,x])===s)))throw Error('uncovered collision');
   count++;
  }
 }
 if(count!==D.np)throw Error('count mismatch');return {case:M.X+':'+M.I,d,nodes:D.nodes.length,condemned:finite,max,collisionChecks:count};
}
function sharp(){
 // Direct breadth-first and rooted DFS on Z/11 semidirect F2^2.
 const S=[[0,1],[4,2],[1,1]],N=44;
 const g=(v,[a,t])=>{const x=v%11,q=v/11|0,z=(q===1||q===2)?-a:a;return (q^t)*11+(x+z+11)%11;};
 const adj=Array.from({length:N},(_,v)=>S.map(s=>g(v,s)));
 if(adj.some((A,v)=>new Set(A).size!==3||A.includes(v)||A.some(w=>!adj[w].includes(v))))throw Error('bad example');
 const Q=[0],seen=new Set(Q);for(let i=0;i<Q.length;i++)for(const w of adj[Q[i]])if(!seen.has(w)){seen.add(w);Q.push(w);}
 if(Q.length!==N)throw Error('not generating');
 function cycle(k){
  let count=0;const P=[0],V=new Set(P);
  function dfs(v){if(P.length===k){count++;return adj[v].includes(0)?P.slice():null;}for(const w of adj[v])if(!V.has(w)){
   V.add(w);P.push(w);const p=dfs(w);if(p)return p;
   V.delete(w);P.pop();
  }return null;}
  return [dfs(0),count];
 }
 const A=[4,8,16].map(cycle);
 if(A[0][0]||A[1][0]||!A[2][0])throw Error('false sharpness');
 return A;
}

const tables=[{"X":[1,2],"I":[false,false],"d":5,"nodes":[{"H":[],"W":"12200331","kids":["[[0,0,0,1,0],[0,0,0,0,1]]","[[1,0,0,0,1],[0,1,1,0,1],[0,0,0,1,-1]]","[[1,0,0,0,0],[0,1,1,0,0]]","[[1,0,0,0,-1],[0,1,1,0,-1],[0,0,0,1,-1]]"]},{"H":[[0,0,0,1,0],[0,0,0,0,1]],"forbidden":true},{"H":[[1,0,0,0,1],[0,1,1,0,1],[0,0,0,1,-1]],"W":"1331","kids":["[[1,0,0,0,0],[0,1,1,0,0],[0,0,0,1,0],[0,0,0,0,1]]"]},{"H":[[1,0,0,0,0],[0,1,1,0,0]],"forbidden":true},{"H":[[1,0,0,0,-1],[0,1,1,0,-1],[0,0,0,1,-1]],"W":"1221","kids":["[[1,0,0,0,0],[0,1,1,0,0],[0,0,0,1,0],[0,0,0,0,1]]"]},{"H":[[1,0,0,0,0],[0,1,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],"forbidden":true}],"np":10},{"X":[1,2],"I":[true,false],"d":3,"nodes":[{"H":[],"W":"1010110102220220","kids":["[[1,0,1],[0,1,1]]","[[1,0,2],[0,1,3],[0,0,4]]","[[0,1,1]]","[[0,1,0],[0,0,1]]","[[1,0,0],[0,1,-1]]","[[1,0,3],[0,1,1],[0,0,4]]"]},{"H":[[1,0,1],[0,1,1]],"W":"1010","kids":[]},{"H":[[1,0,2],[0,1,3],[0,0,4]],"W":"10102020","kids":["[[1,0,0],[0,1,0],[0,0,1]]","[[1,0,0],[0,1,1],[0,0,2]]"]},{"H":[[0,1,1]],"W":"1010110201011110","kids":["[[1,0,1],[0,1,1]]","[[1,0,0],[0,1,1],[0,0,2]]","[[0,1,1],[0,0,2]]","[[0,1,0],[0,0,1]]","[[1,0,3],[0,1,1],[0,0,4]]"]},{"H":[[0,1,0],[0,0,1]],"forbidden":true},{"H":[[1,0,0],[0,1,-1]],"W":"1020","kids":[]},{"H":[[1,0,3],[0,1,1],[0,0,4]],"W":"10102020","kids":["[[1,0,1],[0,1,1],[0,0,2]]","[[1,0,0],[0,1,0],[0,0,1]]"]},{"H":[[1,0,0],[0,1,0],[0,0,1]],"forbidden":true},{"H":[[1,0,0],[0,1,1],[0,0,2]],"W":"1020","kids":[]},{"H":[[0,1,1],[0,0,2]],"W":"2222","kids":["[[0,1,0],[0,0,1]]"]},{"H":[[1,0,1],[0,1,1],[0,0,2]],"W":"1010","kids":[]}],"np":60},{"X":[1,2,0],"I":[true,true,true],"d":5,"nodes":[{"H":[[0,2,0,0,0],[0,0,2,0,0],[0,0,0,2,0],[0,0,0,0,2]],"W":"20202020","kids":["[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]]","[[0,1,1,0,0],[0,0,2,0,0],[0,0,0,1,1],[0,0,0,0,2]]"]},{"H":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],"forbidden":true},{"H":[[0,1,1,0,0],[0,0,2,0,0],[0,0,0,1,1],[0,0,0,0,2]],"W":"2020","kids":["[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]]"]}],"np":14},{"X":[1,2,1],"I":[true,true,true],"d":3,"nodes":[{"H":[],"W":"1010120102012120","kids":["[[1,0,0]]","[[1,-1,0],[0,0,1]]","[[0,1,-1]]","[[1,0,-1],[0,1,0]]","[[1,1,-1]]","[[1,1,0],[0,2,1]]","[[2,0,0],[0,1,1]]"]},{"H":[[1,0,0]],"W":"1010","kids":[]},{"H":[[1,-1,0],[0,0,1]],"W":"1210","kids":[]},{"H":[[0,1,-1]],"W":"2121","kids":[]},{"H":[[1,0,-1],[0,1,0]],"forbidden":true},{"H":[[1,1,-1]],"W":"1010102021210120","kids":["[[1,0,0],[0,1,-1]]","[[1,0,2],[0,1,1],[0,0,4]]","[[1,0,-1],[0,1,0]]","[[1,1,0],[0,2,0],[0,0,1]]","[[1,1,-1],[0,2,0]]"]},{"H":[[1,1,0],[0,2,1]],"W":"12102020","kids":["[[1,1,0],[0,2,0],[0,0,1]]","[[1,0,0],[0,1,0],[0,0,1]]"]},{"H":[[2,0,0],[0,1,1]],"W":"10101010","kids":["[[1,0,0],[0,1,1]]"]},{"H":[[1,0,0],[0,1,-1]],"W":"1010","kids":[]},{"H":[[1,0,2],[0,1,1],[0,0,4]],"W":"10101010","kids":["[[1,0,0],[0,1,1],[0,0,2]]"]},{"H":[[1,1,0],[0,2,0],[0,0,1]],"W":"1210","kids":[]},{"H":[[1,1,-1],[0,2,0]],"W":"2020","kids":["[[1,0,-1],[0,1,0]]"]},{"H":[[1,0,0],[0,1,0],[0,0,1]],"forbidden":true},{"H":[[1,0,0],[0,1,1]],"W":"1010","kids":[]},{"H":[[1,0,0],[0,1,1],[0,0,2]],"W":"1010","kids":[]}],"np":66},{"X":[1,2,3],"I":[true,true,true],"d":3,"nodes":[{"H":[],"W":"1010201020201020","kids":["[[1,-1,0]]","[[1,0,0],[0,1,0],[0,0,1]]","[[0,1,-1]]","[[2,0,2],[0,1,1]]","[[1,0,1]]"]},{"H":[[1,-1,0]],"W":"1010","kids":[]},{"H":[[1,0,0],[0,1,0],[0,0,1]],"W":"1010","kids":[]},{"H":[[0,1,-1]],"W":"2121","kids":[]},{"H":[[2,0,2],[0,1,1]],"W":"10101010","kids":["[[1,0,1],[0,1,1]]"]},{"H":[[1,0,1]],"W":"2020","kids":[]},{"H":[[1,0,1],[0,1,1]],"W":"1010","kids":[]}],"np":28},{"X":[1,2,4],"I":[true,true,true],"d":5,"nodes":[{"H":[],"W":"1012012101021020","kids":["[[1,-1,0,0,-1],[0,0,1,0,-1],[0,0,0,1,1]]","[[1,0,-1,0,1],[0,1,0,0,1],[0,0,0,1,1]]","[[1,0,0,0,0],[0,1,-1,-1,1]]"]},{"H":[[1,-1,0,0,-1],[0,0,1,0,-1],[0,0,0,1,1]],"W":"1010120102012120","kids":["[[1,0,0,0,0],[0,1,0,0,1],[0,0,1,0,-1],[0,0,0,1,1]]","[[1,-1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]]","[[1,0,0,0,-1],[0,1,0,0,0],[0,0,1,0,-1],[0,0,0,1,1]]"]},{"H":[[1,0,-1,0,1],[0,1,0,0,1],[0,0,0,1,1]],"W":"1010121012012020","kids":["[[1,0,0,0,0],[0,1,0,0,1],[0,0,1,0,-1],[0,0,0,1,1]]","[[1,0,-1,0,0],[0,1,0,0,0],[0,0,0,1,0],[0,0,0,0,1]]","[[1,0,0,0,1],[0,1,0,0,1],[0,0,1,0,0],[0,0,0,1,1],[0,0,0,0,2]]"]},{"H":[[1,0,0,0,0],[0,1,-1,-1,1]],"W":"1010","kids":[]},{"H":[[1,0,0,0,0],[0,1,0,0,1],[0,0,1,0,-1],[0,0,0,1,1]],"W":"1010","kids":[]},{"H":[[1,-1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],"W":"2121","kids":[]},{"H":[[1,0,0,0,-1],[0,1,0,0,0],[0,0,1,0,-1],[0,0,0,1,1]],"W":"2020","kids":[]},{"H":[[1,0,-1,0,0],[0,1,0,0,0],[0,0,0,1,0],[0,0,0,0,1]],"W":"2020","kids":[]},{"H":[[1,0,0,0,1],[0,1,0,0,1],[0,0,1,0,0],[0,0,0,1,1],[0,0,0,0,2]],"W":"10101010","kids":["[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]]"]},{"H":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],"W":"1010","kids":[]}],"np":35},{"X":[1,1],"I":[false,false],"d":3,"nodes":[{"H":[],"W":"12033021","kids":["[[1,0,-1],[0,1,0]]","[[1,1,-1]]","[[1,1,0],[0,0,1]]","[[1,0,0]]","[[1,-1,-1]]","[[0,1,1]]"]},{"H":[[1,0,-1],[0,1,0]],"forbidden":true},{"H":[[1,1,-1]],"W":"2031","kids":["[[1,1,0],[0,0,1]]","[[1,0,-1],[0,1,0]]"]},{"H":[[1,1,0],[0,0,1]],"forbidden":true},{"H":[[1,0,0]],"forbidden":true},{"H":[[1,-1,-1]],"W":"1221","kids":["[[1,0,-1],[0,1,0]]","[[1,0,0],[0,1,1]]"]},{"H":[[0,1,1]],"forbidden":true},{"H":[[1,0,0],[0,1,1]],"forbidden":true}],"np":16},{"X":[1,1],"I":[true,false],"d":2,"nodes":[{"H":[],"W":"1010110102220220","kids":["[[1,0],[0,1]]","[[2,0],[0,2]]","[[1,3],[0,8]]","[[1,4],[0,5]]","[[2,2]]","[[1,1]]","[[1,2],[0,3]]","[[1,-1]]","[[1,1],[0,3]]","[[3,0],[0,3]]"]},{"H":[[1,0],[0,1]],"forbidden":true},{"H":[[2,0],[0,2]],"W":"1010","kids":["[[1,0],[0,1]]"]},{"H":[[1,3],[0,8]],"W":"10102020","kids":["[[1,0],[0,1]]","[[1,1],[0,2]]","[[1,3],[0,4]]"]},{"H":[[1,4],[0,5]],"W":"1020","kids":["[[1,0],[0,1]]"]},{"H":[[2,2]],"W":"2222","kids":["[[1,1]]"]},{"H":[[1,1]],"forbidden":true},{"H":[[1,2],[0,3]],"W":"1020","kids":["[[1,0],[0,1]]"]},{"H":[[1,-1]],"W":"1020","kids":["[[1,0],[0,1]]"]},{"H":[[1,1],[0,3]],"forbidden":true},{"H":[[3,0],[0,3]],"W":"10111020","kids":["[[1,0],[0,1]]","[[1,2],[0,3]]","[[1,1],[0,3]]"]},{"H":[[1,1],[0,2]],"forbidden":true},{"H":[[1,3],[0,4]],"W":"1020","kids":["[[1,0],[0,1]]"]}],"np":92},{"X":[1,1,1],"I":[true,true,true],"d":2,"nodes":[{"H":[],"W":"1010120102012120","kids":["[[1,0]]","[[2,0]]","[[3,-1]]","[[2,-1]]","[[2,-2]]","[[1,-2]]","[[0,1]]","[[1,-1]]","[[0,2]]","[[1,1]]","[[1,2]]","[[2,1]]","[[3,0]]"]},{"H":[[1,0]],"forbidden":true},{"H":[[2,0]],"W":"1010","kids":["[[1,0]]"]},{"H":[[3,-1]],"W":"12121020","kids":["[[1,1],[0,2]]","[[1,1],[0,4]]","[[3,0],[0,1]]","[[1,0],[0,1]]"]},{"H":[[2,-1]],"W":"1210","kids":["[[1,0],[0,1]]"]},{"H":[[2,-2]],"W":"2121","kids":["[[1,-1]]"]},{"H":[[1,-2]],"W":"2021","kids":["[[1,0],[0,1]]"]},{"H":[[0,1]],"forbidden":true},{"H":[[1,-1]],"forbidden":true},{"H":[[0,2]],"W":"2020","kids":["[[0,1]]"]},{"H":[[1,1]],"W":"1020","kids":["[[1,0],[0,1]]"]},{"H":[[1,2]],"W":"10102120","kids":["[[1,0],[0,2]]","[[1,2],[0,4]]","[[1,0],[0,1]]","[[1,2],[0,3]]"]},{"H":[[2,1]],"W":"12102020","kids":["[[1,2],[0,3]]","[[2,1],[0,2]]","[[2,0],[0,1]]","[[1,0],[0,1]]"]},{"H":[[3,0]],"W":"10121020","kids":["[[1,0]]","[[1,1],[0,3]]","[[3,0],[0,1]]","[[1,2],[0,3]]"]},{"H":[[1,1],[0,2]],"forbidden":true},{"H":[[1,1],[0,4]],"W":"1020","kids":["[[1,0],[0,1]]"]},{"H":[[3,0],[0,1]],"forbidden":true},{"H":[[1,0],[0,1]],"forbidden":true},{"H":[[1,0],[0,2]],"forbidden":true},{"H":[[1,2],[0,4]],"W":"1010","kids":["[[1,0],[0,2]]"]},{"H":[[1,2],[0,3]],"forbidden":true},{"H":[[2,1],[0,2]],"W":"1210","kids":["[[1,0],[0,1]]"]},{"H":[[2,0],[0,1]],"forbidden":true},{"H":[[1,1],[0,3]],"W":"1020","kids":["[[1,0],[0,1]]"]}],"np":124}];
for(const N of tables) console.log(verify(instance(N.X,N.I),N));
console.log(sharp());
