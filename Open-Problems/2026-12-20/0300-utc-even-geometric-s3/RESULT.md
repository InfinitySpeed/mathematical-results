# Even S3 extremizers and their exact near-extremal layers

Let n=2m≥6. Put N=n−4 and M=n(n−2)/2. An S3-free family of size M consists of all triangles using one edge of one of the two alternating boundary perfect matchings. The two labelled extremizers are dihedrally equivalent. At n=4 there is just one family, consisting of all four triangles.

More generally, for each integer 0≤d<N/3, a family at size M−d is free if and only if it is obtained by deleting d triangles from one of those two families. In particular there are exactly 2 binom(M,d) labelled families at that size. The known upper bound M is not new.

## Structural proof

Use cyclic labels and the terminology of Lin (arXiv:2612.28583v1, Lemmas 2.2–2.5), whose stated extremal classification is for odd orders. Add all missing ears, which are always compatible: their opposite chord is either a boundary edge or cuts off only the root vertex, which cannot belong to another opposite chord. Let d'≤d be the new deficit. Write p for the number of non-ear pages (one boundary edge) and z for the number of triangles with no boundary edge. Then p+z=mN−d'.

At a vertex, disjoint crossing pairs in its link are exactly S3 violations. The noncrossing diagonals in that link extend to a triangulation of the entire polygon, so their number is at most n−3. Removing the centered ear's diagonal leaves N slots. Summed cyclically, this yields 2p+3z≤nN, because each non-ear page consumes two slots and each zero-boundary triangle three. Hence z≤2d' and p≥mN−3d'.

For book i (edge i,i+1), write U_i for its remote labels in the integer lift starting at i. At root i compatibility of the pages from its two incident books says every right-book remote is ≤ every left-book remote, since otherwise the chords alternate. Thus there are cuts K_i=i+2+h_i with 0≤h_i≤N and h_i periodic, such that U_i lies between K_(i+1) and K_i, inclusively. For example take K_i=max({i+2}∪U_i), with consistent integer lifts. Therefore |U_i|≤max(0,h_i−h_(i+1)). Every maximal run of strict cyclic decreases has total drop at most N, and distinct runs are separated by a nondecrease. There are at most m runs. If 3d'<N then p>(m−1)N, so there must be m runs, each of length one, separated by one nondecrease. Every nonempty book is therefore at an edge of one alternating perfect matching.

Fix that matching. If there is a zero-boundary triangle abc, each of its vertices v is paired with an adjacent vertex other than the other two vertices of abc. This mate lies on the same side of the opposite chord as v. All pages of this book with remote vertex in the opposite open arc (the one not containing v) conflict at v. All these pages are non-ears: no point in the opposite open arc, separated from v by the opposite endpoints, can be a boundary neighbor of either endpoint of the book. Each of the three book edges is distinct because a,b,c are pairwise nonconsecutive. The three opposite open arcs partition the n−3 other vertices. Thus a single zero-boundary triangle costs at least n−3 distinct pages. But the number of absent matching pages is mN−p=d'+z≤3d'<N. This contradiction proves z=0. After deleting the ears that were added, the original family is still contained in the same full matching family.

The two full families intersect exactly in the n ears, since their non-ear books have opposite parity. A family in the stated sizes contains more than n triangles and is contained in at most one full family. Every deletion subset preserves freeness, proving the count.

## Distance to the first non-matching family

Let D(n) be the smallest deficit of a free family not contained in either full alternating family. The theorem gives D(n)≥ceil(N/3). We prove D(n)≤n−6 for every even n≥8, and compute D(6)=2, D(8)=2, D(10)=4 by independent literal clique enumeration (the n=8 lower bound is also analytical).

For all even n≥8, include all ears, all triangles using one of the boundary edges (6,7),(8,9),…,(n−2,n−1), triangles {0,1,v} and {4,5,v} for v≥6, and the eight triangles
```
045 035 034 025 015 134 125 124
```
where concatenation here lists three vertex labels below six. Tail edges are pairwise disjoint and nonadjacent to the books of the other triangles. If a tail page meets a zero-boundary triangle, it meets it only at its remote vertex, which sees a boundary edge. The eight explicit triangles are mutually compatible (test the 28 pairs by endpoint alternation). An added non-ear page at 01 is compatible with every explicit triangle: its crossings depend only on its remote vertex following the fixed labels, so check remote 6; similarly at 45 use remote 7. These 16 comparisons are included in the verifier. Between 01 and 45 the two books are nonadjacent. Within any book there is no S3. Non-ear count: (m−3)N+2(n−7)+8=(m−1)N+2. The two zero-boundary triangles show it is not contained in either extremizer.

If zero-boundary triangles are forbidden, the first non-matching deficit is exactly N for even n≥6: without N lost pages the cut proof forces alternating books; taking all pages over the disjoint boundary edges 01,34,56,…,(n−3,n−2) has exactly m−1 books of mixed parity and attains deficit N.

For an arbitrary fixed compatible zero-boundary subfamily and one prescribed alternating matching, the largest completion with only those books is exact: keep all ears and all pages except the union of the opposite-arc exclusions at the endpoints. Every possible conflict with the core is at a book endpoint and is detected by that arc; no two pages in this matching conflict. In particular if the core is a single zero-boundary triangle, the exact deficit in that restricted class is n−4. The construction above uses two such triangles and mixed books.

## Verification and scope

The main classification and initial layers are exact proofs for all even sizes. The JS verifier independently checks geometric compatibility using determinants on a parabola (66,192 single-core page predicates), top and lower-bound constructions through n=30 (26 extremizers, 12 mixed constructions, 13 pure mixed constructions), and 391,355 literal cut vectors. A second implementation builds literal compatibility graphs and enumerates maximum cliques with a greedy coloring bound for n=6,8,10, certifying the optimal departures and the two maximum families at those sizes (109,941 nodes). In the latter search ears can be added without affecting whether the family lies inside one of the two extremizers, and the initial lower bound for the independent non-matching optimum is the explicit pure mixed-book construction. The general formula for D(n) beyond these checks is not claimed. Neither proof priority nor any improvement of the numerical upper bound M is claimed.
