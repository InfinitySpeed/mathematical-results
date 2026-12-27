# The nine-path burning threshold is 78

[Public-baseline audit](PRIOR-ART-AUDIT.md).

Let L_9 be the least L such that every forest with nine path components of order at least L and a total of m² vertices is m-burnable. **Theorem (computer-assisted): L_9=78.** This settles the specific threshold for nine paths, not the general Tan–Teh conjectures for arbitrary numbers of paths, nor the stronger claim that their counting obstruction is the only one at minimum 68 for nine paths. See the [dated literature baseline](README.md). The same guarantee gives burning in at most ceil(sqrt(N)) rounds at non-square total N by padding one path to the next square: restriction to the original path forest does not increase covering radii, since centers can be projected to its subpaths.

## Lower bound 78

At m=29 take five paths of order 77 and four of order 114; their sum is 841=29². A burn in 29 rounds would partition the deck 1,3,…,57 into groups of those sizes. Each 77 group has odd cardinality and needs at least three pieces (a single piece is at most 57); each 114 group has even cardinality and needs at least four (the largest pair is 57+55=112). This would require at least 31 pieces, more than the 29 available. This is the extremal counting family from Tan and Teh's theorem, not a new lower-bound method.

## Upper bound: only ten finite layers

For paths of total m², burning in m rounds is equivalent to partitioning 1,3,…,2m−1 into nine groups of the required sums. A burn cannot exceed any of those individual ball capacities. Equality in the total forces disjoint full-size intervals. Conversely tile each path with blocks of the chosen sizes, ignite the centers at their corresponding rounds, and observe that an earlier center cannot reach a later center before its ignition: within a path their distance is at least the sum of the two final radii plus one.

If one path has order at least 78+2m−1, remove an end interval of length 2m−1. The remainder still has nine paths of lengths at least 78 and total (m−1)². A cover of the remainder extends by adding back the interval as the largest odd piece. Thus any least-round counterexample has longest path at most 2m+76. For all m≥37, m²>9(2m+76), so no capped case occurs. For m≤26, there cannot be nine paths each of order at least 78. It remains to check 27≤m≤36.

| m | Longest allowed after the reduction | Sorted tuples checked | Failed or undecided |
|---:|---:|---:|---:|
|27|130|1,845|0|
|28|132|904,956|0|
|29|134|24,738,265|0|
|30|136|163,334,059|0|
|31|138|388,882,334|0|
|32|140|389,423,593|0|
|33|142|169,428,167|0|
|34|144|29,547,867|0|
|35|146|1,544,620|0|
|36|148|7,657|0|
|**Total**||**1,167,813,363**|**0**|

## What the proof generator actually verifies

A recursive generator lists each nondecreasing nine-tuple exactly once. For the next x, with residual total S and r bins remaining, it takes all x from max(previous x, S−(r−1)H) to floor(S/r) (also capped at H). An independent generating-function recurrence counts these same tuples; the census agrees with the published project totals. The generator verifies each tuple by one of two positive certificates:

1. Nine pairwise disjoint masks whose union is the full deck and whose individual sums equal the desired path lengths. The verifier checks the masks by literal set bits and recomputes all nine sums. Search can branch either on the currently largest available piece or on the bin with the shortest mask list. It can reuse valid fixed bins from the previous tuple, but a failed warm start falls back to fresh search. If the short search hits its cap, a separate exact search first fixes the individual bin cardinalities and then branches on the bin with fewest compatible masks. A cap cannot be counted as success.
2. With the first seven bins unchanged, reuse the verified allocation to those bins. For the last two bins, the remaining mask has their required combined total. The exact Boolean subset-sum update D←D ∪ (D+w) for each remaining piece computes every possible sum of the next-to-last bin. A queried total in D completes the next-to-last bin, and its complement completes the last. Reuse across distinct earlier allocations takes the union of certified suffix totals. The engine verifies the allocation and total before using the bitset. Required queried sums are below 256, so bitset truncation discards no needed state.

Reproduce with `bash verification/run-all.sh 2` from this folder. Mode 1 uses the alternate branching order. `verification/exact.cpp` uses cardinality-first branching from the outset; it independently verified all 12,000 ranked controls (1,200 in each capped layer). See [full machine output](verification/run-output.txt), [baseline](README.md), and the [research ledger](hypotheses.md). Solving the layer problem does not settle the stronger possible sufficient criterion or the corresponding thresholds for ten or more paths.

## Supplemental fixed-total thresholds

This argument also gives T(25)=70, T(26)=72, T(27)=74, T(28)=76, T(29)=78 and T(30)=78, where T(m) is the corresponding threshold when m is fixed. At m=25,26,27 the counting criterion is sufficient throughout minimum 68: all 92, 195,478 and 9,467,843 rows passing it respectively were certified.

Exact negative controls for each fixed total:


Let F_m(t)=t(2m−t), the sum of the largest t odd pieces, and B_m(x) be the least t of the parity of x with F_m(t)≥x (Tan and Teh, Definition 2.3). The following sorted path lengths have squared total and Σ B_m(x)>m.

| m | Failed lengths (x^k means k copies) | Σ B_m |
|---:|---|---:|
|25|69^8, 73|27|
|26|71^8, 108|28|
|27|73^7, 106, 112|29|
|28|75^6, 110, 110, 114|30|
|29|77^5, 114^4|31|
|30|77^4, 118^4, 120|32|


The complete supplemental runs are in the machine output. The largest minimum of a counting obstruction can be computed independently by exact-capacity bitset classification, as in the census script.

## Credit for the finite reduction

[Eight Streets on Fire](https://wolframcollatzmahler.com/eightstreets/index.html) already identified the prediction 78, the capped layers 27–36, and the total of 1,167,813,363 capped cases. The new computational step is the completed positive census giving the upper bound. The lower bound is the Tan–Teh obstruction discussed above.

