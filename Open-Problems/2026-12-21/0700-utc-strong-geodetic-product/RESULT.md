# Exact strong geodetic number for the prism-counterexample construction

## Results

Gledel–Iršič–Klavžar, [Theorem 7.1](https://arxiv.org/html/1803.11423#S7), give the upper bound kn+1 for their graph product. In fact **sg(G_{k,n} □ K_n)=kn** for every k≥4, n≥2, and the unique minimum terminal set is all kn original-hub copies. This improves the published upper bound by one and proves the matching lower bound; the earlier counterexample to prism monotonicity is not new.

More generally, start with k≥3 independent hubs x_1,…,x_k. For each unordered pair ij put r_ij≥0 private vertices adjacent to those two hubs, and add one universal vertex u. Write B for this base graph. Let H be the graph on the hubs with edge ij if r_ij≥n. Suppose every connected component of H contains a cycle. Put

- a=2n−1 for even n, a=2n−2 for odd n;
- E=Σ_ij max(r_ij−a,0);
- d=1 if all r_ij=a and either n is even or n>k(k−1); otherwise d=0.

Then **sg(B □ K_n)=kn+E+d**, for every integer n≥2.

## 1. The directed cell model and its exact capacity

A strong geodetic set fixes at most one chosen shortest path per unordered terminal pair. It is harmless to fill in unused pairs after constructing a cover. Cartesian product distances add, so projection onto each factor is a shortest walk with repetitions deleted. When both terminals project to x_i,x_j, with layers p,q, call the pair cell (p,q) using the fixed hub order i<j. Its path may traverse one private vertex of ij, and then can cover that private vertex in layers p and q simultaneously by taking the vertical step there. If p=q, it covers just that layer. The same cell may alternatively traverse u, but not both a private vertex and u.

An edge cover of the n layers by cells is a set whose cells' endpoint layers together cover all layers. Interpret the n^2 cells as two oriented copies of every off-diagonal edge and one loop at each layer. We can make exactly a disjoint edge covers. If n is even, total layer-incidence capacity is 2n^2−n, hence at most 2n−1 covers. Factor K_n into n−1 perfect matchings (round-robin on n−1 finite residues plus infinity), take each matching in each orientation, and add the diagonal loops as one cover. Every cell is used. If n is odd, each cover uses at least (n+1)/2 cells, so at most floor(2n^2/(n+1))=2n−2 covers. Here is a construction leaving exactly one spare off-diagonal cell, with any prescribed distinct endpoint layers by relabeling:

- The n round-robin near-perfect matchings of K_n on the residues modulo n are N_t={{t−j,t+j}:1≤j≤(n−1)/2}; N_t misses t. Each unordered edge has a unique midpoint.
- Keep all n in the first copy and add loop t to N_t. In the second copy omit N_0,N_1. Each of the remaining n−2 matchings needs one extra edge incident to its missed layer t not in {0,1}.
- The union of N_0 and N_1 consists of a path from 0 to 1 (the only degree-one vertices) and possibly cycles. Assign the interior vertices of the path distinct predecessor edges along that path; assign every cycle vertex its outgoing edge in a cyclical orientation. This assigns all n−2 requested layers distinct edges, leaving exactly one off-diagonal edge unused. The second-copy matchings become covers, and together the two copies give 2n−2 disjoint covers. The unused cell can be relabeled with either desired direction.

## 2. Lower bound including deficient terminal choices

Let b_i be the number of chosen copies of x_i and h_i=n−b_i. If a private base vertex has no terminal copies, the only way to visit any of its copies is through a shortest projected path with endpoints x_i,x_j. Its base neighbors are x_i,x_j,u, and pairs involving u are adjacent, so u cannot be one endpoint of a shortest two-edge projected path through that private vertex. Therefore its n copies require one dedicated layer edge cover in the cell model. In particular there are at most a wholly unselected private base vertices of type ij, and at least (r_ij−a)_+ selected private base vertices. Each requires at least one terminal.

If h_i>0, take a layer missing x_i as a terminal. Every cell covering a private vertex at this layer then has to end at x_j in that layer, and there are at most b_i such cells (possibly zero). The analogous bound applies if h_j>0. Hence on an edge ij of H with a deficient end, the number of wholly unselected private vertices is at most min(b_i,b_j); at least (r_ij−a)_+ + max(h_i,h_j) distinct private base vertices then have terminals. On H edges without deficiencies the same inequality follows from the capacity a. On other edges retain (r_ij−a)_+.

In each component of H choose a spanning unicyclic subgraph, orient its cycle and orient each branch outward. Each hub is assigned a distinct incoming heavy edge. Summing its max(h_i,h_j) lower bound pays for every missing hub terminal. Thus the total number of terminals is at least kn+E. If all r_ij=a, any deficiency gives a strict surplus: on an assigned edge of a deficient hub the difference over the baseline includes a−n>0. Consequently a putative kn solution in that case must use exactly all hubs. In the original equal r_ij=n construction, summing max(h_i,h_j) over all pairs instead gives at least (k−1)/2 times Σ h_i, strictly more than Σ h_i when any hub is deficient and k≥4. This proves original-case uniqueness.

With all r_ij=a and only hub terminals, if n is even every pair must use every cell for its private vertices to meet the layer-incidence capacity, so u is uncovered. If n is odd, there can be at most one spare cell per pair, since a(n+1)/2=n^2−1. A spare cell covers at most two u-layers. Thus n>2 binom(k,2) forces one more terminal.

## 3. Constructions attaining the bounds

Select all hub copies. Within each ij, assign distinct layer edge covers from Section 1 to min(r_ij,a) private vertices. Select the layer-0 copy of each excess private vertex. For each other layer l, use the pair of that private terminal and x_i at l, taking the vertical step first. This covers the excess vertex at l and uses no hub-hub cell.

- If any excess private vertex was selected, use its pairs with a third hub x_h (h distinct from i,j) in each layer. The horizontal projection can pass through u, and when necessary the vertical step can occur at u. These pairs are distinct from the ones used for excess copies.
- If there is no excess but some r_ij<a, use an unused layer edge cover for u in that pair.
- If all r_ij=a and n is odd with n≤2 binom(k,2), choose the one spare cell in each pair by independent relabeling, so their endpoints cover all n layers. Route those cells through u.
- In the remaining saturated cases, select (u,0) and pair it with the first hub in each other layer, taking the vertical step first.

Each path is shortest by distance addition. Within a pair ij no cell is reused; paths involving private or universal terminals have distinct endpoint pairs by construction. This proves the claimed formula.

## Limits

The hypothesis on H is sufficient, not claimed necessary; for instance with r_ij=0 the base is a star, and the formula with kn does not apply. This proof assumes the second factor is K_n. For general factors, internal layer changes can visit more than two layers and the cell model is not valid. No claim is made about a general optimum across all prism counterexamples or about priority beyond the literature gate.
