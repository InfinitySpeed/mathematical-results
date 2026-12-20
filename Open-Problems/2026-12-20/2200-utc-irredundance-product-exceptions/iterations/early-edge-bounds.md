# Superseded intermediate checkpoint: 33 of the 37 exceptions
The 37 numbered instances below follow page 6 of [Alon–Defant](https://www.math.tau.ac.il/~nogaa/PDFS/isostab.pdf) in row-major order. For 33, the exact upper irredundance number equals the independence number. For 27 of these, the certificate additionally shows that every irredundant set of maximum size is independent. Four cases remain unresolved by this checkpoint: K3^5, K3^4 × K4, K3^6, and K3^5 × K4. This intermediate calculation has been superseded by the all-product proof in ../RESULT.md; the four cases described here as unresolved were subsequently solved there.

**Definitions.** A chosen vertex is lonely if it has no chosen neighbor, and social otherwise. A private witness of a social vertex is a vertex outside the chosen set adjacent to that vertex and to no other chosen vertex. Replace each coordinate by its part label. In the 37 exceptions, the graph is a uniform t-fold blowup of a product of complete graphs, where t is the product of the part sizes; adjacency depends only on the part-label tuple. The independence number is the vertex count divided by three: a fixed part in a 3-part coordinate gives the lower bound. For the upper bound, a 3-clique exists and the graph is vertex transitive, so summing the intersection with any independent set over translates of the clique gives the claimed upper bound.

**Edge certificate.** If the irredundant set is not independent, fix a chosen edge. Normalize its two endpoints to the all-zero and all-one part labels by permuting labels independently. Thus every lonely vertex projects to a tuple containing both a zero and a one. The underlying induced graph H on these tuples has edges between tuples differing everywhere. If H has independence number h, the number of lonely vertices is at most th (all clones of each eligible label tuple are allowed). There are at most 2^d social vertices by Alon–Defant Theorem 1.3, where d is the number of factors. For completeness, give a label j the vector (1,j) over Q. Form the tensor product of the two-dimensional alternating forms. Its evaluation is nonzero exactly for adjacent tuples, and has rank at most 2^d. The matrix of evaluations from social vertices to their distinct private witnesses is diagonal and nonsingular, proving the bound. Therefore every nonindependent irredundant set has size at most th+2^d. Strict inequality with alpha proves the stronger result. This certifies 31 cases. A second implementation checked the requisite bounds for those same cases even with both private witnesses fixed, without using orbit reduction.

**Exact pair certificate for cases 1 and 4 (no clones).** Fix a chosen edge with endpoints x=0 and y=1 and private witnesses p and q. Enumerate admissible p and q: p is adjacent to x but is not y and is nonadjacent to y, and vice versa. The remaining chosen vertices with their designated witnesses are pairs (v,w) with w in the closed neighborhood of v. Neither anchor witness covers v, and w covers neither x nor y. Two pairs (v,w),(v',w') are compatible iff w does not cover v' and w' does not cover v; this enforces distinct chosen vertices and witnesses. Every clique in this graph extends the anchors to an irredundant set; every irredundant set containing the anchors gives such a clique. In these two cases we exclude cliques of size alpha−1 (two anchors plus alpha−1 would exceed alpha). The orbit tests use one representative for each multiset of coordinate patterns (part count, whether p equals 1, whether q equals 0 or the same unused label as p). This is sufficient because permutations fixing 0 and 1 map every unused-label pattern of two entries to its representative, and identical coordinate factors can be permuted. It leaves 19 and 65 orbits, respectively.

**Checks.** All bounds are discrete; no numerical tolerance, external solver, or heuristic termination is used for claims. The search for a clique of a given size is certified exhaustively by branching over each possible last vertex. Each branch is bounded by an explicit greedy partition into independent classes; the number of classes is an upper bound on the size of any clique. Degree sorting only changes the visit order. The independent small-case replay separates lonely vertices from social-witness pairs and bounds the unused lonely set by a second exact independent-set search, instead of treating both types as a single clique. Caps in exploratory runs never count as exclusions.

**Related work after the initial gate.** [Hou–Hu, arXiv:2606.06208v2](https://arxiv.org/abs/2606.06208) gives exact bounds for intersecting families with no common vertex in these products. This concerns ordinary intersecting families, not irredundance or the private witness constraints. [Yao–Cao–Wang, arXiv:2608.02272](https://arxiv.org/abs/2608.02272) treats a wider product layer model with large-part hypotheses. We found neither statement of the residual certificates here nor a complete later resolution in these sources.

| Case | Factors (parts) | Clone multiplicity | alpha | Edge h bound | Status |
|---:|:---|---:|---:|---:|:---|
| 1 | 3 × 3 × 3 × 3 | 1 | 27 | 19 | exact-pair |
| 2 | 3 × 3 × 3 × 3 | 2 | 54 | 19 | exact |
| 3 | 3 × 3 × 3 × 3 | 3 | 81 | 19 | strict |
| 4 | 3 × 3 × 3 × 4 | 1 | 36 | 24 | exact-pair |
| 5 | 3 × 3 × 3 × 4 | 2 | 72 | 24 | strict |
| 6 | 3 × 3 × 3 × 4 | 2 | 72 | 24 | strict |
| 7 | 3 × 3 × 4 × 4 | 1 | 48 | 30 | strict |
| 8 | 3 × 3 × 4 × 4 | 2 | 96 | 30 | strict |
| 9 | 3 × 3 × 4 × 4 | 2 | 96 | 30 | strict |
| 10 | 3 × 4 × 4 × 4 | 1 | 64 | 37 | strict |
| 11 | 3 × 3 × 3 × 5 | 1 | 45 | 29 | exact |
| 12 | 3 × 3 × 3 × 5 | 2 | 90 | 29 | strict |
| 13 | 3 × 3 × 4 × 5 | 2 | 120 | 36 | strict |
| 14 | 3 × 3 × 4 × 5 | 1 | 60 | 36 | strict |
| 15 | 3 × 4 × 4 × 5 | 1 | 80 | 44 | strict |
| 16 | 3 × 3 × 5 × 5 | 1 | 75 | 43 | strict |
| 17 | 3 × 3 × 3 × 6 | 1 | 54 | 34 | strict |
| 18 | 3 × 3 × 4 × 6 | 1 | 72 | 42 | strict |
| 19 | 3 × 4 × 4 × 6 | 1 | 96 | 51 | strict |
| 20 | 3 × 3 × 5 × 6 | 1 | 90 | 50 | strict |
| 21 | 3 × 3 × 3 × 7 | 1 | 63 | 39 | strict |
| 22 | 3 × 3 × 4 × 7 | 1 | 84 | 48 | strict |
| 23 | 3 × 3 × 3 × 8 | 1 | 72 | 44 | strict |
| 24 | 3 × 3 × 4 × 8 | 1 | 96 | 54 | strict |
| 25 | 3 × 3 × 3 × 9 | 1 | 81 | 49 | strict |
| 26 | 3 × 3 × 3 × 10 | 1 | 90 | 54 | strict |
| 27 | 3 × 3 × 3 × 3 × 3 | 1 | 81 | 65 | open |
| 28 | 3 × 3 × 3 × 3 × 3 | 2 | 162 | 65 | exact |
| 29 | 3 × 3 × 3 × 3 × 4 | 1 | 108 | 84 | open |
| 30 | 3 × 3 × 3 × 4 × 4 | 1 | 144 | 108 | strict |
| 31 | 3 × 3 × 4 × 4 × 4 | 1 | 192 | 138 | strict |
| 32 | 3 × 3 × 3 × 3 × 5 | 1 | 135 | 103 | exact |
| 33 | 3 × 3 × 3 × 4 × 5 | 1 | 180 | 132 | strict |
| 34 | 3 × 3 × 3 × 3 × 6 | 1 | 162 | 122 | strict |
| 35 | 3 × 3 × 3 × 3 × 7 | 1 | 189 | 141 | strict |
| 36 | 3 × 3 × 3 × 3 × 3 × 3 | 1 | 243 | — | open |
| 37 | 3 × 3 × 3 × 3 × 3 × 4 | 1 | 324 | — | open |
