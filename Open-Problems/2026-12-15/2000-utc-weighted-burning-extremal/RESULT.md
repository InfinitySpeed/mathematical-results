# Exact weighted burning on a rooted five-vertex path expansion

Fix an arbitrary nonempty connected simple backbone H with t vertices. At every vertex attach two private paths of length two, with the old vertex as their common root. Write H* for the graph on 5t vertices and W for the common positive transmission delay. This graph need not be a tree or a spider; if H is a tree, H* is a tree. The weighted ball of time radius j is precisely the ordinary ball of radius floor(j/W). We use the ball-cover equivalence from [Abdoli Masinan et al., Lemma 2.5](https://arxiv.org/html/2612.02839v1).

## Exact first range

Let f_H(p) be the largest size of the union of p closed neighborhoods in H (at most p centers). For p radius-one balls, the largest covered count in H* is
```
M(p,0) = 2p + f_H(p)       if 0 <= p <= t,
       = t + min(4t,2p)    if p >= t.
```
Every ordinary radius-one ball covers at most two nonroot vertices. Its covered roots lie in the closed neighborhood of a single vertex of H, namely the root of its own cell. For p≤t, taking distinct roots attaining f_H(p) gives both bounds at once; each adds its own two private middle vertices. For p≥t, place one at a middle vertex per cell, then use middle vertices of other arms until they are all covered; this covers all roots and exactly min(4t,2p) nonroots.

Thus for W≤2t and ceil((4t+W)/2)≤2W, the weighted burning number is exactly ceil((4t+W)/2). Indeed at time B≤2W there are p=max(0,B−W) radius-one balls and min(B,W) singletons. The bound from 4t nonroots excludes shorter times (also if B<W since W≤2t). At the proposed optimum p≥t and there are at most 2t one-balls, so the exact cover formula gives sufficiency. No assumption on H is required.

If W≥t and 0<4t−3W≤4, the exact answer is 2W+1. At time 2W the nonroot budget is only 3W. With one radius-two ball, put it at one root and cover its whole cell. The remaining t−1 cells take at most W radius-one balls and W singles: place middle centers first one per cell, use more on fresh arms if needed, and cover the remaining nonroots singly since 3W≥4(t−1). In particular all these backbones at t=3m+1, W=4m+1, m≥1 have exact value 8m+3. This matches the numerical scale of [Tsuzuki's public lower bound](https://open-research-index.vercel.app/r/palomar/PALOMAR-2026-12-15-000012); no claim is made to originate that lower bound, or about whether his published construction has this backbone generality.

## Exact second range by a compressed formula

For a candidate horizon B≤3W, let Q=max(0,B−2W), P=min(W,max(0,B−W)), K=min(W,B). These are the counts of radius two, one and zero. The following finite formula is exact for every backbone and all such horizons, and hence decides the entire weighted burning number whenever W≥t (then t radius-two balls alone cover the graph at B=2W+t).

For each subset A of at most Q roots and C of at most P roots, place the radius-two centers at A and the root-based radius-one centers at C. Write R=N_H^2[A] ∪ N_H[C] for covered roots, D=N_H[A] ∪ C for cells whose middle vertices are both covered, and A for cells whose tips are already covered. The initial cover size is |R|+2|D|+2|A|.

Every radius-two ball centered on a middle or on a tip is contained in the radius-two ball at the root of its cell, so this normalization is safe. Every radius-one ball based at a tip is contained in one based at its neighboring middle. Repeated centers can be discarded. For each cell g outside A, put m_g=1 if g∈D and m_g=2 otherwise. The first yet-unused middle center in that cell adds m_g+1[g∉R] and the other adds m_g; the first gain is at least the second. These gains are additive between cells, except for the root within one cell, already charged to that cell's first gain. Therefore take the P−|C| largest gains across cells (or all when fewer); ties can be resolved first gain before second. This obtains the exact maximum M(P,Q) after maximizing over A,C. Sufficiency and necessity of the horizon is M(P,Q)+K≥5t, since any remaining vertices can be singletons. The formula uses only the backbone rather than center subsets on all 5t physical vertices. It is not asserted polynomial in t.

As an immediate band bound, if W≥t and 4t>3W, the first feasible horizon is 2W+q with
```
ceil((4t−3W)/(4+Delta(H))) <= q <= ceil((4t−3W)/4).
```
At any radius-two center at most 4+Delta(H) nonroots are reached, so the lower bound follows from counts. For the upper, cover q entire cells by distinct root balls. On the remaining cells W≥t−q is enough to place one middle per cell, and 3W≥4(t−q) gives enough radius-one balls and singletons in total by the first construction. The right end satisfies q≤W. The exact formula can be stronger than this interval.

## Independent experiments

1. Repeated cell weighted packing search: a ball gains the target weight in its own cell plus layers on nearby cells. It suffices to search using a bi-infinite path of roots for an upper bound on this gain on finite paths. At horizon qW there are q classes with W balls each, so if the target weight per cell is D, c_r is the maximum per radius r and tD>W sum(c_r), the graph does not burn at that horizon. These are sufficient lower certificates only. 6,780 integral level profiles on equal-length bouquet cells and 183,183 binary mass assignments on all listed small rooted trees gave no squared ratio greater than 16/15. Scoped negative, not an upper bound on the overall problem.
2. The two-range expansion formula was independently checked with literal breadth-first balls and exhaustive union search in 220 regimes, including 55 first-range comparisons and 29 exact-band checks, all exact. The tests include disconnected backbones as negative controls against needing connectedness in the cover formula; statements about the extremal problem still concern connected inputs.

The corrected universal proportional-delay upper/lower gap remains open in the located literature. This is an exact result for a family, not a second refutation, numerical record claim, or closure.
