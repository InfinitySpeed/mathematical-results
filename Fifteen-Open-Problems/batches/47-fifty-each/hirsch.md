# HIRSCH01–50: 10 vertex truncation operations × five independent invariants

All 50 operational assertions were defined by the exact row/column product then checked. These are NOT 50 unrelated conjectures: they share five diagnostics but cover ten distinct structural operations (including cap retruncation, metric placement, covering and packing). Cases are not counted as hypotheses. 48 assertions have counterexamples and 2 have only positive finite evidence (10/10). Starting graphs K4 and prisms with 3, 4 and 5 sides, plus six one-truncation histories. These graphs come from simple three-dimensional polytopes. No record claim, no change to the original polynomial Hirsch problem, whose [announced superpolynomial refutation](https://github.com/openai/math/blob/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/README.md) is in a different setting.

Metrics: girth; maximum independent-set cardinality divided by n; minimum dominating-set cardinality divided by n; edge expansion min |δ(S)|/|S| for nonempty |S|≤n/2; spanning-tree entropy per vertex, i.e. (log τ)/n. Ratios compared by exact cross multiplication, entropy via integer powers, counts via Bareiss determinant and matrix-tree theorem. Lex first optimum is used for tied structural selections. 'First witness' is the zero-based regenerated input index. The test only resolves universal propositions with exhibited failures. The two unresolved claims are that retruncating one cap port or the entire cap never increases domination density.

```csv
hypothesis,operation,criterion,passes,failures,first_witness
HIRSCH01,Center,Girth does not decrease,8,2,2
HIRSCH02,Center,Independent-set density does not decrease,9,1,2
HIRSCH03,Center,Domination density does not increase,4,6,0
HIRSCH04,Center,Edge expansion does not decrease,7,3,0
HIRSCH05,Center,Spanning-tree entropy does not decrease,6,4,2
HIRSCH06,Center + adjacent vertex,Girth does not decrease,8,2,2
HIRSCH07,Center + adjacent vertex,Independent-set density does not decrease,7,3,2
HIRSCH08,Center + adjacent vertex,Domination density does not increase,9,1,2
HIRSCH09,Center + adjacent vertex,Edge expansion does not decrease,3,7,0
HIRSCH10,Center + adjacent vertex,Spanning-tree entropy does not decrease,4,6,2
HIRSCH11,Diametral pair,Girth does not decrease,8,2,2
HIRSCH12,Diametral pair,Independent-set density does not decrease,9,1,2
HIRSCH13,Diametral pair,Domination density does not increase,7,3,2
HIRSCH14,Diametral pair,Edge expansion does not decrease,0,10,0
HIRSCH15,Diametral pair,Spanning-tree entropy does not decrease,6,4,2
HIRSCH16,Open neighborhood,Girth does not decrease,8,2,2
HIRSCH17,Open neighborhood,Independent-set density does not decrease,6,4,2
HIRSCH18,Open neighborhood,Domination density does not increase,6,4,0
HIRSCH19,Open neighborhood,Edge expansion does not decrease,0,10,0
HIRSCH20,Open neighborhood,Spanning-tree entropy does not decrease,6,4,2
HIRSCH21,Closed neighborhood,Girth does not decrease,8,2,2
HIRSCH22,Closed neighborhood,Independent-set density does not decrease,6,4,2
HIRSCH23,Closed neighborhood,Domination density does not increase,8,2,5
HIRSCH24,Closed neighborhood,Edge expansion does not decrease,0,10,0
HIRSCH25,Closed neighborhood,Spanning-tree entropy does not decrease,4,6,2
HIRSCH26,Greedy maximal independent set,Girth does not decrease,8,2,2
HIRSCH27,Greedy maximal independent set,Independent-set density does not decrease,6,4,2
HIRSCH28,Greedy maximal independent set,Domination density does not increase,7,3,0
HIRSCH29,Greedy maximal independent set,Edge expansion does not decrease,0,10,0
HIRSCH30,Greedy maximal independent set,Spanning-tree entropy does not decrease,6,4,2
HIRSCH31,Minimum vertex cover,Girth does not decrease,8,2,2
HIRSCH32,Minimum vertex cover,Independent-set density does not decrease,8,2,2
HIRSCH33,Minimum vertex cover,Domination density does not increase,7,3,0
HIRSCH34,Minimum vertex cover,Edge expansion does not decrease,0,10,0
HIRSCH35,Minimum vertex cover,Spanning-tree entropy does not decrease,4,6,2
HIRSCH36,Minimum dominating set,Girth does not decrease,8,2,2
HIRSCH37,Minimum dominating set,Independent-set density does not decrease,6,4,2
HIRSCH38,Minimum dominating set,Domination density does not increase,5,5,0
HIRSCH39,Minimum dominating set,Edge expansion does not decrease,0,10,0
HIRSCH40,Minimum dominating set,Spanning-tree entropy does not decrease,6,4,2
HIRSCH41,Retruncate one cap port,Girth does not decrease,8,2,2
HIRSCH42,Retruncate one cap port,Independent-set density does not decrease,9,1,2
HIRSCH43,Retruncate one cap port,Domination density does not increase,10,0,
HIRSCH44,Retruncate one cap port,Edge expansion does not decrease,0,10,0
HIRSCH45,Retruncate one cap port,Spanning-tree entropy does not decrease,6,4,2
HIRSCH46,Retruncate entire cap,Girth does not decrease,8,2,2
HIRSCH47,Retruncate entire cap,Independent-set density does not decrease,6,4,2
HIRSCH48,Retruncate entire cap,Domination density does not increase,10,0,
HIRSCH49,Retruncate entire cap,Edge expansion does not decrease,0,10,0
HIRSCH50,Retruncate entire cap,Spanning-tree entropy does not decrease,4,6,2
```

**Analytic follow-up, not a counted additional test.** Any single truncation at a degree-d vertex in a finite connected simple graph multiplies the number τ of spanning trees between d^(d−2) and (d+1)^(d−1)/d. Delete a Laplacian row and column outside the cut. Eliminating the old vertex gives scalar pivot d and a complete conductance clique among its neighbors with edge conductance 1/d. Eliminating the d-port new clique gives pivot determinant (d+1)^(d−1) and a neighbor conductance clique with conductance 1/(d+1): the internal block is (d+1) I−J, with inverse (I+J)/(d+1). In comparing the two Kron-reduced weighted spanning-tree sums, existing edges are separate parallel labels, and each individual tree has 0 to d−1 edges from the neighbor clique, so shrinking each such conductance by d/(d+1) changes the sum by a factor between (d/(d+1))^(d−1) and 1. Multiply by pivot ratio. Hence cubic single cuts preserve absolute τ and increase it by a factor [3,16/3], but need not preserve entropy per vertex. Classical structure ingredients: [Holt–Klee vertex truncation](https://doi.org/10.1007/PL00009372), [Dörfler–Bullo Kron reduction](https://ieee-cas.org/media/kron-reduction-graphs-applications-electrical-networks). No priority claim.

First failure per cell in the same row-major order (JSON, null = no failure; before/after fields n, girth, alpha, dominance number, expansion numerator and denominator, tree count):
```json
[[{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[10,3,4,3,3,3,"1682"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[10,3,4,3,3,3,"1682"]},{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[6,3,2,2,3,3,"75"]},{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[6,3,2,2,3,3,"75"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[10,3,4,3,3,3,"1682"]}],[{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,5,4,4,6,"7140"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,5,4,4,6,"7140"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,5,4,4,6,"7140"]},{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[8,3,3,2,3,3,"336"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,5,4,4,6,"7140"]}],[{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,4,4,4,6,"7350"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,4,4,4,6,"7350"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,4,4,4,6,"7350"]},{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[8,3,3,2,3,3,"336"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,4,4,4,6,"7350"]}],[{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[14,3,6,4,4,6,"31104"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[14,3,6,4,4,6,"31104"]},{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[10,3,4,3,3,3,"1445"]},{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[10,3,4,3,3,3,"1445"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[14,3,6,4,4,6,"31104"]}],[{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[16,3,6,4,4,6,"125000"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[16,3,6,4,4,6,"125000"]},{"j":5,"before":[8,3,3,2,3,3,"336"],"after":[16,3,6,5,4,8,"109099"]},{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[12,3,4,3,4,6,"6000"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[16,3,6,4,4,6,"125000"]}],[{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[16,3,6,4,4,8,"131072"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[16,3,6,4,4,8,"131072"]},{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[6,3,2,2,3,3,"75"]},{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[6,3,2,2,3,3,"75"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[16,3,6,4,4,8,"131072"]}],[{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[16,3,6,4,4,8,"131072"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[16,3,6,4,4,8,"131072"]},{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[10,3,4,3,3,3,"1445"]},{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[10,3,4,3,3,3,"1445"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[16,3,6,4,4,8,"131072"]}],[{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,4,4,4,6,"7350"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,4,4,4,6,"7350"]},{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[6,3,2,2,3,3,"75"]},{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[6,3,2,2,3,3,"75"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,4,4,4,6,"7350"]}],[{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,5,3,3,5,"7344"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,5,3,3,5,"7344"]},null,{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[8,3,3,2,3,3,"336"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[12,3,5,3,3,5,"7344"]}],[{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[16,3,7,4,3,7,"125440"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[16,3,7,4,3,7,"125440"]},null,{"j":0,"before":[4,3,1,1,4,2,"16"],"after":[12,3,4,3,4,6,"6000"]},{"j":2,"before":[8,4,4,2,4,4,"384"],"after":[16,3,7,4,3,7,"125440"]}]]
```

Exact Node replay; prepend const text = console.log; and replace final store(...) with no-op or remove it.
```js
function bulk(A,S){const H=[],P=A.map((row,v)=>{const a=S.has(v)?row.map(()=>H.push([])-1):[H.push([])-1]; if(S.has(v))for(const x of a)H[x].push(...a.filter(y=>x!==y));return a;});for(let v=0;v<A.length;v++)for(let j=0;j<A[v].length;j++){const u=A[v][j];H[P[v][S.has(v)?j:0]].push(P[u][S.has(u)?A[u].indexOf(v):0]);}return [H,P];}
function bfs(A,s){const d=Array(A.length).fill(-1),q=[s];d[s]=0;for(let i=0;i<q.length;i++)for(const u of A[q[i]])if(d[u]<0){d[u]=1+d[q[i]];q.push(u);}return d;}
const V=['center','adjacent_pair','diametral_pair','open_neighborhood','closed_neighborhood','maximal_independent','minimum_vertex_cover','minimum_dominating','retruncate_cap_chain','retruncate_whole_cap'];
const O=['girth_non_decrease','independence_density_non_decrease','domination_density_non_increase','edge_expansion_non_decrease','spanning_tree_entropy_non_decrease'];
const K=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>j!==i));
const prism=n=>Array.from({length:2*n},(_,i)=>{const a=i%n,b=i-a;return [b+(a+n-1)%n,b+(a+1)%n,(b+n)%(2*n)+a]});
const tab=Array.from({length:1<<20},()=>0);for(let i=1;i<tab.length;i++)tab[i]=tab[i>>1]+(i&1);
const pop=x=>x<tab.length?tab[x]:pop(x&((1<<20)-1))+pop(x>>>20);function girth(A){let g=Infinity;for(let s=0;s<A.length;s++){const d=Array(A.length).fill(-1),p=Array(A.length).fill(-1),q=[s];d[s]=0;for(let i=0;i<q.length;i++)for(const u of A[q[i]]){const v=q[i];if(d[u]<0){d[u]=d[v]+1;p[u]=v;q.push(u);}else if(p[v]!==u&&p[u]!==v)g=Math.min(g,d[v]+d[u]+1);}}return g;}
function treeCount(A){let n=A.length-1,C=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j?A[i].length:A[i].includes(j)?-1:0)));let p=1n;for(let k=0;k<n-1;k++){const a=C[k][k];if(a<=0n)throw "pivot";for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){const v=a*C[i][j]-C[i][k]*C[k][j];if(v%p!==0n)throw "round";C[i][j]=v/p;}p=a;}return C[n-1][n-1];}
function met(A){let n=A.length,N=1<<n,all=N-1,alpha=0,ia=0,dom=n,da=all,cn=Infinity,cd=1;const B=A.map(a=>a.reduce((s,v)=>s|1<<v,0)),D=new Uint32Array(N),I=new Uint8Array(N),cut=new Uint8Array(N);I[0]=1;for(let s=1;s<N;s++){const bit=s&-s,t=s^bit,v=31-Math.clz32(bit),z=pop(s);D[s]=D[t]|B[v]|bit;if(D[s]===all&&z<dom){dom=z;da=s;}I[s]=I[t]&&!(B[v]&t);if(I[s]&&z>alpha){alpha=z;ia=s;}cut[s]=cut[t]+A[v].length-2*pop(B[v]&t);if(z<=n/2&&cut[s]*cd<cn*z){cn=cut[s];cd=z;}}return [n,girth(A),alpha,dom,cn,cd,treeCount(A),ia,da];}
const set=(n,k)=>new Set(Array.from({length:n},(_,i)=>i).filter(i=>k>>i&1));
const out=V.map(()=>O.map(()=>({pass:0,fail:0,witness:null})));
const Gs=[K(4),prism(3),prism(4),prism(5)];let seed=491;function r(x){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%x;}for(let j=0;j<10;j++){let i=j%4;const A=j<4?Gs[j]:bulk(Gs[i],new Set([r(Gs[i].length)]))[0],n=A.length,M=met(A),D=A.map((_,i)=>bfs(A,i)),ecc=D.map(row=>Math.max(...row)),v=ecc.indexOf(Math.min(...ecc));let w=ecc.indexOf(Math.max(...ecc)),z=D[w].indexOf(ecc[w]);const ind=new Set();for(let i=0;i<n;i++)if(A[i].every(x=>!ind.has(x)))ind.add(i);const S=[new Set([v]),new Set([v,A[v][0]]),new Set([w,z]),new Set(A[v]),new Set([v,...A[v]]),ind,set(n,((1<<n)-1)^M[7]),set(n,M[8])];const [C,ports]=bulk(A,new Set([v]));const Q=[...S.map(s=>bulk(A,s)[0]),bulk(C,new Set([ports[v][0]]))[0],bulk(C,new Set(ports[v]))[0]];
Q.forEach((B,i)=>{const [m,g,a,d,x,y,t]=met(B),[n0,g0,a0,d0,x0,y0,t0]=M;const val=[g>=g0,a*n0>=a0*m,d*n0<=d0*m,x*y0>=x0*y,t**BigInt(n0)>=t0**BigInt(m)];val.forEach((ok,k)=>{const W=out[i][k];if(ok)W.pass++;else{W.fail++;if(W.witness===null)W.witness={j,before:[n0,g0,a0,d0,x0,y0,String(t0)],after:[m,g,a,d,x,y,String(t)]};}});});}
text(V.map((x,i)=>[x,...out[i].map(z=>[z.pass,z.fail,z.witness?.j])]));store("hirsch50metrics",out);
```
