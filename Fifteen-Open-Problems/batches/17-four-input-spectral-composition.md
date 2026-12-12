# A weighted arity-four composition theorem

Theorem: if four Boolean subfunctions h_i on disjoint variables satisfy bs(h_i)≤λ(h_i)^2, then for every four-input Boolean outer function g, F=g(h_1,h_2,h_3,h_4) also satisfies bs(F)≤λ(F)^2. In particular this iterates through all disjoint-input formulas with fan-in at most four. The theorem is exact with no finite restriction on the inner variable counts or on weight magnitudes. No priority claim or bound for all Boolean functions.

## Weighted reduction
Let d_i=λ(h_i)^2. The sensitivity operator splits into sectors indexed by suboutput y. The cross-sector block y↔y^i is the off-diagonal adjacency of h_i (between its zero and one outputs) tensor identities elsewhere. Its operator norm is sqrt(d_i), so replacing any test vector by its vector of sector norms upper-bounds its Rayleigh quotient by that of the weighted outer sensitivity cube. Choosing sector vectors as tensor products of left/right top singular vectors realizes the reverse inequality. Thus λ(F) equals the spectral radius of the outer sensitivity cube with edge weights sqrt(d_i). Constant subfunctions restrict g to fewer inputs and the reasoning continues with fewer variables.

At a fixed F-input, every sensitive block alters a subset of suboutputs. Select an inclusion-minimal sensitive set S of outer directions inside its alteration set. Across pairwise disjoint F-blocks, selected sets use direction i at most bs(h_i)≤d_i times: the pieces in h_i of those blocks are pairwise disjoint sensitive blocks there. Hence the number of F-blocks is bounded by an integer packing of minimal outer sets with capacities d_i. A sensitive star whose direction set intersects every minimal set at the rooted outer input immediately certifies that packing bound, because the total d_i over star directions is its exact norm squared.

## Exact finite classification, independent replays
Translate the rooted outer input to zero by XOR-coordinate flips, and complement the outer output to normalize the value at zero to zero. This preserves coordinates and weights. Enumerate all 2^15=32,768 rooted normalized outer tables. At each table enumerate its inclusion-minimal sensitive sets from the 15 nonempty masks, and all 16 incident sensitive star direction sets. Exactly 32,114 rooted tables have a star meeting every minimal set. In all 654 others the minimal family consists of two singletons and their disjoint complementary pair. Independent exhaustive replay over all 65,536 truth tables and 16 distinct roots (1,048,576 cases) uses literal subset-minimality, verifies 1,027,648 star transversals, 20,928 instances of the single obstruction type, and zero unexpected cases. The root normalization is justified mathematically; the larger replay is independently written to catch implementation or normalization error.

## Continuous proof for the exceptional family
Let the two singleton directions be A,B, with capacities a,b. The third minimal sensitive set is the remaining pair {C,D}, with capacities c,d. Its packing value is at most a+b+min(c,d). Decrease both c,d to min(c,d), since nonnegative adjacency spectral radius is monotone under increasing any weight. Scale all squared weights so c=d=1; this is legitimate when the corresponding inners are nonconstant. By the root values, in the selector square (C,D), the bottom center is 0, each of the two middle centers is 0, and the top center is 1. Both lateral neighbors A and B have value 1 at the bottom. Thus a lateral sensitivity is lost in a middle if its neighbor there equals 0. If either middle retains both lateral transitions, that middle center has a star of squared weight a+b+1 (the two lateral edges plus its unit edge to top).

If one lateral direction can be chosen as a loss in the first middle and the other as a loss in the second middle, the bottom A and B neighbors each acquire a unit edge to a distinct vertex. The resulting subgraph is a weighted 5-vertex path. Its square restricted to the parity side consisting of the two bottom lateral neighbors has matrix [[a+1,sqrt(ab)],[sqrt(ab),b+1]], top eigenvalue a+b+1.

Otherwise both middles lose only A (by symmetry of A,B). If a≥b−1, the bottom A neighbor acquires two unit leaf edges; their symmetric span is a single effective edge of squared weight 2. Together with bottom center and its B neighbor this gives a path of squared weights (2,a,b), with top squared eigenvalue the larger root of x²−(a+b+2)x+2b. At x=a+b+1 this quadratic equals b−a−1≤0. If a<b and either middle diagonal has value 1, the corresponding middle A neighbor (value 0) has an edge of squared weight b to that diagonal. Take the four edges from bottom center to its A/B neighbors, from bottom A neighbor to that middle A neighbor, and the last edge of squared weight b. Their squared adjacency restricted to bottom center and middle A neighbor is [[a+b,sqrt(a)],[sqrt(a),b+1]], with top eigenvalue a+b+1. Finally, if both middle diagonals are 0, each middle gives a path from top center via middle center and middle B neighbor to middle diagonal (squared weights 1,b,a). The paths are disjoint except for top center. Their symmetric branch aggregation gives a path with squared weights (2,b,a); at x=a+b+1 its quadratic equals a−b−1<0. Hence in every case λ²≥a+b+1, the needed upper bound on the packing. Noninduced subgraphs are sufficient because nonnegative adjacency spectra are monotone under adding edges. Combining this continuous argument with exact classification proves the theorem for arbitrary actual λ(h_i), not only the finitely sampled weights from the previous pass.

