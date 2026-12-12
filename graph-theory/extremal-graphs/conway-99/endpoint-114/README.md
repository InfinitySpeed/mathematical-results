# Further restrictions at the 114-grid endpoint

**Historical endpoint.** [The direct spectral proof](../BOUND-112.md) now gives a global bound of 112, so the 114 endpoint below is ruled out. The original experimental records are preserved.

**Result.** If a Conway 99-graph has 114 induced rook grids, it has at most **two standard points**, at most **eleven points on no red line**, and **no core grid**. More generally, a graph with a core has at most **112 grids**. The unrestricted upper bound remains 114. A surviving integer count profile is included; it is not a Conway graph or a construction.

A point is standard if its axis graph consists of the union of two full stars. A red line is a triangle in six grids, and a core is a grid with at least two red lines in each direction. We use the [114-bound witness loss and local accounting](../BOUND-114.md), the [global mixed-grid restrictions](../bound-117/README.md), and the [typed incidence model](../bound-118/README.md).

## Red-free neighbors and a residual charge

Say that a grid has a red row and column through a **standard** point p, and at least four red lines in total. Every exterior neighbor x of p has zero red axes. Indeed, the line containing px has degree two since p is standard. Its two grids contain respectively the row and column through p. Their perpendicular lines U and V through x are distinct by the grid-intersection rule. If x had a red line it would be U or V, since it must pair with the line containing px. It would then force a grid Q on U,V. The grid Q meets the two grids through px exactly in U and V, respectively, and so misses the row and column through p in the original grid. Any other point of the original grid has a neighbor on that row, which already has its matching neighbor in U. Perfect domination rules out this final intersection with Q. The matching to Q transports the two lines through p. Every red line maps to a line or an independent triple; the latter cannot be disjoint from a transported parallel line. So all the red lines in both directions transport. At least four extending transported lines contradict the prior at-most-three rule.

In type 22 or 23, all red/red points are standard; they have disjoint exterior neighborhoods relative to their grid. This forces at least 40 or 60 zero-red points respectively (90 in type 33).

Let Z be the number of zero-red points. In the local payment inequality of the 114-bound proof, the term 4 at each zero-red point can be retained **after** paying 5/2 per covering edge. Indeed its axis graph has maximum degree at most four. If it has just one covering edge then e≤7 and R≥6. If it has multiple covering edges it is a star, a triangle, or a star plus one leaf-edge, so e≤5, q≤4 and R≥15. If it has no covering edge it makes no payment. Thus the original global accounting gives
[
 63g le 7227+C-4Z,
]
where C=0 without a core and C≤36 otherwise (the unadjusted cost 4ac of a single core). In particular any core implies g≤floor((7227+36−160)/63)=112. At g=114 there is no core and Z≤11.

If a type-13 grid has a standard red/red point, there are at least ten zero-red exterior neighbors, hence at most one such standard point in this grid. Two distinct type-13 grids cannot coexist with such a standard point: they are disjoint by the prior mixed-grid rule, but the point's neighbor in the other grid would have to be zero-red, whereas every point of a type-13 grid lies on a red line. This supplies the final three-way split by number of type-13 grids and whether any has a standard red/red point.

## Distinct-root capacities in mixed grids

A red/nonred position on a rich red line (one of at least two parallel red lines, in a mixed grid) is an exclusive occurrence by the earlier mixed-grid result. At this position both off-position directions have red lines. Therefore the root has exactly one red axis and its grid is a covering edge of the local axis graph. Let d be the nonred line degree at the position. For every subset of d in {1,2,3,4}, count such marked slots over the grid profiles and bound by the number of roots with at least one covering edge of one of those degree pairs (d,6), not by the sum of all eligible edges. These 15 inequalities keep each eligible root's capacity at one, even if its local axis graph contains several eligible covering edges.

## Exact certificates

Let b be the number of nonstandard points. The existing typed model is relaxed by dropping maximum-degree-specific rows; we add the 114-bound witness loss, the distinct-root capacities and then the red-free consequences. For the existing mixed-grid trichotomy we certify the following, in order:

- **266** rational contradictions through b=92 with at most one mixed grid, and through b=87 in each of the other branches.
- **4** rational contradictions at the two integral splits for b=88 in the other branches.
- **27** further rational contradictions and **5** integer-tree leaves, excluding b=89 through 95 after applying the red-free rule.
- At b=96, **5** rational contradictions and **3** integer-tree leaves, using the final split for type-13 grids.

The b=0 case is impossible by the grid-incidence sum. Every certificate checks a nonnegative linear combination whose coefficients on count variables are all nonnegative but whose right side is negative. Integer-tree nodes partition the values of an integer sum into two complementary half-lines. Thus b≥97. The certificate verifier uses no floating-point arithmetic and no optimizer:
```sh
python3 endpoint-114/verify.py
```
The integer count witness at b=97 passes all these necessary inequalities. It illustrates the gap to a proof of 113; no existence or attainability claim follows.

Follow-up: [red-line compatibility and the ten-match cap](RED-LINE-COMPATIBILITY.md).

Further follow-up: [joint line directions at 114](JOINT-LINE-COUNTS.md).

Further follow-up: [zero-red packing and exact score certificates](ZERO-RED-PACKING.md).
