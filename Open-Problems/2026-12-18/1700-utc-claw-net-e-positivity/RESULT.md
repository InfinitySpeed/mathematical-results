# Exact verification through 12 vertices and a coefficient reduction

**Finite theorem.** Every claw- and net-free graph on at most 12 vertices has an elementary-positive chromatic symmetric function. In particular the published verification through nine vertices extends by three orders in the sources checked. This does not resolve the arbitrary-order conjecture of Foley–Hoàng–Merkel.

| Order | Connected candidates (up to isomorphism) | With any negative elementary coefficient |
|---|---:|---:|
| 9 | 3,932 | 0 |
| 10 | 22,386 | 0 |
| 11 | 158,791 | 0 |
| 12 | 1,570,272 | 0 |

The orders 10–12 contribute 1,751,449 connected candidates. The known ≤9 theorem covers the smaller orders. Since the symmetric function of a disjoint union is the product, the connected check suffices. The order-12 graph6 shards have counts 299129, 198712, 127064, 204266, 183638, 223599, 186072, 147792 under the incremental prepruner; the globally sorted lists from the two prepruners and the independent degree-pattern pruner match byte-for-byte, with 1,570,272 distinct lines and SHA-256 df8a6d1dcdb8176933bb626d8f1ee7e40e62819f0c64b5f3cdcbc37953f193a6. The number of connected input graphs at order 10 before filtering is 11,716,571, matching [McKay's catalogue](https://users.cecs.anu.edu.au/~bdm/data/graphs.html).

## Exhaustive exact method

Generate connected simple graphs with [nauty 2.9.3 geng](https://pallini.di.uniroma1.it/). For the degree-pattern pruner, an induced net is exactly a six-set with degrees 3,3,3,1,1,1: the three degree-three vertices need nine incidences, at most six internal, hence use all three leaf incidences and form a triangle. The alternative pruner checks each triangle for three mutually nonadjacent private leaves. The one-new-vertex variant checks only obstructions containing the new vertex, safe because geng's construction extends induced subgraphs and every prefix has already passed the hereditary test. It handles both roles of a new vertex (center/leaf, triangle/leaf). At orders 9–11 the three generators agree, and at 9–10 their counts agree with filtering all connected graphs without generator pruning. The fast/nonincremental, incremental and degree-pattern approaches cross-check the complete order-12 graph lists.

For each graph, enumerate stable set partitions into unordered blocks by choosing the block of the least remaining vertex. The monomial coefficient for type μ is their count times the product of factorials of equal-part multiplicities, since assigning the fixed distinct colors to equal-sized blocks is the only ambiguity. For each elementary product e_λ the coefficient in m_μ is the count of 0–1 matrices with row sums λ and column sums μ. This follows by choosing variables in each factor. Nonzero terms are dominated by λ′: the sum of the first k column sums is at most the sum of min(k, λ_i). At μ=λ′ there is precisely one matrix, since every one of these bounds is tight and each row occupies the first λ_i columns. Thus reverse lexicographic μ-order is unitriangular, and forward residual elimination computes all coefficients exactly. Signed subtraction and multiplication in the elimination have overflow checks. No independence-number theorem was needed to skip any candidate in the final pass.

Independent checks use Stanley’s spanning-subgraph power-sum expansion instead, aggregated by connected components and converted with Newton identities (36 whole vectors per order 9–12), and direct weighted-coloring values at three palette sizes (480 per selected order). See [replay.sh](verification/replay.sh).

## All-order structural reduction

Write c_λ(G) for the coefficient of e_λ. Let a be the independence number of a nonempty G, and define D_j F = [t^j]F(X+t) where t is one extra color. From the proper-coloring definition,
\[
 D_j X_G = \sum_{\substack{I\text{ independent}\\|I|=j}} X_{G-I}.
\]
Also \(e_m(X+t)=e_m(X)+te_{m-1}(X)\), with \(e_0=1\). Among elementary products of a fixed length r, taking t^r simply subtracts one from each of the r parts (and drops zeros). This is injective when r is fixed. In particular no terms of length greater than a occur: otherwise apply D_r with r the longest length present, contradicting D_r X_G=0. This vanishing is already [Sagan–Tom, Lemma 2.2](https://users.math.msu.edu/users/bsagan/Papers/Old/csfcb.pdf#page=3). At top length exactly a, for every λ of that length, the resulting exact formula is
\[
 c_\lambda(G)=\sum_{\substack{I\text{ independent}\\|I|=a}}
 c_{(\lambda_1-1,\ldots,\lambda_a-1)_{>0}}(G-I).
\]
This identity is a direct consequence of one-color specialization; no priority is claimed for the operation. It yields the following consequences:

1. In every hereditary graph class, a smallest non-e-positive graph has no negative coefficients at its maximum possible number of parts; by [Kravitz’s hook theorem](https://link.springer.com/article/10.1007/s00026-026-00855-5), a negative coefficient in that graph also has at least two parts greater than one. For a hereditary class with α≤3 it consequently suffices to prove the two-part coefficients are nonnegative throughout the class. At α≤2 the standard positivity theorem already settles this; at α=3 the remaining two-part inequalities are not asserted here.
2. For claw- and net-free graphs on at most 15 vertices the maximum-length elementary coefficients are nonnegative: use the finite theorem on G−I when a≥3 and the known α≤2 theorem otherwise. This does not certify full positivity at orders 13–15.
3. A smallest counterexample to Foley–Hoàng–Merkel is connected and its complement is connected: if there is a nontrivial graph join, a stable triple on one side together with a vertex on the other is an induced claw. Therefore a claw-free nontrivial join has independence number at most two and is already e-positive.
4. A claw-free graph with a stable set of size a≥3 satisfies \(\delta a\le2(n-a)\), by counting the crossing edges. This density restriction alone is not a proof. At \(n=3t+3,\delta=2t\) with a stable triple, all stable triples attain the counting equality, so the complement is prismatic in the sense of [Chudnovsky–Seymour](https://web.math.princeton.edu/~pds/papers/claws1/claws1.pdf#page=3). The known structural name is attributed, not presented as a new classification.

## Boundary of the scope

The stronger one-way claim “each individual e-positive graph is net-free” is false, even for connected claw-free graphs. As an explicit control, the order-seven graph6 FCpdO contains an induced net after vertex 5 is deleted; its expansion is \(4e_{322}+8e_{331}+12e_{421}+16e_{43}+44e_{52}+40e_{61}+56e_7\). This is not a counterexample to the strongly e-positive characterization: that induced net is not e-positive. See hypothesis ledger for exploratory tests and deferred directions. No journal, contact, or general resolution claim accompanies this result.
