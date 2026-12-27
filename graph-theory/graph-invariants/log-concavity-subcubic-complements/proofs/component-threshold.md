# Component inventory and a smaller log-concavity counterexample

**Theorem.** A graph with subcubic complement and non-log-concave zero-forcing coefficients exists at order 35. More specifically, take the complement of a four-cycle with two pendant leaves on adjacent cycle vertices, together with nine disjoint three-vertex paths and a disjoint edge. Its reverse coefficient sequence is
`1, 35, 585, 190, 62, 0, ...`; indeed (190^2=36100<36270=585\cdot62).

Another order-35 complement uses eight disjoint three-vertex paths, two edges, and one isolated vertex as padding. The earlier order-36 construction uses the same six-vertex core with only edges and at most one isolated vertex as padding. At order 35 its margin is negative: (581\cdot62-190^2=-78). The improvement comes from reducing the number of twin pairs introduced by the padding, without changing either of the last two nonzero coefficients.

## Local invariants

Put (F=\overline G), with (n\ge5) and maximum degree of (F) at most three. A first force from outside a white set must be adjacent in (F) to all but one of its members. Consequently all white counts beyond rank four vanish, as in [Kishore, §2](https://arxiv.org/html/2612.21558v1#S2). Each singleton is successful: every vertex has positive degree in (G). A pair is successful exactly when its vertices are not twins, where twins have identical neighborhoods outside the pair. For a component (B) of (F), define:
* (b(B)): number of twin pairs inside the component.
* (e(B)): number of non-twin pairs with a common (F)-neighbor in the component.
* (a_3(B)): number of triples wholly inside it that succeed. A triple succeeds iff an outside helper in the component has exactly two (F)-neighbors in the triple and these two are a non-twin pair.
* (a_4(B)): number of qualifying four-sets wholly inside it. A qualifying four-set contains a successful triple that is the full (F)-neighborhood of a helper outside the four-set.
* (t(B)): number of successful triples that are full neighborhoods of degree-three vertices in (B). Their centers are unique (Kishore Lemma 3): a successful pair cannot have three common neighbors in (F).

Here “qualifying” and “successful” use the full graph with the singleton success condition, even when (B) itself has fewer than five vertices. All five invariants are determined by (B) alone. For (r) isolated vertices of (F), writing (q_B=|B|), the exact coefficients are
```
c0 = 1, c1 = n,
c2 = choose(n,2) - choose(r,2) - sum_B b(B),
c3 = sum_B [ a3(B) + (n-q_B)e(B) ],
c4 = sum_B [ a4(B) + (n-q_B)t(B) ] .
```
For a three-set split across components the first force needs two whites sharing a complement helper, hence in one component. The third white lies outside it and is forced by that helper provided the remaining pair is successful. Four-sets similarly split only as 3+1 with a successful cubic neighborhood on the side of size three. Three or four whites cannot be handled by helpers in entirely untouched complement components. The same first-force tests apply when all whites are in one component. Finally pairs spanning two components are twins exactly when both are isolated in (F).

## The passive filler problem is exact

Call a component passive when (e(B)=0), which also implies (t=a_3=a_4=0) by the first-force tests. If every pair of neighbors of a vertex in (F) belongs to one twin class, then in the quotient by twins no class has two distinct neighboring classes. Twins form equivalence classes (their swapping transpositions are automorphisms) and edges between two distinct classes are complete or absent. A connected component is thus a clique or a complete bipartite graph: in the two-class case, any edge internal to a class at a vertex with neighbors across would violate passivity. Conversely these components are passive. Under the degree bound their sizes are at most four for cliques and their two parts at most three for bicliques. Except isolated vertices, each such component has at least one twin pair per three vertices, as checked by the formulas “choose(q,2)” for a clique and “choose(a,2)+choose(b,2)” for a nontrivial biclique other than a single edge.

For (m) passive padding vertices, (r) of them isolated, the pair deficit is at least `ceil((m-r)/3)+choose(r,2)`, minimized at (r\le1), and the minimum over all passive pads is exactly `floor((m+1)/3)`. Achieve it with copies of (P_3) and at most one singleton or edge. For the six-vertex core, direct first-force counting gives ((b,e,a_3,a_4,t)=(0,6,16,4,2)). At order 35 the pad size is 29, costing exactly ten pair counts, and the formula proves the claimed witness.

## Exact census with a component size cap

Ranks 1 and 2 cannot violate log-concavity for (n\ge5). For rank 1, (c_2\le\binom n2\le n^2). For rank 2, put (x_i) equal to the twin class sizes in (F). We have (c_2=e_2(x)) and (c_3\le e_3(x)) since successful whites are closed under taking subsets. The polynomial (e_2(x)^2-e_1(x)e_3(x)) has nonnegative coefficients (pairs of pairs give coefficient 2 for a squared variable times two others and 6 for four distinct variables, versus 1 and 4). So only rank 3 requires a census. The small orders up to 4 are checked separately over all 75 labeled graphs.

For a fixed final order (n), each connected nonsingleton component contributes independently to the triple ((b,c_3,c_4)) by the displayed formula. Enumerate all connected subcubic components up to the stated cap with [nauty geng](https://pallini.di.uniroma1.it/), keeping one graph for each exact inventory. At each total nonsingleton order, retain only the Pareto frontier, preferring decreasing (b,c_3) and increasing (c_4), because the rank-three deficit (c_2c_4-c_3^2) is monotone in those directions. Contributions add and all singleton vertices are handled at the end. Components need not be distinct. Two frontier orders and opposite optimized coordinates reproduce every maximum; the second run independently checks component counts by literal forcing with one extra outside vertex on a sample and exhaustively through order ten. This is exact in the capped class, not a local-search inference.

## Output

Both runs agree for all total orders 5–36. The concatenated connected catalog contains 22,473,106 graphs (including the singleton), with 16,996,157 at order seventeen. There are 7,916 literal component cross-checks in the second run. The rank-three maximum is minus 736 at order 34, plus 170 at 35. There is no failure at any order below 35 when component orders are at most seventeen. In particular **the unrestricted threshold within subcubic complements is in [18,35]**, and a counterexample of order 18–34 would need a complement component of order at least 18. No assertion is made for those larger components. The two explicit 35-vertex witnesses are independently verified by the JavaScript script.

## Reproduction

Use nauty 2.9.3 (source SHA-256 `9fc4edae04f88a0f5883985be3b39cf7f898fd6cc96e96b9ee25452743cc1b5b`) and its executable geng. With cwd the verification folder:

```sh
node verify.js
g++ -O3 -std=c++20 census.cpp -o census
g++ -O3 -std=c++20 replay.cpp -o replay
for n in $(seq 1 17); do geng -q -c -D3 "$n"; done | ./census 17
for n in $(seq 1 17); do geng -q -c -D3 "$n"; done | ./replay 17
```
The last two commands share the public nauty input generator but not the Pareto ordering; the second also independently tests component statistics by literal white-set propagation. Compare maximum deficits per order rather than the canonical chosen witnesses, which may tie.
