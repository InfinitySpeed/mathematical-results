# Ordinary mutual visibility in Fibonacci cubes: dimension seven and a uniform bound

For Γ_d, the induced graph on binary length-d words without consecutive 1s, let μ_d be the maximum size of a set whose own pairs admit shortest paths avoiding its other members.

* **μ₇=17**, with exactly two optimal sets on the labeled graph.
* **26≤μ₈≤27**; 27 remains unresolved.
* **μ_d≤F_d+F_{d−2}−F_{d−5} for every d≥7** (F₀=0,F₁=1). This strictly improves the published Table 2 bound at every dimension d≥7, by a limiting 6.53% relative to its upper bound. This is not a formula for the true optimum.

[Cicerone et al., §4.3, Lemma 3 and Table 2](https://doi.org/10.1016/j.amc.2024.129216) is the comparator: exact up to d=6 and the upper bound F_d+F_{d−2} in larger dimensions. Their exact small values and convex recurrence are credited.

## Proof and reproducibility

Distances equal Hamming distances because one may remove the surplus 1s before adding the target 1s. Hence fixing any coordinates gives a convex face: a shortest path never changes a coordinate which agrees at both ends. In particular splitting by prefixes 0 and 10 (or reflected suffixes) produces convex Γ_{d−1} and Γ_{d−2}. All candidate sets of size k are obtained by gluing an ordinary visibility set of size i from the first face and one of size k−i from the second. For endpoints in the same face, visibility in that face persists because other-face selections cannot enter any shortest path. For cross endpoints, search only shortest-path arcs, which reduce Hamming distance to destination by one at every step, discarding selected internal vertices. This proves correctness and completeness of the exhaustive join; no distance-two-only hypothesis is needed. The replay starts by direct subset enumeration at dimension up to two, then independently evaluates joins by forward depth-first traversal with first-coordinate splits and breadth-first traversal with last-coordinate splits.

At d=7 both methods check 15 unions of size 19 and 1,112 unions of size 18, all invalid. At size 17 they check 28,220 unions and return the same two labeled sets. At d=8, the exact upper bounds in dimensions 7 and 6 leave 30 candidate unions of size 28 (two times fifteen); none passes. A bounded attempt at size 27 did not complete and does not justify an exclusion. The independent all-edge BFS removes the other selected vertices and compares against unblocked distance on 136 pairs in each optimum of Γ₇ and 325 pairs in the displayed Γ₈ witness. The greedy search that generated the witness is included separately and is not used in the upper certificates.

Finally μ_d≤μ_{d−1}+μ_{d−2} by convexity. The claimed Fibonacci expression solves that recurrence with values 17,27 at d=7,8, so induction gives the uniform bound. The two sequences differ by F_{d−5}. This is a relative reduction in the upper bound, not a percent of the open problem solved.

[Public baseline](STATE-OF-THE-ART.md) · [Test ledger](hypotheses.csv) · [Four rounds](iterations/rounds.md) · [Exact Node.js replay](verification/replay.js) · [Witness generator](verification/greedy.js).
