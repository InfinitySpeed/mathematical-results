# Prescribed simple-path ends through cut vertices

**Result.** For any finite simple graph whose blocks are edges, cycles, or unions of three or more internally vertex-disjoint paths between the same two poles, a parity-compatible endpoint profile is realizable by an edge partition into nonempty simple paths **if and only if** it passes the rooted cuts below. This includes every cactus and arbitrary block trees of multi-theta graphs. The actual gluing theorem applies to any blocks on which those cuts are sufficient, not just this list.

This is a sufficient structural class, not a resolution on arbitrary graphs. [Williams's exact counterexamples](https://gallaiatlas.com/papers/endpoint-complexity/) still rule out general sufficiency. The known unconstrained cactus Gallai ceiling is not a contribution. The dated literature gate distinguishes the prescribed and unconstrained problems and records the sources checked; this is not a priority claim.

## 1. Definitions and necessity

Let b(v) be a nonnegative integer at most d(v) and congruent to d(v) modulo 2. A realization uses each edge exactly once and has exactly b(v) path ends at v. For every set U and every v in U, the inequality is

```
d(v) + b(v) <= sum_{u in U} b(u) + |delta(U)|.
```

Cut paths through v at v and follow the d(v) incident arms toward their other endpoints. Count each arm by its first distinct exit edge from U or by its end in U other than at v. This gives d(v) <= |delta(U)| + b(U) - b(v).

## 2. Explicit split at an arbitrary articulation

Partition the graph into connected slices meeting only at w, with no cross edges elsewhere; e.g., one slice for each component after w is removed. Let d_i be the degree at w in slice i and D = sum d_i. Keep all requested endpoint counts away from w. Ask for the following local number in slice i:

```
b_i(w) = min(d_i, b(w) + D - d_i).
```

If the global profile passes all rooted cuts, **each** resulting local profile also passes all rooted cuts. Bounds and parity hold because b(w) has parity D. For a local set U avoiding w, the global cut is unchanged. For root w and U containing w, the local requirement is independent of the requested count at w; the extra D-d_i edges in the global cut exactly cancel the extra root degree. For root v different from w and U containing w, the original global cut on U gives the local inequality with b(w)+D-d_i at w. The global cut on U without w gives the local inequality with d_i at w, because removing w raises the slice cut size by at most d_i. Both bounds together give the displayed minimum.

Write e_i=b_i(w). To join local paths at w while leaving exactly b(w) ends, match ends from distinct slices. In general with S=sum e_i this is possible exactly when

```
b(w) <= S,  S-b(w) is even,  and  2*max(e_i) <= S+b(w).
```

For sufficiency, add b(w) dummy ends in one additional group; pair all ends across groups and delete dummy pairs. A complete multipartite graph on an even number of objects has a perfect matching exactly when no group exceeds half the total: place groups contiguously on a circle and pair antipodal positions. Necessity follows by counting pairs and unmatched ends. For the displayed split, either no group is cut back, S=D, or exactly one group is cut back to (D-d_i)+b(w), in which case S=2(D-d_i)+b(w) and that group is largest. The gluing conditions follow.

Each joined path uses at most two slices at this articulation. It cannot revisit w or another vertex; local paths are simple and the slices otherwise have disjoint vertices. Repeated splitting therefore proves closure of cut sufficiency under articulation joins. For arbitrary blocks, independently of any rooted-cut assumption, local realizable profiles and the same grouping conditions give an exact blockwise transfer criterion. Necessity follows since a simple path cannot leave a block and re-enter it without repeating a cut vertex or creating a cycle of the block-cut incidence tree.

## 3. Exact local blocks

* **Edge:** both endpoint counts are 1.
* **Cycle:** each count is 0 or 2, and at least two distinct vertices must have count 2. Those vertices cut the cycle into simple paths. With zero or one the cyclic traversal cannot be partitioned as requested. The rooted cut with U equal to the whole cycle and v arbitrary forces the same condition.
* **Multi-theta with r >= 3 branches:** internal degrees are two. Let h count the branches with at least one internal vertex requesting two ends. If s,t are the two poles, realization is equivalent to

```
2*h + min(b(s), b(t)) >= r.
```

Necessity follows from the rooted cuts with U containing both poles and exactly the interiors of unmarked branches: the cut has 2h edges and b(U)=b(s)+b(t). For sufficiency, split each branch at the marked interiors. At each pole form local pairs between branches, leaving the requisite number of ends. Treat all unmarked branches as a group, each marked branch as a singleton, and the b(pole) dummy ends as one group. The criterion makes the largest group at most half the total and permits a matching with no pairing of two unmarked branches.

At most one type of potential repeated-vertex defect remains: the same unmarked branch and the same singly marked branch are paired together at both poles. Indeed every simple cycle in a multi-theta consists of two complete branches. Two internal breaks are enough regardless of what the poles do; zero internal breaks are handled by prohibiting the pair at both poles; one internal break requires also a pole break. A trail with a repeated vertex contains a contiguous simple cycle and would require that all but at most one position on that cycle be unbroken.

Remove the remaining defect by relabeling second-pole partners among unmarked branches if there are at least two. The demands for unmarked partners of singly marked branches each forbid at most one label, and the forbidden labels are distinct. Such a partial injection extends to an assignment: a singleton has an allowed label and any two or more demands have full union of allowed labels (Hall), or extend the conflicting correspondences to a permutation and cyclically shift its image. Other partners can use leftover labels. If there is exactly one unmarked branch but at least two singly marked branches, relabel singly marked branches by the same reasoning. If both counts are one, there is at least one additional, multiply marked branch because r>=3. Forbid the one risky pair at both poles by grouping its two labels together; group size two fits since r+b(pole) is even and at least four. If either count is zero the defect is absent. The resulting transitions yield simple paths with exactly the requested ends.

If a graph is itself a cactus, the formula simplifies: every cycle must have at least two vertices that are either branching (degree at least three) or request two ends. At every branching vertex the incident cycle edge-pairs are disjoint groups of size two; the dummy matching breaks all of them simultaneously. A degree-two cycle vertex breaks precisely when it requests two ends. Thus the condition is also sufficient directly.

## 4. Verification

`verification/verify.py` enumerates all simple paths and recursively partitions remaining edges, independently of transition and cut proofs. It checks all connected unlabeled graphs of orders 2–7 with at most ten edges from nauty geng (474 graphs), including 102 cacti (4,291 complete profiles) and 19 multi-theta graphs (2,728 complete profiles). On 345 composite graphs, direct and block-transfer profile sets agree, including 26,600 realizable profiles counted with graph multiplicity. On the 100 noncactus composite graphs in the mixed class, every one of 9,052 profiles agrees with the rooted-cut answer. These classes overlap where indicated; the figures are not a sum of distinct graph profiles.

`verification/more.py` uses a separate literal transition-system path trace for 400 multi-theta trials with 3–7 branches, including direct branches and multiple marks; 382 realizable. On all articulation choices of the small graphs, it checks 5,076 sampled profiles, with 4,705 cut-feasible originals giving 10,380 individually checked cut-feasible slices. It enumerates the actual cut inequalities, not merely the endpoint parity tests.

The direct recursive oracle covers the finite experiment only. The proofs above are not dimension-limited. No general Gallai bound, global cut-sufficiency claim, or priority claim.
