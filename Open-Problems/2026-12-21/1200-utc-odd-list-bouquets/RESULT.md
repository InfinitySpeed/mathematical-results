# The unbalanced odd-list bouquet threshold to within a constant factor

Let q=n+1. Let m_C(n) and m_O(n) be the least m≥n for which, respectively, the odd list covering and odd list coloring index of P_(m,n) is n+2. Then m_O(n)≤m_C(n). Define P_n=q^n/2^floor(n/2). We prove, as n grows,
```
 even n: (2e^(-1/2)/3 - o(1)) P_n ≤ m_O(n) ≤ m_C(n) ≤ (2e^(-1/2) + o(1)) P_n;
 odd n:  ( e^(-1/2)/2 - o(1)) P_n ≤ m_O(n) ≤ m_C(n) ≤ (2e^(-1/2) + o(1)) P_n.
```
Thus both logarithms are n log(n+1)−(n/2)log 2+O(1). Uniform nonasymptotic upper bound: 2 binom(q,2)^floor(n/2) q^(n mod 2), versus 2q^n in the literature gate. For n=10 the sufficient size drops from 51,874,849,202 to 1,006,568,750, about 51.5 times. These bounds do not determine exact thresholds for general n. Both equal 2 for n=1,2. Other finite intervals for both thresholds: n=3, [10,48]; n=4, [64,200]; n=5, [594,2700] (enumerations and code).

## Background lemmas and upper construction

A color used by an odd covering of one bouquet cannot be used by the other: its positive multiplicity on each bouquet would be odd, giving positive even degree at the common vertex. Also a single bouquet has an odd list coloring if all lists have size at least two with at most one singleton exception. These are Lemmas 2.1–2.2 of [da Silva–Yang](https://arxiv.org/html/2612.31267v1#S2); use their n+2 universal bound without reproving it.

Pair the n edges in the small bouquet, assigning the two edges of each pair an identical q-element palette. Palettes of distinct pairs are disjoint, and the optional last edge has its own q-element palette. A color in a cover can occur on at most one edge in the small bouquet, since at most two edges allow it and its positive multiplicity is odd. Picking one color from each edge gives an unordered representative set S; there are precisely binom(q,2)^floor(n/2) q^(n mod 2) such sets. On the other bouquet give S plus one private color to two edges, for each S. The actual representative set forbids all its colors across the two corresponding edges, forcing their private color twice and nowhere else. This contradicts oddness even for covering. The construction extends to larger m by adding fresh disjoint lists. For n=1,2 one can instead give all edges on both bouquets the same q-element palette, with two edges on the large bouquet. The small bouquet must use n different colors, leaving at most one color for the two other edges; the matching lower bound follows from m≥n or from Lemma 2.2 when m=1.

## Lower bound: a sharp rectangular matching-count lemma

In any obstructing q-list assignment every color occurs in at most two small-bouquet lists. Otherwise color three such edges with it and remaining edges greedily with fresh mutually distinct colors. Delete the n−2 used colors from the other lists, leaving at least three, and apply Lemma 2.2. For every injective choice on the small bouquet with image S of size n, at least two lists on the other bouquet must contain S; otherwise after deleting S all but at most one list retain two colors and Lemma 2.2 applies.

Fix a single large-bouquet list L. Count the injective choices using only colors of L. The n rows are small-bouquet edges and the n+1 columns are the colors in L, each with at most two incident rows. We prove that the maximal number of choices equals 2 for n=1, and
```
 K_n = 3·2^(n/2) for even n,
 K_n = 4·2^((n−1)/2) for odd n≥3.
```
Delete columns of degree zero. Model each other column by an edge between its two rows or a half-edge incident to its unique row. The components formed by full edges have at least as many columns as rows whenever a saturating choice exists. A balanced connected component is a tree with one half-edge or a unicyclic multigraph with no half-edges; it admits respectively one or two choices, by stripping leaves and orienting its remaining cycle (parallel edges allowed). Each factor two costs at least two vertices.

There is at most one surplus component. If it has h rows and h+1 columns, exactly one column is unused. Fix the unused column. Deleting it leaves at most two balanced components, yielding at most two choices except if it was a bridge separating two unicyclic components, which yields four. If any bridge of this form exists, the two cycles together use at least four distinct columns, none of which can be such a bridge. Hence at most h−3 designated unused columns give four choices. This bounds the number for h≥3 by 4h−4 (if there is no exceptional bridge, use 2(h+1)≤4h−4). For h=1,2 the bounds are 2,6 directly. For even h the resulting bound is at most 3·2^(h/2); for odd h it is at most 4·2^((h−1)/2). Multiplying by the balanced factors and accounting for remaining parity yields K_n. With no surplus component the bound follows immediately from the balanced factors. Equality examples: three parallel columns on two rows for the even seed, or two parallel columns on each edge of a three-row path for the odd seed; append disjoint two-row blocks with two parallel columns. This matching-count lemma is exact independently of the odd-list application.

Let D be the number of ordered injective choices over the full small-bouquet lists. Counting pairs (such a choice, large-bouquet list containing its image) gives m K_n≥2D. If the n rows choose independently and uniformly from their q colors, each shared color yields one collision event of probability 1/q². There are at most nq/2 such events. In particular D≥q^n(1−n/(2q)), giving an explicit lower bound for every n. A sharper asymptotic follows by finite Bonferroni: if μ is the sum of the collision probabilities, for every fixed j the j-th factorial moment of the collision count is μ^j+O_j(1/n) uniformly. Only pairs of events with disjoint row supports can jointly occur, since a shared row would have to pick two different colors (a color occurs on only two rows). Ordered tuples with an overlap account for O_j(nq²(nq)^(j−2)) terms for j≥2. Divide by q^(2j), use q=n+1, and observe that disjoint-row events are independent. Compare odd and even truncations, then increase the truncation order, using 0≤μ≤1/2. Uniformly D/q^n=e^(−μ)+o(1)≥e^(−1/2)−o(1). The upper bound has 2(1−1/q)^floor(n/2) P_n, proving the claimed constants.

## Status

This improves the known sufficient size by an exponential factor while showing the new size is within factors 3 and 4 asymptotically in the even and odd cases. No exact general threshold, general graph index theorem, or priority claim. Finite checks are independent of the all-orders proof.
