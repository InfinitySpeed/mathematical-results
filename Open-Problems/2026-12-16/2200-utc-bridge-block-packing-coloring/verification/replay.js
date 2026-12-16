let seed=822617;const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n);
const A=(b,s)=>{if(!b)throw Error(s||'assert')};
const near=(g,p,h=10000)=>{let D=new Int32Array(g.length).fill(10000),Q=[p];D[p]=0;for(let i=0;i<Q.length;i++)if(D[Q[i]]<h)for(let y of g[Q[i]])if(D[y]===10000){D[y]=D[Q[i]]+1;Q.push(y)}return D};
function graph(n,E){let g=Array.from({length:n},()=>[]);for(let [x,y] of E){g[x].push(y);g[y].push(x)}return g}
function cycle(n){return {n,E:Array.from({length:n},(_,i)=>[i,(i+1)%n]),S:n%2?[0]:[]}}
const single={n:1,E:[],S:[]};
function twin(L){
 let E=[...cycle(3).E,...cycle(3).E.map(e=>e.map(v=>v+3))],n=6;
 for(let a=0;a<2;a++){let x=a;for(let j=1;j<L;j++){E.push([x,n]);x=n++;}E.push([x,a+3])}
 return {n,E,S:[2,5]};
}
function octColor(g,S){const c=new Int8Array(g.length).fill(-1);for(let u of S)c[u]=4;for(let p=0;p<g.length;p++)if(c[p]===-1){let Q=[p];c[p]=0;for(let i=0;i<Q.length;i++)for(let v of g[Q[i]])if(c[v]!==4){
  if(c[v]===-1){c[v]=1-c[Q[i]];Q.push(v)}else A(c[v]!==c[Q[i]],'OCT does not bipartize');
 }}return c;}
