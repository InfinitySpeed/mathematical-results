# Finite planar unit-distance bounds through 51 points

**Updated comparison:** this note compares with deletion and the global common-neighbor count only. The [finite crossing and sampling table](../../results/geometry/discrete-geometry/unit-distance/finite-exact-sampling/README.md) explicitly includes the published Proposition 12 and newer crossing inequalities, and supersedes some endpoints, including 40, 50 and 51.

Let u(n) be the largest number of unit distances among n distinct planar
points. Starting from the [published computer-assisted bound u(24) ≤ 68](https://artwaste.land/strata/the-sixty-ninth-distance/)
and [our previous argument through 30 points](../../results/geometry/discrete-geometry/unit-distance/finite-27-to-30.md),
repeated undirected degree and common-neighbor counts give for example
u(33) ≤ 120, u(40) ≤ 170, u(50) ≤ 257, and u(51) ≤ 266.
These statements inherit that cited 24-point premise; no new replay of
the full 24-point enumeration is claimed. They do not determine exact
values or improve any asymptotic exponent.

The table compares with two explicitly defined baselines, not with a claim
that either baseline was independently published at all those sizes.
The first applies the deletion bound from the public 24-point result. The
second applies deletion only, starting from the previous 30-point bound
of 101 in this repository. The table also includes the elementary global common-neighbor bound,
obtained by applying the same pair count and convexity on all vertices.
For 50 points, the global count gives 260, compared with 257 here.
The table stops at 51 because it does not claim an improvement over
the global bound at larger sizes.

## Proof of the recurrence

For a putative graph on n vertices with m edges, let U(j) be an already
proved upper bound on u(j). Single-vertex deletion gives minimum degree
at least d = m − U(n−1), and the sum of degrees is 2m. Therefore if d ≥ 1,
at least ℓ = n − (2m − nd) vertices have degree exactly d. When ℓ ≥ 2,
choose any ℓ of them to form L and let H be its complement.

For any s between 2 and ℓ with n−s ≥ 24, deleting an s-subset of L leaves
m − sd + e(S) edges. Thus every such subset spans at most
q = U(n−s) − m + sd edges. A negative q rules out the graph.
Otherwise the average over the subsets bounds e(L) by
floor(q binom(ℓ,2) / binom(s,2)). Also, if q < s−1, no vertex in L can
have more than q neighbors in L: a vertex with at least q+1
neighbors would provide q+1 edges within some s-subset. Combining the
most restrictive of each kind with the degree sum yields a lower bound
M on the number of edges between L and H.

The total degree in H is 2m − ℓd, so M cannot exceed it.
Each pair of vertices of H has at most two common neighbors from L:
the intersection of two distinct unit circles has size at most two.
If the degrees from L into H sum to at least M, the sum of their
binomial coefficients is minimized by taking the degrees as equal as
possible with total M. With M = ℓr+k, that sum is at least
(ℓ−k) binom(r,2) + k binom(r+1,2), which cannot exceed
2 binom(n−ℓ,2). All these tests use exact integers.

Starting at the ordinary deletion upper bound floor(n U(n−1)/(n−2)),
try m in descending order. Each failed test certifies that specific m
is impossible. Stop at the first unexcluded m and use it as U(n).
The retained m need not be feasible. This procedure is induction,
not an assumption that all smaller bounds are attained.

Examples and all 21 endpoints are in [the replay](../../results/geometry/discrete-geometry/unit-distance/finite-31-to-51/replay.txt). Recompute
with `python3 bounds.py`.