## Replay
These standalone JS functions use only integer bitmasks, not approximate spectral calculations. Execute the function at the end of the source.

### Normalized rooted classifier
```js
function cover4(){
 const N=16, nb=[1,2,4,8];let total=0,bad=0,typ={},examples={};
 for(let g=0;g<1<<(N-1);g++){
   const F=x=>x?g>>(x-1)&1:0;let sets=[];
   for(let M=1;M<N;M++)if(F(M)&&sets.every(B=>(B&M)!==B))sets.push(M);
   let maxStars=[];
   for(let x=0;x<N;x++){let star=nb.filter(t=>F(x^t)!==F(x)).reduce((s,t)=>s|t,0);if(!maxStars.includes(star))maxStars.push(star);}
   maxStars=maxStars.filter(s=>!maxStars.some(t=>s!==t&&(s&t)===s));
   total++;
   if(!maxStars.some(s=>sets.every(t=>s&t))){bad++;let ty=sets.map(t=>t.toString(2).replaceAll("0","").length).sort().join(",");typ[ty]=(typ[ty]||0)+1;(examples[ty]||=[]).push({g,sets,maxStars});}
 }
 return {total,bad,typ,examples:Object.fromEntries(Object.entries(examples).map(([k,v])=>[k,v.slice(0,8)]))};
}
```
Result: `{"total":32768,"bad":654,"typ":{"1,1,2":654},"examples":{"1,1,2":[{"g":481,"sets":[1,6,8],"maxStars":[9,7,14]},{"g":485,"sets":[1,6,8],"maxStars":[9,5,14]},{"g":497,"sets":[1,6,8],"maxStars":[9,3,14]},{"g":501,"sets":[1,6,8],"maxStars":[9,5,3,14]},{"g":722,"sets":[2,5,8],"maxStars":[10,7,13]},{"g":726,"sets":[2,5,8],"maxStars":[10,6,13]},{"g":754,"sets":[2,5,8],"maxStars":[10,3,13]},{"g":758,"sets":[2,5,8],"maxStars":[10,6,3,13]}]}}`

### Independent full classifier
```js
function cover4Independent(){
 const N=16,moves=[1,2,4,8];
 let examined=0,star=0,obstruction=0,bad=[];
 const pop=Array.from({length:16},(_,i)=>i.toString(2).replaceAll("0","").length);
 for(let table=0;table<1<<N;table++){
   let st=Array.from({length:N},(_,x)=>moves.reduce((s,j)=>s+(((table>>x^table>>(x^j))&1)?j:0),0));
   for(let x=0;x<N;x++){
     examined++;let Sb=[];
     for(let m=1;m<N;m++)if((table>>x^table>>(x^m))&1){
       let minimal=true;
       for(let q=(m-1)&m;q;q=(q-1)&m)if((table>>x^table>>(x^q))&1){minimal=false;break;}
       if(minimal)Sb.push(m);
     }
     if(st.some(s=>Sb.every(b=>b&s)))star++;
     else if(Sb.map(m=>pop[m]).sort().join()==="1,1,2"){obstruction++;if(Sb.reduce((s,m)=>s|m,0)!==15)bad.push([table,x,Sb]);}
     else bad.push([table,x,Sb]);
   }
 }
 return {examined,star,obstruction,bad};
}
```
Result: `{"examined":1048576,"star":1027648,"obstruction":20928,"bad":[]}`

## Exploratory arity-five boundary
A deterministic xorshift sweep generated 150,000 draws, with 149,999 distinct normalized five-input tables. 2,302 have no single star transversal, distributed over seven minimal-set size signatures. In particular signature (1,1,1,2) appeared 1,600 times; the other signatures were (1,1,2), (1,1,2,2,2), (1,1,2,2), (1,2,2), (1,1,3), (1,2,2,3). Thus naive transplantation of the lone arity-four obstruction type is refuted. On those tables four capacity profiles were tested, with 847 exact spectrum checks required beyond weighted stars. All passed, but these tests do not establish the five-input theorem. Next: proof or counterexample for each genuinely new signature, and determine whether any can arise with arbitrarily skew weights so that they fail nonlocal estimates.