let count={graphs:0,expanded:0,switches:0,stars:0,bridges:0,grand:0,cross:0,within:0,claws:0,heavyEdge:0,floyd:0};
function glue(B,T,policy){
 const H=graph(B.length,T),I=B.map(b=>graph(b.n,b.E)),offset=[];let n=0,E=[],V=T.map(([x,y])=>[x,y,-1,-1]);
 B.forEach((b,j)=>{offset.push(n);E.push(...b.E.map(e=>e.map(v=>v+n)));n+=b.n;A(H[j].length<=b.n||b.n===1);});
 let ports=I.map((g,i)=>g.length===1?[0,0,0]:g.flatMap((N,j)=>N.length===2?[j]:[]));
 for(let i=0;i<ports.length;i++){let L=ports[i];A(L.length>=H[i].length);if(policy===1)L.reverse();if(policy===2){for(let j=L.length-1;j>0;j--){let k=rand(j+1);[L[j],L[k]]=[L[k],L[j]];}}}
 let P=Array(B.length).fill(-1),Pout=Array(B.length).fill(-1),Pin=Array(B.length).fill(-1),root=policy===1?B.length-1:0,Q=[root];P[root]=root;
 for(let i=0;i<Q.length;i++){let v=Q[i];for(let w of H[v])if(P[w]<0){
   P[w]=v;Q.push(w);Pout[w]=ports[v].pop();Pin[w]=ports[w].pop();E.push([offset[v]+Pout[w],offset[w]+Pin[w]]);
 }}
 const G=graph(n,E),S=[],J=[],used=new Int8Array(n).fill(-1);
 A(G.every(a=>a.length<=3));
 const heavy=G.map(a=>a.length===3&&a.every(z=>G[z].length===3));
 if(G.some((a,i)=>heavy[i]&&a.some(z=>heavy[z])))count.heavyEdge++;
 if(G.some(a=>a.length===3&&a.every(x=>a.every(y=>!G[x].includes(y)))))count.claws++;
 for(let b of Q){
  const g=I[b],X=[...B[b].S];if(X.length>1)count.expanded++;
  A(X.every((s,i)=>X.slice(i+1).every(t=>near(g,s,3)[t]>=4)));
  let r=X.indexOf(Pin[b]),t=-1;if(r>=0){t=g[Pin[b]][policy===1?1:0];A(t!==undefined);X[r]=t;count.switches++;if(X.some(s=>s!==t&&near(g,t,3)[s]===3))count.stars++;}
  octColor(g,X);
  const xids=X.map(x=>offset[b]+x),neighbors=[];
  // Compute equations from the rooted bridge geometry, not global BFS.
  let p=P[b],up=null,dOffset=0,ap=-1;
  if(b!==root&&I[p].length>1){up=p;dOffset=1;ap=Pout[b];}
  else if(b!==root&&p!==root&&I[P[p]].length>1){up=P[p];dOffset=2;ap=Pout[p];}
  if(up!==null){
   const pa=near(I[up],ap,3),pb=near(g,Pin[b],3),upper=[];
   for(let s of S[up])for(let x of X)if(pa[s]+dOffset+pb[x]<=3){
     neighbors.push([offset[up]+s,offset[b]+x]);upper.push(s);if(dOffset===2)count.grand++;
   }
   count.cross+=neighbors.length;A(new Set(upper).size<=1,'non-star interface');
   if(t!==-1)A(neighbors.every(o=>o[1]===offset[b]+t),'modified interface');
  }
  for(let a=0;a<X.length;a++)for(let c=a+1;c<X.length;c++){
    const d=near(g,X[a],3)[X[c]];A(d>=3);
    if(d===3){A(X[a]===t||X[c]===t);neighbors.push([xids[a],xids[c]]);count.within++;}
  }
  S[b]=X;J.push(...neighbors);
 }
 const conflict=graph(n,J),set=S.flatMap((e,i)=>e.map(v=>v+offset[i]));
 let F=octColor(conflict,[]),C=octColor(G,set);
 for(let v of set)C[v]=2+F[v];
 for(let i=0;i<n;i++)for(let v of G[i])A(!(C[i]<2&&C[i]===C[v]));
 const U=new Set(J.map(([a,b])=>[Math.min(a,b),Math.max(a,b)].join(',')));
 for(let i=0;i<set.length;i++){const u=set[i],D=near(G,u,3);
  for(let v of set.slice(i+1)){A((D[v]<=3)===U.has([Math.min(u,v),Math.max(u,v)].join(',')),'missing interface');A(C[u]!==C[v]||D[v]>=4);}
 }
 if(n<=24){
  let D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:G[i].includes(j)?1:10000));
  for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(C[i]===C[j])A(D[i][j]>(C[i]<2?1:3));
  count.floyd++;
 }
 count.graphs++;count.bridges+=T.length;return {G,C,offset};
}
function fromPrufer(r,N){let a=Array(N).fill(1);r.forEach(x=>a[x]++);if(a.some(z=>z>3))return null;let E=[];for(let x of r){let i=a.indexOf(1);E.push([i,x]);a[i]--;a[x]--;}E.push(a.flatMap((d,i)=>d===1?[i]:[]));return E;}
for(let N=2;N<=6;N++)for(let u=0;u<N**(N-2);u++){
 let v=u,c=[];for(let k=0;k<N-2;k++){c.push(v%N);v=Math.floor(v/N);}
 let E=fromPrufer(c,N);if(!E)continue;
 for(let m=0;m<2**N;m++)glue(Array.from({length:N},(_,i)=>m>>i&1?cycle(3):single),E,0);
}
const catalogue=[single,single,single,cycle(3),cycle(4),cycle(5),cycle(7),twin(2),twin(3),twin(5)];
for(let trial=0;trial<8000;trial++){
 const N=4+rand(14),B=Array.from({length:N},()=>catalogue[rand(catalogue.length)]),E=[],deg=B.map(()=>0);
 for(let j=1;j<N;j++){let v=Array.from({length:j},(_,i)=>i).filter(i=>deg[i]<3),i=v[rand(v.length)];E.push([i,j]);deg[i]++;deg[j]++;}
 glue(B,E,2);
}
const zz=glue([single,...Array(3).fill(cycle(3))],[[0,1],[0,2],[0,3]],0);
let w4=0;for(let a=1;a<=3;a++)for(let b=4;b<=6;b++)for(let c=7;c<=9;c++){
 A(near(zz.G,a)[b]<=4&&near(zz.G,a)[c]<=4&&near(zz.G,b)[c]<=4);w4++;}
const zy=glue(Array(4).fill(cycle(3)),[[0,1],[0,2],[0,3]],0);let w2=0;
for(let a=0;a<3;a++)for(let b=3;b<6;b++)for(let c=6;c<9;c++)for(let d=9;d<12;d++){
 let D=near(zy.G,a);A(Math.min(D[b],D[c],D[d])<=2);w2++;}
const boundary=glue([cycle(3),cycle(3),cycle(3),cycle(3),single,single,single],[[0,1],[0,2],[0,3],[1,4],[4,5],[4,6]],1);
A(boundary.G.some(a=>a.length===3&&a.every(x=>a.every(y=>!boundary.G[x].includes(y)))));
const H=boundary.G.map(a=>a.length===3&&a.every(z=>boundary.G[z].length===3));A(boundary.G.some((a,i)=>H[i]&&a.some(z=>H[z])));
console.log(JSON.stringify({...count,w4,w2}));

function ears(r){const L=10*r,E=cycle(L).E,S=[];for(let i=0;i<r;i++){E.push([10*i,L+i],[10*i+1,L+i]);S.push(L+i);}return {n:11*r,E,S};}
for(let r=1;r<=24;r++)for(let mode=0;mode<3;mode++)glue([cycle(3),ears(r),cycle(3)],[[0,1],[1,2]],mode);
console.log(JSON.stringify({unboundedLocalTransversalCases:72,maxSize:24}));
