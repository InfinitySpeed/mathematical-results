# A spectral-moment obstruction to local axis profiles

Use the seven rooted axes and the patch projector of [Davis](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md). With adjacency matrix A, let W=3I−A+J/9 and z_e=W h_e, where h_e is the indicator of the nine points in the patch for axis pair e. The 21 far cells B_f partition the 84 vertices off the root and its neighbors. The relations W²=7W and W(A+4I)=0 give:

- z_e is zero on the root and nearby vertices, and it is identically zero for a full grid.
- Sum the z_e incident to any axis and obtain zero. Therefore each far vertex has an integer signature in the kernel of the unsigned incidence matrix of the non-grid pairs.
- At a far vertex in B_f, the e-coordinate is 2 minus the degree in its own cell if e=f; minus its number of neighbors in B_e if the axes share an endpoint; and 1 minus that number otherwise. Shared-axis overlaps with a grid cell give zero. A non-grid cell has at most two edges, so its own four coordinates have multiset (2,2,2,2), (1,1,2,2), (1,1,1,1) or (0,1,1,2).
- The Gram and mass identity is sum_x z_e(x)z_f(x) = 7 sum_{x in B_f} z_e(x), and its right side is symmetric in e and f.

List the integer signatures possible for each cell and allow nonnegative fractional counts of four far vertices; also allow a convex combination of the four possible internal degree multisets. All equations above are linear in the signature counts, because the products in the moment identity are fixed coefficients for each signature. Infeasibility excludes the profile without searching its edges. The certificates explicitly verify A^T y ≥ 0 and b^T y < 0 for each resulting feasibility problem Ax=b, x≥0; the floating-point search for y is not trusted.

The rule excludes 15 further classes among the 68 left by the two certificate passes. Counting disjoint verified exclusions, 49 of 102 catalogue classes have been excluded and 53 are not excluded by this evidence. The complement K2,3 example survives these moment constraints, and no global bound below 117 is claimed.

    python3 aggregate.py
    python3 verify.py

The compact and expanded replays use only Python's standard library. The catalogue and prior subset are listed in `bilan.json`.