```js
function audit5(){
 const k=5,N=32,nb=[1,2,4,8,16];
 const V=Array.from({length:N},(_,x)=>x).filter(x=>x.toString(2).replaceAll("0","").length%2===0);
 let count=0,bad=0,first=null,spectralTests=0,coverFails={},example={},starFails=0;
 let state=93711813, seen=new Set;
 const rng=()=>{state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0;};
 const DS=[[1,1,1,1,1],[1,1,1,2,3],[1,2,2,3,5],[1,2,4,8,16]];
 for(let step=0;step<150000;step++){
   const g=rng()>>>1; if(seen.has(g))continue;seen.add(g);
   const F=x=>x?g>>(x-1)&1:0;count++;
   let types=[];
   for(let M=1;M<N;M++)if(F(M)&&types.every(B=>(B&M)!==B))types.push(M);
   const stars=Array.from({length:N},(_,x)=>nb.filter(t=>F(x^t)!==F(x)).reduce((s,t)=>s|t,0));
   if(stars.some(s=>types.every(t=>s&t)))continue;
   const typ=types.map(t=>t.toString(2).replaceAll("0","").length).sort().join(",");
   coverFails[typ]=(coverFails[typ]||0)+1;
   if(!example[typ])example[typ]={g,types};
   for(let D of DS){
     const memo=new Map;
     function rec(R){
      const key=R.join();if(memo.has(key))return memo.get(key);
      let out=0;
      for(let t of types)if(R.every((q,i)=>!(t&nb[i])||q>0))out=Math.max(out,1+rec(R.map((q,i)=>q-Number(Boolean(t&nb[i])))));
      memo.set(key,out);return out;
     }
     let bs=rec(D),maxStar=Math.max(...stars.map(s=>D.reduce((z,v,i)=>z+v*Number(Boolean(s&nb[i])),0)));
     if(maxStar>=bs)continue;spectralTests++;
     const Q=Array.from({length:N},(_,x)=>Array.from({length:N},(_,y)=>{let i=nb.indexOf(x^y);return i>=0&&F(x)!==F(y)?(x&nb[i]?1:D[i]):0;}));
     const M=V.map(i=>V.map(j=>BigInt((i===j?bs:0)-Q[i].reduce((z,q,t)=>z+q*Q[t][j],0))));let prev=1n,pd=true;
     for(let i=0;i<M.length;i++){const p=M[i][i];if(p<=0n){pd=false;break;}for(let j=i+1;j<M.length;j++)for(let u=i+1;u<M.length;u++)M[j][u]=(p*M[j][u]-M[j][i]*M[i][u])/prev;prev=p;}
     if(pd){bad++;if(!first)first={g,D,bs,maxStar,typ};}
   }
 }
 return {count,coverFails,example,spectralTests,bad,first};
}
```
Result: `{"count":149999,"coverFails":{"1,1,1,2":1600,"1,1,2":255,"1,1,2,2,2":163,"1,1,2,2":258,"1,2,2":14,"1,1,3":10,"1,2,2,3":2},"example":{"1,1,1,2":{"g":2124154431,"types":[1,2,4,24]},"1,1,2":{"g":1983772181,"types":[1,10,16]},"1,1,2,2,2":{"g":241133266,"types":[2,5,8,17,20]},"1,1,2,2":{"g":1785112406,"types":[2,5,9,16]},"1,2,2":{"g":1375031669,"types":[1,6,24]},"1,1,3":{"g":1978941905,"types":[1,8,22]},"1,2,2,3":{"g":1223455096,"types":[4,9,19,24]}},"spectralTests":847,"bad":0,"first":null}`

## Literature and scope

[Aaronson, Ben-David, Kothari and Tal](https://arxiv.org/abs/2004.13231) give perfect composition of spectral sensitivity for equal inner functions (Theorem 29 in the [extended paper](https://arxiv.org/abs/2010.12629)). The sensitive-block packing formulation and heterogeneous composition have precedents in [Tal](https://eccc.weizmann.ac.il/report/2012/163/download/) and [Gilmer–Saks–Srinivasan](https://arxiv.org/html/1306.0630v1). The contribution examined here is the weighted inequality for four inputs, not these ingredients. [Meiburg](https://arxiv.org/abs/2608.00851) finds a separation for unrestricted functions. This note uses a weighted version and tests closure of the quadratic inequality for gates with exactly four inputs; it makes no publication-priority claim.
