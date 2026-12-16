# Exact strong chromatic index with a path-and-cycle bipartite complement

Let G be a finite simple bipartite graph with two specified shores A,B, and set H=K(A,B)−G. Suppose H has maximum degree at most two. Enumerate all its connected components (including isolated vertices), with shore sizes (a_i,b_i). Then the exact minimum number of induced matchings partitioning E(G) is

```
sum_i internal(i) + sum_{i<j} max(a_i b_j, a_j b_i).
```

Here the internal terms are:
- Isolated vertex: 0.
- Missing path on 2m or 2m+1 vertices: m(m−1)/2.
- Missing cycle of length 2m: 0 for m=2, 1 for m=3, and ceil(m(m−2)/2) for m≥4.

This is an exact class formula, not a proof of the unrestricted Brualdi–Quinn Massey conjecture. The **decomposition** behind it is already [Lu–Feng, Theorem 2.3](https://arxiv.org/html/2612.09046v1), and their Equation (8) gives the complete-missing-component special case. We evaluate its internal and reciprocal terms for this family and give a broader criterion for the reciprocal terms.

## 1. Reciprocal blocks: exact product and a converse
Call a bipartite component balanced in measure if its edges support a joint distribution with each shore marginal uniform (the two shores need not have equal cardinalities). Let the missing components i,j have nonempty shores. Color classes of G cannot mix different unordered block pairs: an edge from A_i to B_j can have a partner only from A_j to B_i, because the two missing cross-edges must stay inside their missing components. Thus in a reciprocal pair each color holds at most two edges, one of each orientation, and the optimum is the block total minus the maximum compatibility matching, as in Lu–Feng.

If both missing components are balanced in measure, sample their missing edges independently. With endpoints (x_i,y_i),(x_j,y_j), the pair ((x_i,y_j),(x_j,y_i)) is compatible in G; the resulting two marginals are uniform on the respective reciprocal blocks. For a subset S of the smaller block L, its adjacency to R therefore satisfies |N(S)|/|R| ≥ |S|/|L|, so |N(S)| ≥ |S|. Hall's theorem pairs the entire smaller block, giving the displayed maximum. If a shore is empty the cross cost is immediate. Moreover, **if the two missing components have equal shore ratios, reciprocal saturation holds if and only if both are balanced in measure**: their two reciprocal blocks then have equal size, and a uniform random pair drawn from a perfect compatibility matching projects to the required coupling inside each missing component. The product criterion also applies, for example, to arbitrary nonempty biregular missing components, because uniform sampling of their edges suffices. For arbitrary connected components one cannot simply assert the maximum formula: take the 3×3 missing matrix with rows 100,100,111 against a complete 3×3 missing component. The first six reciprocal vertices have only three neighbors on the other side, and the maximum compatible matching is exactly six rather than nine (match one complete row in each of the three allowed groups); the cross cost is 12 rather than 9.

Every even-order path and cycle in H has a perfect missing-edge matching, yielding the desired uniform couple. On the odd-order path A_0−B_0−A_1−...−B_(m−1)−A_m with m≥1, give its two edges at B_i weights (m−i)/(m(m+1)) and (i+1)/(m(m+1)) respectively. The A marginals are exactly 1/(m+1) and B marginals 1/m, as required.

## 2. Internal paths
For a missing even-order path use rows and columns 0,…,m−1 and missing positions j=i and j=i+1 whenever present. The original-edge positions below the diagonal (j≤i−1) form a clique of conflicts: two such positions cannot have both cross positions missing, since each missing column must be at least its row index. Their number is m(m−1)/2. Pair every upper original position j≥i+2 with its transpose, which is an available lower position and gives an induced matching because both diagonal cross positions are missing. Color the residual lower edges singly.

For an odd-order path, use m+1 rows and m columns, missing at j=i and j=i−1. Original positions j≥i+1 and j≤i−2 occur equally often, m(m−1)/2 each; the upper set forms a clique of conflicts (both crossed missing positions would have columns at most their row indices). The map (i,j)→(j+1,i) bijects the upper to the lower positions and pairs compatible edges. Transpose the whole construction if the larger shore lies on the right. Isolated vertices have no internal edges.

## 3. Internal cycles
For a missing C_(2m), missing positions are j=i and j=i+1 modulo m. For m=2 there are no original edges, and for m=3 the original graph is itself an induced matching of size three. For m≥4 an induced matching of size three would force its six crossed nonedges to form a missing C_6. This is impossible in a single longer missing cycle, so every color holds at most two edges and the cost is at least ceil(m(m−2)/2).

At offset d=j−i modulo m in {2,…,m−1}, the map (i,j)→(j,i+1) yields a compatible edge at offset 1−d modulo m. For each distinct pair of offsets, pair all positions in one offset with their images in the other. The only possible leftover offset is d=(m+1)/2 for odd m, which is unchanged by the map. At that offset the map is an index shift by d; it is one cycle of length m since 2d=1 modulo m. Pair consecutive edges along it, leaving one singleton. This meets the lower bound. E.g. if H is t copies of C10, the total is (|E(G)|+t)/2, missing the naïve global half-rounding by floor(t/2).

## 4. Relation to the product bound and independent controls
With multiple nontrivial components the finite product bound here follows already from Lu–Feng. For a single path (before adding universal vertices), the product is (m−1)^2 for m≥1, at least the displayed value. For a single cycle the product is (m−2)^2, again at least the displayed value including m=2,3. Adding a universal vertex to one shore increases the exact color count by the opposite shore size. If there are universal vertices on both shores the degree product equals the number of cross pairs and trivially bounds the answer. If only one shore receives universal vertices, the new degree product is at least the old product plus that shore's added vertex count times the opposite shore size. Thus the product holds throughout, but the contribution of this pass is the **exact optimum**, not an improvement to the public unrestricted bound.

[Verification code](verification.mjs), Node.js, no dependencies: literal exhaustive induced-matching cover on 1,616 eligible binary matrices out of 5,050 small inputs; independent explicit colorings checked on 1,250 larger graphs (206,246 distinct edges colored, allowing overlap between different graphs), 29 isolated component controls; 573 profile product checks up to missing matching number six with no isolated vertices. The exact reciprocal failure outside the uniform criterion is separately checked by augmentation; 1,002,000 exact marginal numerators verified. The all-size theorem uses the proofs above, not a search cutoff.
