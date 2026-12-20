console.log(JSON.stringify((()=>{
const A=(x,m)=>{if(!x)throw Error(m)};
let seed=925076;const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0)%n;
const rng=(n)=>[...Array(n).keys()];
function edges(n){return rng(n).flatMap(i=>rng(i).map(j=>[j,i]));}
function tree(n,E,order){const P=rng(n);function find(x){return P[x]===x?x:find(P[x]);}const T=[];
 for(let i of order){let [u,v]=E[i],a=find(u),b=find(v);if(a!==b){P[a]=b;T.push(i);}}
 return T.length===n-1?T:null;}
function Bmat(n,E){return E.map(([u,v])=>rng(n-1).map(j=>(j===v)-(j===u)));}
function Cmat(n,E,T,rev){
 const F=E.map((_,i)=>i).filter(i=>!T.includes(i)),Q=rng(n).map(()=>[]);
 T.forEach((j,i)=>{const [u,v]=E[j];Q[u].push([v,i,1]);Q[v].push([u,i,-1]);});
 function walk(w,t,p){if(w===t)return [];for(let [z,i,s] of Q[w])if(z!==p){const b=walk(z,t,w);if(b)return [[i,s],...b];}return null;}
 let C=F.map(j=>{const [u,v]=E[j],X=Array(n-1).fill(0);for(let [i,s] of walk(u,v,-1))X[i]=s;return X;});
 const B=Bmat(n,E),BT=T.map(i=>B[i]);let CC=rng(n).map(()=>Array(n-1).fill(null));CC[n-1]=Array(n-1).fill(0);
 function bfs(w,p){for(let [z,i,s] of Q[w])if(z!==p){CC[z]=CC[w].map((x,j)=>x+(i===j?s:0));bfs(z,w);}}bfs(n-1,-1);
 let D=F.map(j=>{let [u,v]=E[j];return CC[v].map((x,i)=>x-CC[u][i]);});A(C.every((v,i)=>v.join()===D[i].join()),"independent paths");
 for(let j=0;j<F.length;j++)for(let k=0;k<n-1;k++)A(C[j].reduce((z,x,i)=>z+x*BT[i][k],0)===B[F[j]][k],"unimodular coordinates");
 return {C,F,B,CC};}
function modular(p){let m=x=>(x%p+p)%p;
 function inv(x){for(let j=1;j<p;j++)if(m(x*j)===1)return j;throw Error("inverse");}
 function rank(M){
  if(!M.length)return 0;M=M.map(r=>r.map(m));let k=0;
  for(let j=0;j<M[0].length&&k<M.length;j++){let i=M.findIndex((r,a)=>a>=k&&r[j]);if(i<0)continue;[M[k],M[i]]=[M[i],M[k]];let u=inv(M[k][j]);for(let l=k+1;l<M.length;l++)if(M[l][j]){let t=m(M[l][j]*u);for(let c=j;c<M[0].length;c++)M[l][c]=m(M[l][c]-t*M[k][c]);}k++;}
  return k;}
 function det(M){let k=M.length;if(!k)return 1; M=M.map(r=>r.map(m));let D=1;for(let j=0;j<k;j++){let i=M.findIndex((r,a)=>a>=j&&r[j]);if(i<0)return 0;if(i!==j){[M[i],M[j]]=[M[j],M[i]];D=m(-D);}let z=M[j][j],u=inv(z);D=m(D*z);for(let c=j+1;c<k;c++)if(M[c][j]){let t=m(M[c][j]*u);for(let l=j;l<k;l++)M[c][l]=m(M[c][l]-t*M[j][l]);}}return D;}
 return {m,rank,det,inv};}
function check1(){let cases=0,coords=0,rankcases=0,trees=0;
 for(let n=2;n<=5;n++){let L=edges(n);for(let S=1;S<1<<L.length;S++){
   let E=L.filter((_,i)=>S>>i&1),T=tree(n,E,rng(E.length));if(!T)continue;cases++;
   for(let j=0;j<2;j++){let U=j?tree(n,E,rng(E.length).reverse()):T;
    let {C,F,B}=Cmat(n,E,U);trees++;coords+=C.length*(n-1);
    for(let p of [2,3,101]){let {rank}=modular(p),x=E.map(()=>rand(p)),R=B.map((r,j)=>r.concat(r.map(z=>x[j]*z))),M=C.map((r,j)=>r.map((a,i)=>a*(x[U[i]]-x[F[j]])));
     A(rank(R)===(n-1)+rank(M),"rank identity");rankcases++;}
   }
 }}
 return {cases,trees,coords,rankcases};}
function check2(){
 let trials=0,minors=0,edgeFlip=0,degree=0;
 for(let n=3;n<=8;n++)for(let j=0;j<100;j++){
  const K=edges(n);let E=K.filter(([u,v])=>u+1===v),have=new Set(E.map(x=>x.join()));
  let extra=K.filter(x=>!have.has(x.join()));while(E.length<2*n-3){let i=rand(extra.length);E.push(extra.splice(i,1)[0]);}
  E=E.map(e=>rand(2)?e:e.slice().reverse());
  for(const p of [3,101]){
   const {det,rank,m,inv}=modular(p),T=tree(n,E,rng(E.length)),{C,F,B,CC}=Cmat(n,E,T);
   let X=E.map(()=>rand(p)),I=E.map(()=>1+rand(p-1)),V=T.concat(F);
   let R=V.map(i=>B[i].concat(B[i].map(x=>x*X[i]))),A0=V.map(i=>B[i].map(x=>x*I[i]).concat(B[i].map(x=>x*I[i]*X[i])));
   let M=C.map((r,j)=>r.map((a,i)=>a*(X[T[i]]-X[F[j]])));
   const f0=det(T.map(i=>B[i]))**2; let W=V.map(i=>{let [u,v]=E[i];let b=CC[v].map((x,j)=>x-CC[u][j]);return b.concat(b.map(x=>X[i]*x));});
   let Js=V.map((_,i)=>R.map((r,j)=>r.filter((_,k)=>k!==i)));
   Js.push(R.map(r=>r.slice(0,-1)));
   for(let j=0;j<Js.length;j++){
    let d=det(Js[j]),dh=det(Js[j].map((r,k)=>r.map(x=>x*I[V[k]]))); A(dh===m(d*I.reduce((s,x)=>m(s*x),1)),"dehomog");
    if(j>=n-1){const drop=j-(n-1);let want=det(M.map(r=>r.filter((_,i)=>i!==drop)))*((-1)**(n-2))*f0;A(det(W.map(row=>row.filter((_,k)=>k!==j)))===m(want),"literal normalized maximal minor");degree++;}
    minors++;
   }
   let E2=E.map(([u,v],i)=>i%2?[v,u]:[u,v]),B2=Bmat(n,E2),T2=tree(n,E2,rng(E2.length).reverse()),{C:C2,F:F2}=Cmat(n,E2,T2),M2=C2.map((r,j)=>r.map((a,i)=>a*(X[T2[i]]-X[F2[j]])));
   A(rank(M2)===rank(M)&&rank(A0)===rank(R),"orientation and chart");edgeFlip++;trials++;
  }
 }return {trials,minors,edgeFlip,degree};}
function check3(){
 let tests=0,supports=0,witnesses=0,nonzeroOutside=0;
 for(const [n,E] of [[3,edges(3)],[4,edges(4).slice(0,5)],[4,edges(4)]])for(let p of [2,3]){
  let B=Bmat(n,E),{m,rank,inv}=modular(p);
  const a=E.length,all=[];
  const vec=k=>rng(a).map(i=>Math.floor(k/p**i)%p);
  const isFlow=v=>rng(n-1).every(j=>!m(v.reduce((s,x,i)=>s+x*B[i][j],0)));
  for(let k=1;k<p**a;k++){let v=vec(k);if(isFlow(v))all.push(v);}
  for(let k=0;k<p**a;k++){
   let x=vec(k),wanted=rank(B.map((r,j)=>r.concat(r.map(z=>z*x[j]))))<a;
   const hit=all.find(w=>isFlow(w.map((v,i)=>m(v*x[i]))));A(!!hit===wanted,"finite kernel replay");
   if(hit){witnesses++;let S=hit.map((w,i)=>w?i:-1).filter(i=>i>=0);supports+=S.length;
    let v=hit.map((w,i)=>m(w*x[i]));A(S.every(i=>m(v[i]*inv(hit[i]))===x[i]),"ratio");
    for(let i=0;i<a;i++)if(!hit[i]&&x[i])nonzeroOutside++;
   }tests++;
  }
 }
 return {tests,supports,witnesses,nonzeroOutside};}
function check4(){
 let cases=0,dim=0,laman=0;
 const choose=(n,k)=>{if(k<0||k>n||n<0)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n-j+1)/BigInt(j);return x;};
 for(let n=3;n<=50;n++){let m=2*n-3,r=n-2;
  for(let k=0;k<=n;k++){let [a,b,c]=[choose(m-1+k,m-1),choose(m-1+k-r,m-1),choose(m-2+k-r,m-1)];A(a-BigInt(r+1)*b+BigInt(r)*c>=0n,"Hilbert");dim++;}
  A(BigInt(r*(r+1))/2n===choose(n-1,2),"degree");cases++;
 }
 for(let n=3;n<=5;n++){let L=edges(n);for(let S=1;S<1<<L.length;S++){let E=L.filter((_,i)=>S>>i&1);if(E.length!==2*n-3)continue;
  const valid=(T)=>{let v=0;for(let i=0;i<n;i++)v+=T>>i&1;return v<2||E.filter(([x,y])=>(T>>x&1)&&(T>>y&1)).length<=2*v-3;};
  if(rng(1<<n).every(valid)){laman++;for(let Z=1;Z<1<<E.length;Z++){let X=E.filter((_,i)=>Z>>i&1),V=[...new Set(X.flat())],C=V.map(x=>[x]),map=new Map(V.map((x,i)=>[x,i]));
   let p=rng(V.length);function find(x){return p[x]===x?x:find(p[x]);}for(let [u,v] of X)p[find(map.get(u))]=find(map.get(v));let c=new Set(p.map((_,i)=>find(i))).size;A(2*V.length-X.length-c>=2*c,"support codimension");cases++;
  }}
 }}
 return {cases,dim,laman};
}
function checkGB(){
 const out=[];
 const types=[
 ['triangle',3,edges(3)],['diamond',4,edges(4).slice(0,5)],['book',5,[[0,1],[0,2],[1,2],[0,3],[1,3],[0,4],[1,4]]],
 ['prism',6,[[0,1],[0,2],[1,2],[3,4],[3,5],[4,5],[0,3],[1,4],[2,5]]],
 ['K3,3',6,rng(3).flatMap(i=>rng(3).map(j=>[i,j+3]))],
 ['K4-bridge',5,edges(4).concat([[3,4]])]];
 for(let [name,n,E] of types){
  const k=E.length,Q=rng(k).map(i=>16**i),T=tree(n,E,rng(k)),{C,F}=Cmat(n,E,T);
  const p=101,{m,inv}=modular(p),D=Q.map(()=>0);
  const digits=new Map(),dg=x=>{if(!digits.has(x))digits.set(x,Q.map(a=>Math.floor(x/a)%16));return digits.get(x);};
  const cmp=(a,b)=>{if(a===b)return 0;let x=dg(a),y=dg(b),z=x.reduce((s,t,i)=>s+t-y[i],0);if(z)return z;for(let i=k-1;i>=0;i--)if(x[i]!==y[i])return y[i]-x[i];return 0;};
  const term=(R,e,x)=>{let y=m((R.get(e)||0)+x);if(y)R.set(e,y);else R.delete(e);};
  const lt=R=>[...R.keys()].sort((a,b)=>cmp(b,a))[0],divides=(a,b)=>dg(a).every((x,i)=>x<=dg(b)[i]);
  const lcm=(a,b)=>Q.reduce((s,x,i)=>s+x*Math.max(dg(a)[i],dg(b)[i]),0);
  const shift=(G,H,e,s)=>{for(let [x,v] of H)term(G,x+e,s*v);};
  function expand(drop){
   let cols=rng(n-1).filter(j=>j!==drop);let G=new Map();
   function step(i,S,V,c){
    if(i===n-2){term(G,V,c);return;}
    S.forEach((v,j)=>{if(!C[i][v])return;let L=S.filter((_,k)=>k!==j),q=c*C[i][v]*(j%2?-1:1);
     step(i+1,L,V+Q[T[v]],q);step(i+1,L,V+Q[F[i]],-q);
    });
   }step(0,cols,0,1);return G;
  }
  let B=[],Lt=[],pairs=[],count=0;
  function reduce(G){
   let R=new Map();while(G.size){let t=lt(G),a=G.get(t),i=Lt.findIndex(x=>divides(x,t));if(i<0){term(R,t,a);G.delete(t);}else shift(G,B[i],t-Lt[i],-a);}
   return R;
  }
  function push(G){G=reduce(G);if(!G.size)return;let u=lt(G),i=inv(G.get(u));G=new Map([...G].map(([e,v])=>[e,m(v*i)]));for(let j=0;j<B.length;j++)pairs.push([j,B.length]);B.push(G);Lt.push(u);}
  for(let i=0;i<n-1;i++)push(expand(i));
  for(let [a,b] of pairs){if(++count>25000)throw Error('GB cap');let h=lcm(Lt[a],Lt[b]);if(h===Lt[a]+Lt[b])continue;let S=new Map();shift(S,B[a],h-Lt[a],1);shift(S,B[b],h-Lt[b],-1);push(S);}
  let min=Lt.filter((a,i)=>!Lt.some((b,j)=>j!==i&&divides(b,a)));
  const nums=[];for(let t=0;t<=6;t++){let n=0;function go(i,d,a){if(min.some(b=>divides(b,a)))return;if(i===k-1){if(!min.some(b=>divides(b,a+d*Q[i])))n++;return;}for(let j=0;j<=d;j++)go(i+1,d-j,a+j*Q[i]);}go(0,t,0);nums.push(n);}
  const Cb=(n,i)=>{if(i>n||n<0)return 0;let z=1;for(let k=1;k<=i;k++)z=z*(n-k+1)/k;return Math.round(z);};
  let r=n-2,expected=rng(7).map(q=>Cb(k-1+q,k-1)-(r+1)*Cb(k-1+q-r,k-1)+r*Cb(k-2+q-r,k-1));
  if(name!=='K4-bridge')A(nums.every((a,i)=>a===expected[i]),"exact Hilbert "+name);
  else A(nums.some((a,i)=>a!==expected[i]),"Laman necessary for Hilbert control");
  out.push({name,basis:B.length,sPairs:count,min:min.length,nums,expected});
 }
 return out;
}
return {matrix:[check1(),check2(),check3(),check4()],groebner:checkGB()};
})(),null,2));
