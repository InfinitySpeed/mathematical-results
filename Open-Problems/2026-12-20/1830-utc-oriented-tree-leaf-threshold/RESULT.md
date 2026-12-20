# An all-order median-order bound for signed caterpillars

Let the spine be x_1 -> ... -> x_t, t>=2. At x_i there are s_i outward pendant leaves and a_i inward pendant leaves. Write S=sum(s_i+a_i), n=t+S, and let k be the actual number of leaves (including spine ends of degree one). Define p(z)=max(z,0).

**Theorem.** Every tournament of order at least
```
 n+S - 1[a_1>0] - 1[s_t>0]
 +2 min_{1<=j<=t} (sum_{i<j} p(s_i-a_{i+1}-1)
                            +sum_{i>=j, i<t} p(a_{i+1}-s_i-1))
```
contains the tree. In particular the n+k-2 bound holds without any condition n>=Ck when both endpoint conditions hold (x_1 is a leaf or a_1>0; x_t is a leaf or s_t>0) and there is a pivot j with s_i<=a_{i+1}+1 on the left and a_{i+1}<=s_i+1 on the right. This includes all forward caterpillars with only outward pendant leaves when the first spine vertex has no pendant leaves. The general least threshold for arbitrary oriented trees remains open in the cited baseline.

## Proof
A median order maximizes forward arcs among vertex orders. Moving the first vertex of any interval to its end, or its last vertex to its beginning, proves the feedback property: the first has at least half the other vertices as out-neighbors and the last has at least half as in-neighbors. Only this local property is needed.

Forward extension across a gap: given the current spine vertex v, we need s outgoing leaves at v and a incoming leaves at the next spine vertex w. Inspect the next B=2 max(s+a+1,2a)-1 positions. At least max(s+a+1,2a) are out-neighbors of v. Take the last such neighbor as w. Its offset is at least 2a, so by feedback it has at least a in-neighbors among earlier positions of this block. Assign any a of those as w's leaves. There are at least s+a other out-neighbors of v in the block before w, so at least s remain for v's leaves. All assigned leaves occur strictly between v and w. The guaranteed advance is at most B=2(s+a)+1+2 p(a-s-1). Reversing the vertex order and reversing all arcs yields the symmetric backward bound 2(s+a)+1+2 p(s-a-1).

At a fixed pivot j place the spine vertex in an order so that the left and right intervals have exactly their budgeted sizes. Grow the spine independently in both directions. Each extension consumes positions only as far as the chosen next vertex, so the remaining reserves suffice and all used sets are disjoint. The first spine vertex still needs a_1 incoming leaves to its left, which costs max(0,2a_1-1) positions by feedback; analogously the final vertex needs max(0,2s_t-1) positions to its right. Add the pivot, all transition budgets, and both end budgets. This is the displayed bound. Under the stated endpoint conditions, the two indicator savings are exactly 2 minus the number of degree-one spine ends, and k is S plus that number. The gap sum vanishes under the pivot inequalities.

## Scope and reproducibility
The outward broom (only the final vertex carries outward leaves) attains this bound by the lower example cited by Liu–Gao, so the bound is sharp there. The proof generalizes the easy one-ended median placement to mixed in/out demands, including an interior pivot. It does not claim that a positive penalty is necessary or that these are the only caterpillars achieving n+k-2. The literature baseline is in README.md; no priority or unrestricted closure is asserted.

Run node verify.js. It replays 434,514 eligible local extensions in exact median orders of all 33,866 labeled tournaments on orders 2–6, and checks 6,448 literal full embeddings across generated tournaments and tree profiles (2,684 mixed, 604 with interior pivots). All embedding edges and injectivity are checked separately from the budget. The seeded order routine uses only local improvement, which is enough to give feedback for this proof.
