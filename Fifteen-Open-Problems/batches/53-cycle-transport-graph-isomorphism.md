# Polynomial transport for cycle-linked color cells and permutation-only components

This is a restricted colored graph-isomorphism algorithm, not a proof of deterministic polynomial time for general GI. See [Babai](https://arxiv.org/abs/1512.03547), [Luks](https://ix.cs.uoregon.edu/~luks/iso.pdf), and the [recent bounded-degree preprint](https://arxiv.org/abs/2611.01399). Bounded color multiplicity is already polynomial via group algorithms; the point here is an explicit transporter that permits unbounded cell sizes in the stated cases. No priority claim is made.

Start with consistent indexed colors in two simple graphs. Require equitable cells in both inputs (all vertices in a cell have the same number of neighbors in each other indexed cell). For cells of unequal sizes assume the intercell block is empty or complete. This is automatic for cells of pairwise distinct prime sizes, allowing repeated cells of the same prime size: with unequal coprime sizes m,n, the edge count is divisible by both m and n and is between 0 and mn. Arbitrary composite sizes are allowed if the trivial unequal-size rule is explicitly checked.

For equal-sized distinct cells allow only empty/complete blocks, perfect matchings, and a single spanning even cycle, also allowing bipartite complements of the latter two. Types, degrees and constant blocks must match between graphs. It is safe to complement corresponding dense blocks before processing. A nontrivial block creates a link between the two cells. Within a connected link component, all sizes equal p. Each cell has arbitrary induced graph *if the component has a spanning-cycle link*. If the component has only matching links, require all its internal cell graphs to be empty or complete in this theorem. The latter restriction is unnecessary if the holonomies below act transitively; then test those induced graphs just as in the anchored case.

## Exact algorithm

1. **Cycle-linked components.** A bijection on either shore of any link determines the other shore uniquely whenever it is extendable: use the sets of neighbors of the vertices of the other shore. Those sets are distinct for a matching and for a simple alternating cycle of length ≥6; a cycle of length four is a complete block and is discarded as a link. Choose one spanning-cycle link in the component. There are exactly 2p shore-preserving isomorphisms of its alternating cycle to the target cycle, specified by the image of one vertex on a given shore and the choice of which of its two incident directions to follow. Enumerate these 2p root candidates, propagate along the link component and reject at the first discrepancy. Check the original induced cell graphs as well. This is polynomial and outputs a witness.
2. **Matching-only components.** Use the matchings on a common spanning tree of the link graph to identify all cells with the root, separately in each input. Each remaining link turns into a named permutation on the root. The root bijection must simultaneously intertwine the corresponding permutations. No commutativity, abelianness or bounded group order is assumed. The permutations and their inverses define a directed graph on root labels with one outgoing arc of each label, and its orbit components are the reachable sets. Within an orbit a transporter is forced by the image of one point, because it must follow all named arcs. A canonical exact signature for the orbit is the lexicographically least list of labeled-transition tables obtained by BFS numbering from each possible root, visiting edges in fixed label order. Two collections are isomorphic exactly if their multisets of orbit signatures agree. Equal signatures also recover a witness. Independent orbit matches are safe because there are no internal cell-graph constraints in this case. If the holonomies are transitive, enumerate possible images of one root point and check internal graphs explicitly; there is only one orbit and nothing to combine.
3. Different link components are independent: all intercomponent blocks are empty or complete, so witness bijections concatenate. A failed membership promise must be reported as outside this method, not as nonisomorphism. The procedure proves neither that the promise holds after ordinary refinement for all graphs nor that general GI reduces to these components.

A shuffle and constraint-replacement replay uses only equal-size accepted blocks, with both anchored and permutation-only components. On cells of size 2–4 it compares with full enumeration of all per-cell permutations: **384 comparisons**. On cells of size 5 through 101 it verifies **168** inputs, including 84 explicit relabelings and rerandomized comparisons; directly checks every emitted witness. The mathematical transport proof, not sample counts, covers the unrestricted sizes in the stated promise. The small test's graph does not include arbitrary interior edges (these can be validated candidate-by-candidate by the proof). Counts are configurations, not hypotheses.

```js
function run(){
 const id=p=>Array.from({length:p},(_,i)=>i);
 const key=A=>A.slice().sort((a,b)=>a-b).join(',');
 const transpose=(L)=>id(L.length).map(x=>id(L.length).filter(i=>L[i].includes(x)));
 const inverse=P=>{const Q=[];P.forEach((v,i)=>Q[v]=i);return Q;};
 const product=(a,b)=>a.map(x=>b[x]);
 function cycleOrder(L,x,y){const R=transpose(L),P=[];
  for(let i=0;i<L.length;i++){P.push(x,y);let w=R[y].find(q=>q!==x);let z=L[w].find(q=>q!==y);x=w;y=z;}
  if(new Set(P.filter((_,k)=>k%2===0)).size!==L.length)throw Error('not one cycle');
  return P;
 }
 function solve(p,n,A,B){
   const H=Array.from({length:n},()=>[]);for(let i=0;i<A.length;i++){let [u,v,L]=A[i],[x,y,M]=B[i];
    if(u!==x||v!==y||L[0].length!==M[0].length)return null;
    H[u].push([v,L,M]);H[v].push([u,transpose(L),transpose(M)]);
   }
   let end=Array(n).fill(null),seen=new Set;
   function extend(q,m,withGraph=H){
    const P=Array(n).fill(null),Q=[q];P[q]=m;
    for(let i=0;i<Q.length;i++){
     let u=Q[i];for(let [v,L,M] of withGraph[u]){
      let h=transpose(L),g=transpose(M),d=new Map(g.map((x,j)=>[key(x),j]));
      let b=h.map(x=>d.get(key(x.map(w=>P[u][w]))));
      if(b.includes(undefined))return null;
      if(P[v]){if(P[v].some((x,i)=>x!==b[i]))return null;}else{P[v]=b;Q.push(v);}
     }
    }
    return P;
   }
   for(let z=0;z<n;z++)if(!seen.has(z)){
    let comp=[z],rootEdge=null,rootAtt=z;seen.add(z);
    for(let j=0;j<comp.length;j++)for(let row of H[comp[j]]){
     if(row[1][0].length===2){rootEdge=row;rootAtt=comp[j];}
     if(!seen.has(row[0])){seen.add(row[0]);comp.push(row[0]);}
    }
    let choice=null;
    if(rootEdge){
     const [j,L,M]=rootEdge,src=cycleOrder(L,0,L[0][0]);
     for(let q=0;q<p&&!choice;q++)for(let a of M[q]){
       const t=cycleOrder(M,q,a),m=[];
       for(let i=0;i<2*p;i+=2)m[src[i]]=t[i];
       choice=extend(rootAtt,m);if(choice)break;
     }
    }else{
     // Align two inputs independently along the same spanning tree.
     const x=Array(n).fill(null),y=Array(n).fill(null);
     x[z]=id(p);y[z]=id(p);const q=[z];
     for(let k=0;k<q.length;k++)for(let [v,L,M] of H[q[k]])if(!x[v]){
      x[v]=product(x[q[k]],L.map(a=>a[0]));y[v]=product(y[q[k]],M.map(a=>a[0]));q.push(v);
     }
     let g=[],h=[];
     for(let u of comp)for(let [v,L,M] of H[u])if(u<v){
      g.push(product(product(x[u],L.map(a=>a[0])),inverse(x[v])));
      h.push(product(product(y[u],M.map(a=>a[0])),inverse(y[v])));
     }
     function canon(A){
      const U=new Set;let S=[];
      A=[...A,...A.map(inverse)];
      function crawl(r){let O=[r],I=new Map([[r,0]]);for(let i=0;i<O.length;i++)for(let f of A){const b=f[O[i]];if(!I.has(b)){I.set(b,O.length);O.push(b);}}return {O,k:O.map(u=>A.map(f=>I.get(f[u])).join(',')).join(';')};}
      for(let r=0;r<p;r++)if(!U.has(r)){
       let m=crawl(r);m.O.forEach(x=>U.add(x));for(let s of m.O){let x=crawl(s);if(x.k<m.k)m=x;}S.push(m);
      }
      return S.sort((a,b)=>a.k.localeCompare(b.k)||a.O.length-b.O.length);
     }
     let P=canon(g),Q=canon(h);
     if(P.length!==Q.length||P.some((a,i)=>a.k!==Q[i].k||a.O.length!==Q[i].O.length))return null;
     let root=[];P.forEach((a,i)=>a.O.forEach((v,k)=>root[v]=Q[i].O[k]));
     choice=extend(z,root);if(!choice)throw Error('orbit transport');
    }
    if(!choice)return null;
    for(let u of comp)end[u]=choice[u];
   }
   return end;
 }
 let rng=8021204;const rand=n=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return(rng>>>7)%n};
 function perm(n){let a=id(n);for(let j=n-1;j;j--){let k=rand(j+1);[a[j],a[k]]=[a[k],a[j]];}return a;}
 function block(p,cy){let a=perm(p),b=perm(p),L=[];for(let i=0;i<p;i++)L[a[i]]=cy?[b[i],b[(i+1)%p]]:[b[i]];return L;}
 function perms(n){let P=[];function f(a){if(a.length===n){P.push(a);return;}for(let v=0;v<n;v++)if(!a.includes(v))f([...a,v]);}f([]);return P;}
 const valid=(A,B,P)=>A.every(([u,v,L],i)=>L.every((row,j)=>key(row.map(x=>P[v][x]))===key(B[i][2][P[u][j]])));
 function control(p,n,k,force){
   let A=[];
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
    if(rand(4)||j===i+1)A.push([i,j,block(p,force&&p>=3&&rand(2))]);
   let P=id(n).map(()=>perm(p)),B=A.map(([u,v,L])=>{let U=[];for(let i=0;i<p;i++)U[P[u][i]]=L[i].map(j=>P[v][j]);return [u,v,U];});
   let pos=k%2===0;if(!pos){let i=rand(B.length);B[i]=[B[i][0],B[i][1],block(p,B[i][2][0].length===2)];}
   let out=solve(p,n,A,B);
   if(out&&!valid(A,B,out))throw Error('bad witness');
   if(pos&&!out)throw Error('missed relabeling');
   if(p<=4){const P=perms(p);let W=[];
    function f(i){if(i===n)return valid(A,B,W);for(const q of P){W.push(q);if(f(i+1))return true;W.pop();}return false;}
    if(f(0)!==!!out)throw Error('brute discrepancy');
   }
   return !!out;
 }
 let small=0,large=0,largePass=0;
 for(let p=2;p<=4;p++)for(let k=0;k<128;k++){control(p,3,k,k%3!==0);small++;}
 for(let p of [5,7,11,17,29,53,101])for(let k=0;k<24;k++){largePass+=+control(p,7,k,k%3!==0);large++;}
 return {small,large,largePass};
}
console.log(run());
```
