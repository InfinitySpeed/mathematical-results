# Quadratic spectral bound for three interchangeable blocks with a small block

The generalized inequality is false for unrestricted total Boolean functions; see [Meiburg](https://arxiv.org/abs/2608.00851). This note concerns only restricted classes and makes no priority claim. Write bs for block sensitivity, and λ for the spectral radius of the ordinary sensitivity graph.

## Weight-grid facts

A function invariant under bit permutations within blocks is determined by the weights of those blocks. The orthonormal weight-layer quotient of the sensitivity graph has edge weight √((m−w)(w+1)) for a sensitive transition from w to w+1 in a block of size m. This follows by counting edges between adjacent weight layers. The squared weight is at least m. A weighted star with edge weights h_i therefore proves λ²≥∑h_i² by a Rayleigh-quotient test; any actual input with s sensitive individual bits also gives λ²≥s. If a direction is sensitive somewhere in a two-dimensional weight grid but never at the same vertex as a second sensitive direction, any sensitive edge in the first direction propagates across all levels in the second: both endpoint values must stay unchanged as the second coordinate moves. In particular both active directions in a two-block slice force a mixed star, so λ²≥ the sum of those two sizes.

## Selector lemma, with any number of lateral blocks

Designate a block of size c. Suppose for each fixed selector weight the resulting function depends on at most one lateral block, which may change between weights. Let m be the largest active lateral size. A packing of sensitive sets at a given input uses at most c disjoint sets touching the selector, and at most m others because they must touch the single active block in that slice. Thus bs≤m+c. If there are two or more active lateral blocks globally, along the selector weights there is a neighboring slice pair where a largest lateral block is active in one slice but not the other. Choose a sensitive unit transition in that block in the former slice; the latter slice has the same value at both corresponding endpoints. At one of these endpoints there is a mixed star giving λ²≥m+c. If at most one lateral block is active overall, the two-block argument (or a single sensitive weight transition if just one block is active) gives the result outright.

## Theorem: three blocks, one of size one or two

For block sizes a,b,c with min(a,b,c)≤2, one has bs≤λ². If a designated smallest block of size c has no two-direction slice in the other two dimensions, apply the selector lemma. Otherwise the mixed star in a slice gives λ²≥N−c, where N=a+b+c. A packing of N sensitive sets consists entirely of singleton flips and is covered by the actual-star bound. This completes c=1. For c=2 only a packing of N−1 needs consideration; if entirely singleton, the star suffices. Otherwise there is exactly one double and the remaining N−2 sets are singletons, occupying all bits.

If a block of size m is at an interior weight w and has a sensitive singleton, the quotient grid adds at least w(m−w)≥1 to the squared star sum compared with the actual number of sensitive singleton flips (use the up-edge formula, or its downward counterpart). Thus it suffices to handle the case where every block with a sensitive singleton is at an endpoint. The double cannot be split between blocks: the blocks are of size at least two and would each have a singleton, so at their endpoint that singleton would be interchangeable with the double's member, contradicting inclusion minimality of the sensitive double. A same-block double must flip two bits in the same direction (otherwise the weight stays unchanged). No singleton of that direction can occur in that block by interchangeability and minimality. If there were other bits in the block, they would be sensitive singletons of the opposite direction and put it at an interior weight. So the double occupies an entire size-two block at an endpoint.

After complementing bits by block and the output if needed, let the corner holding the witness be C0 of value 0, the other endpoint in the size-two direction of value 1, and its middle vertex C1 of value 0, since no singleton in this direction is sensitive at C0. The two lateral neighbors A0,B0 are both of value 1, with squared edge weights a,b. Call their middle-layer copies A1,B1. All middle-direction edges have squared weight 2 between successive selector weights, and lateral first edges always have their block size as squared weight.

* If the lateral transitions both persist at C1, its star with the far endpoint gives λ²≥a+b+2.
* If the loss of a lateral transition has size a≥b, then the path A1—A0—C0—B0 has squared weights 2,a,b. The characteristic polynomial of its squared singular values is x²−(a+b+2)x+2b, which at x=a+b+1 is b−a−1≤0.
* Otherwise only the smaller transition a is lost, and the larger b persists. The middle-layer diagonal U1 has value 0 or 1. If 0, the path from the far endpoint through C1, B1 to U1 has squared weights 2,b,a; the same calculation at x=a+b+1 gives a−b−1≤0. If 1, keep C0—A0, C0—B0, A0—A1, A1—U1, with squared weights a,b,2,b. On the bipartition {C0,A1}, the square of the retained adjacency has diagonal (a+b,b+2) and off-diagonal √(2a). Its characteristic determinant at x=a+b+1 equals (a−1)−2a<0, so its largest eigenvalue exceeds x.

In all cases λ²≥N−1, finishing the proof. Extra sensitive edges cannot make a Rayleigh bound from a nonnegative test vector worse. The two arbitrary larger blocks need not have balanced sizes.

## A distinct compositional class

The same bound holds for F=g(h_1,h_2,h_3) on disjoint blocks whenever each inner h_i satisfies bs(h_i)≤λ(h_i)²; no interchangeability assumption is needed here. Constant inner functions can be discarded. The F sensitivity operator is partitioned into sectors labeled by inner output vectors. Between sectors differing in coordinate i its block is a cross-output adjacency of h_i tensored with identities, or zero according to g. Comparing norms sector by sector gives an upper bound by the spectral radius of the g sensitivity cube with edge weights λ(h_i). Conversely take tensor products of chosen left and right top singular vectors of those cross-output adjacency matrices, one tensor per sector. Their induced matrix is exactly the weighted sensitivity cube, giving equality. Compare [the perfect composition theorem for equal inner functions](https://arxiv.org/abs/2004.13231).

Fix an inner output y. The minimal subsets sensitive for g at y form an antichain. A packing of disjoint sensitive sets of F maps to a collection of such subsets, choosing one minimal subset of the changed inner outputs per sensitive set. Its incidence in each direction i is at most bs(h_i), hence at most d_i=λ(h_i)². With at least two singleton minimal subsets, all minimal subsets are singletons, and their sum of d_i is covered by the star at y. With just one singleton i, the only other possible subset is the pair {j,k}; bound the packing by d_i+min(d_j,d_k) if that pair occurs. The direction i meets another active direction somewhere: if not, an i-edge propagates across the entire cube and all others are insensitive. A mixed star pays this bound. With no singletons and a common direction, charge only that shared direction. The only other nonempty family is the three pairs, coverable by the two cheapest directions; any mixed star has at least that combined weight squared. This proves the claim.

Because coordinate projections satisfy the inequality, closure under the above composition also proves it for any read-once formula over Boolean gates of fan-in at most three.

## Exact tests

The local replay below tested 9,856 weighted corner completions with no failures. A separate restricted family of 12,288 OR-lateral-lift grid profiles included 11,898 with all three blocks active; 268 required a full sensitivity check beyond comparison with the number of input bits and gave no counterexample. These are configurations, not independent hypotheses. The analytic proofs do not depend on the finite controls.

```js
function corner(){
 let results=[];
 for(let a=2;a<=8;a++)for(let b=a;b<=15;b++){
  let cut=a+b+1,n=12, coordinates=Array.from({length:n},(_,i)=>[i/6|0,(i%6)/3|0,i%3]), ids=(x,y,z)=>6*x+3*y+z;
  let init={0:0,6:1,3:1,1:0,2:1}, free=coordinates.map((_,i)=>i).filter(i=>!(i in init)), V=coordinates.flatMap(([x,y,z],i)=>(x+y+z)%2?[]:[i]);
  const edges=coordinates.flatMap(([x,y,z],i)=>[[x<1, ids(x+1,y,z),a,1],[y<1,ids(x,y+1,z),b,1],[z<2,ids(x,y,z+1),2-z,z+1]].filter(([ok])=>ok).map(([_,j,d,e])=>[i,j,d,e]));
  let bad=[],hist={};
  for(let f=0;f<1<<free.length;f++){
   let F=Array.from({length:n},(_,i)=>i in init?init[i]:f>>free.indexOf(i)&1), Q=Array.from({length:n},()=>Array(n).fill(0));
   for(let [i,j,d,e] of edges)if(F[i]!=F[j]){Q[i][j]=d;Q[j][i]=e;}
   const M=V.map(i=>V.map(j=>BigInt((i===j?cut:0)-Q[i].reduce((z,q,k)=>z+q*Q[k][j],0))));
   let prev=1n,pd=true;
   for(let k=0;k<M.length;k++){
    const p=M[k][k];if(p<=0n){pd=false;break;}
    for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(p*M[i][j]-M[i][k]*M[k][j])/prev;
    prev=p;
   }
   if(pd){bad.push(F.join(""));let key=[F[4],F[5],F[7],F[8]].join("");hist[key]=(hist[key]||0)+1;}
  }
  results.push({a,b,checked:1<<free.length,bad:bad.length,first:bad[0],hist});
 }
 return results;
}

console.log(JSON.stringify(corner()));
```

```js
function t3(){
  let rngState=37197; const rnd=()=>((rngState=(Math.imul(rngState,1664525)+1013904223)>>>0)>>>8)&1;
  function scan(D,mode,limit){
   const [a,b,c]=D, W=c+1,U=(b+1)*W,N=(a+1)*U,n=a+b+c;
   const A=Array.from({length:N},(_,i)=>[i/U|0,(i%U)/W|0,i%W]),stride=[U,W,1],
     pairs=A.flatMap((w,i)=>w.flatMap((h,k)=>h<D[k]?[[i,i+stride[k],D[k]-h,h+1,k]]:[]));
   const V=A.map((w,i)=>w.reduce((s,x)=>s+x,0)%2===0?i:-1).filter(i=>i>=0);
   let sat=0,nontrivial=0,fails=[],considered=0,unique=new Set;
   for(let z=0;z<limit;z++){
    const F=mode===0?A.map(([x,y,w])=>{let i=(x>0?6:0)+(y>0?3:0)+w;return i?z>>(i-1)&1:0;}):A.map((_,i)=>i?rnd():0);
    const key=F.join("");if(unique.has(key))continue;unique.add(key);
    let active=0, Q=Array.from({length:N},()=>Array(N).fill(0));
    for(let [i,j,d,e,k] of pairs)if(F[i]!==F[j]){Q[i][j]=d;Q[j][i]=e;active|=1<<k;}
    if(active!==7)continue;considered++;
    let maxQ=0;for(let i=0;i<N;i++)maxQ=Math.max(maxQ,Q[i].reduce((z,q,j)=>z+q*Q[j][i],0));
    if(maxQ>=n)continue;nontrivial++;
    const sq=V.map(i=>V.map(j=>Q[i].reduce((z,q,k)=>z+q*Q[k][j],0)));
    function pdAt(cut) {
      const M=sq.map((row,i)=>row.map((v,j)=>BigInt((i===j?cut:0)-v)));
      let prev=1n;
      for(let k=0;k<M.length;k++){
       const p=M[k][k];if(p<=0n)return false;
       for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(p*M[i][j]-M[i][k]*M[k][j])/prev;
       prev=p;
      }
      return true;
    }
    if(!pdAt(n))continue;sat++;
    let bs=0;
    for(let i=0;i<N;i++){
     const w=A[i],caps=w.flatMap((x,k)=>[D[k]-x,x]),types=A.flatMap((v,j)=>F[i]===F[j]?[]:[v.flatMap((x,k)=>[Math.max(0,x-w[k]),Math.max(0,w[k]-x)])]);
     const memo=new Map;
     function rec(r){let key=r.join(","),best=0;
       if(memo.has(key))return memo.get(key);
       for(let t of types)if(t.every((q,j)=>q<=r[j]))best=Math.max(best,1+rec(r.map((q,j)=>q-t[j])));
       memo.set(key,best);return best;
     }
     bs=Math.max(bs,rec(caps));
    }
    if(pdAt(bs))fails.push({bs,F,maxQ,z});
   }
   return {D,mode,generated:limit,unique:unique.size,considered,nontrivial,lambdaBelowTotal:sat,counterexamples:fails.length,first:fails[0]};
  }
  return [[2,2,2],[2,3,2],[2,5,2],[2,8,2],[3,8,2],[3,12,2]].map(d=>scan(d,0,2048)).concat([[2,2,1],[3,4,1],[4,6,1],[2,2,2],[2,3,2],[2,4,2]].map(d=>scan(d,1,700)));
}

console.log(JSON.stringify(t3()));
```

## Where the local certificate fails

For an outer table with four inputs, represent its values on input masks 1 through 15 by the bits (least-significant first) of the integer 3564, with g(0)=0. The minimal sensitive sets at zero have masks 3, 4 and 8, giving block sensitivity 3. Its sensitivity graph consists of the two cycles 0–4–5–7–15–11–10–8–0 and 1–3–2–6–14–12–13–9–1. Thus the largest unweighted star certifies at most 2, whereas the squared spectral radius is 4. This falsifies the local-star proof method at four inputs, not the inequality itself.

A finite sweep used 4,480 weighted three-input cases and 131,072 four-input cases. It found 293 local-star failures at four inputs, all satisfying the full spectral check. These tests involve a finite set of integer weights, not a proof for all weights or arbitrary four-input compositions.

```js
function tW2(){
 function scan(k,Ds){
   const N=1<<k, L=1<<(N-1), nb=Array.from({length:k},(_,i)=>1<<i);
   const V=Array.from({length:N},(_,x)=>x).filter(x=>x.toString(2).replaceAll("0","").length%2===0);
   let count=0,bad=0,first=null,spectralTests=0,starObstructions=[];
   for(let D of Ds){
 let firstStar=null;
    const memoTop=new Map;
    for(let g=0;g<L;g++){
      const F=x=>x?g>>(x-1)&1:0;count++;
      let types=[],mask=0;
      for(let M=1;M<N;M++)if(F(M)&&types.every(B=>(B&M)!==B)){types.push(M);mask|=1<<(M-1);}
      let bs=memoTop.get(mask);
      if(bs===undefined){
       const memo=new Map;
       function rec(R){
          const key=R.join();if(memo.has(key))return memo.get(key);
          let out=0;
          for(let t of types)if(R.every((q,i)=>!(t&nb[i])||q>0))out=Math.max(out,1+rec(R.map((q,i)=>q-Number(Boolean(t&nb[i])))));
          memo.set(key,out);return out;
       }
       bs=rec(D);memoTop.set(mask,bs);
      }
      if(!bs)continue;
      let maxStar=0;for(let x=0;x<N;x++)maxStar=Math.max(maxStar,D.reduce((s,d,i)=>s+d*Number(F(x)!==F(x^nb[i])),0));
      if(maxStar>=bs)continue;spectralTests++; if(!firstStar){firstStar={g,D,bs,maxStar,types};starObstructions.push(firstStar);}
      const Q=Array.from({length:N},(_,x)=>Array.from({length:N},(_,y)=>{let i=nb.indexOf(x^y);return i>=0&&F(x)!==F(y)?(x&nb[i]?1:D[i]):0;}));
      const M=V.map(i=>V.map(j=>BigInt((i===j?bs:0)-Q[i].reduce((z,q,t)=>z+q*Q[t][j],0))));let prev=1n,pd=true;
      for(let i=0;i<M.length;i++){const p=M[i][i];if(p<=0n){pd=false;break;}for(let j=i+1;j<M.length;j++)for(let u=i+1;u<M.length;u++)M[j][u]=(p*M[j][u]-M[j][i]*M[i][u])/prev;prev=p;}
      if(pd){bad++;if(!first)first={g,D,bs,maxStar};}
    }
   }
   return {k,weightProfiles:Ds.length,count,spectralTests,bad,first,starObstructions};
 }
 const v=[1,2,3,4,5],W=v.flatMap(a=>v.filter(b=>b>=a).flatMap(b=>v.filter(c=>c>=b).map(c=>[a,b,c])));
 return [scan(3,W),scan(4,[[1,1,1,1],[1,1,1,2],[1,1,2,2],[1,2,2,3]])];
}

console.log(JSON.stringify(tW2()));
```
