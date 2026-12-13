# Proof and verification

## Reduction and count

For $n\ge2$, vertices in the first and last path layers have degree 3 and all others have degree 4. Put $U=V\setminus S$, the initially uninfected set. Call its degree-3 vertices marked. The threshold rule deletes an unmarked vertex from the current $U$ once its induced degree is at most one, and a marked vertex once it is isolated.

**Forest criterion.** $S$ percolates iff the induced graph on $U$ is a forest and each component has at most one marked vertex. A cycle or a path between two marks is stable forever. Conversely, repeatedly delete an unmarked leaf of a tree away from its possible mark, then delete the last singleton. A finite tree with more than one vertex always has at least two leaves.

Let $e$ be the number of edges within $S$, (c_0) the number of components of $U$ containing no mark, and $k=|S|$. Counting edges in and across $U$ gives the exact identity
$
  3k-m$n+1$=e+c_0.
$
Indeed, write $u=|U|$, (c=\#\operatorname{components}(U)), and (b=\#\operatorname{marks}(U)). Then $e(U)=u-c$, while the sum of cylinder degrees of vertices in $U$ is $4u-b$. Thus the total edge count is $e+3u+c-b=2mn-m$, and (c-b=c_0). Since every boundary cycle has no adjacent uninfected pair, an odd boundary cycle must have an adjacent infected pair. For $m$ odd this gives $e\ge2$, since the two boundary cycles are disjoint.

## Direct formulas

For $n=1$ the maximum degree is two. For $n=2$ every vertex is marked, so $U$ must be independent. Its size is $m$ for $m$ even and $m-1$ for $m$ odd: use alternating one-vertex columns (omit one column for odd (m)); each row gives the matching upper bound.

For $n=3$ a column of $U$ has at most two vertices. Adjacent columns cannot both have two: if both have a middle vertex, their boundary marks connect through the middle edge; if either omits its middle, it has both marks and one mark must be next to a mark in the adjacent column. Hence the sum of uninfected occupancies of adjacent columns is at most three, giving $|U|\le\lfloor3m/2\rfloor$ around the cycle. Choose $\lfloor m/2\rfloor$ nonadjacent columns with both boundary vertices in $U$ and all other columns with only the middle vertex in $U$. Each component is mark-free in the middle or a boundary singleton.

For $m=3$, a boundary row has at most one uninfected vertex and each interior row has at most two (all three would be a cycle), so $f(3,n)\ge n+2$. When $n\ge3$, take alternating distinct pairs in the interior triangle rows; every consecutive pair of rows is joined by a single edge. At each boundary put in $U$ the unique vertex omitted by its neighboring interior row, making the two boundary vertices isolated. The case $n=2$ follows above.

For $m=4$, at most two uninfected vertices can occupy each boundary row. If adjacent interior rows both contain three, their connected triples overlap in at least two positions, so they make a cycle with two vertical edges. Thus $|U|\le2n+\lfloor(n-1)/2\rfloor$. At $n=3$, an uninfected triple in the middle and two opposite uninfected vertices in each boundary must connect two boundary marks, requiring one more seed. The following decimal bit masks give sharp constructions of $U$, bits numbered $0,1,2,3$ around each row:
- $n=2,3,4$: $(10,5),(5,14,1),(10,5,11,5)$.
- Odd $n\ge5$: $(5,14,5)$ followed by $(11,5)$ repeated $(n-3)/2$ times. Mask 14 overlaps adjoining mask 5 at bit 2 only; mask 11 overlaps mask 5 at bit 0 only. The first middle mask 5 has disconnected bits 0 and 2, separating the two end marks. After that, each row-to-row junction crosses just one edge, so the result is acyclic. The other occupied boundary vertices are isolated.
- Even $n\ge6$: extend the odd construction for $n-1$ by mask 10. It is disjoint from the former last mask 5 and its two new marked vertices are isolated.

## Exact certificates for all fixed circumferences

Sweep rows. The state records every uninfected position in the frontier, its partition into connected components of the processed uninfected forest, and whether each component has a mark. Add a new row's horizontal edges and its vertical edges to the old row; reject edge additions closing a cycle or joining two marks. Then forget old components not meeting the new row, and minimize the cumulative seed count. The first and last rows add marks, the intervening rows do not. Initialization, all accepted transitions, and termination are exhaustive by the forest criterion.

For any prefix, the all-infected frontier (state (E)) weakly dominates any no-cheaper state: it can be extended by any suffix that the other state admitted, because the only difference for the suffix is that it no longer has vertical attachments to the old prefix. Thus one may discard all more-expensive states, optionally discarding ties as well. Let (b_t) be the smallest cost for a processed prefix of $t$ rows before the final marked row. The empty frontier at row $t+1$ costs at most (b_t+m); also (b_{t+1}\ge b_t) by nonnegative row costs. So after discarding dominated states, subtracting the current minimum gives a vector with entries only in $\{0,\ldots,m\}\$ or absent. There are finitely many such vectors. Identical normalized vectors imply identical future sequences up to the exact additive shift of their minima, by translation invariance of step, pruning and marked terminal step. This proves eventual affine-periodicity for every fixed $m$ and gives a fully finite algorithm. Same proof applies to the final terminal steps of any two equal vectors, not only to their interior extensions.

The first verifier uses union–find to implement the edge rules, discarding ties. A second constructs explicit incidence graphs with star-shaped contractions and BFS to count vertices, edges, and marks, retaining ties. The row indices of their first repeated vectors need not coincide; checked final optima and affine increments do for circumferences 3 through 8. On circumference 9, the BFS engine certifies all lengths; a separate unpruned geometric transfer matched all lengths 2–45. A further direct synchronous infection enumerator supplies small independent checks without the forest characterization.

## Fixed path-length certificates

For $n=4,5$, the checker also runs the transfer across columns, retaining the first and the latest column. Closure adds the wrap-around edges once. The path and its first/last states are checked; a repeated pair of first/latest states inside the path permits exact insertion of an arbitrary number of the verified loops. Each loop adds six columns and ten seeds for $n=4$, or four columns and eight seeds for $n=5$. One witness for each residue plus short direct witnesses covers all widths; weights achieve the stated formula.

For $n=4$, the sharpened lower bound suffices. For $n=5$, equality $k=2m$ requires (e=c_0=0). The exact Boolean state transfer then rejects seed adjacencies and requires a mark before any component is forgotten (also at closure). The reachable whole state set at widths 4 and 8 is identical; closure accepts width 4 and rejects widths 3 and 5–7. Hence equality holds only at multiples of 4. At all other widths use the lower bound $2m+1$; the repeat witnesses meet it.

## Covering lifts and unbounded families

The map from the cylinder of circumference $dm$ to that of circumference $m$, by reduction modulo $m$ in every layer, is locally bijective on neighborhoods for all $m\ge3$. The full preimage of an initial configuration therefore evolves by exact preimage at every synchronous threshold-three round. In particular $f(dm,n)\le d f(m,n)$. If the integer edge bound $m(n+1)/3$ is met at the smaller circumference then the lifted upper bound meets the same bound at the larger circumference. Apply the exact formulas at circumference 6 for every even length, and circumference 8 at lengths congruent to 2 modulo 6 and at lengths 5 and 11.

## Running

Run `node verify.js` without third-party libraries (`--full` also searches for a second pumped certificate at circumference 9). The replay checks 50 optimal cyclic covers round by round across ten base instances and cover degrees 2 through 6 (290 rounds). The two algorithms use finite integer graph operations; there is no floating-point tolerance or asymptotic fitting in an exact claim.
