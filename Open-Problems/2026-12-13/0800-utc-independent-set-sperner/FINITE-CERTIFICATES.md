# Finite path and cycle certificates

Let \(I_k\) be the independent sets of cardinality \(k\). The rank sizes are
\[
 |I_k(P_n)|={n-k+1\choose k},\qquad |I_k(C_n)|=\frac{n}{n-k}{n-k\choose k}
\]
for admissible \(k\), including the singleton empty layer. For paths one removes a forced separating gap between successive chosen vertices; for cycles mark one chosen vertex, use the same gap representation cyclically, and divide by the number of possible marked vertices. Both sequences are unimodal: their successive ratios are respectively
\[
 \frac{(n-2k+1)(n-2k)}{(k+1)(n-k+1)},\qquad
 \frac{(n-2k)(n-2k-1)}{(k+1)(n-k-1)}.
\]
Each decreases on its positive range (group the factor involving the similar linear numerator and denominator). With a modal rank \(r_*\), an adjacent-rank matching saturating the smaller rank at every step gives a partition into chains, each meeting \(I_{r_*}\): join all matching edges, and each set below the mode can continue upward while each set above can continue downward. Thus width equals the largest layer size. The matchings can be chosen independently; if two successive ranks tie, the matching between them is perfect.

## Large literal checks for paths

A \(k\)-set has at least \(n-3k\) available positions. Every \((k+1)\)-set has exactly \(k+1\) immediate subsets. Double-counting edges from a family and using Hall proves that the lower rank can be saturated for \(k\le\lfloor(n-1)/4\rfloor\). Conversely, the closed neighborhood of any nonempty \(k\)-set in a path has size at least \(\min(n,2k)\). If its positions are \(x_1<\cdots<x_k\), the neighborhood size is
\[
 1+[x_1>1]+[x_k<n]+\sum_{i=1}^{k-1}\min(x_{i+1}-x_i,3).
\]
Since every internal gap is at least 2, this is at least \(2k\) unless the selected set is a full alternating path from the first to last vertex (where it is \(n=2k-1\)). For a cycle, the closed neighborhood size is the sum of \(\min(g_i,3)\) over the cyclic gaps \(g_i\ge2\), so it is at least \(\min(n,2k+1)\). A second edge count proves the upper rank can be saturated whenever \(k+1\ge\lceil(n+2)/3\rceil\) for paths or \(k+1\ge\lceil(n+1)/3\rceil\) for cycles, with \(k\ge1\). These tail cuts are in the spirit of [Falgas-Ravry, §4](https://arxiv.org/pdf/1302.6039); they are not claimed as new.

In the remaining ranks the literal checker enumerates independent binary masks on each side and joins an independent \(k\)-set to every allowable one-bit insertion. Recurrent enumeration is checked against the exact layer size, and the total edge count against \((k+1)|I_{k+1}|\). The final matching is checked for unit capacity, distinct endpoints and actual subset containment. A complete matching to the target is itself the certificate; the search strategy is not used as a correctness assumption.

## Cycle compression via weighted orbits

Fix the adjacent ranks. Let a common automorphism group act; use rotations or all dihedral symmetries for cycles. Place capacity equal to the orbit size on every arc from the source to a lower orbit and from an upper orbit to the sink. Put a high-capacity arc between an orbit pair exactly if there is a one-element inclusion with those endpoints. In one direction any labelled matching gives a quotient flow by counting its edges by orbit pair. Conversely for each quotient arc, distribute its flow uniformly across all labelled edges between these two orbits. This bipartite graph is biregular by transitivity within each orbit, so each vertex receives precisely the orbit's total flow divided by its size, at most 1. This gives a fractional labelled matching of the same size, and bipartite matching integrality yields a labelled matching.

The higher-order implementation generates cyclic gap words of fixed total with gaps at least 2, canonically encodes the resulting occupied-bit masks under rotations and, optionally, reflection, and obtains their exact orbit sizes from the rotation period and whether reflection gives the same rotational orbit. It checks that the disjoint orbit sizes sum to the closed-form rank cardinality, so completeness does not rely on an unverified claim about the necklace generator. To generate quotient arcs it tries every available addition to the elected lower representative; every orbit pair admitting an edge has such an edge by symmetry. It checks that every extension maps to a listed upper orbit and checks flow conservation explicitly. A separate low-order implementation uses literal labelled masks, then groups their orbit members without using the gap-word generator. The distinct literal unit-matching implementation does not use orbits or flows.

The census in CROWN.md uses *all* comparabilities. Adjacent-rank matching is merely sufficient for the path and cycle upper bound; it is not misapplied as a necessary condition on arbitrary posets.

## A limitation of fixed local insertion weights

On cycles, for \(3k+1\le n\le4k-2\), no nonnegative fractional upward Hall certificate from rank \(k\) to \(k+1\) can assign an edge weight depending **only** on its two post-insertion gaps \(u,v\) (the function may depend on \(n,k\)). Indeed, choose a lower set whose gaps are all 3 and 4, with \(n-3k\) gaps of length 4. All its insertions split a 4 as \((2,2)\); its outgoing mass requirement forces \((n-3k)w(2,2)\ge1\). Choose an upper set with \(k\) consecutive gaps of length 2 and one gap of length \(n-2k\). It has \(k-1\) distinct removals whose inverse insertions also have type \((2,2)\). Its incoming capacity forces \((k-1)w(2,2)\le1\), a contradiction. This applies in a range containing the ranks just below the modal one for all sufficiently large \(n\), since the limiting mode density \((5-\sqrt5)/10\) lies strictly between \(1/4\) and \(1/3\). It does not refute fractional matchings with globally dependent weights or the Sperner conjecture.

Similarly, demanding normalized matching at *every* step is stronger than needed and false. On \(P_3\) the middle vertex is a singleton with no superset of size two; on \(C_6\) every antipodal pair is maximal even though the triple rank is nonempty. The finite computations keep ordinary Hall saturation (the necessary direction at each step), not full normalized matching.

## Replay

~~~sh
node verify-finite.js small
node --expose-gc --max-old-space-size=3500 verify-finite.js path 31 38
node --expose-gc --max-old-space-size=3500 verify-finite.js cycle 31 42
node verify-finite.js rotation 31 34
~~~

The last two commands use the same gap coordinate system but different orbit groups. For high orders allow several GB of temporary process memory. Accepted scopes and the detailed machine receipts are listed separately in the directory. All finite checks are exact integer calculations, not a statistical test or a proof for all orders.

