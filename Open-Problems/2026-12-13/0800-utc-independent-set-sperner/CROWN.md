# The 12-vertex minimum for a vertex-transitive counterexample

**Theorem.** The minimum number of vertices of a finite simple vertex-transitive graph whose independence poset has width larger than its largest cardinality layer is **12**. At that order there is exactly one isomorphism type: `H₆ = K₆,₆ − M₆`, where `M₆` is a perfect matching. Its width is **46**, while its largest layer has size **40**. This answers the minimum-order question in [Graham, §2](https://hexagonmath.org/pdf/2612.01179v1); the previously exhibited 16-vertex example remains valid. The census-based minimum is separate from the elementary construction and width proof below. This does not refute either the path or the cycle conjecture.

## Construction and a general exact theorem

For `m ≥ 3`, let (H_m) have vertices (a_i,b_i), `1 ≤ i ≤ m`, and edges (a_i b_j) exactly when `i ≠ j`. Let (H_m[K_t]) replace each vertex by a (t)-clique and join two cliques completely when their original vertices are adjacent. Here `t ≥ 1` is an integer. Simultaneously permuting the indices, swapping the two sides, and permuting the (t) vertices in each clique proves vertex-transitivity.

Every independent set is contained in one side or is a mixed pair supported on (a_i,b_i); there are exactly (mt^2) mixed pairs and each is maximal. The family entirely in one side is a product of (m) (t)-leaf stars with size-(r) layer (C(m,r) t^r). It has a uniform-layer random chain: uniformly permute the (m) coordinate positions, independently choose one of the (t) clique vertices at each position, and add those chosen vertices in the permuted order. A set of rank (r) lies on this chain with probability (1/(C(m,r) t^r)); the sum of those probabilities for an antichain is at most 1. Thus the side width is (B=maxᵣ C(m,r) t^r).

An antichain in the graph has size at most (2B+mt^2), by restricting to each side and then counting its mixed pairs; double-counting the empty set is harmless for this upper bound. Choose a modal rank `r ≥ 2` on each side (such a rank exists when `m ≥ 3, t ≥ 1`). Its two full layers together with all mixed pairs give an antichain of that upper-bound size. Consequently **w(Hₘ[Kₜ]) = 2 maxᵣ C(m,r)tʳ + mt².**
At positive ranks the layer sizes are (2C(m,r) t^r) except rank 2, which additionally has (mt^2). The rank ratios on one side decrease, and (r=2) is a modal rank if and only if `t(m−2)/3 ≤ 1` (the preceding ratio is at least 1). Thus (H_m[K_t]) fails the Sperner property **if and only if (t(m-2)>3)**. In particular every even graph order at least 12 has an explicit counterexample (take (t=1)). For (m=4,t=2) this is Graham’s graph, because (H_4) is the cube; its exact width is 80. For (m=6,t=1) the rank sizes are (1,12,36,40,30,12,2), and the width is 46. The excess 6 is an exact count, not the result of a heuristic search.

## Certifying the minimum and uniqueness

The classifications used as inputs are [McKay’s Appendix II, pp. 143–145](https://users.cecs.anu.edu.au/~bdm/papers/McKayPhDThesis.pdf) for orders 2–9, and [Holt–Royle’s enumeration paper](https://arxiv.org/abs/1811.09015) with its [CC BY 4.0 dataset](https://doi.org/10.5281/zenodo.4010122) for orders 10–16. Order 1 is trivial. Counts match [A006799](https://oeis.org/A006799). Source data are included with attribution as an extracted graph6 snapshot; each original Holt–Royle TAR was authenticated against its published MD5 on download. The two engines below independently agree at orders 1–12; the JavaScript engine also certifies transitivity and pairwise nonisomorphism directly, and checks that the unique order-12 exception is isomorphic to the crown.

| Order | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Isomorphism types |1|2|2|4|3|8|4|14|9|22|8|74|14|56|48|286|
| Sperner failures |0|0|0|0|0|0|0|0|0|0|0|1|0|1|0|16|

As an additional finite comparison, among all orders up to 16 the doubled cube is the unique maximizer of the ratio of width to largest layer, namely 5/4. The maximum absolute excess is 28, attained by two distinct 16-vertex types. Thus the 12-vertex minimum does not replace the doubled cube as the strongest relative separation at these orders.

The width check is exact: form the bipartite graph on two copies of all independent sets, connected by strict containment. Any matching defines a chain partition of size (|Q|-|M|) by joining matched sets. A matching of size (|Q|-maxᵣ  |Q_r|) is therefore a complete upper certificate, and a full layer gives equality. For reported failures the Python engine emits both the chain cover bound and an explicit antichain of that size, checked for pairwise incomparability. No integer-program solver or floating tolerance is used.

```sh
node verify-small-census.js
python verify-census.py replay < holt-royle-10-16.base64
# Optional independent input reload and origin checksums for orders 10–16:
python verify-census.py
```

The Python method enumerates by adding the greatest vertex, uses implicit strict submask edges and breadth-layered augmentation, and verifies both matchings and antichains. The JavaScript method tries every vertex mask, constructs strict containment independently, and uses one augmenting DFS per set; it explicitly validates its final matching. Its transitivity and isomorphism tests use exact adjacency comparisons, with common-neighbor counts only for pruning. The completeness claim uses the cited catalogues, not a heuristic transitivity filter on random graphs.
